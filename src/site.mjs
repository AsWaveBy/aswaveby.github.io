export const origin = 'https://aswaveby.com';
export const email = 'hello@aswaveby.com';
export const studio = 'https://github.com/AsWaveBy';
export const founder = 'https://github.com/Hixz12-ASW';

export const plans = {
  en: 'We plan to make the core software free and open source, with two optional paid subscription tiers for services. Subscriptions are not open.',
  zh: '我们计划将核心软件免费开源，另设两个可选的付费服务订阅档。目前尚未开放订阅。',
};

export const swash = {
  name: 'Swash',
  page: 'swash',
  image: '/assets/swash/demo-chinese-logic.png',
  license: '/assets/swash/LICENSE.txt',
  upstream: 'https://github.com/ETOLucy/WriteMelo/tree/134c9f9d17097f165a942c59c743c38755ab4ef3',
  en: {
    status: 'In development',
    description: 'English writing practice for native Chinese speakers',
    availability: 'The source code is private. There’s no trial or download yet.',
    data: 'Drafts stay in your browser on this device. For AI feedback, you configure a model yourself. The relevant text goes to the provider you choose, which may charge for use.',
  },
  zh: {
    status: '开发中',
    description: '为中文母语者设计的英语写作练习工具',
    availability: '源码暂未公开，目前不提供试用或下载。',
    data: '草稿保存在本机浏览器里。使用 AI 批改时，你需要自行配置模型。相关文本会发送给你选择的模型服务商，服务商可能收取费用。',
  },
};
export const projects = [swash];

function page(path, en, zh) {
  return { path, en, zh };
}

export const pages = {
  home: page('',
    ['Home', 'Aswaveby · Independent software studio', 'Meet Aswaveby, the independent software studio founded by Hixz12. Explore Swash, our first project, and see how to get in touch.'],
    ['首页', 'Aswaveby · 独立软件工作室', '认识 Hixz12 创办的独立软件工作室 Aswaveby，了解首个项目 Swash 的开发进度、工作室的故事和联系方式。']),
  projects: page('projects/',
    ['Projects', 'Projects · Aswaveby', 'Explore the tools in development at Aswaveby, starting with Swash, an English writing practice tool for native Chinese speakers.'],
    ['项目', '项目一览 · Aswaveby', '查看 Aswaveby 正在开发的软件项目，了解为中文母语者设计的英语写作练习工具 Swash。']),
  swash: page('projects/swash/',
    ['Swash', 'Swash · English writing practice with feedback in Chinese · Aswaveby', 'See Swash explain an edit in Chinese, learn how drafts and AI feedback work, and check development status and licensing.'],
    ['Swash', 'Swash · 用中文讲解修改建议的英语写作练习工具 · Aswaveby', '通过真实截图了解 Swash 如何结合全文标注修改建议、用中文解释原因，以及草稿保存、模型配置、开发进度和许可。']),
  pricing: page('pricing/',
    ['Pricing', 'Pricing and subscription plans · Aswaveby', 'Read about plans for a free, open-source core and two optional paid service tiers. Pricing is undecided and subscriptions are not open.'],
    ['订阅计划', '收费与订阅计划 · Aswaveby', '了解免费开源核心和两个可选付费服务档的设想。价格和开放时间尚未确定，目前不接受订阅或购买。']),
  about: page('about/',
    ['About', 'About the studio and Hixz12 · Aswaveby', 'Learn what Aswaveby makes and how a chemistry student, a piece of music and a question about English essays shaped the studio.'],
    ['关于', '关于工作室与创始人 Hixz12 · Aswaveby', '了解 Aswaveby 的方向，听创始人 Hixz12 讲述化学、音乐、海浪和英语写作练习工具 Swash 的故事。']),
  contact: page('contact/',
    ['Contact', 'Contact the studio · Aswaveby', 'Contact Aswaveby about projects, future services or privacy, and find the studio and founder on GitHub.'],
    ['联系', '联系工作室 · Aswaveby', '通过邮箱咨询项目、未来的商业服务或隐私事项，查看 Aswaveby 工作室和创始人 Hixz12 各自的 GitHub 主页。']),
  privacy: page('privacy/',
    ['Privacy', 'Website privacy notice · Aswaveby', 'How the Aswaveby website uses local preferences, handles requests through Cloudflare and receives email inquiries.'],
    ['隐私说明', '网站隐私说明 · Aswaveby', '了解官网如何保存浏览偏好，自托管服务器和 Cloudflare 如何处理请求，以及联系邮件和外部链接涉及的信息。']),
  terms: page('terms/',
    ['Terms', 'Website terms of use · Aswaveby', 'Read the terms covering this website, project screenshots, open-source licenses and links to other sites.'],
    ['使用条款', '网站使用条款 · Aswaveby', '了解官网的使用范围、内容和截图权利、开源许可、外部链接及当前不提供交易的说明。']),
};

export const languages = { en: 'en', zh: 'zh-Hans' };

export function href(id, lang) {
  return (lang === 'zh' ? '/zh/' : '/') + pages[id].path;
}

export const routes = Object.keys(pages).flatMap(id =>
  Object.keys(languages).map(lang => ({ id, lang, path: href(id, lang) }))
);
