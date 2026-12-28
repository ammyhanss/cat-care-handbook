export type Lang = 'zh-TW' | 'en' | 'zh-CN' | 'ja';

export type Status = 'draft' | 'literature-checked' | 'vet-reviewed';
export type Urgency = 'emergency' | 'soon' | 'monitor';

export function langOf(bcp47: string | undefined): Lang {
  if (bcp47 === 'en') return 'en';
  if (bcp47 === 'zh-CN') return 'zh-CN';
  if (bcp47 === 'ja') return 'ja';
  return 'zh-TW';
}

type Copy = {
  disclaimer: string;
  draftNotice: string;
  statusLabel: string;
  urgencyLabel: string;
  updatedLabel: string;
  verifiedLabel: string;
  reviewedLabel: string;
  notVetReviewed: string;
  englishNameLabel: string;
  englishTitleLabel: string;
  status: Record<Status, string>;
  urgency: Record<Urgency, string>;
  searchTitle: string;
  searchHint: string;
  searchButton: string;
  urgentTitle: string;
  urgentLead: string;
  urgentItems: string[];
  urgentMore: string;
  diseaseTitle: string;
  diseaseLead: string;
  systemTitle: string;
  systemLead: string;
  systems: Record<string, string>;
  guideTitle: string;
  guideLead: string;
  guidePages: Record<string, string>;
  footerDisclaimer: string;
  footerLicense: string;
  footerContributing: string;
  footerReviewers: string;
  footerAbout: string;
  provenanceTitle: string;
  provenanceVerified: string;
  provenanceNoSources: string;
  provenanceLimitsTitle: string;
  provenanceNoLimits: string;
  provenanceTier: string;
  logDate: string;
  logFood: string;
  logWater: string;
  logUrine: string;
  logStool: string;
  logVomit: string;
  logWeight: string;
  logBehaviour: string;
  logMeds: string;
  logStorageNote: string;
  logAdd: string;
  logPrint: string;
  logClear: string;
  logClearConfirm: string;
  logMedHint: string;
  logIntro: string[];
};

const systems = {
  oral: {
    'zh-TW': '消化與口腔',
    en: 'Digestive and oral',
    'zh-CN': '消化与口腔',
    ja: '消化器・口腔',
  },
  urinary: {
    'zh-TW': '泌尿',
    en: 'Urinary',
    'zh-CN': '泌尿',
    ja: '泌尿器',
  },
  endocrine: {
    'zh-TW': '內分泌',
    en: 'Endocrine',
    'zh-CN': '内分泌',
    ja: '内分泌',
  },
  infectious: {
    'zh-TW': '感染',
    en: 'Infectious disease',
    'zh-CN': '感染',
    ja: '感染症',
  },
  cardiovascular: {
    'zh-TW': '心血管',
    en: 'Cardiovascular',
    'zh-CN': '心血管',
    ja: '循環器',
  },
  respiratory: {
    'zh-TW': '呼吸',
    en: 'Respiratory',
    'zh-CN': '呼吸',
    ja: '呼吸器',
  },
  skin: {
    'zh-TW': '皮膚',
    en: 'Skin',
    'zh-CN': '皮肤',
    ja: '皮膚',
  },
  eyes: {
    'zh-TW': '眼',
    en: 'Eyes',
    'zh-CN': '眼',
    ja: '眼',
  },
  musculoskeletal: {
    'zh-TW': '肌肉骨骼',
    en: 'Musculoskeletal',
    'zh-CN': '骨骼肌肉',
    ja: '筋骨格',
  },
  toxicology: {
    'zh-TW': '中毒與急症',
    en: 'Toxicology and emergency',
    'zh-CN': '中毒与急症',
    ja: '中毒・救急',
  },
} as const;

function systemMap(lang: Lang): Record<string, string> {
  return Object.fromEntries(Object.entries(systems).map(([key, names]) => [key, names[lang]]));
}

export const ui: Record<Lang, Copy> = {
  'zh-TW': {
    disclaimer:
      '本頁提供飼主教育資訊，不能取代獸醫診療，也不能用來自行診斷或決定藥物劑量。貓咪不適時，請聯絡獸醫。',
    draftNotice: '這篇是草稿，目前只有大綱，不能當成完整照護說明。',
    statusLabel: '審核狀態',
    urgencyLabel: '就醫時機',
    updatedLabel: '內容日期',
    verifiedLabel: '文獻核對',
    reviewedLabel: '審核者',
    notVetReviewed: '尚未經獸醫審讀。已查文獻不是獸醫已審。',
    englishNameLabel: '英文病名',
    englishTitleLabel: '英文標題',
    status: {
      draft: '草稿',
      'literature-checked': '已查文獻',
      'vet-reviewed': '獸醫已審',
    },
    urgency: {
      emergency: '立刻就醫',
      soon: '盡快就醫',
      monitor: '先觀察並聯絡獸醫',
    },
    searchTitle: '我的貓現在怎麼了？',
    searchHint: '用症狀或病名搜尋，例如流口水、不吃、肚子變大。搜尋會打開站內搜尋。',
    searchButton: '搜尋症狀或病名',
    urgentTitle: '立刻就醫',
    urgentLead: '出現下面任一情況，請立刻聯絡獸醫或急診，不要等到隔天，也不要先給人類藥品。',
    urgentItems: [
      '公貓在砂盆裡用力卻幾乎沒有尿。阻塞幾乎只發生在公貓，而且會致命。',
      '張口呼吸，或休息時呼吸費力。',
      '後肢突然無力、疼痛或冰涼。',
      '第一次抽搐、抽搐不停，或反覆抽搐。倒下或叫不醒。',
      '可能接觸 Lilium 或 Hemerocallis 屬百合、狗用百滅寧滴劑、對乙醯胺酚、人類的非類固醇消炎藥、乙二醇，或未稀釋的茶樹油。',
      '停止進食。肝脂質沉積症和不吃有關。營養支持不應晚於停止進食後 3 天，在家沒吃的天數要算進去。',
      '外傷後呼吸費力或出血，或眼睛突出、角膜裂開、眼睛裡有血。',
    ],
    urgentMore: '看完整的立刻就醫說明',
    diseaseTitle: '疾病',
    diseaseLead: '先從飼主最常遇到、也最需要分辨輕重的疾病開始。標籤會標出草稿或已查文獻，以及建議的就醫時機。',
    systemTitle: '依身體系統瀏覽',
    systemLead: '分類方式接近獸醫手冊。還沒寫到的系統只有簡介。',
    systems: systemMap('zh-TW'),
    guideTitle: '新手養貓指引',
    guideLead: '還沒養過貓的人，可以先從這裡看。每一頁都對過文獻，還沒有獸醫審讀，也不能取代看診。',
    guidePages: {
      'before-arrival': '接貓回家之前',
      'first-weeks': '最初幾天與幾週',
      'vaccines-and-parasites': '疫苗、寄生蟲與第一次看診',
      neutering: '絕育',
      'food-and-body': '食物、飲水與體態',
      litter: '貓砂盆',
      environment: '環境與行為需求',
      'pain-and-illness': '辨認疼痛與生病',
      'choosing-a-vet': '怎麼選獸醫',
      'life-stages': '生命階段與定期檢查',
    },
    footerDisclaimer: '不能取代獸醫診療，不提供處方劑量。',
    footerLicense: '內容 CC BY-SA 4.0，程式碼 MIT',
    footerContributing: '如何貢獻',
    footerReviewers: '審核獸醫',
    footerAbout: '關於本站',
    provenanceTitle: '本頁怎麼寫成的',
    provenanceVerified: '文獻核對',
    provenanceNoSources: '本頁沒有列臨床來源。',
    provenanceLimitsTitle: '標成證據有限的段落',
    provenanceNoLimits: '本頁沒有標成證據有限的段落。',
    provenanceTier: '證據等級',
    logDate: '日期',
    logFood: '吃了什麼',
    logWater: '喝水',
    logUrine: '排尿次數或團數',
    logStool: '糞便',
    logVomit: '嘔吐',
    logWeight: '體重',
    logBehaviour: '行為備註',
    logMeds: '給了什麼藥',
    logStorageNote: '填寫的內容只留在這台瀏覽器的 localStorage，不會送到伺服器。換電腦、換瀏覽器，或清掉網站資料，記錄就會消失。不用儲存的話，直接列印空白表即可。',
    logAdd: '加一天',
    logPrint: '列印',
    logClear: '清除這台瀏覽器裡的記錄',
    logClearConfirm: '要清除這台瀏覽器裡的每日記錄嗎？這一動作不能復原。',
    logMedHint: '藥物欄只寫藥名或產品名。不要在這裡寫劑量。這張表不解釋數字，也不建議劑量。',
    logIntro: [
      '這張表給就診時帶去，或在家裡留一份。欄位是日期、吃了什麼、喝水、排尿次數或砂團、糞便、嘔吐、體重、行為，以及給了什麼藥。藥只寫名稱。',
      '表本身不判斷這些數字代表什麼，也不提供劑量。不舒服時，用立刻就醫頁，不要用這張表決定要不要等。',
      '沒有 JavaScript 時，下面仍有七列空白可以列印。有 JavaScript 時，可以加列，並選擇存在這台瀏覽器。清除按鈕會刪掉那份本地資料。',
    ],
  },
  en: {
    disclaimer:
      'This page is owner education. It does not replace a veterinary examination, and it is not for home diagnosis or prescription dosing. Contact a veterinarian if your cat is unwell.',
    draftNotice: 'This page is a draft outline, not a complete care guide.',
    statusLabel: 'Review status',
    urgencyLabel: 'When to see a vet',
    updatedLabel: 'Content date',
    verifiedLabel: 'Claims checked',
    reviewedLabel: 'Reviewed by',
    notVetReviewed: 'A veterinarian has not reviewed this page. Literature checked is not vet reviewed.',
    englishNameLabel: 'English name',
    englishTitleLabel: 'English title',
    status: {
      draft: 'Draft',
      'literature-checked': 'Literature checked',
      'vet-reviewed': 'Vet reviewed',
    },
    urgency: {
      emergency: 'See a vet now',
      soon: 'See a vet soon',
      monitor: 'Monitor and call a vet',
    },
    searchTitle: 'What is going on with my cat?',
    searchHint: 'Search a sign or disease name, such as drooling, not eating, or a swollen belly. This opens site search.',
    searchButton: 'Search signs or diseases',
    urgentTitle: 'See a vet now',
    urgentLead:
      'If any of these is happening, contact a veterinarian or emergency clinic now. Do not wait overnight, and do not give human medicines.',
    urgentItems: [
      'A male cat strains in the litter box and passes little or no urine. Obstruction is almost exclusive to male cats and is life-threatening.',
      'Open-mouth breathing, or laboured breathing at rest.',
      'Sudden hind-limb weakness, pain, or cold back legs.',
      'A first seizure, a seizure that does not stop, or repeated seizures. Collapse, or a cat who is hard to rouse.',
      'Possible contact with Lilium or Hemerocallis lilies, a permethrin spot-on made for dogs, paracetamol or acetaminophen, a human NSAID, ethylene glycol, or undiluted tea tree oil.',
      'The cat has stopped eating. Hepatic lipidosis is linked to anorexia. Nutritional support should not wait past 3 days after eating stopped, and days at home count.',
      'After trauma: hard breathing or bleeding, or an eye that protrudes, a cornea that looks open, or blood in the eye.',
    ],
    urgentMore: 'Read the full emergency list',
    diseaseTitle: 'Diseases',
    diseaseLead:
      'These conditions are the first set: common, painful, or easy to underestimate. Badges show review status and how quickly to seek care.',
    systemTitle: 'Browse by body system',
    systemLead: 'The groups follow a veterinary handbook layout. Systems without a finished page have a short introduction only.',
    systems: systemMap('en'),
    guideTitle: 'First-time cat owner guide',
    guideLead:
      'Start here if you have never lived with a cat. Each page was checked against the guidelines it cites. A veterinarian has not reviewed them, and they do not replace a visit.',
    guidePages: {
      'before-arrival': 'Before you bring a cat home',
      'first-weeks': 'The first days and weeks',
      'vaccines-and-parasites': 'Vaccination, parasites, and the first visit',
      neutering: 'Neutering',
      'food-and-body': 'Food, water, and body condition',
      litter: 'Litter boxes',
      environment: 'Environment and behavior',
      'pain-and-illness': 'Recognizing pain and illness',
      'choosing-a-vet': 'Choosing a vet',
      'life-stages': 'Life stages and check-ups',
    },
    footerDisclaimer: 'Not a substitute for a veterinarian. No prescription doses.',
    footerLicense: 'Content CC BY-SA 4.0, code MIT',
    footerContributing: 'Contributing',
    footerReviewers: 'Reviewers',
    footerAbout: 'About',
    provenanceTitle: 'How this page was written',
    provenanceVerified: 'Claims checked',
    provenanceNoSources: 'This page lists no clinical sources.',
    provenanceLimitsTitle: 'Passages marked evidence-limited',
    provenanceNoLimits: 'This page does not mark any passage as evidence-limited.',
    provenanceTier: 'Tier',
    logDate: 'Date',
    logFood: 'Food eaten',
    logWater: 'Water',
    logUrine: 'Urine count or clumps',
    logStool: 'Stool',
    logVomit: 'Vomiting',
    logWeight: 'Weight',
    logBehaviour: 'Behaviour notes',
    logMeds: 'Medicines given',
    logStorageNote:
      'What you type stays in localStorage in this browser. It is not sent to a server. Another computer, another browser, or clearing site data removes it. To keep nothing stored, print the blank sheet.',
    logAdd: 'Add a day',
    logPrint: 'Print',
    logClear: 'Clear data in this browser',
    logClearConfirm: 'Clear the daily log stored in this browser? This cannot be undone.',
    logMedHint: 'In the medicine column, write the name only. Do not write a dose. This sheet does not interpret the numbers and does not suggest a dose.',
    logIntro: [
      'Bring this sheet to a visit, or keep a copy at home. The columns are date, food eaten, water, urine count or clumps, stool, vomiting, weight, behaviour, and medicines given. For a medicine, write the name only.',
      'The sheet does not say what the entries mean, and it does not give a dose. If the cat is unwell, use the See a vet now page. Do not use this sheet to decide to wait.',
      'Without JavaScript, seven blank rows are still there to print. With JavaScript, you can add rows and choose to keep them in this browser. The clear button deletes that local copy.',
    ],
  },
  'zh-CN': {
    disclaimer:
      '本页提供养猫人教育信息，不能取代兽医诊疗，也不能用来自行诊断或决定药物剂量。猫不舒服时，请联系兽医。',
    draftNotice: '这篇是草稿，目前只有大纲，不能当成完整照护说明。',
    statusLabel: '审阅状态',
    urgencyLabel: '就医时机',
    updatedLabel: '内容日期',
    verifiedLabel: '文献核对',
    reviewedLabel: '审阅者',
    notVetReviewed: '尚未经兽医审读。已查文献不是兽医已审。',
    englishNameLabel: '英文病名',
    englishTitleLabel: '英文标题',
    status: {
      draft: '草稿',
      'literature-checked': '已查文献',
      'vet-reviewed': '兽医已审',
    },
    urgency: {
      emergency: '立刻就医',
      soon: '尽快就医',
      monitor: '先观察并联系兽医',
    },
    searchTitle: '我的猫现在怎么了？',
    searchHint: '用症状或病名搜索，例如流口水、不吃、肚子变大。搜索会打开站内搜索。',
    searchButton: '搜索症状或病名',
    urgentTitle: '立刻就医',
    urgentLead: '出现下面任一情况，请立刻联系兽医或急诊，不要等到第二天，也不要先给人类药品。',
    urgentItems: [
      '公猫在猫砂盆里用力却几乎没有尿。阻塞几乎只发生在公猫，而且会致命。',
      '张口呼吸，或休息时呼吸费力。',
      '后肢突然无力、疼痛或冰凉。',
      '第一次抽搐、抽搐不停，或反复抽搐。倒下或叫不醒。',
      '可能接触 Lilium 或 Hemerocallis 属百合、狗用氯菊酯滴剂、对乙酰氨基酚、人类的非甾体抗炎药、乙二醇，或未稀释的茶树油。',
      '停止进食。肝脂质沉积症和不吃有关。营养支持不应晚于停止进食后 3 天，在家没吃的天数要算进去。',
      '外伤后呼吸费力或出血，或眼睛突出、角膜裂开、眼睛里有血。',
    ],
    urgentMore: '看完整的立刻就医说明',
    diseaseTitle: '疾病',
    diseaseLead: '先从养猫人最常遇到、也最需要分辨轻重的疾病开始。标签会标出草稿或已查文献，以及建议的就医时机。',
    systemTitle: '按身体系统浏览',
    systemLead: '分类方式接近兽医手册。还没写到的系统只有简介。',
    systems: systemMap('zh-CN'),
    guideTitle: '新手养猫指南',
    guideLead: '还没养过猫的人，可以先从这里看。每一页都核对过文献，还没有兽医审读，也不能取代看诊。',
    guidePages: {
      'before-arrival': '接猫回家之前',
      'first-weeks': '最初几天与几周',
      'vaccines-and-parasites': '疫苗、寄生虫与第一次看诊',
      neutering: '绝育',
      'food-and-body': '食物、饮水和体态',
      litter: '猫砂盆',
      environment: '环境与行为需求',
      'pain-and-illness': '辨认疼痛与生病',
      'choosing-a-vet': '怎么选兽医',
      'life-stages': '生命阶段与定期检查',
    },
    footerDisclaimer: '不能取代兽医诊疗，不提供处方剂量。',
    footerLicense: '内容 CC BY-SA 4.0，代码 MIT',
    footerContributing: '如何贡献',
    footerReviewers: '审阅兽医',
    footerAbout: '关于本站',
    provenanceTitle: '本页怎么写成的',
    provenanceVerified: '文献核对',
    provenanceNoSources: '本页没有列临床来源。',
    provenanceLimitsTitle: '标成证据有限的段落',
    provenanceNoLimits: '本页没有标成证据有限的段落。',
    provenanceTier: '证据等级',
    logDate: '日期',
    logFood: '吃了什么',
    logWater: '喝水',
    logUrine: '排尿次数或团数',
    logStool: '粪便',
    logVomit: '呕吐',
    logWeight: '体重',
    logBehaviour: '行为备注',
    logMeds: '给了什么药',
    logStorageNote:
      '填写的内容只留在这台浏览器的 localStorage，不会送到服务器。换电脑、换浏览器，或清掉网站数据，记录就会消失。不用存储的话，直接打印空白表即可。',
    logAdd: '加一天',
    logPrint: '打印',
    logClear: '清除这台浏览器里的记录',
    logClearConfirm: '要清除这台浏览器里的每日记录吗？这一动作不能恢复。',
    logMedHint: '药物栏只写药名或产品名。不要在这里写剂量。这张表不解释数字，也不建议剂量。',
    logIntro: [
      '这张表给就诊时带去，或在家里留一份。栏目是日期、吃了什么、喝水、排尿次数或猫砂团、粪便、呕吐、体重、行为，以及给了什么药。药只写名称。',
      '表本身不判断这些数字代表什么，也不提供剂量。不舒服时，用立刻就医页，不要用这张表决定要不要等。',
      '没有 JavaScript 时，下面仍有七行空白可以打印。有 JavaScript 时，可以加行，并选择存在这台浏览器。清除按钮会删掉那份本地数据。',
    ],
  },
  ja: {
    disclaimer:
      'このページは飼い主向けの説明です。獣医師の診察に代わるものではなく、自分で診断したり、薬の用量を決めたりするためには使えません。猫の具合が悪いときは動物病院に連絡してください。',
    draftNotice: 'このページは下書きの見出しだけで、完全な介護説明ではありません。',
    statusLabel: '確認状況',
    urgencyLabel: '受診の目安',
    updatedLabel: '内容の日付',
    verifiedLabel: '文献の照合',
    reviewedLabel: '確認者',
    notVetReviewed: '獣医師はまだこのページを確認していません。文献確認済みは、獣医師確認済みではありません。',
    englishNameLabel: '英語の病名',
    englishTitleLabel: '英語の題名',
    status: {
      draft: '下書き',
      'literature-checked': '文献確認済み',
      'vet-reviewed': '獣医師確認済み',
    },
    urgency: {
      emergency: '直ちに受診',
      soon: '早めに受診',
      monitor: '様子を見て病院に相談',
    },
    searchTitle: 'うちの猫は今どうしている？',
    searchHint: 'よだれ、食べない、お腹が張る、など症状や病名で検索します。サイト内検索が開きます。',
    searchButton: '症状か病名を検索',
    urgentTitle: '直ちに受診',
    urgentLead:
      '次のどれかがあれば、夜を待たずに動物病院か救急に連絡してください。人の薬は与えないでください。',
    urgentItems: [
      'オス猫がトイレでいきんでも尿がほとんど出ない。閉塞はほぼオス猫に限られ、生命にかかわる。',
      '開口呼吸、または安静時の努力性呼吸。',
      '後肢が急に弱い、痛い、または冷たい。',
      '初めてのけいれん、止まらないけいれん、繰り返すけいれん。倒れる、または呼びかけに反応しにくい。',
      'Lilium または Hemerocallis のユリ、犬用ペルメトリンのスポットオン、パラセタモールやアセトアミノフェン、人用 NSAID、エチレングリコール、希釈していないティーツリー油に触れた可能性がある。',
      '食べるのを止めた。肝リピドーシスは食欲不振と関連する。栄養支援は、食べるのが止まってから 3 日より遅くせず、家での日数を数える。',
      '外傷のあと呼吸が苦しい、出血している、眼が前に出ている、角膜が開いている、または眼の中に血がある。',
    ],
    urgentMore: '直ちに受診する状態の一覧',
    diseaseTitle: '病気',
    diseaseLead:
      '最初の病気は、飼い主が遭遇しやすく、軽重を見誤ってはいけないものです。ラベルに確認状況と受診の目安を示します。',
    systemTitle: '体の系統から見る',
    systemLead: '獣医学の手引きに近い分類です。まだ書いていない系統は短い案内だけです。',
    systems: systemMap('ja'),
    guideTitle: 'はじめて猫を飼う人へ',
    guideLead:
      '猫と暮らしたことがない人は、ここから読んでください。各ページは引用した指針と照合済みです。獣医師はまだ確認しておらず、受診の代わりにはなりません。',
    guidePages: {
      'before-arrival': '猫を迎える前に',
      'first-weeks': '最初の数日と数週間',
      'vaccines-and-parasites': 'ワクチン、寄生虫、最初の受診',
      neutering: '避妊・去勢',
      'food-and-body': '食事、水、体型',
      litter: 'トイレ',
      environment: '環境と行動のニーズ',
      'pain-and-illness': '痛みと病気に気づく',
      'choosing-a-vet': '動物病院の選び方',
      'life-stages': 'ライフステージと定期検診',
    },
    footerDisclaimer: '獣医師の診察の代わりにはなりません。処方の用量は書きません。',
    footerLicense: '内容は CC BY-SA 4.0、コードは MIT',
    footerContributing: '貢献のしかた',
    footerReviewers: '確認する獣医師',
    footerAbout: 'このサイトについて',
    provenanceTitle: 'このページの書き方',
    provenanceVerified: '文献の照合',
    provenanceNoSources: 'このページに臨床の出典はありません。',
    provenanceLimitsTitle: '根拠が限られると印を付けた箇所',
    provenanceNoLimits: 'このページに、根拠が限られると印を付けた箇所はありません。',
    provenanceTier: '根拠の等級',
    logDate: '日付',
    logFood: '食べたもの',
    logWater: '水',
    logUrine: '排尿の回数または塊',
    logStool: '便',
    logVomit: '嘔吐',
    logWeight: '体重',
    logBehaviour: '行動のメモ',
    logMeds: '与えた薬',
    logStorageNote:
      '入力は、このブラウザの localStorage にだけ残ります。サーバには送られません。別のパソコン、別のブラウザ、またはサイトデータの消去で消えます。保存しない場合は、空の表を印刷してください。',
    logAdd: '1日追加',
    logPrint: '印刷',
    logClear: 'このブラウザの記録を消す',
    logClearConfirm: 'このブラウザに保存した毎日の記録を消しますか？元に戻せません。',
    logMedHint: '薬の欄には名前だけを書きます。用量は書かないでください。この表は数字を解釈せず、用量も提案しません。',
    logIntro: [
      '受診に持っていくか、家に一部残します。欄は、日付、食べたもの、水、排尿の回数または塊、便、嘔吐、体重、行動、与えた薬です。薬は名前だけを書きます。',
      'この表は、記入が何を意味するかを判断せず、用量も出しません。具合が悪いときは直ちに受診のページを使い、この表で待つかを決めないでください。',
      'JavaScript がないときも、印刷できる空欄が七行あります。JavaScript があるときは行を足せ、このブラウザに残すこともできます。消去ボタンは、その手元のデータを消します。',
    ],
  },
};

export function copyFor(bcp47: string | undefined): Copy {
  return ui[langOf(bcp47)];
}

export const systemOrder = [
  'oral',
  'urinary',
  'endocrine',
  'infectious',
  'cardiovascular',
  'respiratory',
  'skin',
  'eyes',
  'musculoskeletal',
  'toxicology',
] as const;

export const guideOrder = [
  'before-arrival',
  'first-weeks',
  'vaccines-and-parasites',
  'neutering',
  'food-and-body',
  'litter',
  'environment',
  'pain-and-illness',
  'choosing-a-vet',
  'life-stages',
] as const;

export const diseaseOrder = [
  'diseases/oral/fcgs',
  'diseases/infectious/fip',
  'diseases/urinary/ckd',
  'diseases/urinary/flutd',
  'diseases/endocrine/hyperthyroidism',
  'diseases/endocrine/diabetes',
  'diseases/respiratory/uri',
  'diseases/oral/tooth-resorption',
  'diseases/cardiovascular/hcm',
] as const;
