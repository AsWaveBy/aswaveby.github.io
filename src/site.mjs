export const origin = 'https://aswaveby.com';
export const legalName = 'ASWAVEBY LLC';
export const email = 'hello@aswaveby.com';
export const studio = 'https://github.com/AsWaveBy';
export const founder = 'https://github.com/Hixz12-ASW';

export const plans = {
  en: 'I plan to offer two optional monthly subscriptions for hosted AI feedback. Both would include model usage, so you wouldn’t need to set up a model yourself.',
  zh: '我计划推出两档可选的月付订阅，由我托管 AI 批改。两档都包含模型用量费用，你不用自己配置模型。',
};

function swashLinks(lang) {
  const url = 'https://swash.aswaveby.com/';
  const suffix = lang === 'en' ? '-en' : '';
  return {
    beta: `${url}?lang=${lang}`, example: `${url}?example=1&lang=${lang}`,
    image: `/assets/swash/review${suffix}.png?v=20261214-bilingual`,
    preview: `/assets/swash/suggestion${suffix}.png?v=20261214-bilingual`,
  };
}

export const swash = {
  name: 'Swash',
  page: 'swash',
  appLanguages: ['en', 'zh-Hans'],
  source: 'https://github.com/AsWaveBy/Swash',
  license: '/assets/swash/LICENSE.txt',
  upstream: 'https://github.com/ETOLucy/WriteMelo/tree/134c9f9d17097f165a942c59c743c38755ab4ef3',
  releases: [
    {
      version: '1.4', commit: 'f868b9d4388538b4b97805bbef6c42941b5d80cb',
      en: 'Choose the interface and explanation languages separately. See when your allowance resets in your local time.',
      zh: '界面和讲解可以分别选择中文或英文。额度恢复时间按设备所在时区显示。',
    },
    {
      version: '1.3', commit: '59f1eddac8255091a6d450cad1d5581366f990ae',
      en: 'Pick a daily writing challenge, try the sample’s grammar rule on a new sentence and see your learning report.',
      zh: '每天可以选题练笔。读完范文讲解，还能换一句试试同一条规则，在学习报告里回顾练习情况。',
    },
    {
      version: '1.2', commit: '0d2df638ce47ca54aba54f9dbe52ca342cbe7166',
      en: 'Set your writing context and level, revisit saved corrections and export drafts. You can keep writing offline after your first visit.',
      zh: '可以选择写作场景和英语水平，分次复习错题、导出作文。首次加载完成后，断网也能继续写。',
    },
  ],
  en: {
    ...swashLinks('en'),
    status: 'Free public beta',
    try: 'Try Swash free',
    sample: 'Try the sample',
    code: 'View source on GitHub',
    description: 'An English writing coach with explanations in Chinese or English',
    note: 'When I sat down to write a new essay, I wanted to remember what I’d learned from the last one. I built Swash so you can save a tricky sentence in your browser and try rewriting it later.',
    costQuestion: 'Is Swash free?',
  },
  zh: {
    ...swashLinks('zh'),
    status: '免费公测',
    try: '免费试用 Swash',
    sample: '试改范文',
    code: '在 GitHub 查看源码',
    description: '英语写作教练，讲解可选中文或英文',
    note: '我希望下次写作文时，还记得上次那句话为什么要改。在 Swash 里，你可以把容易写错的句子收进浏览器里的错题本，过几天自己再改一遍。',
    costQuestion: 'Swash 免费吗？',
  },
};
// The beta reads ?lang= once, remembers it and returns the address to /.
function tidesnipLinks(lang) {
  const en = lang === 'en';
  const version = en ? '20261215-bilingual' : '20261215';
  return {
    beta: `https://tidesnip.aswaveby.com/?lang=${lang}`,
    workspace: { src: `/assets/tidesnip/workspace${en ? '-en' : ''}.png?v=${version}`, width: 1280, height: 768 },
    result: { src: `/assets/tidesnip/result${en ? '-en' : ''}.png?v=${version}`, width: en ? 1397 : 2088, height: en ? 892 : 1109 },
  };
}

export const tidesnip = {
  name: 'Tidesnip',
  page: 'tidesnip',
  appLanguages: ['en', 'zh-Hans'],
  requirements: 'Desktop Microsoft Edge or Google Chrome (tested on Windows; macOS not yet tested)',
  source: 'https://github.com/AsWaveBy/Tidesnip',
  license: 'https://github.com/AsWaveBy/Tidesnip/blob/main/LICENSE',
  notices: 'https://github.com/AsWaveBy/Tidesnip/blob/main/THIRD_PARTY_NOTICES.md',
  en: {
    ...tidesnipLinks('en'),
    status: 'Free public beta',
    try: 'Try Tidesnip free',
    code: 'View source on GitHub',
    description: 'Snip from several PDFs and paste one image with sources and page numbers',
    note: 'Some problems need a formula from the lecture slides and a table from a textbook. I built Tidesnip so you can snip each piece as you read and paste them all into your notes at once, each labeled with its PDF and page.',
  },
  zh: {
    ...tidesnipLinks('zh'),
    status: '免费公测',
    try: '免费试用 Tidesnip',
    code: '在 GitHub 查看源码',
    description: '从几份 PDF 里框选摘录，带出处和页码拼成一张长图',
    note: '有的题，公式在课件里，条件在教材另几页。我做 Tidesnip，是想让你边读边框，最后把几段一起贴进笔记，每段都标着出自哪份 PDF、第几页。',
  },
};

export const projects = [swash, tidesnip];

function page(path, lastmod, en, zh) {
  return { path, lastmod, en, zh };
}

// Update the date of a page pair only when its content changes.
export const pages = {
  home: page('', '2026-12-15',
    ['Home', 'Swash and Tidesnip · Free tools for writing and reading · Aswaveby', 'Two free tools from Aswaveby. Swash gives English writing feedback in Chinese or English; Tidesnip snips PDFs on your computer with sources and page numbers. No sign-up.'],
    ['首页', 'Swash 与 Tidesnip · 写英文和读教材的免费工具 · Aswaveby', 'Swash 批改英语作文，用中文或英文讲清为什么改；Tidesnip 在电脑上摘录教材 PDF，自动带出处和页码。两款都免费，不用注册。']),
  projects: page('projects/', '2026-12-15',
    ['Projects', 'Projects · Swash and Tidesnip, free and open source · Aswaveby', 'Explore Swash, an English writing coach for Chinese speakers, and Tidesnip, a PDF snipping tool that keeps sources and page numbers. Try either for free or read the source code.'],
    ['项目', '开源项目与免费试用 · Aswaveby', '了解 Aswaveby 的两款开源工具：英语写作教练 Swash，以及带出处和页码的 PDF 摘录工具 Tidesnip。都能免费试用，也能查看源码。']),
  swash: page('projects/swash/', '2026-12-15',
    ['Swash', 'Swash · English writing feedback in Chinese or English · Aswaveby', 'See how Swash marks passages in an English draft and explains each edit. Try the free beta without an account, check review limits and browse web app updates.'],
    ['Swash', 'Swash 英语作文批改与中英文讲解 · Aswaveby', '在英语作文原文里逐条查看修改建议和中英文讲解。免费公测无需注册，可试改范文、复习错题，查看批改限额和网页版更新记录。']),
  tidesnip: page('projects/tidesnip/', '2026-12-15',
    ['Tidesnip', 'Tidesnip · Snip PDFs with sources and page numbers · Aswaveby', 'Snip passages from several PDFs and paste them into your notes as one image, each labeled with its source and page. Free beta in English or Chinese, tested in desktop Edge and Chrome on Windows. Your files stay on your device.'],
    ['Tidesnip', 'Tidesnip 带页码的 PDF 摘录工具 · Aswaveby', '从几份 PDF 里框选需要的内容，拼成一张带出处和页码的长图，一次贴进笔记。免费公测有中英文界面，已在 Windows 电脑版 Edge / Chrome 测试，不用注册，PDF 和摘录都留在你的电脑上。']),
  pricing: page('pricing/', '2026-12-15',
    ['Pricing', 'Pricing · Free Swash beta, planned plans and free Tidesnip · Aswaveby', 'The Swash beta and open-source core are free, and so is Tidesnip. A model provider may charge for local Swash use. Two optional hosted Swash subscriptions are planned and are not on sale.'],
    ['价格', 'Swash 与 Tidesnip 价格 · Aswaveby', 'Swash 在线公测和开源核心免费，Tidesnip 也免费。在本机用自选模型运行 Swash 可能产生服务商费用。两档含模型用量的 Swash 托管月订阅仍在计划中，尚未开售。']),
  about: page('about/', '2026-12-15',
    ['About', 'About Aswaveby LLC and founder Hixz12 · Aswaveby', `${legalName} was formed in Missouri in 2026. Meet Hixz12, the founder who develops Swash and Tidesnip and answers questions from the people who use them.`],
    ['关于', '关于 Aswaveby LLC 与创始人 Hixz12 · Aswaveby', `${legalName} 于 2026 年在美国密苏里州成立。了解创始人 Hixz12 开发和维护 Swash、Tidesnip，亲自回复使用问题的经历。`]),
  contact: page('contact/', '2026-12-15',
    ['Contact', 'Contact Aswaveby LLC · Swash and Tidesnip feedback · Aswaveby', `Email Hixz12 at ${legalName} about Swash, Tidesnip, pricing plans or privacy. Find Aswaveby and the founder on GitHub.`],
    ['联系', '联系 Aswaveby LLC · Swash 与 Tidesnip 反馈 · Aswaveby', '向 Hixz12 反馈 Swash 或 Tidesnip 的使用体验，咨询订阅计划或隐私问题，也可以查看 Aswaveby 和创始人各自的 GitHub 主页。']),
  privacy: page('privacy/', '2026-12-15',
    ['Privacy', 'Privacy on this site and in the Swash and Tidesnip betas · Aswaveby', `Learn how ${legalName} handles site visits, what Swash sends for review, how Tidesnip keeps your PDFs on your device and how to clear local data.`],
    ['隐私说明', '官网、Swash 与 Tidesnip 公测版隐私说明 · Aswaveby', `了解 ${legalName} 如何处理网站访问、Swash 批改时发送哪些内容、Tidesnip 怎样把 PDF 和摘录留在本机，以及如何清除浏览器里的数据。`]),
  terms: page('terms/', '2026-12-15',
    ['Terms', 'Terms for this site and the Swash and Tidesnip betas · Aswaveby', `Read the terms from ${legalName} for the free Swash and Tidesnip betas, including review limits, AI feedback, the PDFs you snip and the scope of the MIT License.`],
    ['使用条款', '官网、Swash 与 Tidesnip 公测版使用条款 · Aswaveby', `查看 ${legalName} 的官网和免费公测使用条款，了解 Swash 的批改限制、如何看待 AI 建议、用 Tidesnip 摘录资料的权利边界，以及 MIT 许可的适用范围。`]),
};

export const languages = { en: 'en', zh: 'zh-Hans' };

export function href(id, lang) {
  return (lang === 'zh' ? '/zh/' : '/') + pages[id].path;
}

export const routes = Object.keys(pages).flatMap(id =>
  Object.keys(languages).map(lang => ({ id, lang, path: href(id, lang), lastmod: pages[id].lastmod }))
);
