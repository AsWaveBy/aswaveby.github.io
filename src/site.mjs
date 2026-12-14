export const origin = 'https://aswaveby.com';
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
  source: 'https://github.com/AsWaveBy/Swash',
  license: '/assets/swash/LICENSE.txt',
  upstream: 'https://github.com/ETOLucy/WriteMelo/tree/134c9f9d17097f165a942c59c743c38755ab4ef3',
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
export const projects = [swash];

function page(path, lastmod, en, zh) {
  return { path, lastmod, en, zh };
}

// Update the date of a page pair only when its content changes.
export const pages = {
  home: page('', '2026-12-14',
    ['Home', 'Aswaveby · Home of Swash, an English writing coach', 'Aswaveby is Hixz12’s one-person software studio. Try a sample essay in the free Swash beta and read the reasons for each edit in Chinese or English. No sign-up required.'],
    ['首页', 'Aswaveby · 英语写作教练 Swash', 'Aswaveby 是 Hixz12 一个人的软件工作室。Swash 免费公测中，无需注册就能试改英语范文，用中文或英文了解每条建议的理由。']),
  projects: page('projects/', '2026-12-14',
    ['Projects', 'Projects · Aswaveby', 'Explore Swash, Aswaveby’s first open-source project. Practice writing in English, read explanations in Chinese or English and save suggestions to revisit.'],
    ['项目', '项目一览 · Aswaveby', '了解 Aswaveby 的第一个开源项目 Swash。在线练习英语写作，选择中文或英文讲解，把想复习的建议收进错题本。']),
  swash: page('projects/swash/', '2026-12-14',
    ['Swash', 'Swash by Aswaveby · English writing feedback with Chinese explanations', 'Swash helps native Chinese speakers improve their English writing with feedback in Chinese or English. Try the free beta. No account required.'],
    ['Swash', 'Swash 英文作文批改工具 · 中文讲解 · Aswaveby', 'Swash 为中文母语者提供英文作文批改，支持中文或英文讲解。免费公测期间，无需账号就能试改范文或提交自己的作文，了解每处修改的理由。']),
  pricing: page('pricing/', '2026-12-14',
    ['Pricing', 'Pricing · Aswaveby', 'The Swash beta and core software are free. Learn about possible provider fees when using your own model and plans for optional hosted subscriptions.'],
    ['价格', '价格 · Aswaveby', 'Swash 在线公测和核心功能免费。了解本地版自选模型可能产生的第三方费用，以及未来可选的托管订阅计划。']),
  about: page('about/', '2026-12-14',
    ['About', 'About Aswaveby LLC · Aswaveby', 'Aswaveby LLC is a Missouri limited liability company. Find out how this one-person software studio got its name and why Hixz12 built Swash.'],
    ['关于', '关于工作室与创始人 Hixz12 · Aswaveby', '了解 Aswaveby 的方向，听创始人 Hixz12 讲述化学、音乐、海浪和英语写作练习工具 Swash 的故事。']),
  contact: page('contact/', '2026-12-13',
    ['Contact', 'Contact Aswaveby LLC · Aswaveby', 'Contact Aswaveby LLC, a Missouri limited liability company, about Swash, planned subscriptions or privacy. Find the studio and Hixz12 on GitHub.'],
    ['联系', '联系 Hixz12 · Aswaveby', '通过邮箱咨询项目、订阅计划或隐私事项，也可以查看 Aswaveby 工作室和 Hixz12 各自的 GitHub 主页。']),
  privacy: page('privacy/', '2026-12-14',
    ['Privacy', 'Privacy on this site and in the Swash beta · Aswaveby', 'Learn what Swash sends to Cloudflare for feedback and how to clear drafts, reviews and saved suggestions from this browser. See how Aswaveby handles site visits.'],
    ['隐私说明', '官网与 Swash 公测版隐私说明 · Aswaveby', '了解 Swash 批改时会向 Cloudflare 发送什么，怎样清除本机草稿、反馈和错题本，以及官网如何处理访问请求与偏好。']),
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
