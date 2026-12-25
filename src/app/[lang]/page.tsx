import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT, TEL_HREF, WA_HREF } from '@/config/site';
import { DestCard, photoSrc, PkgCard, ReviewCard } from '@/components/site/blocks';
import { Gallery } from '@/components/site/Gallery';
import { galleryLabels, localItem } from '@/components/site/gallery-items';
import { GoogleReviews } from '@/components/site/GoogleReviews';
import { CallIcon, Ridge, TickIcon, WaIcon } from '@/components/site/icons';
import { Img } from '@/components/site/Img';
import { JsonLd } from '@/components/seo/JsonLd';
import { DESTINATIONS, GALLERY, WHY_US } from '@/content/data';
import type { Lang } from '@/content/types';
import { getPackages, getReviews } from '@/lib/content';
import { getGoogleReviews } from '@/lib/google-reviews';
import { localePath, pick, tr } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({
    lang,
    path: '/',
    absoluteTitle: true,
    title: tr(lang, 'चार धाम यात्रा और उत्तराखंड टूर पैकेज | शिवांक्षा ट्रेवल्स, देहरादून', 'Char Dham Yatra and Uttarakhand tour packages | Shivanksha Travels, Dehradun'),
    description: tr(
      lang,
      'परिवारों और समूहों के लिए चार धाम, दो धाम, केदारनाथ और उत्तराखंड यात्रा। होटल, भोजन और गाड़ी शामिल, हरिद्वार से पिकअप। देहरादून की अपनी टीम।',
      'Char Dham, Do Dham, Kedarnath and Uttarakhand yatras for families and groups. Hotels, meals and vehicle included, pickup from Haridwar. Our own team in Dehradun.'
    ),
  });
}

const I = { stroke: '#083D3A', w: 34 };
const TrustIcon = ({ d }: { d: string }) => (
  <svg aria-hidden width={I.w} height={I.w} viewBox="0 0 24 24" fill="none" stroke={I.stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const TRUST = [
  { d: 'M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zM8.5 12l2.5 2.5 4.5-5', t: ['भारत सरकार से मान्यता प्राप्त', 'Govt. of India approved'], s: ['पंजीकृत टूर ऑपरेटर', 'Registered tour operator'] },
  { d: 'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5', t: ['देहरादून में अपना ऑफ़िस', 'Our own office in Dehradun'], s: ['शांति मार्ग, हरिपुर कलां', 'Shanti Marg, Haripur Kalan'] },
  { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM14 2v6h6M8 13h8M8 17h5', t: ['GST पंजीकृत', 'GST registered'], s: [`GSTIN ${CONTACT.gstin}`, `GSTIN ${CONTACT.gstin}`] },
  { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8', t: ['शुरू से अंत तक एक ही टीम', 'One team, pickup to drop'], s: ['कोई बिचौलिया नहीं', 'No middlemen'] },
];
const STEPS = [
  ['एक WhatsApp या कॉल', 'One WhatsApp or call', 'आप बताइए कितने लोग, कब और कौन से धाम। हम आपको पूरी योजना भेजते हैं।', 'Tell us how many people, when, and which Dhams. We send you the full plan.'],
  ['होटल और गाड़ी पहले से बुक', 'Hotels and vehicle booked ahead', 'निकलने से पहले आपको होटल, ड्राइवर का नाम और नंबर मिल जाता है।', 'Before you leave, you get the hotel list and your driver’s name and number.'],
  ['हरिद्वार से पिकअप', 'Pickup from Haridwar', 'स्टेशन या होटल से आपकी अपनी गाड़ी, पहाड़ों का अनुभवी ड्राइवर।', 'Your own vehicle from the station or hotel, with an experienced hill driver.'],
  ['दर्शन, बेफ़िक्र', 'Darshan, without worry', 'रास्ते भर हमारी देहरादून टीम फ़ोन पर। आप बस दर्शन पर ध्यान दें।', 'Our Dehradun team is on the phone all the way. You keep your mind on darshan.'],
];

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = (await params).lang as Lang;
  const [packages, reviews, google] = await Promise.all([getPackages(), getReviews(), getGoogleReviews(lang)]);
  const t = (x: string[]) => tr(lang, x[0], x[1]);

  return (
    <>
      <section className="dark hero">
        <div className="w">
          <div>
            <span className="pill">{tr(lang, 'चार धाम · उत्तराखंड · हिमाचल', 'Char Dham · Uttarakhand · Himachal')}</span>
            <h1>
              {tr(lang, 'देवभूमि की यात्रा, ', 'Your Devbhoomi yatra, ')}
              <em>{tr(lang, 'पूरे भरोसे के साथ।', 'in hands you can trust.')}</em>
            </h1>
            <p className="lead">
              {tr(
                lang,
                'परिवारों और समूहों के लिए चार धाम और उत्तराखंड की यात्राएँ। ठहरना, खाना और सफ़र, सब हरिद्वार और देहरादून की हमारी अपनी टीम सँभालती है।',
                'Char Dham and Uttarakhand yatras for families and groups. Stay, food and travel are handled by our own team, from Haridwar and Dehradun.'
              )}
            </p>
            <div className="ctas">
              <a className="btn b-wa" href={WA_HREF}>
                <WaIcon />
                {tr(lang, 'WhatsApp पर बात करें', 'Chat on WhatsApp')}
              </a>
              <a className="btn b-line" href={TEL_HREF}>
                <CallIcon />
                {tr(lang, 'कॉल करें', 'Call')} {CONTACT.phoneDisplay}
              </a>
            </div>
            <ul className="ticks">
              <li>
                <TickIcon />
                {tr(lang, 'होटल, भोजन, गाड़ी शामिल', 'Hotels, meals, vehicle included')}
              </li>
              <li>
                <TickIcon />
                {tr(lang, 'देहरादून की स्थानीय टीम', 'Local team in Dehradun')}
              </li>
              <li>
                <TickIcon />
                {tr(lang, 'हरिद्वार से पिकअप', 'Pickup from Haridwar')}
              </li>
            </ul>
          </div>
          <div className="arch">
            <Img src={photoSrc('kedarnath-rain')} alt={tr(lang, 'बादलों के बीच केदारनाथ मंदिर', 'Kedarnath temple among clouds and snow peaks')} fill priority sizes="(max-width: 960px) 90vw, 520px" />
          </div>
        </div>
        <Ridge color="var(--gold)" />
      </section>

      <section className="trust" aria-label={tr(lang, 'भरोसे के कारण', 'Why you can trust us')}>
        <div className="w">
          <ul>
            {TRUST.map((x) => (
              <li key={x.d}>
                <TrustIcon d={x.d} />
                <span>
                  {t(x.t)}
                  <small>{t(x.s)}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <p className="eye">{tr(lang, 'यात्री हमें क्यों चुनते हैं', 'Why yatris choose us')}</p>
          <h2 style={{ marginBottom: 32 }}>{tr(lang, 'आप बस आस्था लाइए, बाकी हम पर छोड़िए', 'Bring your faith, leave the rest to us')}</h2>
          <div className="grid">
            {WHY_US.map((w) => (
              <div className="card why" key={w.icon}>
                <div className="ic">
                  <svg aria-hidden width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B324" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d={w.icon} />
                  </svg>
                </div>
                <h3>{pick(lang, w.title)}</h3>
                <p>{pick(lang, w.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="w">
          <div className="rowh">
            <div>
              <p className="eye">{tr(lang, 'तीर्थ स्थल', 'Destinations')}</p>
              <h2>{tr(lang, 'कहाँ चलना है?', 'Where would you like to go?')}</h2>
            </div>
            <Link className="more" href={localePath(lang, '/destinations')}>
              {tr(lang, 'सभी तीर्थ स्थल →', 'All destinations →')}
            </Link>
          </div>
          <div className="dgrid">
            {DESTINATIONS.slice(0, 4).map((d) => (
              <DestCard key={d.slug} lang={lang} d={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="w">
          <div className="rowh">
            <div>
              <p className="eye">{tr(lang, 'हमारे यात्री', 'Our yatris')}</p>
              <h2>{tr(lang, 'यात्रियों की ज़ुबानी', 'In our yatris’ own words')}</h2>
            </div>
            <Link className="more" href={localePath(lang, '/reviews')} style={{ color: 'var(--mari)' }}>
              {tr(lang, 'सभी अनुभव →', 'All reviews →')}
            </Link>
          </div>
          <div className="real">
            <figure>
              <Img src={photoSrc('group-banner')} alt={tr(lang, 'शिवांक्षा ट्रेवल्स के बैनर के साथ हमारे यात्री', 'Our yatris holding the Shivanksha Travels banner')} width={960} height={720} sizes="(max-width: 960px) 100vw, 560px" />
              <figcaption>{tr(lang, 'हमारे यात्री, हमारी यात्रा से', 'Our yatris, on one of our yatras')}</figcaption>
            </figure>
            <div>
              <span className="badge">{tr(lang, 'असली तस्वीरें, स्टॉक फ़ोटो नहीं', 'Real photos, not stock')}</span>
              <h3 style={{ font: '800 clamp(24px,3vw,32px)/1.4 var(--f-head),serif', color: 'var(--snow)' }}>
                {tr(lang, 'हर सीज़न परिवार हमारे साथ देवभूमि आते हैं', 'Families travel to Devbhoomi with us every season')}
              </h3>
              <p style={{ color: '#D9E6E3', marginTop: 12 }}>
                {tr(
                  lang,
                  'बुज़ुर्ग माता-पिता से लेकर छोटे बच्चों तक, हम हर यात्री का ध्यान अपने परिवार की तरह रखते हैं। यात्रा के बाद उनके वीडियो और बातें यहाँ हैं।',
                  'From elderly parents to small children, we look after every yatri like family. Here are their words and videos after the yatra.'
                )}
              </p>
              <Link className="btn b-line" style={{ marginTop: 20 }} href={localePath(lang, '/reviews')}>
                {tr(lang, 'सभी अनुभव पढ़ें', 'Read all reviews')}
              </Link>
            </div>
          </div>
          {google ? (
            <GoogleReviews lang={lang} g={google} count={3} />
          ) : (
            reviews.length > 0 && (
              <div className="grid">
                {reviews.slice(0, 3).map((r) => (
                  <ReviewCard key={r.id} lang={lang} r={r} />
                ))}
              </div>
            )
          )}
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <p className="eye">{tr(lang, 'आपकी यात्रा कैसे चलती है', 'How your yatra goes')}</p>
          <h2 style={{ marginBottom: 32 }}>{tr(lang, 'घर से निकलने से घर लौटने तक, हम साथ हैं', 'From leaving home to coming back, we are with you')}</h2>
          <ol className="steps">
            {STEPS.map((x) => (
              <li key={x[1]}>
                <h3>{tr(lang, x[0], x[1])}</h3>
                <p>{tr(lang, x[2], x[3])}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {packages.length > 0 && (
        <section className="sec soft">
          <div className="w">
            <div className="rowh">
              <div>
                <p className="eye">{tr(lang, 'पैकेज', 'Packages')}</p>
                <h2>{tr(lang, 'हमारे यात्रा पैकेज', 'Our yatra packages')}</h2>
              </div>
              <Link className="more" href={localePath(lang, '/packages')}>
                {tr(lang, 'सभी पैकेज →', 'All packages →')}
              </Link>
            </div>
            <div className="grid">
              {packages.slice(0, 4).map((p) => (
                <PkgCard key={p.slug} lang={lang} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec">
        <div className="w">
          <div className="rowh">
            <div>
              <p className="eye">{tr(lang, 'गैलरी', 'Gallery')}</p>
              <h2>{tr(lang, 'यात्रा की झलकियाँ', 'Glimpses of the yatra')}</h2>
            </div>
            <Link className="more" href={localePath(lang, '/gallery')}>
              {tr(lang, 'गैलरी खोलें →', 'Open gallery →')}
            </Link>
          </div>
          <Gallery items={GALLERY.slice(0, 8).map((g) => localItem(lang, g.photo, pick(lang, g.caption)))} labels={galleryLabels(lang)} />
        </div>
      </section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Shivanksha Travels', url: 'https://www.shivankshatravels.in/', inLanguage: ['hi-IN', 'en-IN'] }} />
    </>
  );
}
