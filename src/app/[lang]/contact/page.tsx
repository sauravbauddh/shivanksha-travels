import type { Metadata } from 'next';
import { CONTACT, TEL_HREF, WA_HREF } from '@/config/site';
import { PageHead, photoSrc } from '@/components/site/blocks';
import { ContactForm } from '@/components/site/ContactForm';
import { CallIcon, WaIcon } from '@/components/site/icons';
import { Img } from '@/components/site/Img';
import { JsonLd } from '@/components/seo/JsonLd';
import type { Lang } from '@/content/types';
import { getPackages, txt } from '@/lib/content';
import { pick, tr } from '@/lib/i18n';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({
    lang,
    path: '/contact',
    title: tr(lang, 'संपर्क करें: कॉल या WhatsApp', 'Contact us: call or WhatsApp'),
    description: tr(
      lang,
      `चार धाम और उत्तराखंड यात्रा के लिए शिवांक्षा ट्रेवल्स को कॉल या WhatsApp करें: ${CONTACT.phoneDisplay}। ऑफ़िस: शांति मार्ग, हरिपुर कलां, देहरादून।`,
      `Call or WhatsApp Shivanksha Travels for Char Dham and Uttarakhand yatras: ${CONTACT.phoneDisplay}. Office: Shanti Marg, Haripur Kalan, Dehradun.`
    ),
  });
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const lang = (await params).lang as Lang;
  const options = (await getPackages()).map((p) => ({ value: p.slug, label: txt(lang, p.title)[0] }));
  const a = CONTACT.address;
  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={tr(lang, 'संपर्क', 'Contact')}
        title={tr(lang, 'आपकी यात्रा की योजना, एक संदेश में', 'Plan your yatra in one message')}
        lead={tr(lang, 'नीचे भरिए और WhatsApp खुल जाएगा, संदेश पहले से लिखा हुआ। या सीधे कॉल करें।', 'Fill this in and WhatsApp opens with the message already written. Or just call us.')}
      />
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="w cgrid">
          <ContactForm lang={lang} options={options} />
          <div className="side">
            <div className="card">
              <h2 className="fh" style={{ fontSize: 22 }}>{tr(lang, 'कॉल या WhatsApp', 'Call or WhatsApp')}</h2>
              <p style={{ font: '800 28px/1.3 var(--f-head),serif', color: 'var(--head)', margin: '8px 0' }}>{CONTACT.phoneDisplay}</p>
              <p>{pick(lang, CONTACT.hours)}</p>
              <div className="ctas" style={{ marginTop: 16 }}>
                <a className="btn b-wa" href={WA_HREF}>
                  <WaIcon />
                  WhatsApp
                </a>
                <a className="btn b-ghost" href={TEL_HREF}>
                  <CallIcon />
                  {tr(lang, 'कॉल', 'Call')}
                </a>
              </div>
            </div>
            <div className="card">
              <h2 className="fh" style={{ fontSize: 22 }}>{tr(lang, 'ऑफ़िस', 'Office')}</h2>
              <address style={{ marginTop: 8, fontStyle: 'normal' }}>
                {a.street},
                <br />
                {a.city}, {a.region} {a.postalCode}
              </address>
              <p style={{ marginTop: 8 }}>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>
            </div>
            <a className="map" href={CONTACT.mapsUrl}>
              <Img src={photoSrc('rishikesh')} alt="" fill sizes="(max-width: 960px) 100vw, 400px" />
              <span>{tr(lang, 'Google Maps पर रास्ता देखें →', 'Get directions on Google Maps →')}</span>
            </a>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(lang, [[tr(lang, 'होम', 'Home'), '/'], [tr(lang, 'संपर्क', 'Contact'), '/contact']])} />
    </>
  );
}
