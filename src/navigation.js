import { t } from './i18n.js';

export function initNavigation() {
  const btn = document.querySelector('#menuBtn');
  const nav = document.querySelector('#nav');
  if (!btn || !nav) return;

  const syncMenuAria = () => {
    btn.setAttribute('aria-label', t(nav.classList.contains('open') ? 'menuOpenAria' : 'menuAria'));
  };

  syncMenuAria();
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    syncMenuAria();
  });

  nav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    syncMenuAria();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !nav.classList.contains('open')) return;
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    syncMenuAria();
    btn.focus();
  });

  document.addEventListener('site:langchange', syncMenuAria);
  initScrollSpy();
}

function initScrollSpy() {
  if (!('IntersectionObserver' in window)) return;
  const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const map = new Map();
  links.forEach((a) => map.set(a.getAttribute('href').slice(1), a));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = map.get(entry.target.id);
      if (!link || !entry.isIntersecting) return;
      links.forEach((a) => a.classList.remove('active'));
      link.classList.add('active');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  map.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}
