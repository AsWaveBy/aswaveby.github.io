export const origin = 'https://aswaveby.com';
export const email = 'hello@aswaveby.com';
export const studio = 'https://github.com/AsWaveBy';
export const founder = 'https://github.com/Hixz12-ASW';

export const plans = {
  en: 'I plan to offer two optional monthly subscriptions for hosted AI feedback. Both would include model usage, so you wouldn’t need to set up a model yourself.',
  zh: '我计划推出两档可选的月付订阅，由我托管 AI 批改。两档都包含模型用量费用，你不用自己配置模型。',
};

export const swash = {
  name: 'Swash',
  page: 'swash',
  beta: 'https://swash.aswaveby.com/',
  source: 'https://github.com/AsWaveBy/Swash',
  image: '/assets/swash/review.png',
  preview: '/assets/swash/suggestion.png',
  license: '/assets/swash/LICENSE.txt',
  upstream: 'https://github.com/ETOLucy/WriteMelo/tree/134c9f9d17097f165a942c59c743c38755ab4ef3',
  en: {
    status: 'Free public beta',
    try: 'Try Swash free',
    code: 'View source on GitHub',
    description: 'English writing practice for native Chinese speakers',
    note: 'I built Swash so I could see why a sentence needed work. Try it on a short essay of your own or start with the sample.',
    costQuestion: 'Is Swash free?',
  },
  zh: {
    status: '免费公测',
    try: '免费试用 Swash',
    code: '在 GitHub 查看源码',
    description: '为中文母语者设计的英语写作练习工具',
    note: '我做 Swash，是想弄明白一句话为什么要改。你可以贴一篇自己的英语短文，也可以先试试范文。',
    costQuestion: 'Swash 免费吗？',
  },
};
export const projects = [swash];

function page(path, lastmod, en, zh) {
  return { path, lastmod, en, zh };
}

// Update the date of a page pair only when its content changes.
export const pages = {
  home: page('', '2026-12-13',
    ['Home', 'Aswaveby · Home of Swash, English writing feedback in Chinese', 'Aswaveby is Hixz12’s one-person software studio. Try the free Swash beta for feedback on your English essay in Chinese or explore the source code on GitHub.'],
    ['首页', 'Aswaveby · 用中文讲解英语作文修改建议的 Swash', 'Aswaveby 是 Hixz12 一个人的软件工作室。免费试用 Swash 公测版，看看你的英语作文哪里可以改、为什么改，也可以在 GitHub 查看源码。']),
  projects: page('projects/', '2026-12-13',
    ['Projects', 'Projects · Aswaveby', 'Explore Swash, Aswaveby’s first open-source tool for native Chinese speakers practicing English writing. Try the free online beta without signing up.'],
    ['项目', '项目一览 · Aswaveby', 'Aswaveby 的第一个开源项目 Swash 帮助中文母语者练习英语写作。在线公测免费，无需注册。']),
  swash: page('projects/swash/', '2026-12-13',
    ['Swash', 'Swash · English writing practice with feedback in Chinese · Aswaveby', 'Try the free Swash beta with an English essay of up to 500 words. Read each explanation in Chinese and choose what to change. Source code available under MIT.'],
    ['Swash', 'Swash · 用中文讲解修改建议的英语写作练习工具 · Aswaveby', '免费试用 Swash 公测版，提交不超过 500 词的英语作文，看中文讲解，逐条决定怎么改。源码按 MIT 许可开放。']),
  pricing: page('pricing/', '2026-12-13',
    ['Pricing', 'Pricing · Aswaveby', 'The Swash beta and core software are free. Learn about possible provider fees when using your own model and plans for optional hosted subscriptions.'],
    ['价格', '价格 · Aswaveby', 'Swash 在线公测和核心功能免费。了解本地版自选模型可能产生的第三方费用，以及未来可选的托管订阅计划。']),
  about: page('about/', '2026-12-14',
    ['About', 'About the studio and Hixz12 · Aswaveby', 'How a chemistry student, a piece of music and a question about English essays led to Aswaveby.'],
    ['关于', '关于工作室与创始人 Hixz12 · Aswaveby', '了解 Aswaveby 的方向，听创始人 Hixz12 讲述化学、音乐、海浪和英语写作练习工具 Swash 的故事。']),
  contact: page('contact/', '2026-12-13',
    ['Contact', 'Contact Hixz12 · Aswaveby', 'Email Hixz12 about Swash, planned subscriptions or privacy, and find Aswaveby and Hixz12 on GitHub.'],
    ['联系', '联系 Hixz12 · Aswaveby', '通过邮箱咨询项目、订阅计划或隐私事项，也可以查看 Aswaveby 工作室和 Hixz12 各自的 GitHub 主页。']),
  privacy: page('privacy/', '2026-12-14',
    ['Privacy', 'Privacy on this site and in the Swash beta · Aswaveby', 'How Aswaveby handles site preferences and web requests, where Swash saves drafts, what Cloudflare receives for feedback and how to clear your browser data.'],
    ['隐私说明', '官网与 Swash 公测版隐私说明 · Aswaveby', '了解官网如何处理偏好和请求、Swash 公测版在哪里保存草稿、批改时 Cloudflare 会收到什么，以及如何清除本机数据。']),
  terms: page('terms/', '2026-12-14',
    ['Terms', 'Terms for this site and the Swash beta · Aswaveby', 'Read the Swash beta usage limits, how to assess AI feedback, and how the MIT License for Swash relates to this site’s content and branding.'],
    ['使用条款', '官网与 Swash 公测版使用条款 · Aswaveby', '了解 Swash 免费公测的用量限制、如何看待 AI 建议，以及源码的 MIT 许可与网站内容和品牌权利的区别。']),
};

export const languages = { en: 'en', zh: 'zh-Hans' };

export function href(id, lang) {
  return (lang === 'zh' ? '/zh/' : '/') + pages[id].path;
}

export const routes = Object.keys(pages).flatMap(id =>
  Object.keys(languages).map(lang => ({ id, lang, path: href(id, lang), lastmod: pages[id].lastmod }))
);
