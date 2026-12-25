import Link from 'next/link';
import { headers } from 'next/headers';
import { WA_HREF } from '@/config/site';
import { Ridge, WaIcon } from '@/components/site/icons';

// not-found gets no params, so the proxy passes the language in the x-lang header.
export default async function NotFound() {
  const en = (await headers()).get('x-lang') === 'en';
  const t = (hi: string, e: string) => (en ? e : hi);
  return (
    <section className="dark">
      <div className="w e404">
        <p style={{ font: '800 96px/1 var(--f-head),serif', color: 'var(--gold)' }}>404</p>
        <h1 style={{ margin: '10px 0' }}>{t('यह पेज नहीं मिला', 'This page was not found')}</h1>
        <p style={{ color: '#D9E6E3' }}>{t('रास्ता भटक गए? चलिए होम पेज पर लौटें।', 'Lost the way? Let us take you back home.')}</p>
        <div className="ctas">
          <Link className="btn b-line" href={en ? '/en' : '/'}>
            {t('होम पेज', 'Home page')}
          </Link>
          <a className="btn b-wa" href={WA_HREF}>
            <WaIcon />
            WhatsApp
          </a>
        </div>
      </div>
      <Ridge />
    </section>
  );
}
