import type { Metadata, Viewport } from 'next';
import { Eczar, Poppins } from 'next/font/google';
import { Footer, MobileBar } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { Hydrated } from '@/components/site/Hydrated';
import { JsonLd, travelAgencyLd } from '@/components/seo/JsonLd';
import { SITE_URL } from '@/config/site';
import { getPackages } from '@/lib/content';
import { DEFAULT_LANG, LANGS, isLang, tr } from '@/lib/i18n';
import '../globals.css';

const eczar = Eczar({
  subsets: ['latin', 'devanagari'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-eczar',
});

const poppins = Poppins({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Shivanksha Travels',
  icons: { icon: '/logo.png', apple: '/logo.png' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#083D3A',
  width: 'device-width',
  initialScale: 1,
};

// No dynamicParams = false here: it would 404 unknown pages before the styled not-found page runs.
// The proxy only ever routes to /hi or /en, and isLang() below guards anything else.
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  // On a rewritten 404 Next can pass the first path segment as lang (e.g. "nope"), so fall back
  // to Hindi rather than throw, or the 404 page itself would fail to render.
  const raw = (await params).lang;
  const lang = isLang(raw) ? raw : DEFAULT_LANG;
  const packages = await getPackages();
  return (
    <html lang={lang} className={`${eczar.variable} ${poppins.variable}`}>
      <body>
        <a className="skip" href="#main">
          {tr(lang, 'मुख्य सामग्री पर जाएँ', 'Skip to content')}
        </a>
        <JsonLd data={travelAgencyLd} />
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} packages={packages} />
        <MobileBar lang={lang} />
        <Hydrated />
      </body>
    </html>
  );
}
