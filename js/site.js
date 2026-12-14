/* 不丁科技官网 — 主题 / 双语 / 导航 */
(function () {
  'use strict';

  var I18N = {
    zh: {
      skip: '跳到主要内容',
      brand: '不丁科技', brandSub: '朕知道了 · UNO Tech',
      navCapability: '核心能力', navProducts: '产品矩阵', navPlatform: '平台服务', navAbout: '关于我们',
      navCta: '产品门户',
      heroEyebrow: '2016 年成立 · 上海 · 独立产品团队',
      heroTitle: '把复杂的技术，<br>做成好用的产品。',
      heroDesc: '从企业信息化到知识产权工具，从桌面应用到 AI Skill。我们写代码，也打磨体验；做交付，更做长期可用的产品。',
      heroPrimary: '浏览产品', heroSecondary: '了解我们', heroNote: '本地优先 · 数据主权 · 长期维护',
      visualTag: '朕知道了 · 一站式产品入口',
      stat1: '公司成立', stat2: '网页应用', stat3: '桌面产品', stat4: 'AI Skill',
      statsNote: '数据来自「朕知道了」产品门户，截至 2026 年 12 月',
      capKicker: 'WHAT WE DO', capTitle: '从需求到上线，一条链路打通',
      capDesc: '十年积累的工程能力，覆盖定制开发、企业系统、微信生态与数据应用。我们既能承接项目，也能独立做产品。',
      cap1Title: '软件定制开发', cap1Desc: '需求梳理、系统设计、开发实施到部署运维；模块化报价，交付过程在线可查。',
      cap2Title: '企业信息化', cap2Desc: '以自研 UNO ECP 为基础，提供供应链、订单、会员与业务协同的一体化平台能力。',
      cap3Title: '微信生态与小程序', cap3Desc: '公众号、小程序、H5 营销场景与移动端官网；从交互设计到上线运营完整交付。',
      cap4Title: '网站与 H5', cap4Desc: 'PC 站与移动站一体化设计，重视性能、可访问性与搜索可见度，不只做「好看」。',
      cap5Title: '数据采集与分析', cap5Desc: '采集、清洗、建模与可视化，把分散数据变成可执行的业务判断。',
      cap6Title: '知识产权工具', cap6Desc: '侵权发现、取证、比对与平台投诉全链路 Skill，服务维权一线工作流。',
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
      plat1Title: '朕知道了 · 产品门户', plat1Desc: '网页应用、桌面端、AI Skill 与 API 的统一目录。',
      plat2Title: '统一认证', plat2Desc: '统一身份认证中心，一次登录访问全部产品。',
      plat3Title: '统一支付', plat3Desc: '微信支付与支付宝统一收银，权益自动开通。',
      platNote: '以上为公开服务入口；认证与支付页面用于登录和交易，不展示营销内容。',
      aboutKicker: 'ABOUT US', aboutTitle: '十年做事，用产品说话',
      aboutDesc1: '上海不丁网络科技有限公司成立于 2016 年，前身团队自 2014 年起从事互联网开发。我们是一支小而稳的工程团队，兼具项目交付与自有产品运营经验。',
      aboutDesc2: '从第一代 UNO ECP 到今天的网页应用、桌面工具与 AI Skill，我们坚持本地优先、数据主权与长期维护：工具应该服务于人，而不是制造新的依赖。',
      value1: '本地优先', value2: '长期维护', value3: '诚实交付',
      t1: '团队酝酿与筹备，完成第一代 ECP',
      t2: '上海不丁网络科技有限公司成立',
      t3: '拓展微信生态、H5 与数据服务',
      t4: '产品化转型：桌面工具 + AI Skill + 统一平台',
      ctaTitle: '从产品门户开始了解我们', ctaDesc: '产品清单、安装方式、接口文档与 Skill 入口，都在同一个地方。',
      ctaPortal: '进入产品门户', ctaApi: '接口文档',
      footerCompany: '上海不丁网络科技有限公司', footerTagline: '软件 · 产品 · 长期主义', footerPortal: '产品门户',
      metaTitle: '上海不丁网络科技有限公司 · 不丁科技 / 朕知道了',
      metaDesc: '上海不丁网络科技有限公司（不丁科技 / 朕知道了）成立于 2016 年，专注软件开发、企业信息化、知识产权工具与 AI 应用。旗下拥有 11 款网页应用、4 款桌面产品与 23 个 AI Skill，并提供统一认证 UNOAuth 与统一支付 UNOPay。',
      ogTitle: '不丁科技 · 把复杂的技术，做成好用的产品',
      ogDesc: '成立于 2016 年。软件开发、企业信息化、知识产权工具与 AI 应用；11 款网页应用、4 款桌面产品、23 个 AI Skill。'
    },
    en: {
      skip: 'Skip to main content',
      brand: 'Buding Tech', brandSub: 'ZHENZHIDAOLE · UNO Tech',
      navCapability: 'Capabilities', navProducts: 'Products', navPlatform: 'Platform', navAbout: 'About',
      navCta: 'Product hub',
      heroEyebrow: 'Founded 2016 · Shanghai · Independent product team',
      heroTitle: 'Complex engineering,<br>made genuinely useful.',
      heroDesc: 'From enterprise systems to IP tools, desktop apps to AI Skills. We write code and polish the experience — shipping products built to last.',
      heroPrimary: 'Explore products', heroSecondary: 'About us', heroNote: 'Local-first · Data sovereignty · Long-term maintenance',
      visualTag: 'Zhen Zhidao Le · One entry point for every product',
      stat1: 'Founded', stat2: 'Web apps', stat3: 'Desktop apps', stat4: 'AI Skills',
      statsNote: 'Figures from the Zhen Zhidao Le product hub, as of December 2026',
      capKicker: 'WHAT WE DO', capTitle: 'One chain, from brief to launch',
      capDesc: 'A decade of engineering across custom development, enterprise systems, WeChat ecosystems and data applications. We take on projects — and build our own products.',
      cap1Title: 'Custom software', cap1Desc: 'Discovery, system design, development, deployment and operations, with modular pricing and a traceable delivery process.',
      cap2Title: 'Enterprise systems', cap2Desc: 'Built on our own UNO ECP platform: supply chain, orders, membership and business collaboration in one place.',
      cap3Title: 'WeChat & mini programs', cap3Desc: 'Official accounts, mini programs, H5 campaigns and mobile sites — from interaction design to launch and operation.',
      cap4Title: 'Websites & H5', cap4Desc: 'Desktop and mobile designed together, with performance, accessibility and search visibility built in.',
      cap5Title: 'Data collection & analytics', cap5Desc: 'Collect, clean, model and visualise scattered data into decisions you can act on.',
      cap6Title: 'IP enforcement tools', cap6Desc: 'End-to-end Skills for infringement discovery, evidence, comparison and platform complaints.',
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
      plat1Title: 'Zhen Zhidao Le · Product hub', plat1Desc: 'A unified catalogue of web apps, desktop tools, AI Skills and APIs.',
      plat2Title: 'Unified auth', plat2Desc: 'One identity centre — sign in once to reach every product.',
      plat3Title: 'Unified payments', plat3Desc: 'WeChat Pay and Alipay checkout with automatic entitlement activation.',
      platNote: 'These are public service entry points; auth and payment pages are for sign-in and transactions, not marketing content.',
      aboutKicker: 'ABOUT US', aboutTitle: 'A decade of building, in products',
      aboutDesc1: 'Shanghai Buding Network Technology Co., Ltd. was founded in 2016; the team started building for the web in 2014. We are a small, steady engineering group with both client delivery and product operation experience.',
      aboutDesc2: 'From the first UNO ECP to today’s web apps, desktop tools and AI Skills, we stay committed to local-first design, data sovereignty and long-term maintenance: tools should serve people, not create new dependencies.',
      value1: 'Local-first', value2: 'Long-term maintenance', value3: 'Honest delivery',
      t1: 'Team formed; first-generation ECP delivered',
      t2: 'Shanghai Buding Network Technology Co., Ltd. founded',
      t3: 'Expanded into WeChat, H5 and data services',
      t4: 'Product shift: desktop tools + AI Skills + unified platform',
      ctaTitle: 'Start at the product hub', ctaDesc: 'Product list, install guides, API docs and Skill entries — all in one place.',
      ctaPortal: 'Open product hub', ctaApi: 'API docs',
      footerCompany: 'Shanghai Buding Network Technology Co., Ltd.', footerTagline: 'Software · Products · Long-term thinking', footerPortal: 'Product hub',
      metaTitle: 'Shanghai Buding Network Technology Co., Ltd. · Buding Tech',
      metaDesc: 'Founded in 2016, Shanghai Buding Network Technology builds software, enterprise systems, IP tools and AI applications: 11 web apps, 4 desktop products, 23 AI Skills, plus UNOAuth and UNOPay.',
      ogTitle: 'Buding Tech · Complex engineering, made genuinely useful',
      ogDesc: 'Founded 2016. Software, enterprise systems, IP tools and AI applications — 11 web apps, 4 desktop products, 23 AI Skills.'
    }
  };

  var langKey = 'zzd-site-lang';
  var themeKey = 'zzd-site-theme';
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };

  function detectLang() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'zh') return fromUrl;
    try {
      var saved = localStorage.getItem(langKey);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) {}
    return /^zh/i.test(navigator.language) ? 'zh' : 'en';
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.zh;
    root.lang = lang === 'en' ? 'en' : 'zh-CN';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      if (key === 'heroTitle') el.innerHTML = dict[key];
      else el.textContent = dict[key];
    });

    document.title = dict.metaTitle;
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', dict.metaDesc);
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dict.ogTitle);
    var ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.ogDesc);
    var ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', lang === 'en' ? 'en_US' : 'zh_CN');

    var btn = $('#langBtn');
    if (btn) {
      btn.innerHTML = lang === 'en' ? 'EN<span>/中</span>' : '中<span>/EN</span>';
      btn.setAttribute('aria-label', lang === 'en' ? '切换为中文' : 'Switch to English');
    }
    try { localStorage.setItem(langKey, lang); } catch (e) {}
  }

  function applyTheme(theme) {
    var dark = theme === 'dark';
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    var btn = $('#themeBtn');
    if (btn) btn.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换深浅主题');
    try { localStorage.setItem(themeKey, dark ? 'dark' : 'light'); } catch (e) {}
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(themeKey); } catch (e) {}
    if (saved !== 'dark' && saved !== 'light') {
      saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    applyTheme(saved);
  }

  function initNav() {
    var btn = $('#menuBtn');
    var nav = $('#nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
      if (window.lucide) window.lucide.createIcons();
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach(function (a) { a.style.color = ''; });
          link.style.color = 'var(--brand)';
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  function init() {
    var lang = detectLang();
    applyLang(lang);
    initTheme();
    initNav();
    if (window.lucide) window.lucide.createIcons();
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
    initScrollSpy();

    $('#langBtn').addEventListener('click', function () {
      var next = root.lang === 'en' ? 'zh' : 'en';
      applyLang(next);
    });
    $('#themeBtn').addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
