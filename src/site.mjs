import { pack, pro, refundDays } from './pricing.mjs';

export const origin = 'https://aswaveby.com';
export const legalName = 'ASWAVEBY LLC';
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
      src: `/assets/swash/demo-review${suffix}.gif`, still: `/assets/swash/demo-review${suffix}.png`, width: 1160, height: 884,
      phone: { src: `/assets/swash/demo-mobile${suffix}.gif`, still: `/assets/swash/demo-mobile${suffix}.png`, width: 390, height: 810 },
    },
    practice: { src: `/assets/swash/demo-practice${suffix}.gif`, still: `/assets/swash/demo-practice${suffix}.png`, width: 590, height: 570 },
    card: `/assets/home-hero-swash-${lang}.webp?v=20261215`,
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
    description: 'Feedback on your English writing that explains each edit in Chinese or English, then helps you practice it.',
  },
  zh: {
    ...swashLinks('zh'),
    status: '免费使用',
    try: '免费试用 Swash',
    sample: '试改范文',
    code: '在 GitHub 查看源码',
    description: '批改英文，用中文或英文讲清每处为什么改，再帮你隔几天复习一遍。',
  },
};
// The beta reads ?lang= once, remembers it and returns the address to /.
function tidesnipLinks(lang) {
  const en = lang === 'en';
  const version = en ? '20261215-bilingual' : '20261215';
  return {
    beta: `https://tidesnip.aswaveby.com/?lang=${lang}`,
    clip: { src: `/assets/tidesnip/demo${en ? '-en' : ''}.gif`, still: `/assets/tidesnip/workspace${en ? '-en' : ''}.png?v=${version}`, width: 1060, height: 596 },
    card: `/assets/home-hero-tidesnip-${lang}.webp?v=20261215`,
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
    status: 'Free and open source',
    try: 'Open Tidesnip',
    code: 'View source on GitHub',
    description: 'Snip from several PDFs and paste it all as one image, with sources and page numbers.',
  },
  zh: {
    ...tidesnipLinks('zh'),
    status: '免费开源',
    try: '打开 Tidesnip',
    code: '在 GitHub 查看源码',
    description: '从几份 PDF 里框选，拼成一张长图，出处和页码自动带上。',
  },
};

export const projects = [swash, tidesnip];

function page(path, lastmod, en, zh) {
  return { path, lastmod, en, zh };
}

// Update the date of a page pair only when its content changes.
export const pages = {
  home: page('', '2026-12-23',
    ['Home', 'Swash and Tidesnip · Tools for writing and reading · Aswaveby', 'Swash explains the edits to your English in Chinese or English and helps you practice them. Tidesnip snips PDFs with sources and page numbers. Try both without signing up.'],
    ['首页', 'Swash 与 Tidesnip · 写英文和读教材的学习工具 · Aswaveby', 'Swash 批改英文，用中文或英文讲清为什么改，再帮你复习。Tidesnip 摘录教材 PDF，自动带上出处和页码。不用注册就能试。']),
  projects: page('projects/', '2026-12-23',
    ['Projects', 'Projects · Swash and Tidesnip · Aswaveby', 'Two tools from Aswaveby: Swash for feedback on your English writing, and Tidesnip for snipping PDFs with sources and page numbers.'],
    ['项目', '项目 · Swash 与 Tidesnip · Aswaveby', 'Aswaveby 的两款工具：帮你改英文、讲清原因的 Swash，摘录 PDF 自动带出处和页码的 Tidesnip。']),
  swash: page('projects/swash/', '2026-12-23',
    ['Swash', 'Swash · English writing feedback that explains why · Aswaveby', 'Swash marks what to change in your English, explains why in Chinese or English, and brings the sentence back for practice after 10 minutes, 1, 3 and 7 days.'],
    ['Swash', 'Swash 英文批改 · 讲清为什么改 · Aswaveby', 'Swash 标出英文里该改的地方，用中文或英文讲清原因，再隔 10 分钟、1 天、3 天、7 天让你重新改一遍。']),
  tidesnip: page('projects/tidesnip/', '2026-12-23',
    ['Tidesnip', 'Tidesnip · Snip PDFs with sources and page numbers · Aswaveby', 'Box what you need in several PDFs and paste it into your notes as one image, each part labeled with its source and page. Free, open source, and your files stay on your computer.'],
    ['Tidesnip', 'Tidesnip 带页码的 PDF 摘录工具 · Aswaveby', '在几份 PDF 里框出要用的内容，拼成一张长图贴进笔记，每段都标着出处和页码。免费开源，文件不离开你的电脑。']),
  pricing: page('pricing/', '2026-12-23',
    ['Pricing', 'Pricing · Swash Free, Pro and Review Pack · Aswaveby', `Swash is free for one review a day. Swash Pro is ${pro.price} a month for ${pro.reviews} longer reviews, and the Review Pack is ${pack.price} once for ${pack.reviews}. Tidesnip is free and open source.`],
    ['价格', '价格 · Swash 免费版、Pro 与批改包 · Aswaveby', `Swash 每天可免费批改 1 篇。Pro 每月 ${pro.price}，含 ${pro.reviews} 次长文批改；批改包一次付 ${pack.price}，含 ${pack.reviews} 次。Tidesnip 免费开源。`]),
  about: page('about/', '2026-12-23',
    ['About', `About ${legalName} and founder ${founderName} · Aswaveby`, `Aswaveby is a one-person software studio founded by ${founderName} (${handle}) and operated by ${legalName}, a Missouri company formed in 2026.`],
    ['关于', `关于 ${legalName} 与创始人 ${founderName} · Aswaveby`, `Aswaveby 是 ${founderName}（${handle}）创办的一人软件工作室，由 2026 年在美国密苏里州成立的 ${legalName} 运营。`]),
  contact: page('contact/', '2026-12-23',
    ['Contact', `Contact ${legalName} · Aswaveby`, `Email ${email} about Swash, Tidesnip, orders and refunds, business or privacy.`],
    ['联系', `联系 ${legalName} · Aswaveby`, `有关 Swash、Tidesnip、订单与退款、商务或隐私的问题，请发邮件到 ${email}。`]),
  privacy: page('privacy/', '2026-12-23',
    ['Privacy Policy', 'Privacy Policy · Aswaveby, Swash and Tidesnip', `Learn how ${legalName} handles site visits, what Swash sends for review, how Tidesnip keeps your PDFs on your device and how to clear local data.`],
    ['隐私政策', '隐私政策 · Aswaveby、Swash 与 Tidesnip', `了解 ${legalName} 如何处理网站访问、Swash 批改时发送哪些内容、Tidesnip 怎样把 PDF 和摘录留在本机，以及如何清除浏览器里的数据。`]),
  terms: page('terms/', '2026-12-23',
    ['Terms of Service', 'Terms of Service · Aswaveby, Swash and Tidesnip', `The terms for using Swash and Tidesnip from ${legalName}, including review limits, paid plans, AI feedback and open-source licenses.`],
    ['使用条款', '使用条款 · Aswaveby、Swash 与 Tidesnip', `${legalName} 的 Swash 与 Tidesnip 使用条款，包括批改限额、付费方案、AI 建议的使用和开源许可。`]),
  refund: page('refund/', '2026-12-23',
    ['Refund Policy', 'Refund Policy · Aswaveby', `Get a full refund on Swash Pro or a Review Pack within ${refundDays} days. How to ask for one, how long it takes and how to cancel a subscription.`],
    ['退款政策', '退款政策 · Aswaveby', `Swash Pro 和批改包在 ${refundDays} 天内可全额退款。这里写明怎么申请、多久到账，以及怎么取消订阅。`]),
};

export const languages = { en: 'en', zh: 'zh-Hans' };

export function href(id, lang) {
  return (lang === 'zh' ? '/zh/' : '/') + pages[id].path;
}

export const routes = Object.keys(pages).flatMap(id =>
  Object.keys(languages).map(lang => ({ id, lang, path: href(id, lang), lastmod: pages[id].lastmod }))
);
