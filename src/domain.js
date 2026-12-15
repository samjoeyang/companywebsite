const DEFAULT_BASE = 'https://www.zhenzhidaole.com/';

export function applyOfficialDomain() {
  const host = location.hostname.toLowerCase();
  let base = null;
  if (/(^|\.)zhenzhidaole\.com$/.test(host)) base = DEFAULT_BASE;
  else if (/(^|\.)unordinary\.cn$/.test(host)) base = 'https://www.unordinary.cn/';
  if (!base) return;

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = base;

  const setMeta = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  };
  setMeta('meta[property="og:url"]', base);
  setMeta('meta[property="og:image"]', `${base}assets/img/logo.png`);

  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
    const lang = link.getAttribute('hreflang');
    link.href = base + (lang === 'zh-CN' ? '?lang=zh' : lang === 'en' ? '?lang=en' : '');
  });

  const ld = document.querySelector('script[type="application/ld+json"]');
  if (ld) ld.textContent = ld.textContent.split(DEFAULT_BASE).join(base);
}
