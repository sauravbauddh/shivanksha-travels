// Inline SVG icons from the design. All are decorative (aria-hidden).
const base = { 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const WaIcon = () => (
  <svg {...base} width="20" height="20" viewBox="0 0 24 24" strokeWidth="2.2">
    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
  </svg>
);

export const CallIcon = () => (
  <svg {...base} width="18" height="18" viewBox="0 0 24 24" strokeWidth="2.2">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const TickIcon = () => (
  <svg aria-hidden width="20" height="20" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill="#F5B324" />
    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#083D3A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const NoIcon = () => (
  <svg aria-hidden width="20" height="20" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill="#C9D3D1" />
    <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#3D4F4C" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const MenuIcon = () => (
  <svg {...base} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2.2">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

/** A line icon from a single SVG path (used by the "why us" cards). */
export const PathIcon = ({ d, size = 28, color = '#F5B324' }: { d: string; size?: number; color?: string }) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/** The mountain ridge that closes dark page heads. */
export const Ridge = ({ color = 'var(--bg)' }: { color?: string }) => (
  <svg className="ridge" aria-hidden viewBox="0 0 1440 50" preserveAspectRatio="none">
    <path d="M0 50V34L140 12 250 32 380 4 500 28 620 10 740 34 880 6 1000 30 1120 12 1250 36 1350 18 1440 30V50Z" fill={color} />
  </svg>
);
