import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { checkDiseasePage, checkGuidePage, claimUnits } from '../src/citations.mjs';
import { checkDocumentImages } from '../src/media-check.mjs';

const root = path.resolve('src/content/docs');
const locales = ['en', 'zh-cn', 'ja'];

const QUESTION_PAGES = new Set([
  'diseases/urinary/ckd.md',
  'diseases/urinary/flutd.md',
  'diseases/endocrine/hyperthyroidism.md',
  'diseases/endocrine/diabetes.md',
  'diseases/respiratory/uri.md',
  'diseases/oral/tooth-resorption.md',
  'diseases/oral/fcgs.md',
  'diseases/infectious/fip.md',
  'diseases/cardiovascular/hcm.md',
]);

export function extraContentErrors(rel, raw) {
  const errors = [];
  const file = rel.split('/').pop();
  const tail = rel.replace(/^(?:en|zh-cn|ja)\//, '');
  if (QUESTION_PAGES.has(tail) && !String(raw).includes('<!-- vet-questions -->')) {
    errors.push(`${rel}: finished disease page is missing <!-- vet-questions -->`);
  }
  if (file === 'log.md' || file === 'log.mdx') {
    if (!String(raw).includes('<LogSheet')) errors.push(`${rel}: log page must include the LogSheet component`);
    const logBody = matter(String(raw))
      .content.replace(/^import\s+.+$/gm, '')
      .replace(/<LogSheet\s*\/>/g, '');
    const units = claimUnits(logBody);
    if (units.length) {
      errors.push(`${rel}: log page contains a claim outside a nonclaim region`);
    }
  }
  if (file === 'corrections.md') {
    for (let n = 1; n <= 6; n += 1) {
      if (!String(raw).includes(`/pull/${n}`)) {
        errors.push(`${rel}: corrections page must link pull request ${n}`);
      }
    }
    if (!String(raw).includes('content-error.yml')) {
      errors.push(`${rel}: corrections page must link the content-error issue template`);
    }
  }
  return errors;
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(md|mdx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

export function checkContentTree(contentRoot = root, options = {}) {
  const errors = [];
  const files = walk(contentRoot);
  const creditsPath = options.creditsPath ?? path.resolve('docs/CREDITS.md');
  const credits = fs.existsSync(creditsPath) ? fs.readFileSync(creditsPath, 'utf8') : '';
  if (!credits) errors.push('docs/CREDITS.md is missing');
  const publicRoot = options.publicRoot ?? path.resolve('public');

  for (const file of files) {
    const rel = path.relative(contentRoot, file).split(path.sep).join('/');
    const top = rel.split('/')[0];
    if (locales.includes(top)) continue;
    for (const locale of locales) {
      const counterpart = path.join(contentRoot, locale, rel);
      if (!fs.existsSync(counterpart)) errors.push(`Missing ${locale} page for ${rel}`);
    }
  }

  for (const file of files) {
    const rel = path.relative(contentRoot, file).split(path.sep).join('/');
    const raw = fs.readFileSync(file, 'utf8');
    errors.push(...checkDocumentImages(rel, raw, { credits, publicRoot }));
    errors.push(...extraContentErrors(rel, raw));
    if (rel.endsWith('/index.md') || rel.endsWith('/index.mdx')) continue;
    const base = rel.split('/').pop();
    const isUrgent = base === 'urgent.md';
    const isControversies = base === 'controversies.md';
    const isDisease = rel.includes('/diseases/') || rel.startsWith('diseases/');
    const isGuide = rel.includes('/guide/') || rel.startsWith('guide/');
    if (!isDisease && !isGuide && !isUrgent && !isControversies) continue;
    const parsed = matter(raw);
    const check = isDisease || isUrgent ? checkDiseasePage : checkGuidePage;
    errors.push(...check(rel, parsed.data ?? {}, parsed.content));
  }

  return { errors, fileCount: files.length };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);

if (isMain) {
  const { errors, fileCount } = checkContentTree();
  if (errors.length) {
    console.error(`Content check failed (${errors.length}):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }
  console.log(
    `Checked ${fileCount} docs pages. Disease and owner-guide frontmatter, citations, and image credits are valid.`,
  );
}
