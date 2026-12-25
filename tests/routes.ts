// Every public page, as Hindi path (root). English is the same path under /en.
// When you add a page, add it here so the checks cover it.
export const STATIC_PAGES = [
  '/',
  '/packages',
  '/destinations',
  '/gallery',
  '/reviews',
  '/contact',
  '/privacy',
  '/terms',
  '/refund',
  '/photo-credits',
  '/destinations/kedarnath',
  '/destinations/auli',
  '/destinations/manali',
];

export const SITE = 'https://www.shivankshatravels.in';
export const en = (p: string) => (p === '/' ? '/en' : `/en${p}`);
export const canonical = (p: string, lang: 'hi' | 'en') => SITE + (lang === 'hi' ? (p === '/' ? '' : p) : en(p));
