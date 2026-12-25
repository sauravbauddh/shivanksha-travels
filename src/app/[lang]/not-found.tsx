import Link from 'next/link';
import { WA_HREF } from '@/config/site';
import { Ridge, WaIcon } from '@/components/site/icons';

// not-found gets no params, and reading headers() would make every page dynamic.
// So both languages are rendered and CSS shows the one matching <html lang> (.nf-hi / .nf-en).
export default function NotFound() {
  return (
    <section className="dark">
      <div className="w e404">
        <p style={{ font: '800 96px/1 var(--f-head),serif', color: 'var(--gold)' }}>404</p>
        <h1 style={{ margin: '10px 0' }}>
          <span className="nf-hi" lang="hi">यह पेज नहीं मिला</span>
          <span className="nf-en" lang="en">This page was not found</span>
        </h1>
        <p style={{ color: '#D9E6E3' }}>
          <span className="nf-hi" lang="hi">रास्ता भटक गए? चलिए होम पेज पर लौटें।</span>
          <span className="nf-en" lang="en">Lost the way? Let us take you back home.</span>
        </p>
        <div className="ctas">
          <Link className="btn b-line nf-hi" href="/hi">
            होम पेज
          </Link>
          <Link className="btn b-line nf-en" href="/">
            Home page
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
