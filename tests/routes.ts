// Every public page, as English path (root). Hindi is the same path under /hi.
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
export const hi = (p: string) => (p === '/' ? '/hi' : `/hi${p}`);
export const canonical = (p: string, lang: 'hi' | 'en') => SITE + (lang === 'en' ? (p === '/' ? '' : p) : hi(p));
