import type { Metadata } from 'next';
import { PageHead, photoSrc } from '@/components/site/blocks';
import { Img } from '@/components/site/Img';
import { PHOTO_CREDITS } from '@/content/data';
import type { Lang } from '@/content/types';
import { tr } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

const commonsUrl = (file: string) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replace(/ /g, '_'));

export async function generateMetadata({ params }: PageProps<'/[lang]/photo-credits'>): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({
    lang,
    path: '/photo-credits',
    title: tr(lang, 'फ़ोटो श्रेय', 'Photo credits'),
    description: tr(lang, 'इस वेबसाइट पर Wikimedia Commons की फ़ोटो, उनके फ़ोटोग्राफ़र और लाइसेंस।', 'Wikimedia Commons photos used on this website, with their photographers and licences.'),
  });
}

// Required by the CC BY and CC BY-SA licences of the Commons photos: keep this page.
export default async function CreditsPage({ params }: PageProps<'/[lang]/photo-credits'>) {
  const lang = (await params).lang as Lang;
  const keys = Object.keys(PHOTO_CREDITS).sort();
  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={tr(lang, 'फ़ोटो श्रेय', 'Photo credits')}
        title={tr(lang, 'फ़ोटो श्रेय', 'Photo credits')}
        lead={tr(lang, 'मंदिर और पहाड़ों की फ़ोटो Wikimedia Commons से मुफ़्त लाइसेंस पर ली गई हैं। हर फ़ोटो का फ़ोटोग्राफ़र और लाइसेंस नीचे है।', 'Temple and mountain photos are from Wikimedia Commons under free licences. Each photographer and licence is listed below.')}
      />
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="w">
          <ul className="grid" style={{ listStyle: 'none', padding: 0 }}>
            {keys.map((k) => {
              const c = PHOTO_CREDITS[k];
              return (
                <li key={k} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center', padding: 12 }}>
                  <Img src={photoSrc(k)} alt="" width={84} height={84} style={{ width: 84, height: 84, objectFit: 'cover', borderRadius: 12, flex: 'none' }} />
                  <div style={{ fontSize: 14 }}>
                    <b>{c.author}</b>
                    <br />
                    <span style={{ color: 'var(--mut)' }}>{c.licence}</span>
                    <br />
                    <a href={commonsUrl(c.file)} rel="noopener">
                      {tr(lang, 'मूल फ़ोटो', 'Original file')}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="note">
            CC BY {tr(lang, 'और', 'and')} CC BY-SA: <a href="https://creativecommons.org/licenses/">creativecommons.org/licenses</a>.{' '}
            {tr(lang, 'हमारे यात्रियों की फ़ोटो शिवांक्षा ट्रेवल्स की अपनी हैं।', 'Photos of our yatris belong to Shivanksha Travels.')}
          </p>
        </div>
      </section>
    </>
  );
}
