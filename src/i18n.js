const DICT = {
  zh: {
    skip: '跳到主要内容',
    brand: '不丁科技', brandSub: 'UNO Tech · 软件与产品',
    navCapability: '核心能力', navProducts: '产品矩阵', navPlatform: '平台服务', navAbout: '关于我们',
    navCta: '产品门户',
    heroEyebrow: '2016 年成立 · 上海 · 独立产品团队',
    heroTitle: '把复杂的技术，<br>做成好用的产品。',
    heroDesc: '从企业信息化到知识产权工具，从桌面应用到 AI Skill。我们写代码，也打磨体验；做交付，更做长期可用的产品。',
    heroPrimary: '浏览产品', heroSecondary: '了解我们', heroNote: '本地优先 · 数据主权 · 长期维护',
    visualTag: '不丁科技 · 一站式产品入口',
    stat1: '公司成立', stat2: '网页应用', stat3: '桌面产品', stat4: 'AI Skill',
    statsNote: '数据来自不丁科技产品门户，截至 2026 年 12 月',
    capKicker: 'WHY CHOOSE US', capTitle: '从代码交付，到 AI 落地',
    capDesc: '十年工程积累，覆盖定制开发、企业系统、微信生态、数据智能与知识产权场景。我们把大模型与真实业务连在一起，让技术成为增长引擎。',
    cap1Title: 'AI 原生软件定制', cap1Desc: '从需求到上线全链路交付，把大模型、智能体与业务系统真正打通，让每一次投入都有产出。',
    cap2Title: '企业信息化与智能协同', cap2Desc: '以自研 UNO ECP 为底座，融合 AI 辅助决策，让供应链、订单与会员协作更高效。',
    cap3Title: '微信生态与智能小程序', cap3Desc: '公众号、小程序、H5 营销场景接入 AI 客服与内容生成，让增长更聪明、转化更顺畅。',
    cap4Title: '品牌网站与 H5 体验', cap4Desc: '设计、开发、SEO/GEO 一体化；同时面向搜索与 AI 问答优化，让品牌更容易被看见。',
    cap5Title: '数据智能与洞察', cap5Desc: '采集、清洗、建模与可视化，结合 AI 分析，把分散数据变成可立即执行的业务判断。',
    cap6Title: '知识产权智能维权', cap6Desc: '侵权发现、取证、比对与平台投诉全链路 AI Skill，为维权一线提速、为成果加码。',
    prodKicker: 'PRODUCTS', prodTitle: '自研产品矩阵',
    prodDesc: '桌面端强调本地优先，网页端打开即用。所有入口均可在产品门户统一找到。',
    prodAll: '查看全部产品',
    prodDesktop: '桌面应用', prodDesktopNote: '本地优先 · 离线可用',
    prodWeb: '网页应用', prodWebNote: '打开浏览器即可使用',
    pSwitch: 'macOS 菜单栏快捷开关与系统资源释放工具。',
    pUnobox: '跨平台私有即时通讯，9 种 AI 模型与端到端加密。',
    pEditor: 'Markdown 排版主题编辑器，一键复制到公众号。',
    pPdf: '本地 PDF 工作台：合并、签章、水印与离线 OCR。',
    wLegal: '司法资源工具', wLegalDesc: '律师、律所、公证、司法鉴定等机构查询与测算。',
    wReader: '电子书阅读器', wReaderDesc: '多格式在线阅读，阅读设置随心调整。',
    wExcel: 'Excel 处理工具', wExcelDesc: '在线读取、处理与转换表格数据。',
    wPlayer: '视频播放器', wPlayerDesc: '网页端播放器，覆盖常用播放控制。',
    tagMac: 'macOS', tagCross: 'Win / Mac / Linux', tagLive: '已上线',
    platKicker: 'PLATFORM', platTitle: '一个入口，一套账号，一次支付',
    platDesc: '产品门户、统一认证与统一支付构成统一底座，让不同产品共享同一套用户体验。',
    plat1Title: '不丁科技 · 产品门户', plat1Desc: '网页应用、桌面端、AI Skill 与 API 的统一目录。',
    plat2Title: '统一认证', plat2Desc: '统一身份认证中心，一次登录访问全部产品。',
    plat3Title: '统一支付', plat3Desc: '微信支付与支付宝统一收银，权益自动开通。',
    platNote: '以上为公开服务入口；认证与支付页面用于登录和交易，不展示营销内容。',
    aboutKicker: 'OUR JOURNEY', aboutTitle: '十年，从一行代码到 AI 时代',
    aboutDesc1: '2014 年，一群人相信技术能改变工作方式；2016 年，上海不丁网络科技有限公司成立。十年间，我们把想法写成代码，把代码做成产品，也把产品交到客户手中。',
    aboutDesc2: '今天，我们站在 AI 大模型的新起点：让工具更聪明、让数据更可用、让每一次交付都经得起时间检验。长期主义不是口号，是我们做事的方式。',
    value1: '本地优先', value2: '长期主义', value3: 'AI 原生',
    t1: '起点｜相信技术能改变工作方式，第一代 ECP 从想法变成产品',
    t2: '出发｜上海不丁网络科技有限公司成立，把技术理想变成长期事业',
    t3: '生长｜从企业系统走向微信生态、H5 与数据智能，边界不断打开',
    t4: '此刻｜拥抱 AI 大模型时代，让工具更聪明，让交付更值得信赖',
    ctaTitle: '从产品门户开始了解我们', ctaDesc: '产品清单、安装方式、接口文档与 Skill 入口，都在同一个地方。',
    ctaPortal: '进入产品门户', ctaApi: '接口文档',
    footerCompany: '上海不丁网络科技有限公司', footerTagline: '软件 · 产品 · 长期主义', footerPortal: '产品门户',
    metaTitle: '上海不丁网络科技有限公司 · 不丁科技（UNO Tech）',
    metaDesc: '上海不丁网络科技有限公司（不丁科技）成立于 2016 年，专注软件开发、企业信息化、知识产权工具与 AI 应用。旗下拥有 11 款网页应用、4 款桌面产品与 23 个 AI Skill，并提供统一认证 UNOAuth 与统一支付 UNOPay。',
    ogTitle: '不丁科技 · 把复杂的技术，做成好用的产品',
    ogDesc: '成立于 2016 年。软件开发、企业信息化、知识产权工具与 AI 应用；11 款网页应用、4 款桌面产品、23 个 AI Skill。',
    brandAria: '不丁科技首页', navAria: '主导航', footerNavAria: '页脚导航', statsAria: '公司数据',
    logoAlt: '不丁科技 Logo',
    langAria: '切换为中文', langTitle: '中文 / English',
    themeAria: '切换深浅主题', themeTitle: '切换深浅主题',
    menuAria: '打开菜单', menuOpenAria: '关闭菜单'
  },
  en: {
    skip: 'Skip to main content',
    brand: 'Buding Tech', brandSub: 'UNO Tech · Software & Products',
    navCapability: 'Capabilities', navProducts: 'Products', navPlatform: 'Platform', navAbout: 'About',
    navCta: 'Product hub',
    heroEyebrow: 'Founded 2016 · Shanghai · Independent product team',
    heroTitle: 'Complex engineering,<br>made genuinely useful.',
    heroDesc: 'From enterprise systems to IP tools, desktop apps to AI Skills. We write code and polish the experience — shipping products built to last.',
    heroPrimary: 'Explore products', heroSecondary: 'About us', heroNote: 'Local-first · Data sovereignty · Long-term maintenance',
    visualTag: 'Buding Tech · One entry point for every product',
    stat1: 'Founded', stat2: 'Web apps', stat3: 'Desktop apps', stat4: 'AI Skills',
    statsNote: 'Figures from the Buding Tech product hub, as of December 2026',
    capKicker: 'WHY CHOOSE US', capTitle: 'From shipping code to shipping intelligence',
    capDesc: 'A decade of engineering across custom development, enterprise systems, WeChat ecosystems, data intelligence and IP scenarios. We connect large models to real business — turning technology into a growth engine.',
    cap1Title: 'AI-native custom software', cap1Desc: 'Full-cycle delivery from discovery to launch, connecting LLMs, agents and business systems so every investment produces value.',
    cap2Title: 'Enterprise systems, intelligently connected', cap2Desc: 'Built on our UNO ECP platform with AI-assisted decisions — making supply chain, orders and membership collaboration faster.',
    cap3Title: 'WeChat & intelligent mini programs', cap3Desc: 'Official accounts, mini programs and H5 campaigns with AI support and content generation — smarter growth, smoother conversion.',
    cap4Title: 'Brand sites & H5 experiences', cap4Desc: 'Design, development and SEO/GEO in one: optimised for both search and AI answers, so your brand is easier to find.',
    cap5Title: 'Data intelligence & insight', cap5Desc: 'Collect, clean, model and visualise data, then apply AI analysis to turn scattered signals into decisions you can act on now.',
    cap6Title: 'AI-powered IP enforcement', cap6Desc: 'End-to-end AI Skills for infringement discovery, evidence, comparison and platform complaints — faster workflows, stronger outcomes.',
    prodKicker: 'PRODUCTS', prodTitle: 'Our product portfolio',
    prodDesc: 'Desktop tools are local-first; web apps open in a browser. Every entry point is listed in the product hub.',
    prodAll: 'View all products',
    prodDesktop: 'Desktop apps', prodDesktopNote: 'Local-first · Works offline',
    prodWeb: 'Web apps', prodWebNote: 'Open in any browser',
    pSwitch: 'macOS menu-bar switches and system resource release.',
    pUnobox: 'Cross-platform private messaging with 9 AI models and end-to-end encryption.',
    pEditor: 'Markdown theme editor with one-click publishing to WeChat.',
    pPdf: 'Local PDF workbench: merge, sign, watermark and offline OCR.',
    wLegal: 'Legal resource tools', wLegalDesc: 'Lookups and calculators for law firms, notaries and forensic institutions.',
    wReader: 'eBook reader', wReaderDesc: 'Multi-format online reading with flexible reading settings.',
    wExcel: 'Excel processor', wExcelDesc: 'Read, process and convert spreadsheet data online.',
    wPlayer: 'Video player', wPlayerDesc: 'Browser player covering the everyday playback controls.',
    tagMac: 'macOS', tagCross: 'Win / Mac / Linux', tagLive: 'Live',
    platKicker: 'PLATFORM', platTitle: 'One hub, one account, one checkout',
    platDesc: 'The product hub, unified authentication and unified payments form a shared foundation across every product.',
    plat1Title: 'Buding Tech · Product hub', plat1Desc: 'A unified catalogue of web apps, desktop tools, AI Skills and APIs.',
    plat2Title: 'Unified auth', plat2Desc: 'One identity centre — sign in once to reach every product.',
    plat3Title: 'Unified payments', plat3Desc: 'WeChat Pay and Alipay checkout with automatic entitlement activation.',
    platNote: 'These are public service entry points; auth and payment pages are for sign-in and transactions, not marketing content.',
    aboutKicker: 'OUR JOURNEY', aboutTitle: 'A decade: from one line of code to the AI era',
    aboutDesc1: 'In 2014, a small team believed technology could change how people work. In 2016, Shanghai Buding Network Technology Co., Ltd. was founded. Over ten years we turned ideas into code, code into products, and products into real customer outcomes.',
    aboutDesc2: 'Today we stand at a new starting point — the age of large models. Smarter tools, more usable data, and delivery that stands the test of time. Long-term thinking is not a slogan here; it is how we work.',
    value1: 'Local-first', value2: 'Long-term thinking', value3: 'AI-native',
    t1: 'The beginning | A belief that technology changes how we work — the first ECP went from idea to product',
    t2: 'Takeoff | Shanghai Buding Network Technology founded: turning a technical ideal into a lasting venture',
    t3: 'Expansion | From enterprise systems to WeChat, H5 and data intelligence — widening the frontier',
    t4: 'Now | Embracing the AI era: smarter tools, more trustworthy delivery',
    ctaTitle: 'Start at the product hub', ctaDesc: 'Product list, install guides, API docs and Skill entries — all in one place.',
    ctaPortal: 'Open product hub', ctaApi: 'API docs',
    footerCompany: 'Shanghai Buding Network Technology Co., Ltd.', footerTagline: 'Software · Products · Long-term thinking', footerPortal: 'Product hub',
    metaTitle: 'Shanghai Buding Network Technology Co., Ltd. · Buding Tech',
    metaDesc: 'Founded in 2016, Shanghai Buding Network Technology builds software, enterprise systems, IP tools and AI applications: 11 web apps, 4 desktop products, 23 AI Skills, plus UNOAuth and UNOPay.',
    ogTitle: 'Buding Tech · Complex engineering, made genuinely useful',
    ogDesc: 'Founded 2016. Software, enterprise systems, IP tools and AI applications — 11 web apps, 4 desktop products, 23 AI Skills.',
    brandAria: 'Buding Tech home', navAria: 'Main navigation', footerNavAria: 'Footer navigation', statsAria: 'Company figures',
    logoAlt: 'Buding Tech logo',
    langAria: 'Switch to Chinese', langTitle: '中文 / English',
    themeAria: 'Toggle light and dark theme', themeTitle: 'Toggle light and dark theme',
    menuAria: 'Open menu', menuOpenAria: 'Close menu'
  }
};

const LANG_KEY = 'zzd-site-lang';
let currentLang = 'zh';

export function getLang() {
  return currentLang;
}

export function t(key) {
  return (DICT[currentLang] || DICT.zh)[key] || '';
}

export function detectLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'en' || fromUrl === 'zh') return fromUrl;
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
  } catch (e) {}
  return /^zh/i.test(navigator.language) ? 'zh' : 'en';
}

export function applyLanguage(lang) {
  currentLang = DICT[lang] ? lang : 'zh';
  const dict = DICT[currentLang];
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    if (key === 'heroTitle') el.innerHTML = dict[key];
    else el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-aria-label')];
    if (value) el.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-title')];
    if (value) el.setAttribute('title', value);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-alt')];
    if (value) el.setAttribute('alt', value);
  });

  document.title = dict.metaTitle;
  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };
  setMeta('meta[name="description"]', 'content', dict.metaDesc);
  setMeta('meta[property="og:title"]', 'content', dict.ogTitle);
  setMeta('meta[property="og:description"]', 'content', dict.ogDesc);
  setMeta('meta[property="og:locale"]', 'content', currentLang === 'en' ? 'en_US' : 'zh_CN');
  setMeta('meta[name="twitter:title"]', 'content', dict.ogTitle);
  setMeta('meta[name="twitter:description"]', 'content', dict.ogDesc);

  const btn = document.querySelector('#langBtn');
  if (btn) {
    btn.innerHTML = currentLang === 'en' ? 'EN<span>/中</span>' : '中<span>/EN</span>';
  }

  try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
  document.dispatchEvent(new CustomEvent('site:langchange', { detail: { lang: currentLang } }));
}

export function initLanguageToggle() {
  const btn = document.querySelector('#langBtn');
  if (!btn) return;
  btn.addEventListener('click', () => applyLanguage(getLang() === 'en' ? 'zh' : 'en'));
}
