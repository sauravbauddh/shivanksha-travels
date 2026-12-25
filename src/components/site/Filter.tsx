'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Filter chips over server-rendered items. Every item stays in the HTML (good for search),
 * and items whose data-cat doesn't match are hidden. Reads ?type= on load.
 */
export function Filter({
  chips,
  label,
  className,
  children,
}: {
  chips: { id: string; label: string }[];
  label: string;
  className: string;
  children: ReactNode;
}) {
  const [cur, setCur] = useState('all');
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('type');
    // Reading ?type= after hydration keeps the static HTML identical for every visitor.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (t && chips.some((c) => c.id === t)) setCur(t);
  }, [chips]);

  useEffect(() => {
    box.current?.querySelectorAll<HTMLElement>(':scope > [data-cat]').forEach((el) => {
      el.hidden = cur !== 'all' && !el.dataset.cat?.split(' ').includes(cur);
    });
  }, [cur]);

  return (
    <>
      <div className="chips" role="group" aria-label={label}>
        {chips.map((c) => (
          <button key={c.id} type="button" aria-pressed={c.id === cur} onClick={() => setCur(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className={className} ref={box}>
        {children}
      </div>
    </>
  );
}
