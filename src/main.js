import {
  createIcons, ArrowRight, ArrowUpRight, BookOpen, Box, Building2, CircleCheck,
  Clapperboard, Cloud, Code2, CreditCard, Database, ExternalLink, FileText,
  Globe2, Info, LayoutGrid, LockKeyhole, Menu, MessageSquare, Monitor, Moon,
  PenLine, Scale, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Sun, Table2
} from 'lucide';

import { applyLanguage, detectLang, initLanguageToggle } from './i18n.js';
import { initTheme } from './theme.js';
import { applyOfficialDomain } from './domain.js';
import { initNavigation } from './navigation.js';
import { initAnalytics } from './analytics.js';

applyLanguage(detectLang());
applyOfficialDomain();
initTheme();
initLanguageToggle();
initNavigation();
initAnalytics();
createIcons({
  icons: {
    ArrowRight, ArrowUpRight, BookOpen, Box, Building2, CircleCheck,
    Clapperboard, Cloud, Code2, CreditCard, Database, ExternalLink, FileText,
    Globe2, Info, LayoutGrid, LockKeyhole, Menu, MessageSquare, Monitor, Moon,
    PenLine, Scale, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Sun, Table2
  }
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
