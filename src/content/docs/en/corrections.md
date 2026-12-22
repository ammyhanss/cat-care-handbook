---
title: Corrections and changes
description: A summary of merged changes, and how to report an error. This page is not medical advice.
en: Corrections and changes
last_updated: "2026-12-22"
last_verified: "2026-12-22"
---

<!-- nonclaim --> This page records how the site changed and how a reader reports an error. It does not add medical claims about a disease.

## Merged changes

- [Pull request 1](https://github.com/ammyhanss/cat-care-handbook/pull/1) created the multilingual site: Traditional Chinese at the root, plus English, Simplified Chinese, and Japanese, on the GitHub Pages base `/cat-care-handbook`. Chronic gingivostomatitis and feline infectious peritonitis were the literature-checked pages. The other six diseases started as drafts.
- [Pull request 2](https://github.com/ammyhanss/cat-care-handbook/pull/2) required each medical claim to use `[^source-id|locator]`, and rewrote chronic gingivostomatitis and feline infectious peritonitis. Status stayed literature-checked.
- [Pull request 3](https://github.com/ammyhanss/cat-care-handbook/pull/3) turned chronic kidney disease, lower urinary tract disease, hyperthyroidism, diabetes mellitus, upper respiratory infection, and tooth resorption from drafts into literature-checked pages in all four languages. No doses.
- [Pull request 4](https://github.com/ammyhanss/cat-care-handbook/pull/4) added the first-time cat owner guide, using the same citation rules as a disease page.
- [Pull request 5](https://github.com/ammyhanss/cat-care-handbook/pull/5) added schematic SVGs drawn for this repository. They are not traces of guideline or journal figures.
- [Pull request 6](https://github.com/ammyhanss/cat-care-handbook/pull/6) rechecked chronic kidney disease and tooth resorption, in all four languages, against the 2026 guidelines. The 2016 ISFM chronic kidney disease guideline is no longer cited. Status stayed literature-checked.
- [Pull request 8](https://github.com/ammyhanss/cat-care-handbook/pull/8) rechecked feline diabetes mellitus, in all four languages, against the 2026 AAHA Diabetes Management Guidelines for Cats (J Am Anim Hosp Assoc 2026;62:65–93). The 2018 AAHA dog-and-cat diabetes guideline is no longer cited on that page. Status stayed literature-checked. No doses.
- [Pull request 9](https://github.com/ammyhanss/cat-care-handbook/pull/9) added cited notes on weather, season, and winter care to the lower urinary tract disease page, in all four languages. Mixed observational seasonal and weather findings are placed in the evidence-limited note. Status stayed literature-checked. No doses.

## How to report an error

Open an issue. For a content error, use the [content-error template](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=content-error.yml). The file in the repository is `.github/ISSUE_TEMPLATE/content-error.yml`. Name the page, the `[^source-id|locator]` on the page, the sentence that is wrong, and the passage that should replace it. A tier 3 source cannot be the only support.

For a source that needs updating, use the [source-update template](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=source-update.yml). For a new disease, use the [new-disease template](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=new-disease.yml).

Do not paste text from the Merck Veterinary Manual, WikiVet, iCatCare, or any other NC or ND work into the issue. Quote the sentence on this site, and point to a section, page, table, or figure.
