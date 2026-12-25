import type { Metadata } from 'next';
import { CtaBand, PageHead, ReviewCard } from '@/components/site/blocks';
import { Gallery } from '@/components/site/Gallery';
import { galleryLabels, localItem } from '@/components/site/gallery-items';
import { GoogleReviews } from '@/components/site/GoogleReviews';
import { JsonLd } from '@/components/seo/JsonLd';
import { GALLERY } from '@/content/data';
import type { Lang } from '@/content/types';
import { getReviews } from '@/lib/content';
import { getGoogleReviews } from '@/lib/google-reviews';
import { pick, tr } from '@/lib/i18n';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/reviews'>): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({
    lang,
    path: '/reviews',
    title: tr(lang, 'यात्री अनुभव: चार धाम यात्रा की समीक्षाएँ', 'Yatri reviews: Char Dham Yatra experiences'),
    description: tr(lang, 'शिवांक्षा ट्रेवल्स के साथ चार धाम, केदारनाथ और उत्तराखंड यात्रा कर चुके परिवारों के अपने शब्द।', 'In their own words: families who travelled to the Char Dham, Kedarnath and Uttarakhand with Shivanksha Travels.'),
  });
}

// Six photos of real yatris, taken from their videos (the rest are in the gallery).
const ROAD_PHOTOS = ['yatris-kedarnath', 'yatris-selfie', 'yatris-family-van', 'yatris-tourist-van', 'yatris-big-group', 'yatris-hotel'];

export default async function ReviewsPage({ params }: PageProps<'/[lang]/reviews'>) {
  const lang = (await params).lang as Lang;
  const [reviews, google] = await Promise.all([getReviews(), getGoogleReviews(lang)]);
  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={tr(lang, 'यात्री अनुभव', 'Reviews')}
        title={tr(lang, 'यात्रियों की ज़ुबानी', 'In our yatris’ own words')}
        lead={tr(lang, 'जो परिवार हमारे साथ यात्रा कर चुके हैं, उनके अपने शब्द।', 'In the words of families who have travelled with us.')}
      />
      <section className="sec plain" style={{ paddingTop: 20 }}>
        <div className="w">
          <p className="eye">{tr(lang, 'असली यात्री, असली यात्राएँ', 'Real yatris, real yatras')}</p>
          <h2 style={{ marginBottom: 28 }}>{tr(lang, 'हमारे साथ यात्रा पर', 'On the road with us')}</h2>
          <Gallery
            items={GALLERY.filter((g) => ROAD_PHOTOS.includes(g.photo)).map((g) => localItem(lang, g.photo, pick(lang, g.caption)))}
            labels={galleryLabels(lang)}
          />
        </div>
      </section>
      {google && (
        <section className="sec plain" style={{ paddingTop: 20 }}>
          <div className="w">
            <GoogleReviews lang={lang} g={google} count={5} />
          </div>
        </section>
      )}
      <section className={google ? 'sec soft' : 'sec'} style={google ? undefined : { paddingTop: 20 }}>
        <div className="w">
          {google && (
            <>
              <p className="eye">{tr(lang, 'हमारे यात्रियों से सीधे', 'Collected from our yatris')}</p>
              <h2 style={{ marginBottom: 28 }}>{tr(lang, 'हमारे यात्रियों से', 'From our yatris')}</h2>
            </>
          )}
          {reviews.length ? (
            <div className="grid">
              {reviews.map((r) => (
                <ReviewCard key={r.id} lang={lang} r={r} />
              ))}
            </div>
          ) : (
            <p className="note">{tr(lang, 'समीक्षाएँ जल्द ही यहाँ होंगी।', 'Reviews will appear here soon.')}</p>
          )}
        </div>
      </section>
      <CtaBand
        lang={lang}
        title={tr(lang, 'आप हमारे साथ यात्रा कर चुके हैं?', 'Travelled with us?')}
        text={tr(lang, 'अपना अनुभव WhatsApp पर भेजिए, हम उसे यहाँ जोड़ेंगे।', 'Send us your experience on WhatsApp and we will add it here.')}
      />
      <JsonLd data={breadcrumbLd(lang, [[tr(lang, 'होम', 'Home'), '/'], [tr(lang, 'यात्री अनुभव', 'Reviews'), '/reviews']])} />
    </>
  );
}
