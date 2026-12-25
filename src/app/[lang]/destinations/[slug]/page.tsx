import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_URL } from '@/config/site';
import { Crumbs, CtaBand, photoSrc, PkgCard } from '@/components/site/blocks';
import { Gallery } from '@/components/site/Gallery';
import { galleryLabels, localItem } from '@/components/site/gallery-items';
import { Img } from '@/components/site/Img';
import { JsonLd } from '@/components/seo/JsonLd';
import { DESTINATIONS } from '@/content/data';
import type { Lang } from '@/content/types';
import { getPackages } from '@/lib/content';
import { LANGS, pick, tr } from '@/lib/i18n';
import { absUrl, breadcrumbLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => DESTINATIONS.map((d) => ({ lang, slug: d.slug })));

const cut = (t: string) => (t.length > 155 ? t.slice(0, 152).replace(/\s+\S*$/, '') + '…' : t);

export async function generateMetadata({ params }: PageProps<'/[lang]/destinations/[slug]'>): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const d = DESTINATIONS.find((x) => x.slug === slug);
  if (!d) return {};
  const name = pick(lang, d.name);
  return pageMeta({
    lang,
    path: `/destinations/${d.slug}`,
    title: tr(lang, `${name} यात्रा: सही समय, कैसे पहुँचें, क्या साथ रखें`, `${name} travel guide: best time, how to reach, what to carry`),
    description: cut(pick(lang, d.about)),
    image: photoSrc(d.img),
  });
}

export default async function DestinationPage({ params }: PageProps<'/[lang]/destinations/[slug]'>) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const d = DESTINATIONS.find((x) => x.slug === slug);
  if (!d) notFound();
  const name = pick(lang, d.name);
  const photos = [d.img, ...d.more].map((k) => localItem(lang, k, name));
  const pk = (await getPackages()).filter((p) => p.guides.includes(d.slug));

  return (
    <>
      <section className="wide">
        <Img src={photoSrc(d.img)} alt={d.alt} fill priority sizes="100vw" />
        <div className="w">
          <Crumbs lang={lang} items={[[tr(lang, 'होम', 'Home'), '/'], [tr(lang, 'तीर्थ स्थल', 'Destinations'), '/destinations'], [name]]} />
          <h1>{name}</h1>
          <p>{pick(lang, d.sub)}</p>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <div className="blk">
            <h2>
              {tr(lang, 'परिचय', 'About')} {name}
            </h2>
            <p>{pick(lang, d.about)}</p>
          </div>
          <div className="blk">
            <h2>{tr(lang, 'यात्रा की योजना', 'Plan your visit')}</h2>
            <div className="visit">
              <div className="card">
                <h3>{tr(lang, 'सही समय', 'Best time')}</h3>
                <p>{pick(lang, d.best)}</p>
              </div>
              <div className="card">
                <h3>{tr(lang, 'कैसे पहुँचें', 'How to reach')}</h3>
                <p>{pick(lang, d.reach)}</p>
              </div>
              <div className="card">
                <h3>{tr(lang, 'क्या साथ रखें', 'What to carry')}</h3>
                <p>{pick(lang, d.carry)}</p>
              </div>
            </div>
          </div>
          <div className="blk">
            <h2>{tr(lang, 'फ़ोटो', 'Photos')}</h2>
            <Gallery items={photos} labels={galleryLabels(lang)} />
          </div>
        </div>
      </section>
      {pk.length > 0 && (
        <section className="sec soft">
          <div className="w">
            <h2 style={{ marginBottom: 28 }}>{tr(lang, 'यहाँ जाने वाली यात्राएँ', 'Packages that go here')}</h2>
            <div className="grid">
              {pk.map((p) => (
                <PkgCard key={p.slug} lang={lang} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand
        lang={lang}
        title={tr(lang, `${d.name.hi} चलना है?`, `Ready for ${d.name.en}?`)}
        text={tr(lang, 'हमें WhatsApp करें, हम तारीख़ और ठहरने की पूरी योजना बना देंगे।', 'Message us on WhatsApp and we will plan the dates and stays for you.')}
      />
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            [tr(lang, 'होम', 'Home'), '/'],
            [tr(lang, 'तीर्थ स्थल', 'Destinations'), '/destinations'],
            [name, `/destinations/${d.slug}`],
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'TouristAttraction',
            name,
            description: pick(lang, d.about),
            url: absUrl(lang, `/destinations/${d.slug}`),
            image: photos.map((x) => SITE_URL + x.src),
            inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
            isAccessibleForFree: true,
            touristType: ['Pilgrims', 'Families'],
          },
        ]}
      />
    </>
  );
}
