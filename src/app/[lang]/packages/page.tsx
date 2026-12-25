import type { Metadata } from 'next';
import { CtaBand, PageHead, PkgCard } from '@/components/site/blocks';
import { Filter } from '@/components/site/Filter';
import { JsonLd } from '@/components/seo/JsonLd';
import { DESTINATION_CATEGORIES } from '@/content/data';
import type { Lang } from '@/content/types';
import { getPackages } from '@/lib/content';
import { pick, tr } from '@/lib/i18n';
import { absUrl, breadcrumbLd, pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/packages'>): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({
    lang,
    path: '/packages',
    title: tr(lang, 'चार धाम, दो धाम और उत्तराखंड टूर पैकेज', 'Char Dham, Do Dham and Uttarakhand tour packages'),
    description: tr(
      lang,
      'चार धाम, दो धाम, केदारनाथ, चोपता-तुंगनाथ-औली और उत्तराखंड के टूर पैकेज, हरिद्वार से। होटल, भोजन और गाड़ी शामिल।',
      'Char Dham, Do Dham, Kedarnath, Chopta-Tungnath-Auli and Uttarakhand tour packages from Haridwar. Hotels, meals and vehicle included.'
    ),
  });
}

export default async function PackagesPage({ params }: PageProps<'/[lang]/packages'>) {
  const lang = (await params).lang as Lang;
  const packages = await getPackages();
  const cats = DESTINATION_CATEGORIES.filter((c) => c.id === 'all' || packages.some((p) => p.category === c.id));
  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={tr(lang, 'पैकेज', 'Packages')}
        title={tr(lang, 'हमारे यात्रा पैकेज', 'Our yatra packages')}
        lead={tr(lang, 'हर पैकेज में होटल, भोजन और गाड़ी शामिल। अपनी यात्रा चुनें, बाकी हम सँभाल लेंगे।', 'Every package includes hotels, meals and the vehicle. Pick your yatra and we take care of the rest.')}
      />
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="w">
          {packages.length === 0 ? (
            <p className="note">{tr(lang, 'पैकेज जल्द ही यहाँ होंगे। अभी WhatsApp पर पूछें।', 'Packages will be listed here soon. Ask us on WhatsApp for now.')}</p>
          ) : (
            <Filter className="grid" label={tr(lang, 'छाँटें', 'Filter')} chips={cats.map((c) => ({ id: c.id, label: pick(lang, c.label) }))}>
              {packages.map((p) => (
                <PkgCard key={p.slug} lang={lang} p={p} headingLevel={2} filterable />
              ))}
            </Filter>
          )}
        </div>
      </section>
      <CtaBand
        lang={lang}
        title={tr(lang, 'कौन सी यात्रा चुनें, तय नहीं कर पा रहे?', 'Not sure which yatra?')}
        text={tr(lang, 'हमें बताइए कितने लोग हैं और कब जाना है, हम सही पैकेज बताएँगे।', 'Tell us how many people and when, and we will suggest the right package.')}
      />
      <JsonLd
        data={[
          breadcrumbLd(lang, [[tr(lang, 'होम', 'Home'), '/'], [tr(lang, 'पैकेज', 'Packages'), '/packages']]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: packages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(lang, `/packages/${p.slug}`), name: p.title.en })),
          },
        ]}
      />
    </>
  );
}
