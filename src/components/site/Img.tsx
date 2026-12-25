'use client';

import Image, { type ImageLoader, type ImageProps } from 'next/image';

// Sanity's CDN resizes and converts on its own, so Sanity photos skip the Vercel optimiser.
const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality ?? 85));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'max');
  return url.toString();
};

/** next/image for both local photos (/photos/x.jpg) and Sanity images. */
export function Img({ alt, ...props }: ImageProps) {
  const src = typeof props.src === 'string' ? props.src : '';
  const isSanity = src.startsWith('https://cdn.sanity.io/');
  return <Image quality={85} {...props} alt={alt} loader={isSanity ? sanityLoader : undefined} />;
}
