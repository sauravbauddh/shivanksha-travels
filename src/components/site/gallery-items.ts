import { GALLERY, PHOTO_CREDITS } from '@/content/data';
import type { Lang } from '@/content/types';
import type { GroupPhoto, Photo } from '@/lib/content';
import { pick, tr } from '@/lib/i18n';
import type { GalleryItem } from './Gallery';
import { photoSrc } from './blocks';

export const photoCredit = (lang: Lang, key: string) => {
  const c = PHOTO_CREDITS[key];
  return c ? `${c.author} · ${c.licence} · Wikimedia Commons` : tr(lang, 'शिवांक्षा ट्रेवल्स के यात्री', 'Shivanksha Travels yatris');
};

const captionOf = (lang: Lang, key: string) => {
  const g = GALLERY.find((x) => x.photo === key);
  return g ? pick(lang, g.caption) : '';
};

/** A photo bundled with the site (public/photos). */
export const localItem = (lang: Lang, key: string, caption?: string): GalleryItem => {
  const c = caption ?? captionOf(lang, key);
  return { src: photoSrc(key), alt: c, caption: c, credit: photoCredit(lang, key), cat: GALLERY.find((x) => x.photo === key)?.cat };
};

export const sanityItem = (lang: Lang, p: Photo, caption: string, cat?: string): GalleryItem => ({
  src: p.src,
  alt: p.alt || caption,
  caption,
  credit: tr(lang, 'शिवांक्षा ट्रेवल्स', 'Shivanksha Travels'),
  cat,
});

export const groupItems = (lang: Lang, photos: GroupPhoto[]) =>
  photos.map((g) => sanityItem(lang, g.photo, g.caption || tr(lang, 'हमारे यात्री', 'Our yatris'), 'groups'));

export const allGalleryItems = (lang: Lang, groups: GroupPhoto[]) => [
  ...GALLERY.map((g) => localItem(lang, g.photo, pick(lang, g.caption))),
  ...groupItems(lang, groups),
];

export const galleryLabels = (lang: Lang) => ({
  open: tr(lang, 'फ़ोटो खोलें', 'Open photo'),
  close: tr(lang, 'बंद करें', 'Close'),
  prev: tr(lang, 'पिछली फ़ोटो', 'Previous photo'),
  next: tr(lang, 'अगली फ़ोटो', 'Next photo'),
  viewer: tr(lang, 'फ़ोटो दर्शक', 'Photo viewer'),
  more: tr(lang, 'और फ़ोटो देखें', 'Load more'),
  filter: tr(lang, 'छाँटें', 'Filter'),
});
