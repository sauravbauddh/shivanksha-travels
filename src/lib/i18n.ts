import type { Bi, Lang } from '@/content/types';

export const LANGS: Lang[] = ['hi', 'en'];
export const DEFAULT_LANG: Lang = 'en';

export const isLang = (v: string): v is Lang => (LANGS as string[]).includes(v);

/** Pick the Hindi or English string. */
export const tr = (lang: Lang, hi: string, en: string) => (lang === 'hi' ? hi : en);
export const pick = (lang: Lang, b?: Bi | string | null) =>
  !b ? '' : typeof b === 'string' ? b : b[lang] || b.en;

/** Public URL path for a language. English lives at the root, Hindi under /hi. */
export const localePath = (lang: Lang, path = '/') => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === DEFAULT_LANG) return clean;
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
};

export const NAV: { path: string; label: Bi }[] = [
  { path: '/', label: { hi: 'होम', en: 'Home' } },
  { path: '/packages', label: { hi: 'पैकेज', en: 'Packages' } },
  { path: '/destinations', label: { hi: 'तीर्थ स्थल', en: 'Destinations' } },
  { path: '/gallery', label: { hi: 'गैलरी', en: 'Gallery' } },
  { path: '/reviews', label: { hi: 'यात्री अनुभव', en: 'Reviews' } },
  { path: '/contact', label: { hi: 'संपर्क', en: 'Contact' } },
];
