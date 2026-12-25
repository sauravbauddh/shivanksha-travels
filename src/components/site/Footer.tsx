import Image from 'next/image';
import Link from 'next/link';
import { CONTACT, TEL_HREF, WA_HREF } from '@/config/site';
import type { Lang } from '@/content/types';
import { txt, type Pkg } from '@/lib/content';
import { NAV, localePath, pick, tr } from '@/lib/i18n';
import { CallIcon, WaIcon } from './icons';

export function Footer({ lang, packages }: { lang: Lang; packages: Pkg[] }) {
  const L = (p: string) => localePath(lang, p);
  const popular = packages.slice(0, 4);
  return (
    <footer>
      <div className="w">
        <div className="cols">
          <div>
            <Link className="brand" href={L('/')}>
              <Image src="/logo.png" alt="" width={56} height={56} />
              <span>
                <b>Shivanksha Travels</b>
                <small>{tr(lang, 'चार धाम · उत्तराखंड · हिमाचल', 'Char Dham · Uttarakhand · Himachal')}</small>
              </span>
            </Link>
            <p style={{ marginTop: 14, fontSize: 15 }}>
              {tr(lang, 'देहरादून की अपनी टीम के साथ परिवारों और समूहों के लिए तीर्थ यात्राएँ।', 'Pilgrimage tours for families and groups, run by our own team in Dehradun.')}
            </p>
            <p className="tagline" lang="hi">
              आपकी यात्रा मंगलमय हो
            </p>
          </div>
          <div>
            <h2 className="fh">{tr(lang, 'पेज', 'Pages')}</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.path}>
                  <Link href={L(n.path)}>{pick(lang, n.label)}</Link>
                </li>
              ))}
            </ul>
          </div>
          {popular.length > 0 && (
            <div>
              <h2 className="fh">{tr(lang, 'लोकप्रिय यात्राएँ', 'Popular yatras')}</h2>
              <ul>
                {popular.map((p) => {
                  const [t, tl] = txt(lang, p.title);
                  return (
                    <li key={p.slug}>
                      <Link href={L(`/packages/${p.slug}`)} lang={tl}>
                        {t}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div>
            <h2 className="fh">{tr(lang, 'संपर्क', 'Contact')}</h2>
            <ul>
              <li>
                <a href={TEL_HREF}>
                  <CallIcon /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={WA_HREF}>WhatsApp {CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={CONTACT.instagram}>Instagram @shivanksha_travels</a>
              </li>
              <li style={{ fontSize: 14 }}>
                <address style={{ fontStyle: 'normal' }}>
                  {CONTACT.address.street}, {CONTACT.address.city}, {CONTACT.address.region} {CONTACT.address.postalCode}
                </address>
              </li>
              <li style={{ fontSize: 13 }}>GSTIN {CONTACT.gstin}</li>
            </ul>
          </div>
        </div>
        <div className="bot">
          <span>© {new Date().getFullYear()} Shivanksha Travels</span>
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px' }}>
            <Link href={L('/privacy')}>{tr(lang, 'गोपनीयता', 'Privacy')}</Link>
            <Link href={L('/terms')}>{tr(lang, 'नियम', 'Terms')}</Link>
            <Link href={L('/refund')}>{tr(lang, 'रिफ़ंड नीति', 'Refund policy')}</Link>
            <Link href={L('/photo-credits')}>{tr(lang, 'फ़ोटो श्रेय', 'Photo credits')}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar({ lang }: { lang: Lang }) {
  return (
    <div className="mbar">
      <a className="btn b-ghost" href={TEL_HREF} aria-label={tr(lang, 'कॉल करें', 'Call')}>
        <CallIcon />
        {CONTACT.phoneDisplay}
      </a>
      <a className="btn b-wa" href={WA_HREF}>
        <WaIcon />
        WhatsApp
      </a>
    </div>
  );
}
