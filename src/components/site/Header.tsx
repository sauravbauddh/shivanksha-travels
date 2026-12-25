'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CONTACT, WA_HREF } from '@/config/site';
import type { Lang } from '@/content/types';
import { NAV, localePath, pick, tr } from '@/lib/i18n';
import { MenuIcon, WaIcon } from './icons';

/** Language-neutral path ("/packages/x") from the browser path ("/hi/packages/x" or "/packages/x"). */
function neutral(pathname: string) {
  const p = pathname.replace(/^\/(en|hi)(?=\/|$)/, '');
  return p === '' ? '/' : p;
}

function section(path: string) {
  if (path === '/') return '/';
  return '/' + path.split('/')[1];
}

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() ?? '/';
  const here = neutral(pathname);
  const current = section(here);
  const [open, setOpen] = useState(false);
  // Close the drawer when the route changes (adjusting state during render, not in an effect).
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = NAV.map((n) => (
    <Link key={n.path} href={localePath(lang, n.path)} aria-current={n.path === current ? 'page' : undefined}>
      {pick(lang, n.label)}
    </Link>
  ));

  return (
    <header>
      <div className="w hd">
        <Link className="brand" href={localePath(lang, '/')} aria-label={tr(lang, 'शिवांक्षा ट्रेवल्स होम', 'Shivanksha Travels home')}>
          <Image src="/logo.png" alt="" width={52} height={52} priority />
          <span>
            <b>Shivanksha Travels</b>
            <small>{tr(lang, 'चार धाम · उत्तराखंड यात्रा', 'Char Dham · Uttarakhand yatras')}</small>
          </span>
        </Link>
        <nav className="main" aria-label={tr(lang, 'मुख्य', 'Main')}>
          {links}
        </nav>
        <div className="lang" role="group" aria-label={tr(lang, 'भाषा', 'Language')}>
          <Link href={localePath('hi', here)} hrefLang="hi" aria-current={lang === 'hi' ? 'true' : undefined} className="lb" lang="hi">
            हिं
          </Link>
          <Link href={localePath('en', here)} hrefLang="en" aria-current={lang === 'en' ? 'true' : undefined} className="lb" lang="en">
            EN
          </Link>
        </div>
        <a className="btn b-wa hcall" href={WA_HREF} style={{ minHeight: 44, padding: '0 18px', fontSize: 15 }}>
          WhatsApp
        </a>
        <button
          className="burger"
          type="button"
          aria-label={tr(lang, 'मेनू', 'Menu')}
          aria-expanded={open}
          aria-controls="drawer"
          onClick={() => setOpen((o) => !o)}
        >
          <MenuIcon />
        </button>
      </div>
      <nav className="drawer" id="drawer" data-open={open} aria-label={tr(lang, 'मेनू', 'Menu')}>
        {links}
        <a className="btn b-wa" href={WA_HREF}>
          <WaIcon />
          WhatsApp {CONTACT.phoneDisplay}
        </a>
      </nav>
    </header>
  );
}
