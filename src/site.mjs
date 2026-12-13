export const origin = 'https://aswaveby.com';
export const email = 'hello@aswaveby.com';
export const studio = 'https://github.com/AsWaveBy';
export const founder = 'https://github.com/Hixz12-ASW';

export const plans = {
  en: "The core of Swash will be free. If you connect your own AI model, your provider may charge you. We plan to offer two optional monthly subscriptions for hosted AI feedback, with model usage included and no setup required. Subscriptions aren't available yet.",
  zh: 'Swash 的核心功能将免费开放。使用 AI 批改时，你可以自行配置模型，服务商可能另行收费。我们计划另提供两档可选的月付订阅，由我们托管 AI 批改，包含模型用量费用，无需自行配置。目前尚未开放订阅。',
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
    availability: "Swash is in private development. It isn't available to download or try yet.",
    release: 'Swash will be released under the MIT License at public launch. The repository is private until then.',
    costQuestion: 'Will Swash cost money?',
    data: 'Drafts stay in your browser on this device. For AI feedback, you configure a model yourself. The relevant text goes to the provider you choose, which may charge for use.',
  },
  zh: {
    status: '开发中',
    description: '为中文母语者设计的英语写作练习工具',
    availability: 'Swash 仍在内部开发中，暂不提供下载或试用。',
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
    ['Home', 'Aswaveby · Makers of Swash, English writing feedback in Chinese', 'Hixz12 founded and runs Aswaveby, an independent software studio. See how Swash explains English essay edits in Chinese. Swash is in private development.'],
    ['首页', 'Aswaveby · 用中文讲解英语作文修改建议的 Swash', 'Aswaveby 是 Hixz12 创办并运营的独立软件工作室。通过一篇示例作文，看看开发中的 Swash 如何用中文讲清每处修改的原因。']),
  projects: page('projects/', '2026-12-13',
    ['Projects', 'Projects · Aswaveby', 'Explore the tools in development at Aswaveby, starting with Swash, an English writing practice tool for native Chinese speakers.'],
    ['项目', '项目一览 · Aswaveby', '查看 Aswaveby 正在开发的软件项目，了解为中文母语者设计的英语写作练习工具 Swash。']),
  swash: page('projects/swash/', '2026-12-13',
    ['Swash', 'Swash · English writing practice with feedback in Chinese · Aswaveby', 'See Swash explain an edit in Chinese, learn how drafts and AI feedback work, and check development status and licensing.'],
    ['Swash', 'Swash · 用中文讲解修改建议的英语写作练习工具 · Aswaveby', '通过真实截图了解 Swash 如何结合全文标注修改建议、用中文解释原因，以及草稿保存、模型配置、开发进度和许可。']),
  pricing: page('pricing/', '2026-12-13',
    ['Pricing', 'Pricing · Aswaveby', "Compare Swash’s free core with your own model and two planned monthly subscriptions for hosted AI feedback. Subscriptions aren't available yet."],
    ['价格', '价格 · Aswaveby', '了解 Swash 免费核心功能与两档可选月付订阅的区别。你可以自行配置模型，或等托管 AI 批改服务开放后再订阅。目前尚未开放订阅。']),
  about: page('about/', '2026-12-13',
    ['About', 'About the studio and Hixz12 · Aswaveby', 'Learn what Aswaveby makes and how a chemistry student, a piece of music and a question about English essays shaped the studio.'],
    ['关于', '关于工作室与创始人 Hixz12 · Aswaveby', '了解 Aswaveby 的方向，听创始人 Hixz12 讲述化学、音乐、海浪和英语写作练习工具 Swash 的故事。']),
  contact: page('contact/', '2026-12-13',
    ['Contact', 'Contact the studio · Aswaveby', 'Contact Aswaveby about projects, future services or privacy, and find the studio and founder on GitHub.'],
    ['联系', '联系工作室 · Aswaveby', '通过邮箱咨询项目、未来的商业服务或隐私事项，查看 Aswaveby 工作室和创始人 Hixz12 各自的 GitHub 主页。']),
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
