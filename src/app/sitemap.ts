import { POLICIES_CONFIRMED } from '@/content/policies';
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';
import { DESTINATIONS } from '@/content/data';
import { getPackages } from '@/lib/content';
import { localePath } from '@/lib/i18n';

const STATIC: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1, freq: 'weekly' },
  { path: '/packages', priority: 0.9, freq: 'weekly' },
  { path: '/destinations', priority: 0.8, freq: 'monthly' },
  { path: '/gallery', priority: 0.6, freq: 'monthly' },
  { path: '/reviews', priority: 0.6, freq: 'weekly' },
  { path: '/contact', priority: 0.6, freq: 'yearly' },
  // Policy pages join the sitemap once their draft text is confirmed (see content/policies.ts).
  ...(POLICIES_CONFIRMED
    ? ([
        { path: '/privacy', priority: 0.2, freq: 'yearly' },
        { path: '/terms', priority: 0.2, freq: 'yearly' },
        { path: '/refund', priority: 0.2, freq: 'yearly' },
      ] as const)
    : []),
  { path: '/photo-credits', priority: 0.1, freq: 'yearly' },
];

// Each page is listed once per language, with hreflang alternates pointing at both.
function entries(path: string, priority: number, freq: MetadataRoute.Sitemap[number]['changeFrequency'], lastModified?: string) {
  const languages = { 'hi-IN': SITE_URL + localePath('hi', path), 'en-IN': SITE_URL + localePath('en', path) };
  return (['hi', 'en'] as const).map((lang) => ({
    url: SITE_URL + localePath(lang, path),
    lastModified: lastModified ? new Date(lastModified) : undefined,
    changeFrequency: freq,
    priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const packages = await getPackages();
  return [
    ...STATIC.flatMap((s) => entries(s.path, s.priority, s.freq)),
    ...packages.flatMap((p) => entries(`/packages/${p.slug}`, 0.8, 'monthly', p.updatedAt)),
    ...DESTINATIONS.flatMap((d) => entries(`/destinations/${d.slug}`, 0.7, 'monthly')),
  ];
}
