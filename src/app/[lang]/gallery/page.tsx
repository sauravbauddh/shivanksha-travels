import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/site/blocks';
import { Gallery } from '@/components/site/Gallery';
import { allGalleryItems, galleryLabels } from '@/components/site/gallery-items';
import { JsonLd } from '@/components/seo/JsonLd';
import { GALLERY_CATEGORIES } from '@/content/data';
import type { Lang } from '@/content/types';
import { getGroupPhotos } from '@/lib/content';
import { localePath, pick, tr } from '@/lib/i18n';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/gallery'>): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({
    lang,
    path: '/gallery',
    title: tr(lang, 'गैलरी: चार धाम और उत्तराखंड यात्रा की फ़ोटो', 'Gallery: Char Dham and Uttarakhand yatra photos'),
    description: tr(lang, 'केदारनाथ, बद्रीनाथ, गंगोत्री, यमुनोत्री, चोपता और औली की फ़ोटो, और शिवांक्षा ट्रेवल्स के साथ यात्रा करने वाले हमारे यात्रियों की असली तस्वीरें।', 'Photos of Kedarnath, Badrinath, Gangotri, Yamunotri, Chopta and Auli, and real photos of yatris who travelled with Shivanksha Travels.'),
  });
}

export default async function GalleryPage({ params }: PageProps<'/[lang]/gallery'>) {
  const lang = (await params).lang as Lang;
  const items = allGalleryItems(lang, await getGroupPhotos());
  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={tr(lang, 'गैलरी', 'Gallery')}
        title={tr(lang, 'यात्रा की झलकियाँ', 'Glimpses of the yatra')}
        lead={tr(lang, 'मंदिर, पहाड़ और हमारे यात्री। किसी भी फ़ोटो पर टैप करके बड़ा देखें।', 'Temples, mountains and our yatris. Tap any photo to see it large.')}
      />
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="w">
          <Gallery items={items} pageSize={12} labels={galleryLabels(lang)} filter={GALLERY_CATEGORIES.map((c) => ({ id: c.id, label: pick(lang, c.label) }))} />
          <p className="note">
            {tr(lang, 'मंदिर और पहाड़ों की कुछ फ़ोटो मुफ़्त लाइसेंस वाली हैं,', 'Some temple and mountain photos are freely licensed,')}{' '}
            <Link href={localePath(lang, '/photo-credits')}>{tr(lang, 'फ़ोटो श्रेय देखें', 'see photo credits')}</Link>.
          </p>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(lang, [[tr(lang, 'होम', 'Home'), '/'], [tr(lang, 'गैलरी', 'Gallery'), '/gallery']])} />
    </>
  );
}
