import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { POLICIES, POLICIES_CONFIRMED, type PolicyKey } from '@/content/policies';
import type { Lang } from '@/content/types';
import { pick, tr } from '@/lib/i18n';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import { PageHead } from './blocks';

export const policyMeta = (lang: Lang, k: PolicyKey): Metadata =>
  pageMeta({
    lang,
    path: `/${k}`,
    title: pick(lang, POLICIES[k].title),
    description: pick(lang, POLICIES[k].description),
    noindex: !POLICIES_CONFIRMED,
  });

export function PolicyPage({ lang, k }: { lang: Lang; k: PolicyKey }) {
  const d = POLICIES[k];
  const title = pick(lang, d.title);
  return (
    <>
      <PageHead lang={lang} eyebrow={tr(lang, 'नीतियाँ', 'Policies')} title={title} />
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="w pol">
          <nav className="card toc" aria-label={tr(lang, 'इस पेज पर', 'On this page')}>
            <b style={{ fontSize: 14, color: 'var(--mut)' }}>{tr(lang, 'इस पेज पर', 'On this page')}</b>
            {d.table && <a href={`#${k}-charges`}>{tr(lang, 'रद्द करने पर कटौती', 'Cancellation charges')}</a>}
            {d.sections.map((s) => (
              <a key={s.id} href={`#${k}-${s.id}`}>
                {pick(lang, s.title)}
              </a>
            ))}
          </nav>
          <div>
            {d.table && (
              <section id={`${k}-charges`}>
                <h2>{tr(lang, 'रद्द करने पर कटौती', 'Cancellation charges')}</h2>
                <table>
                  <thead>
                    <tr>
                      <th>{tr(lang, 'यात्रा से कितने दिन पहले', 'Days before the yatra')}</th>
                      <th>{tr(lang, 'कटौती', 'Charge')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['30+', '15 – 29', '7 – 14', '0 – 6'].map((r) => (
                      <tr key={r}>
                        <td>
                          {r} {tr(lang, 'दिन', 'days')}
                        </td>
                        <td>
                          <span className="blank">{tr(lang, 'हमसे पूछें', 'Ask us')}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
            {d.sections.map((s) => (
              <section key={s.id} id={`${k}-${s.id}`}>
                <h2>{pick(lang, s.title)}</h2>
                <p>{pick(lang, s.text)}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(lang, [[tr(lang, 'होम', 'Home'), '/'], [title, `/${k}`]])} />
    </>
  );
}
