import { free, pack, pro, refundDays, reviewModel } from './pricing.mjs';

export const origin = 'https://aswaveby.com';
export const legalName = 'Aswaveby LLC';
export const email = 'hello@aswaveby.com';
export const studio = 'https://github.com/AsWaveBy';
export const founder = 'https://github.com/Hixz12-ASW';
export const founderName = 'Xujin Ren';
export const handle = 'Hixz12';

function swashLinks(lang) {
  const url = 'https://swash.aswaveby.com/';
  const suffix = lang === 'en' ? '-en' : '';
  return {
    beta: `${url}?lang=${lang}`, example: `${url}?example=1&lang=${lang}`,
    image: `/assets/swash/review${suffix}.png?v=20261214-bilingual`,
    clip: {
      src: `/assets/swash/demo-review${suffix}.webp?v=20261224`, still: `/assets/swash/demo-review${suffix}.png?v=20261224`, width: 1160, height: 884,
      phone: { src: `/assets/swash/demo-mobile${suffix}.webp?v=20261224`, still: `/assets/swash/demo-mobile${suffix}.png?v=20261224`, width: 390, height: 810 },
    },
    practice: { src: `/assets/swash/demo-practice${suffix}.webp?v=20261224`, still: `/assets/swash/demo-practice${suffix}.png?v=20261224`, width: 590, height: 570 },
    card: `/assets/home-hero-swash-${lang}.webp?v=20261224`,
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
    status: 'Free to use',
    try: 'Try Swash free',
    sample: 'Try the sample',
    code: 'View source on GitHub',
    description: `Marks up your English draft with ${reviewModel}, explains the grammar in Chinese or English, and brings your mistakes back for practice.`,
  },
  zh: {
    ...swashLinks('zh'),
    status: '免费使用',
    try: '现在体验 Swash',
    sample: '试改范文',
    code: '在 GitHub 查看源码',
    description: `用 ${reviewModel} 逐句批注英文草稿，讲清语法规则和中英差异，错句还能隔几天拿出来重写。`,
  },
};
// The beta reads ?lang= once, remembers it and returns the address to /.
function tidesnipLinks(lang) {
  const en = lang === 'en';
  const version = '20261224';
  return {
    beta: `https://tidesnip.aswaveby.com/?lang=${lang}`,
    clip: { src: `/assets/tidesnip/demo${en ? '-en' : ''}.webp?v=${version}`, still: `/assets/tidesnip/workspace${en ? '-en' : ''}.png?v=${version}`, width: 1280, height: 720 },
    card: `/assets/home-hero-tidesnip-${lang}.webp?v=20261224`,
    workspace: { src: `/assets/tidesnip/workspace${en ? '-en' : ''}.png?v=${version}`, width: 1280, height: 768 },
    result: { src: `/assets/tidesnip/result${en ? '-en' : ''}.png?v=${version}`, width: 1397, height: 892 },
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
    status: 'Free and open source',
    try: 'Open Tidesnip',
    code: 'View source on GitHub',
    description: 'Boxes from several PDFs, joined into one long image with file names and page numbers. Click a card to go back to its page.',
  },
  zh: {
    ...tidesnipLinks('zh'),
    status: '免费开源',
    try: '打开 Tidesnip',
    code: '在 GitHub 查看源码',
    description: '从几份 PDF 里框选，拼成一张带文件名和页码的长图。点一下卡片，就能跳回原页。',
  },
};

export const projects = [swash, tidesnip];

function page(path, lastmod, en, zh) {
  return { path, lastmod, en, zh };
}

// Update the date of a page pair only when its content changes.
export const pages = {
  home: page('', '2026-12-24',
    ['Home', 'Swash for English writing, Tidesnip for PDFs · Aswaveby', `Swash marks up your English draft with ${reviewModel}, explains the grammar and lets you practice your mistakes. Tidesnip joins snips from several PDFs and takes you back to the page. Both are free to try without signing up.`],
    ['首页', 'Swash 英文批改与 Tidesnip PDF 摘录 · Aswaveby', `Swash 用 ${reviewModel} 逐句批注英文，讲清语法，错句还能反复练。Tidesnip 从几份 PDF 里框选拼成长图，点一下就跳回原页。免注册，打开就能试。`]),
  projects: page('projects/', '2026-12-24',
    ['Projects', 'Projects · Swash and Tidesnip · Aswaveby', 'The tools I’ve built so far, all open source under the MIT License: Swash for English writing and Tidesnip for snipping PDFs.'],
    ['项目', '项目 · Swash 与 Tidesnip · Aswaveby', '我目前做好的工具，都按 MIT 许可开源：批改英文写作的 Swash，摘录和拼接 PDF 的 Tidesnip。']),
  swash: page('projects/swash/', '2026-12-24',
    ['Swash', `Swash · English writing feedback with ${reviewModel} · Aswaveby`, `Swash uses ${reviewModel} to find grammar mistakes and suggest smoother phrasing, explained in Chinese or English. Practice your mistakes again after 10 minutes, 1, 3 and 7 days. One free review a day, up to ${free.words} words.`],
    ['Swash', `Swash 英文批改 · 接入 ${reviewModel} · Aswaveby`, `Swash 用 ${reviewModel} 找语法错误、给更地道的说法，中文英文讲解任选。错句收进错题本，隔 10 分钟、1 天、3 天、7 天重练。每天免费批改 ${free.reviewsPerDay} 篇，${free.words} 词以内。`]),
  tidesnip: page('projects/tidesnip/', '2026-12-24',
    ['Tidesnip', 'Tidesnip · Join snips from several PDFs into one image · Aswaveby', 'Box what you need in several PDFs and copy it as one long image with file names and page numbers. Click a card to return to its page. Free, open source, and your files stay on your computer.'],
    ['Tidesnip', 'Tidesnip 跨 PDF 摘录拼图 · 带文件名和页码 · Aswaveby', '在几份 PDF 里框出要用的内容，拼成一张带文件名和页码的长图。点一下卡片，就能跳回原页。免费开源，文件不离开你的电脑。']),
  pricing: page('pricing/', '2026-12-24',
    ['Pricing', 'Pricing · Swash Free, Pro and Review Pack · Aswaveby', `One free Swash review a day, up to ${free.words} words. For papers of up to ${pro.words} words, Swash Pro is ${pro.price} a month with ${pro.reviews} reviews, and the Review Pack is ${pack.price} once with ${pack.reviews}. Tidesnip is free.`],
    ['价格', '价格 · Swash 免费版、Pro 与批改包 · Aswaveby', `Swash 每天免费批改 ${free.reviewsPerDay} 篇，${free.words} 词以内。要改最多 ${pro.words} 词的长文，Pro 每月 ${pro.price}，含 ${pro.reviews} 次；批改包一次付 ${pack.price}，含 ${pack.reviews} 次。Tidesnip 免费开源。`]),
  about: page('about/', '2026-12-24',
    ['About', `About ${legalName} and founder ${founderName} · Aswaveby`, `I’m ${founderName} (${handle}), a chemistry student learning to code. Aswaveby is my one-person software studio, operated by ${legalName}, a Missouri company formed in 2026.`],
    ['关于', `关于 ${legalName} 与创始人 ${founderName} · Aswaveby`, `我是 ${founderName}（${handle}），化学专业的学生，也在学写代码。Aswaveby 是我一个人的软件工作室，由 2026 年在美国密苏里州成立的 ${legalName} 运营。`]),
  contact: page('contact/', '2026-12-24',
    ['Contact', `Contact ${legalName} · Aswaveby`, `Email ${email} about Swash, Tidesnip, orders, partnerships or privacy. I usually reply within 24 hours, and within 2 business days for orders and refunds.`],
    ['联系', `联系 ${legalName} · Aswaveby`, `Swash、Tidesnip、订单、合作或隐私方面的问题，都可以发邮件到 ${email}。一般问题通常 24 小时内回复，订单和退款申请 2 个工作日内回复。`]),
  privacy: page('privacy/', '2026-12-24',
    ['Privacy Policy', 'Privacy Policy · Aswaveby, Swash and Tidesnip', `How ${legalName} handles site visits, what Swash sends for review, how Tidesnip keeps your PDFs on your device and how to clear local data.`],
    ['隐私政策', '隐私政策 · Aswaveby、Swash 与 Tidesnip', `${legalName} 怎样处理网站访问，Swash 批改时会发送哪些内容，Tidesnip 怎样把 PDF 和摘录留在本机，以及怎么清除浏览器里的数据。`]),
  terms: page('terms/', '2026-12-24',
    ['Terms of Service', 'Terms of Service · Aswaveby, Swash and Tidesnip', `The terms for using Swash and Tidesnip from ${legalName}, including review limits, paid plans, AI feedback and open-source licenses.`],
    ['使用条款', '使用条款 · Aswaveby、Swash 与 Tidesnip', `使用 Swash 和 Tidesnip 的条款，由 ${legalName} 提供，包括批改限额、付费方案、AI 建议的使用和开源许可。`]),
  refund: page('refund/', '2026-12-24',
    ['Refund Policy', 'Refund Policy · Aswaveby', `Swash Pro and the Review Pack come with a full refund within ${refundDays} days, tax included. How to ask, how long it takes and how to cancel a subscription.`],
    ['退款政策', '退款政策 · Aswaveby', `Swash Pro 和批改包付款后 ${refundDays} 天内可以全额退款，含已付税款。这里写明怎么申请、多久到账，以及怎么取消订阅。`]),
};

export const languages = { en: 'en', zh: 'zh-Hans' };

export function href(id, lang) {
  return (lang === 'zh' ? '/zh/' : '/') + pages[id].path;
}

export const routes = Object.keys(pages).flatMap(id =>
  Object.keys(languages).map(lang => ({ id, lang, path: href(id, lang), lastmod: pages[id].lastmod }))
);
