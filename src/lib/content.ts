import 'server-only';
import { client } from '@/lib/sanity/client';
import { urlFor } from '@/lib/sanity/image';
import { DESTINATIONS } from '@/content/data';
import type { Lang } from '@/content/types';

/** Text that always has English and may have Hindi (filled in Sanity over time). */
export type Txt = { en: string; hi?: string };

/** The string to show and the language it is actually in (for the lang attribute). */
export function txt(lang: Lang, t?: Txt | null): [string, Lang] {
  if (!t) return ['', lang];
  if (lang === 'hi' && t.hi) return [t.hi, 'hi'];
  return [t.en, 'en'];
}

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PackageDay {
  day: number;
  title: Txt;
  description: Txt;
  meals: string[];
  stay?: string;
}

export interface Pkg {
  slug: string;
  title: Txt;
  description: Txt;
  duration: Txt;
  route?: Txt;
  category: 'chardham' | 'uk' | 'hp';
  image?: Photo;
  gallery: Photo[];
  itinerary: PackageDay[];
  inclusions: Txt[];
  exclusions: Txt[];
  highlights: string[];
  guides: string[];
  price?: number;
  rating?: number;
  featured: boolean;
  seo?: { metaTitle?: string; metaDescription?: string };
  updatedAt?: string;
}

export interface Review {
  id: string;
  name: string;
  location?: string;
  rating: number;
  text: string;
  photo?: Photo;
  packageTitle?: string;
  packageCategory?: Pkg['category'];
  date?: string;
}

export interface GroupPhoto {
  id: string;
  photo: Photo;
  caption: string;
}

const REVALIDATE = { next: { revalidate: 300 } };

// Sanity may be unreachable (local builds, outages). Pages then render with what is in code.
async function safeFetch<T>(query: string, params: Record<string, unknown> = {}, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    const res = await client.fetch<T>(query, params, REVALIDATE);
    return (res ?? fallback) as T;
  } catch (err) {
    console.error('Sanity fetch failed:', (err as Error).message);
    return fallback;
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function photo(img: any, fallbackAlt: string, width = 1440): Photo | undefined {
  if (!img?.asset) return undefined;
  const dims = img.asset?.metadata?.dimensions;
  const w = dims?.width ?? width;
  const h = dims?.height ?? Math.round(width * 0.75);
  const alt = cleanAlt(img.alt) || fallbackAlt;
  return { src: urlFor(img).auto('format').url(), alt, width: w, height: h };
}

// Some uploads carry file-hash "alt" text such as "eabc fdb bb fe"; treat those as missing.
function cleanAlt(alt?: string) {
  if (!alt) return '';
  return /^[a-f0-9\s]+$/i.test(alt.trim()) ? '' : alt.trim();
}

const CHARDHAM = /dham|kedarnath|badrinath|gangotri|yamunotri/i;
const HIMACHAL = /manali|himachal|shimla|solang|kasol/i;

function category(raw: any): Pkg['category'] {
  if (raw.category === 'chardham' || raw.category === 'uk' || raw.category === 'hp') return raw.category;
  const s = `${raw.title} ${raw.description}`;
  if (CHARDHAM.test(s)) return 'chardham';
  if (HIMACHAL.test(s)) return 'hp';
  return 'uk';
}

// Which destination guides a package passes through: explicit Sanity field first,
// otherwise guides whose English name appears in the title, description or itinerary.
function guidesFor(raw: any): string[] {
  if (Array.isArray(raw.guides) && raw.guides.length) return raw.guides;
  const s = [raw.title, raw.description, ...(raw.itinerary ?? []).map((d: any) => d.title)].join(' ');
  const found = DESTINATIONS.filter((d) => new RegExp(`\\b${d.name.en}\\b`, 'i').test(s)).map((d) => d.slug);
  if (/char dham|4 dham/i.test(raw.title ?? '')) {
    for (const g of ['yamunotri', 'gangotri', 'kedarnath', 'badrinath']) if (!found.includes(g)) found.push(g);
  }
  return found;
}

// Photos narrower than this look soft on phones and laptops, so they are not shown.
const MIN_PHOTO_WIDTH = 1200;
const sharp = (p?: Photo): p is Photo => !!p && p.width >= MIN_PHOTO_WIDTH;

// Extra high-resolution photos (public/photos, credited on /photo-credits) for packages
// whose places have no destination guide.
// Add entries like [/nainital/i, ['nainital']] once the photo is in public/photos and credited.
const PLACE_PHOTOS: [RegExp, string[]][] = [];

const local = (key: string, alt: string): Photo => ({ src: `/photos/${key}.jpg`, alt, width: 1440, height: 1080 });

// A package's photos: its own sharp Sanity photos first, then photos of the places it visits.
function photosFor(raw: any, title: string, guides: string[]): Photo[] {
  const all = [photo(raw.mainImage, title), ...(raw.gallery ?? []).map((g: any) => photo(g, title))].filter((p): p is Photo => !!p);
  const own = all.filter(sharp);
  const keys = [
    ...guides.flatMap((g) => {
      const d = DESTINATIONS.find((x) => x.slug === g);
      return d ? [d.img, ...d.more] : [];
    }),
    ...PLACE_PHOTOS.filter(([re]) => re.test(title)).flatMap(([, k]) => k),
  ];
  const places = [...new Set(keys)].map((k) => local(k, title));
  const result = [...own, ...places];
  // Last resort: a package with no sharp or place photo keeps its largest own photo.
  if (!result.length && all.length) result.push([...all].sort((a, b) => b.width - a.width)[0]);
  return result.slice(0, 8);
}

const listOf = (en?: string[], hi?: string[]): Txt[] =>
  (en ?? []).map((e, i) => ({ en: e, hi: hi?.[i] || undefined }));

function toPkg(raw: any): Pkg {
  const title = raw.title as string;
  const guides = guidesFor(raw);
  const [image, ...gallery] = photosFor(raw, title, guides);
  return {
    slug: raw.slug?.current,
    title: { en: title, hi: raw.titleHi },
    description: { en: raw.description ?? '', hi: raw.descriptionHi },
    duration: { en: raw.duration ?? '', hi: raw.durationHi },
    route: raw.route ? { en: raw.route, hi: raw.routeHi } : undefined,
    category: category(raw),
    image,
    gallery,
    itinerary: (raw.itinerary ?? [])
      .map((d: any, i: number) => ({
        day: d.dayNumber ?? i + 1,
        title: { en: d.title ?? '', hi: d.titleHi },
        description: { en: d.description ?? '', hi: d.descriptionHi },
        meals: d.meals ?? [],
        stay: d.accommodation,
      }))
      .sort((a: PackageDay, b: PackageDay) => a.day - b.day),
    inclusions: listOf(raw.inclusions, raw.inclusionsHi),
    exclusions: listOf(raw.exclusions, raw.exclusionsHi),
    highlights: raw.highlights ?? [],
    guides,
    price: raw.price ?? undefined,
    rating: raw.rating ?? undefined,
    featured: !!raw.featured,
    seo: raw.seo ?? undefined,
    updatedAt: raw._updatedAt,
  };
}

const PKG_FIELDS = `
  _updatedAt, title, titleHi, slug, description, descriptionHi, duration, durationHi, route, routeHi,
  category, guides, price, rating, featured, highlights,
  mainImage{..., asset->{_id, metadata{dimensions}}},
  gallery[]{..., asset->{_id, metadata{dimensions}}},
  inclusions, inclusionsHi, exclusions, exclusionsHi,
  itinerary[]{dayNumber, title, titleHi, description, descriptionHi, meals, accommodation},
  seo`;

export async function getPackages(): Promise<Pkg[]> {
  const raw = await safeFetch<any[]>(
    `*[_type == "travelPackage" && defined(slug.current)] | order(featured desc, _createdAt asc) {${PKG_FIELDS}}`,
    {},
    []
  );
  return raw.map(toPkg);
}

export async function getPackage(slug: string): Promise<Pkg | null> {
  const raw = await safeFetch<any>(`*[_type == "travelPackage" && slug.current == $slug][0] {${PKG_FIELDS}}`, { slug }, null);
  return raw ? toPkg(raw) : null;
}

export async function getReviews(): Promise<Review[]> {
  const raw = await safeFetch<any[]>(
    `*[_type == "testimonial"] | order(featured desc, _createdAt desc) {
      _id, customerName, location, rating, testimonial, travelDate,
      customerImage{..., asset->{_id, metadata{dimensions}}},
      packageReference->{title, description, category}
    }`,
    {},
    []
  );
  return raw
    .filter((r) => r.customerName && r.testimonial)
    .map((r) => ({
      id: r._id,
      name: r.customerName,
      location: r.location,
      rating: Math.max(1, Math.min(5, Math.round(r.rating ?? 5))),
      text: r.testimonial,
      photo: photo(r.customerImage, r.customerName, 160),
      packageTitle: r.packageReference?.title,
      packageCategory: r.packageReference ? category(r.packageReference) : undefined,
      date: r.travelDate,
    }));
}

/** The team's own trip photos uploaded to the Sanity gallery ("Our groups"). */
export async function getGroupPhotos(): Promise<GroupPhoto[]> {
  const raw = await safeFetch<any[]>(
    `*[_type == "galleryImage" && (mediaType == "image" || !defined(mediaType)) && defined(image)] | order(order asc, _createdAt desc) {
      _id, title, alt, image{..., asset->{_id, metadata{dimensions}}}
    }`,
    {},
    []
  );
  return raw
    .map((g) => {
      const caption = cleanAlt(g.title) || 'Shivanksha Travels yatris';
      const p = photo({ ...g.image, alt: cleanAlt(g.alt) || caption }, caption);
      return p ? { id: g._id, photo: p, caption } : null;
    })
    .filter(Boolean) as GroupPhoto[];
}
