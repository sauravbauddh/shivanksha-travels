import type { Metadata } from 'next';
import { CtaBand, DestCard, PageHead } from '@/components/site/blocks';
import { Filter } from '@/components/site/Filter';
import { JsonLd } from '@/components/seo/JsonLd';
import { DESTINATION_CATEGORIES, DESTINATIONS } from '@/content/data';
import type { Lang } from '@/content/types';
import { pick, tr } from '@/lib/i18n';
import { absUrl, breadcrumbLd, pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/destinations'>): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({
    lang,
    path: '/destinations',
    title: tr(lang, 'चार धाम, उत्तराखंड और हिमाचल के तीर्थ स्थल', 'Char Dham, Uttarakhand and Himachal destinations'),
    description: tr(
      lang,
      'यमुनोत्री, गंगोत्री, केदारनाथ, बद्रीनाथ, तुंगनाथ, चोपता, औली, हरिद्वार, ऋषिकेश और मनाली: जाने का सही समय, कैसे पहुँचें और क्या साथ रखें।',
      'Yamunotri, Gangotri, Kedarnath, Badrinath, Tungnath, Chopta, Auli, Haridwar, Rishikesh and Manali: best time to go, how to reach and what to carry.'
    ),
  });
}

export default async function DestinationsPage({ params }: PageProps<'/[lang]/destinations'>) {
  const lang = (await params).lang as Lang;
  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={tr(lang, 'तीर्थ स्थल', 'Destinations')}
        title={tr(lang, 'देवभूमि के तीर्थ और वादियाँ', 'Shrines and valleys of Devbhoomi')}
        lead={tr(lang, 'चार धाम से लेकर चोपता, औली और मनाली तक, हर जगह के बारे में जानिए और सही समय चुनिए।', 'From the Char Dham to Chopta, Auli and Manali: learn about each place and pick the right time to go.')}
      />
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="w">
          <Filter className="dgrid" label={tr(lang, 'छाँटें', 'Filter')} chips={DESTINATION_CATEGORIES.map((c) => ({ id: c.id, label: pick(lang, c.label) }))}>
            {DESTINATIONS.map((d, i) => (
              <DestCard key={d.slug} lang={lang} d={d} priority={i < 2} filterable />
            ))}
          </Filter>
        </div>
      </section>
      <CtaBand
        lang={lang}
        title={tr(lang, 'एक से ज़्यादा जगह जाना है?', 'Want to visit more than one?')}
        text={tr(lang, 'हम आपकी पसंद की जगहों को जोड़कर एक यात्रा बना देंगे।', 'We will join the places you like into one yatra.')}
      />
      <JsonLd
        data={[
          breadcrumbLd(lang, [[tr(lang, 'होम', 'Home'), '/'], [tr(lang, 'तीर्थ स्थल', 'Destinations'), '/destinations']]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: DESTINATIONS.map((d, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(lang, `/destinations/${d.slug}`), name: pick(lang, d.name) })),
          },
        ]}
      />
    </>
  );
}
