import type { Lang } from '@/content/types';
import type { GoogleReviews as G } from '@/lib/google-reviews';
import { tr } from '@/lib/i18n';
import { Stars } from './blocks';

const initial = (name: string) => [...name.trim()][0]?.toUpperCase() ?? '?';

/** Google's rating summary and review cards, shown unedited with attribution (Google's display rules). */
export function GoogleReviews({ lang, g, count }: { lang: Lang; g: G; count: number }) {
  return (
    <>
      <div className="gsum">
        <span className="gword" aria-label="Google">
          {'Google'.split('').map((c, i) => (
            <b key={i} aria-hidden>
              {c}
            </b>
          ))}
        </span>
        <div>
          <span className="rt">{g.rating.toFixed(1)}</span>{' '}
          <span className="stars" aria-hidden>
            ★★★★★
          </span>
          <small>
            {tr(lang, `Google पर ${g.total} समीक्षाएँ`, `${g.total} reviews on Google`)}
          </small>
        </div>
        <div className="ctas">
          <a className="btn b-pine" href={g.mapsUrl}>
            {tr(lang, 'Google पर सभी देखें', 'See all on Google')}
          </a>
          <a className="btn b-ghost" href={g.writeReviewUrl}>
            {tr(lang, 'समीक्षा लिखें', 'Write a review')}
          </a>
        </div>
      </div>
      <div className="grid">
        {g.reviews.slice(0, count).map((r, i) => (
          <figure className="rev" key={i}>
            <Stars n={r.rating} lang={lang} />
            <blockquote lang={r.language}>
              {r.text}{' '}
              {r.googleUrl && (
                <a href={r.googleUrl} style={{ color: 'inherit' }}>
                  {tr(lang, 'Google पर पढ़ें', 'Read on Google')}
                </a>
              )}
            </blockquote>
            <figcaption>
              {r.authorPhoto ? (
                // Google's own avatar URL; shown as-is per their attribution rules.
                // eslint-disable-next-line @next/next/no-img-element
                <img className="av" src={r.authorPhoto} alt="" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" />
              ) : (
                <span className="av" aria-hidden>
                  {initial(r.author)}
                </span>
              )}
              <span>
                <b>{r.authorUrl ? <a href={r.authorUrl} style={{ color: 'inherit' }}>{r.author}</a> : r.author}</b>
                <small className="gsrc">{r.relativeTime} · Google</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
