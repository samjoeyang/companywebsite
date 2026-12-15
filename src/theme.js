import { t } from './i18n.js';

const THEME_KEY = 'zzd-site-theme';
const root = document.documentElement;

export function currentTheme() {
  return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function syncMeta() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
  if (bg) meta.setAttribute('content', bg);
}

function syncButtons() {
  const btn = document.querySelector('#themeBtn');
  if (!btn) return;
  btn.setAttribute('aria-label', t('themeAria'));
  btn.setAttribute('title', t('themeTitle'));
}

export function applyTheme(theme) {
  const value = theme === 'dark' ? 'dark' : 'light';
  root.setAttribute('data-theme', value);
  try { localStorage.setItem(THEME_KEY, value); } catch (e) {}
  syncMeta();
  syncButtons();
}

export function initTheme() {
  syncMeta();
  syncButtons();
  const btn = document.querySelector('#themeBtn');
  if (btn) btn.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
  document.addEventListener('site:langchange', syncButtons);
}
