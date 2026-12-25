import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/config/site';
import type { Lang } from '@/content/types';
import { localePath } from '@/lib/i18n';

const clip = (t: string, n = 155) => (t.length > n ? t.slice(0, n - 3).replace(/\s+\S*$/, '') + '…' : t);

/**
 * Per-page metadata: title, description, canonical, hreflang (hi-IN, en-IN, x-default),
 * Open Graph and Twitter. `path` is the language-neutral path, e.g. "/packages/char-dham".
 */
export function pageMeta(opts: {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const { lang, path, title, description, image, noindex, absoluteTitle } = opts;
  const url = SITE_URL + localePath(lang, path);
  const hi = SITE_URL + localePath('hi', path);
  const en = SITE_URL + localePath('en', path);
  const img = image ?? `${SITE_URL}/photos/kedarnath-rain.jpg`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const desc = clip(description);
  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: {
      canonical: url,
      languages: { 'hi-IN': hi, 'en-IN': en, 'x-default': en },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description: desc,
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: lang === 'hi' ? ['en_IN'] : ['hi_IN'],
      images: [{ url: img, width: 1440, height: 1080, alt: title }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: desc, images: [img] },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large' },
  };
}

export const absUrl = (lang: Lang, path: string) => SITE_URL + localePath(lang, path);

export function breadcrumbLd(lang: Lang, items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absUrl(lang, path),
    })),
  };
}
