import Link from 'next/link';
import { CONTACT, SHOW_PRICE, TEL_HREF, WA_HREF, waLink } from '@/config/site';
import type { DestinationGuide, Lang } from '@/content/types';
import { txt, type Pkg, type Review } from '@/lib/content';
import { localePath, pick, tr } from '@/lib/i18n';
import { CallIcon, Ridge, WaIcon } from './icons';
import { Img } from './Img';

export const photoSrc = (key: string) => `/photos/${key}.jpg`;

export function PageHead({
  eyebrow,
  title,
  lead,
  crumbs,
  lang,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs?: [string, string?][];
  lang: Lang;
}) {
  return (
    <section className="dark">
      <div className="w phead">
        {crumbs && <Crumbs lang={lang} items={crumbs} />}
        {eyebrow && <p className="eye">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
      <Ridge />
    </section>
  );
}

/** Breadcrumb trail; the last item has no link. */
export function Crumbs({ lang, items }: { lang: Lang; items: [string, string?][] }) {
  return (
    <nav className="crumb" aria-label={tr(lang, 'आप यहाँ हैं', 'Breadcrumb')}>
      {items.map(([label, path], i) => (
        <span key={i}>
          {i > 0 && ' › '}
          {path ? <Link href={localePath(lang, path)}>{label}</Link> : <span aria-current="page">{label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function CtaBand({ lang, title, text }: { lang: Lang; title: string; text: string }) {
  return (
    <section className="sec">
      <div className="w">
        <div className="cta dark">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="ctas" style={{ margin: 0 }}>
            <a className="btn b-wa" href={WA_HREF}>
              <WaIcon />
              {tr(lang, 'WhatsApp पर बात करें', 'Chat on WhatsApp')}
            </a>
            <a className="btn b-line" href={TEL_HREF}>
              <CallIcon />
              {tr(lang, 'कॉल करें', 'Call')} {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DestCard({ lang, d, priority, filterable }: { lang: Lang; d: DestinationGuide; priority?: boolean; filterable?: boolean }) {
  return (
    <Link className="dcard" data-cat={filterable ? d.cat : undefined} href={localePath(lang, `/destinations/${d.slug}`)}>
      <Img src={photoSrc(d.img)} alt={d.alt} fill sizes="(max-width: 640px) 46vw, 300px" priority={priority} />
      <div>
        <b>{pick(lang, d.name)}</b>
        <span>{pick(lang, d.sub)}</span>
      </div>
    </Link>
  );
}

export const packageMessage = (lang: Lang, p: Pkg) =>
  tr(
    lang,
    `नमस्ते शिवांक्षा ट्रेवल्स, मुझे ${p.title.hi || p.title.en} के बारे में जानकारी चाहिए।`,
    `Namaste Shivanksha Travels, I would like to know about the ${p.title.en}.`
  );

export const formatPrice = (n: number) => '₹' + n.toLocaleString('en-IN');

export function PkgCard({ lang, p, headingLevel = 3, filterable }: { lang: Lang; p: Pkg; headingLevel?: 2 | 3; filterable?: boolean }) {
  const [title, tl] = txt(lang, p.title);
  const [dur, dl] = txt(lang, p.duration);
  const [route, rl] = txt(lang, p.route ?? p.description);
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="card pcard" data-cat={filterable ? p.category : undefined}>
      <div className="ph">
        {p.image && <Img src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 640px) 100vw, 400px" />}
        {dur && (
          <span className="tag" lang={dl}>
            {dur}
          </span>
        )}
      </div>
      <div className="bd">
        <H lang={tl} style={headingLevel === 2 ? { fontFamily: 'var(--f-body),sans-serif', fontSize: 19, fontWeight: 700, lineHeight: 1.3 } : undefined}>
          {title}
        </H>
        <p className="rt clamp3" lang={rl}>
          {route}
        </p>
        {SHOW_PRICE && p.price ? (
          <p className="price">
            {tr(lang, '', 'from ')}
            <b>{formatPrice(p.price)}</b>
            {tr(lang, ' से शुरू, प्रति व्यक्ति', ' per person')}
          </p>
        ) : null}
        <div className="act">
          <Link className="btn b-pine" href={localePath(lang, `/packages/${p.slug}`)}>
            {tr(lang, 'पूरी यात्रा देखें', 'View itinerary')}
            <span className="sr-only">: {title}</span>
          </Link>
          <a className="btn b-wa rnd" href={waLink(packageMessage(lang, p))} aria-label={tr(lang, `${title} के बारे में WhatsApp पर पूछें`, `Ask about ${title} on WhatsApp`)}>
            <WaIcon />
          </a>
        </div>
      </div>
    </article>
  );
}

const initial = (name: string) => [...name.trim()][0]?.toUpperCase() ?? '?';

export function Stars({ n, lang }: { n: number; lang: Lang }) {
  return (
    <p className="stars" role="img" aria-label={tr(lang, `5 में से ${n} स्टार`, `${n} out of 5 stars`)}>
      {'★'.repeat(n)}
      <span style={{ opacity: 0.3 }}>{'★'.repeat(5 - n)}</span>
    </p>
  );
}

/** A review collected directly by Shivanksha (from Sanity). */
export function ReviewCard({ lang, r }: { lang: Lang; r: Review }) {
  return (
    <figure className="rev">
      <Stars n={r.rating} lang={lang} />
      <blockquote>{r.text}</blockquote>
      <figcaption>
        {r.photo ? (
          <Img src={r.photo.src} alt="" width={44} height={44} className="av" style={{ objectFit: 'cover' }} />
        ) : (
          <span className="av" aria-hidden>
            {initial(r.name)}
          </span>
        )}
        <span>
          <b>{r.name}</b>
          {(r.location || r.packageTitle) && <small>{[r.location, r.packageTitle].filter(Boolean).join(' · ')}</small>}
        </span>
      </figcaption>
    </figure>
  );
}
