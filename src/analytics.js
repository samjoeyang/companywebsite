// Only official domains get analytics. Other hosts get no tracking script.
const TRACKED = [
  { pattern: /(^|\.)zhenzhidaole\.com$/i, id: 'G-HC35MP68T9' },
  { pattern: /(^|\.)unordinary\.cn$/i, id: 'G-1M261S88YR' }
];

export function initAnalytics() {
  const match = TRACKED.find((item) => item.pattern.test(location.hostname));
  if (!match) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', match.id);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(match.id)}`;
  document.head.appendChild(script);
}
