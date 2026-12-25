import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CONTACT, SHOW_PRICE, SITE_URL, TEL_HREF, waLink } from '@/config/site';
import { Crumbs, DestCard, formatPrice, packageMessage, PkgCard } from '@/components/site/blocks';
import { Gallery, type GalleryItem } from '@/components/site/Gallery';
import { galleryLabels, localItem, sanityItem } from '@/components/site/gallery-items';
import { CallIcon, NoIcon, Ridge, TickIcon, WaIcon } from '@/components/site/icons';
import { JsonLd } from '@/components/seo/JsonLd';
import { DESTINATIONS } from '@/content/data';
import type { Bi, Lang } from '@/content/types';
import { getPackage, getPackages, txt, type Txt } from '@/lib/content';
import { LANGS, pick, tr } from '@/lib/i18n';
import { absUrl, breadcrumbLd, pageMeta } from '@/lib/seo';

// Used when a package in Sanity has no inclusions or exclusions filled in yet.
const DEFAULT_INC: Bi[] = [
  { hi: 'पिकअप और ड्रॉप हरिद्वार से', en: 'Pickup and drop from Haridwar' },
  { hi: 'पूरी यात्रा के लिए अपनी गाड़ी और ड्राइवर', en: 'Your own vehicle and driver for the full yatra' },
  { hi: 'साफ़, जाँचे हुए होटल', en: 'Clean, checked hotels' },
  { hi: 'सुबह का नाश्ता और रात का खाना', en: 'Breakfast and dinner' },
  { hi: 'यात्रा में हमारी टीम का फ़ोन सहयोग', en: 'Phone support from our team all through' },
];
const DEFAULT_EXC: Bi[] = [
  { hi: 'घोड़ा, पालकी या हेलिकॉप्टर का किराया', en: 'Pony, palki or helicopter fares' },
  { hi: 'दोपहर का खाना', en: 'Lunch' },
  { hi: 'मंदिर की विशेष पूजा', en: 'Special temple pujas' },
  { hi: 'निजी ख़र्चे', en: 'Personal expenses' },
];

export const revalidate = 300;

export async function generateStaticParams() {
  const pkgs = await getPackages();
  return LANGS.flatMap((lang) => pkgs.map((p) => ({ lang, slug: p.slug })));
}
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps<'/[lang]/packages/[slug]'>): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const p = await getPackage(slug);
  if (!p) return {};
  const [title] = txt(lang, p.title);
  const [dur] = txt(lang, p.duration);
  const [desc] = txt(lang, p.description);
  return pageMeta({
    lang,
    path: `/packages/${p.slug}`,
    title: lang === 'en' && p.seo?.metaTitle ? p.seo.metaTitle : `${title}${dur ? ` (${dur})` : ''}`,
    description: (lang === 'en' && p.seo?.metaDescription) || desc,
    image: p.image?.src,
  });
}

function Line({ lang, t }: { lang: Lang; t: Txt }) {
  const [s, l] = txt(lang, t);
  return <span lang={l}>{s}</span>;
}

export default async function PackagePage({ params }: PageProps<'/[lang]/packages/[slug]'>) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const [p, all] = await Promise.all([getPackage(slug), getPackages()]);
  if (!p) notFound();

  const [title, tl] = txt(lang, p.title);
  const [route, rl] = txt(lang, p.route ?? p.duration);
  const [about, al] = txt(lang, p.description);
  const [dur, dl] = txt(lang, p.duration);
  const places = p.guides.map((g) => DESTINATIONS.find((d) => d.slug === g)).filter((d) => !!d);

  // Photos: the package's own from Sanity, topped up with the photos of the places it visits.
  const photos: GalleryItem[] = [p.image, ...p.gallery]
    .filter((x) => !!x)
    .map((ph) => sanityItem(lang, ph, title));
  for (const d of places) {
    if (photos.length >= 3) break;
    photos.push(localItem(lang, d.img, `${title}: ${pick(lang, d.name)}`));
  }
  const inc = p.inclusions.length ? p.inclusions : DEFAULT_INC;
  const exc = p.exclusions.length ? p.exclusions : DEFAULT_EXC;
  const others = all.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 3);

  return (
    <>
      <section className="dark">
        <div className="w phead" style={{ paddingBottom: 28 }}>
          <Crumbs lang={lang} items={[[tr(lang, 'होम', 'Home'), '/'], [tr(lang, 'पैकेज', 'Packages'), '/packages'], [title]]} />
          <h1 lang={tl}>{title}</h1>
          {route && <p lang={rl}>{route}</p>}
        </div>
        <Ridge />
      </section>
      <section className="sec" style={{ paddingTop: 28 }}>
        <div className="w">
          {photos.length > 0 && <Gallery items={photos.slice(0, 3)} variant="pkg" labels={galleryLabels(lang)} />}
          <div className="dt">
            <div>
              <div className="blk">
                <h2>{tr(lang, 'यात्रा के बारे में', 'About this yatra')}</h2>
                <p lang={al} style={{ whiteSpace: 'pre-line' }}>
                  {about}
                </p>
              </div>
              <div className="blk">
                <h2>{tr(lang, 'दिन-प्रतिदिन कार्यक्रम', 'Day-by-day plan')}</h2>
                {p.itinerary.length ? (
                  p.itinerary.map((d, i) => (
                    <details className="day" key={i} open={i === 0}>
                      <summary>
                        <span className="n">{d.day || i + 1}</span>
                        <span>
                          {tr(lang, 'दिन', 'Day')} {d.day || i + 1} · <Line lang={lang} t={d.title} />
                        </span>
                      </summary>
                      <p style={{ whiteSpace: 'pre-line' }}>
                        <Line lang={lang} t={d.description} />
                      </p>
                    </details>
                  ))
                ) : (
                  <div className="card" style={{ padding: 22 }}>
                    <p style={{ color: 'var(--mut)' }}>
                      {tr(lang, 'इस यात्रा का दिन-प्रतिदिन कार्यक्रम WhatsApp पर पूछें, हम तुरंत भेज देंगे।', 'Ask us on WhatsApp for the day-by-day plan of this yatra and we will send it right away.')}
                    </p>
                  </div>
                )}
              </div>
              <div className="blk">
                <h2>{tr(lang, 'क्या शामिल है', 'What is included')}</h2>
                <div className="inc">
                  <ul className="card" aria-label={tr(lang, 'शामिल', 'Included')}>
                    {inc.map((x, i) => (
                      <li key={i}>
                        <TickIcon />
                        <Line lang={lang} t={x} />
                      </li>
                    ))}
                  </ul>
                  <ul className="card" aria-label={tr(lang, 'शामिल नहीं', 'Not included')}>
                    {exc.map((x, i) => (
                      <li key={i}>
                        <NoIcon />
                        <Line lang={lang} t={x} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {places.length > 0 && (
                <div className="blk">
                  <h2>{tr(lang, 'इस यात्रा के तीर्थ स्थल', 'Places on this yatra')}</h2>
                  <div className="dgrid">
                    {places.map((d) => (
                      <DestCard key={d.slug} lang={lang} d={d} />
                    ))}
                  </div>
                </div>
              )}
            </div>
            <aside className="card aside">
              <h2 className="fh" style={{ font: '800 24px/1.45 var(--f-head),serif', color: 'var(--head)' }}>
                {tr(lang, 'इस यात्रा के बारे में पूछें', 'Ask about this yatra')}
              </h2>
              <div className="facts">
                {dur && (
                  <div>
                    <small>{tr(lang, 'अवधि', 'Duration')}</small>
                    <b lang={dl}>{dur}</b>
                  </div>
                )}
                <div>
                  <small>{tr(lang, 'शुरुआत', 'Starts from')}</small>
                  <b>{tr(lang, 'हरिद्वार', 'Haridwar')}</b>
                </div>
                <div>
                  <small>{tr(lang, 'शामिल', 'Included')}</small>
                  <b>{tr(lang, 'होटल, भोजन, गाड़ी', 'Hotel, meals, car')}</b>
                </div>
                <div>
                  <small>{tr(lang, 'किसके लिए', 'Best for')}</small>
                  <b>{tr(lang, 'परिवार, समूह', 'Families, groups')}</b>
                </div>
              </div>
              {SHOW_PRICE && p.price ? (
                <p className="price">
                  <b>{formatPrice(p.price)}</b> {tr(lang, 'प्रति व्यक्ति से शुरू', 'per person onwards')}
                </p>
              ) : null}
              <a className="btn b-wa" href={waLink(packageMessage(lang, p))}>
                <WaIcon />
                {tr(lang, 'WhatsApp पर पूछें', 'Ask on WhatsApp')}
              </a>
              <a className="btn b-ghost" href={TEL_HREF}>
                <CallIcon />
                {tr(lang, 'कॉल करें', 'Call')} {CONTACT.phoneDisplay}
              </a>
              <p style={{ fontSize: 13, color: 'var(--mut)' }}>{pick(lang, CONTACT.hours)}</p>
            </aside>
          </div>
        </div>
      </section>
      {others.length > 0 && (
        <section className="sec soft">
          <div className="w">
            <h2 style={{ marginBottom: 28 }}>{tr(lang, 'दूसरी यात्राएँ', 'Other yatras')}</h2>
            <div className="grid">
              {others.map((o) => (
                <PkgCard key={o.slug} lang={lang} p={o} />
              ))}
            </div>
          </div>
        </section>
      )}
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            [tr(lang, 'होम', 'Home'), '/'],
            [tr(lang, 'पैकेज', 'Packages'), '/packages'],
            [title, `/packages/${p.slug}`],
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'TouristTrip',
            name: title,
            description: about,
            url: absUrl(lang, `/packages/${p.slug}`),
            inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
            image: photos.map((x) => (x.src.startsWith('http') ? x.src : SITE_URL + x.src)),
            touristType: ['Families', 'Pilgrims', 'Groups'],
            provider: { '@type': 'TravelAgency', name: 'Shivanksha Travels', url: absUrl('hi', '/') },
            ...(places.length && {
              itinerary: {
                '@type': 'ItemList',
                itemListElement: places.map((d, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  item: { '@type': 'TouristAttraction', name: pick(lang, d.name), url: absUrl(lang, `/destinations/${d.slug}`) },
                })),
              },
            }),
          },
        ]}
      />
    </>
  );
}
