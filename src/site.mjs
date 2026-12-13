export const origin = 'https://aswaveby.com';
export const email = 'hello@aswaveby.com';
export const studio = 'https://github.com/AsWaveBy';
export const founder = 'https://github.com/Hixz12-ASW';

export const plans = {
  en: 'The core of Swash will be free. You’ll be able to connect your own AI model, though your provider may charge you for it. I also plan to offer two optional monthly subscriptions with hosted AI feedback. Model usage is included, so there’s nothing to set up.',
  zh: 'Swash 的核心功能将免费开放。使用 AI 批改时，你可以自行配置模型，服务商可能另行收费。我还计划提供两档可选的月付订阅，由我托管 AI 批改，包含模型用量费用，无需自行配置。',
};

export const swash = {
  name: 'Swash',
  page: 'swash',
  image: '/assets/swash/review.png',
  preview: '/assets/swash/suggestion.png',
  license: '/assets/swash/LICENSE.txt',
  upstream: 'https://github.com/ETOLucy/WriteMelo/tree/134c9f9d17097f165a942c59c743c38755ab4ef3',
  en: {
    status: 'In development',
    description: 'English writing practice for native Chinese speakers',
    note: 'It’s my only project so far, and I’m still building it.',
    release: 'Swash will be released under the MIT License at public launch. The repository is private until then.',
    costQuestion: 'Will Swash cost money?',
    data: 'Drafts stay in your browser on this device. For AI feedback, you configure a model yourself. The relevant text goes to the provider you choose, which may charge for use.',
  },
  zh: {
    status: '开发中',
    description: '为中文母语者设计的英语写作练习工具',
    note: '目前只有这一个项目，我还在一边学一边做。',
    release: 'Swash 正式发布时将按 MIT 许可开源。在此之前，代码仓库保持私有。',
    costQuestion: 'Swash 以后会收费吗？',
    data: '草稿保存在本机浏览器里。使用 AI 批改时，你需要自行配置模型。相关文本会发送给你选择的模型服务商，服务商可能收取费用。',
  },
};
export const projects = [swash];

function page(path, lastmod, en, zh) {
  return { path, lastmod, en, zh };
}

// Update the date of a page pair only when its content changes.
export const pages = {
  home: page('', '2026-12-13',
    ['Home', 'Aswaveby · Home of Swash, English writing feedback in Chinese', 'Aswaveby is Hixz12’s one-person software studio. See how Swash explains an edit to a sample English essay in Chinese, and find answers to common questions.'],
    ['首页', 'Aswaveby · 用中文讲解英语作文修改建议的 Swash', 'Aswaveby 是 Hixz12 一个人的软件工作室。通过一篇示例作文，看看 Swash 怎样用中文讲清修改的原因，也能找到常见问题的回答。']),
  projects: page('projects/', '2026-12-13',
    ['Projects', 'Projects · Aswaveby', 'Projects from Aswaveby. So far that’s Swash, an English writing practice tool for native Chinese speakers.'],
    ['项目', '项目一览 · Aswaveby', 'Aswaveby 的项目一览。目前只有 Swash，一款为中文母语者设计的英语写作练习工具。']),
  swash: page('projects/swash/', '2026-12-13',
    ['Swash', 'Swash · English writing practice with feedback in Chinese · Aswaveby', 'See Swash explain an edit in Chinese, learn how drafts and AI feedback work, and check development status and licensing.'],
    ['Swash', 'Swash · 用中文讲解修改建议的英语写作练习工具 · Aswaveby', '通过真实截图了解 Swash 如何结合全文标注修改建议、用中文解释原因，以及草稿保存、模型配置、开发进度和许可。']),
  pricing: page('pricing/', '2026-12-13',
    ['Pricing', 'Pricing · Aswaveby', 'How Swash will be priced: a free core that works with your own AI model, plus two planned monthly subscriptions with hosted AI feedback, priced in US dollars.'],
    ['价格', '价格 · Aswaveby', 'Swash 打算怎么收费：核心功能免费，可以自己配置模型；另外计划推出两档月付订阅，提供托管 AI 批改，以美元定价。']),
  about: page('about/', '2026-12-13',
    ['About', 'About the studio and Hixz12 · Aswaveby', 'How a chemistry student, a piece of music and a question about English essays led to Aswaveby.'],
    ['关于', '关于工作室与创始人 Hixz12 · Aswaveby', '了解 Aswaveby 的方向，听创始人 Hixz12 讲述化学、音乐、海浪和英语写作练习工具 Swash 的故事。']),
  contact: page('contact/', '2026-12-13',
    ['Contact', 'Contact Hixz12 · Aswaveby', 'Email Hixz12 about Swash, planned subscriptions or privacy, and find Aswaveby and Hixz12 on GitHub.'],
    ['联系', '联系 Hixz12 · Aswaveby', '通过邮箱咨询项目、订阅计划或隐私事项，也可以查看 Aswaveby 工作室和 Hixz12 各自的 GitHub 主页。']),
  privacy: page('privacy/', '2026-12-13',
    ['Privacy', 'Website privacy notice · Aswaveby', 'How the Aswaveby website uses local preferences, handles requests through Cloudflare and receives email inquiries.'],
    ['隐私说明', '网站隐私说明 · Aswaveby', '了解官网如何保存浏览偏好，自托管服务器和 Cloudflare 如何处理请求，以及联系邮件和外部链接涉及的信息。']),
  terms: page('terms/', '2026-12-13',
    ['Terms', 'Website terms of use · Aswaveby', 'Read the terms covering this website, project screenshots, open-source licenses and links to other sites.'],
    ['使用条款', '网站使用条款 · Aswaveby', '了解官网的使用范围、内容和截图权利、开源许可、外部链接及当前不提供交易的说明。']),
};

export const languages = { en: 'en', zh: 'zh-Hans' };

export function href(id, lang) {
  return (lang === 'zh' ? '/zh/' : '/') + pages[id].path;
}

export const routes = Object.keys(pages).flatMap(id =>
  Object.keys(languages).map(lang => ({ id, lang, path: href(id, lang), lastmod: pages[id].lastmod }))
);
