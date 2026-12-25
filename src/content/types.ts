export type Lang = 'hi' | 'en';
export type Bi = { hi: string; en: string };

export interface Category {
  id: string;
  label: Bi;
}

export interface DestinationGuide {
  slug: string;
  cat: 'chardham' | 'uk' | 'hp' | string;
  img: string;
  more: string[];
  name: Bi;
  alt: string;
  sub: Bi;
  about: Bi;
  best: Bi;
  reach: Bi;
  carry: Bi;
}

export interface GalleryPhoto {
  photo: string;
  cat: string;
  caption: Bi;
}

export interface PhotoCredit {
  file: string;
  licence: string;
  author: string;
}

export interface WhyItem {
  icon: string;
  title: Bi;
  text: Bi;
}
