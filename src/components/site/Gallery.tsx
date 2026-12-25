'use client';

import { useEffect, useRef, useState } from 'react';
import { Img } from './Img';

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  cat?: string;
}

/**
 * Photo grid with a full-screen viewer (keyboard, swipe, focus return).
 * `variant="pkg"` gives the big-left, two-right layout used on package pages.
 */
export function Gallery({
  items,
  labels,
  variant = 'grid',
  pageSize,
  filter,
}: {
  items: GalleryItem[];
  labels: { open: string; close: string; prev: string; next: string; viewer: string; more?: string; filter?: string };
  variant?: 'grid' | 'pkg';
  pageSize?: number;
  filter?: { id: string; label: string }[];
}) {
  const [cat, setCat] = useState('all');
  const [shown, setShown] = useState(pageSize ?? items.length);
  const [open, setOpen] = useState<number | null>(null);
  const from = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const tx = useRef<number | null>(null);

  const list = items.filter((g) => cat === 'all' || g.cat === cat);
  const visible = list.slice(0, shown);

  const n = list.length;
  const close = () => {
    setOpen(null);
    from.current?.focus();
  };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n));

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null);
        from.current?.focus();
      }
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + n) % n));
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % n));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, n]);

  const cur = open === null ? null : list[open];

  return (
    <>
      {filter && (
        <div className="chips" role="group" aria-label={labels.filter}>
          {filter.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === cat}
              onClick={() => {
                setCat(c.id);
                setShown(pageSize ?? items.length);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
      <div className={variant === 'pkg' ? 'pgal' : 'ggrid'}>
        {visible.map((g, i) => (
          <button
            key={g.src + i}
            type="button"
            title={labels.open}
            onClick={(e) => {
              from.current = e.currentTarget;
              setOpen(i);
            }}
          >
            <Img
              src={g.src}
              alt={g.alt}
              width={variant === 'pkg' && i === 0 ? 960 : 480}
              height={variant === 'pkg' && i === 0 ? 720 : 480}
              sizes={variant === 'pkg' && i === 0 ? '(max-width: 960px) 66vw, 760px' : '(max-width: 640px) 33vw, 240px'}
              priority={variant === 'pkg' && i === 0}
            />
          </button>
        ))}
      </div>
      {pageSize && list.length > shown && (
        <p style={{ textAlign: 'center', marginTop: 28 }}>
          <button className="btn b-ghost" type="button" onClick={() => setShown((n) => n + 8)}>
            {labels.more} ({list.length - shown})
          </button>
        </p>
      )}
      <div
        id="lb"
        role="dialog"
        aria-modal="true"
        aria-label={labels.viewer}
        data-open={cur ? 'true' : 'false'}
        onClick={(e) => e.target === e.currentTarget && close()}
        onTouchStart={(e) => (tx.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (tx.current === null) return;
          const dx = e.changedTouches[0].clientX - tx.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          tx.current = null;
        }}
      >
        {cur && (
          <>
            <button id="lbx" ref={closeBtn} type="button" aria-label={labels.close} onClick={close}>
              ×
            </button>
            <button id="lbp" type="button" aria-label={labels.prev} onClick={() => step(-1)}>
              ‹
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element -- full-size view, sized by the browser */}
            <img src={cur.src.startsWith('/') ? `/_next/image?url=${encodeURIComponent(cur.src)}&w=1440&q=80` : `${cur.src}?w=1440&auto=format`} alt={cur.alt} />
            <p>
              {cur.caption}
              <small>
                {cur.credit} · {open! + 1} / {list.length}
              </small>
            </p>
            <button id="lbn" type="button" aria-label={labels.next} onClick={() => step(1)}>
              ›
            </button>
          </>
        )}
      </div>
    </>
  );
}
