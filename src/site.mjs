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
export const projects = [swash];

function page(path, lastmod, en, zh) {
  return { path, lastmod, en, zh };
}

// Update the date of a page pair only when its content changes.
export const pages = {
  home: page('', '2026-12-15',
    ['Home', 'Swash · English writing practice for Chinese speakers · Aswaveby', 'Try Swash free without signing up. Get feedback on your English draft, read the reasons in Chinese or English and decide which changes to make.'],
    ['首页', 'Swash 英语写作练习 · Aswaveby', 'Swash 帮助说中文的学习者练习英语写作。在原文中查看建议，选择中文或英文讲解，自己决定怎么改。在线公测免费，无需注册。']),
  projects: page('projects/', '2026-12-15',
    ['Projects', 'Projects · Swash and its open-source code · Aswaveby', 'Explore Swash, an English writing coach for Chinese speakers. Try a sample without using your daily review, or read the open-source code.'],
    ['项目', '开源项目与免费试用 · Aswaveby', '了解 Aswaveby 开发的英语写作工具 Swash，免费试改一篇不占批改额度的范文，或查看开源代码。']),
  swash: page('projects/swash/', '2026-12-15',
    ['Swash', 'Swash · English writing feedback in Chinese or English · Aswaveby', 'See how Swash marks passages in an English draft and explains each edit. Try the free beta without an account, check review limits and browse web app updates.'],
    ['Swash', 'Swash 英语作文批改与中英文讲解 · Aswaveby', '在英语作文原文里逐条查看修改建议和中英文讲解。免费公测无需注册，可试改范文、复习错题，查看批改限额和网页版更新记录。']),
  pricing: page('pricing/', '2026-12-15',
    ['Pricing', 'Swash pricing · Free beta and open-source core · Aswaveby', 'The Swash beta and open-source core are free. A model provider may charge for local use. Two optional hosted subscriptions are planned and are not on sale.'],
    ['价格', 'Swash 免费公测与订阅计划 · Aswaveby', '在线公测和开源核心免费。在本机使用自选模型可能产生服务商费用。两档含模型用量的托管月订阅仍在计划中，尚未开售。']),
  about: page('about/', '2026-12-15',
    ['About', 'About Aswaveby and its founder Hixz12', `${legalName} was formed in Missouri in 2026. Meet Hixz12, the founder who develops Swash and answers questions from learners.`],
    ['关于', '关于 Aswaveby 与创始人 Hixz12', `${legalName} 于 2026 年在美国密苏里州成立。了解创始人 Hixz12 开发和维护 Swash、为学习者提供支持的经历。`]),
  contact: page('contact/', '2026-12-15',
    ['Contact', 'Contact Aswaveby · Swash support and feedback', `Email Hixz12 at ${legalName} about Swash, pricing plans or privacy. Find Aswaveby and the founder on GitHub.`],
    ['联系', '联系 Aswaveby · Swash 支持与反馈', '向 Hixz12 反馈 Swash 使用体验，咨询订阅计划或隐私问题，也可以查看 Aswaveby 和创始人各自的 GitHub 主页。']),
  privacy: page('privacy/', '2026-12-15',
    ['Privacy', 'Privacy on this site and in the Swash beta · Aswaveby', `Learn how ${legalName} handles site visits, what Swash sends for review and how to clear drafts and saved feedback from your browser.`],
    ['隐私说明', '官网与 Swash 公测版隐私说明 · Aswaveby', `了解 ${legalName} 如何处理网站访问、Swash 批改时发送哪些内容，以及如何清除浏览器里的草稿、反馈和错题。`]),
  terms: page('terms/', '2026-12-15',
    ['Terms', 'Terms for this site and the Swash beta · Aswaveby', `Read the terms from ${legalName} for using the free Swash beta, including review limits, AI feedback and the scope of the MIT License.`],
    ['使用条款', '官网与 Swash 公测版使用条款 · Aswaveby', `查看 ${legalName} 的官网和免费公测使用条款，了解 Swash 的批改限制、如何看待 AI 建议及 MIT 许可的适用范围。`]),
};

export const languages = { en: 'en', zh: 'zh-Hans' };

export function href(id, lang) {
  return (lang === 'zh' ? '/zh/' : '/') + pages[id].path;
}

export const routes = Object.keys(pages).flatMap(id =>
  Object.keys(languages).map(lang => ({ id, lang, path: href(id, lang), lastmod: pages[id].lastmod }))
);
