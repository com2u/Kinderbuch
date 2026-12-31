// Symbole der Oberfläche im Stil „Klare Linien“ (docs/03 Nr. 126): runde Striche in currentColor, helle Flächen.
// Bedeutung immer zusätzlich als Tooltip und aria-label (IconKnopf).
import type { ButtonHTMLAttributes, ReactNode } from 'react';

const F = { fill: 'currentColor', fillOpacity: 0.16 } as const;

const PFADE: Record<string, ReactNode> = {
  seiteNeu: (
    <>
      <path d="M6 3h8l4 4v14H6z" {...F} />
      <path d="M14 3v4h4M12 10v7M8.5 13.5h7" />
    </>
  ),
  seiteKopieren: (
    <>
      <path d="M9 7h8l3 3v11H9z" {...F} />
      <path d="M15 4H4v13" />
    </>
  ),
  loeschen: (
    <>
      <path d="M6 7h12l-1 14H7z" {...F} />
      <path d="M4 7h16M9 7V4h6v3M10 11v6M14 11v6" />
    </>
  ),
  skript: (
    <>
      <path d="M6 3h12v18H6z" {...F} />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  links: <path d="M15 5l-7 7 7 7" />,
  rechts: <path d="M9 5l7 7-7 7" />,
  hoch: <path d="M5 15l7-7 7 7" />,
  runter: <path d="M5 9l7 7 7-7" />,
  ebenen: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" {...F} />
      <path d="M3 12.5l9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  katalog: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" {...F} />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" {...F} />
    </>
  ),
  startbild: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" {...F} />
      <path d="M3 15l5-5 4 4 3-3 6 6" />
      <path d="M6 21v-5M6 16h4l-1 1.5 1 1.5H6" />
    </>
  ),
  endbild: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" {...F} />
      <path d="M3 15l5-5 4 4 3-3 6 6" />
      <circle cx="18" cy="20" r="2.5" />
      <circle cx="18" cy="20" r="0.6" fill="currentColor" />
    </>
  ),
  morph: (
    <>
      <path d="M9 5l11 7-11 7z" {...F} />
      <path d="M3 8h3M2 12h4M3 16h3" />
    </>
  ),
  blase: (
    <>
      <path d="M4 5h16v10H11l-5 4v-4H4z" {...F} />
      <path d="M8 10h.01M12 10h.01M16 10h.01" strokeWidth={3} />
    </>
  ),
  textbox: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" {...F} />
      <path d="M7 9h10M7 12h10M7 15h6" />
    </>
  ),
  wissen: (
    <>
      <path d="M9 17h6v-2c2-1.3 3-3 3-5a6 6 0 1 0-12 0c0 2 1 3.7 3 5z" {...F} />
      <path d="M10 20h4M12 7.5V11" />
    </>
  ),
  rueck: <path d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" />,
  vor: <path d="M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3" />,
  ansehen: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" {...F} />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  auge: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" {...F} />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  augeZu: (
    <>
      <path d="M2 12s4-7 10-7c2 0 3.6.6 5 1.5M22 12s-4 7-10 7c-2 0-3.6-.6-5-1.5" />
      <path d="M4 20L20 4" />
    </>
  ),
  schlossOffen: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" {...F} />
      <path d="M8 11V7a4 4 0 0 1 7.5-2" />
    </>
  ),
  schloss: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" {...F} />
      <path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2" />
    </>
  ),
  sperre: (
    <>
      <circle cx="12" cy="12" r="9" {...F} />
      <path d="M5.6 18.4L18.4 5.6" />
    </>
  ),
  griff: <path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" strokeWidth={3.2} />,
  stern: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" {...F} />,
  speichern: (
    <>
      <path d="M5 3h11l3 3v15H5z" {...F} />
      <path d="M8 3v5h7V3M8 21v-7h8v7" />
    </>
  ),
  hilfe: (
    <>
      <circle cx="12" cy="12" r="9" {...F} />
      <path d="M9.5 9.5a2.6 2.6 0 1 1 3.9 2.2c-.9.5-1.4 1-1.4 2M12 17h.01" />
    </>
  ),
  objektNeu: (
    <>
      <path d="M12 3l7 4v8l-7 4-7-4V7z" {...F} />
      <path d="M12 3l7 4-7 4-7-4M12 11v8" />
      <path d="M19 15v6M16 18h6" />
    </>
  ),
  credit: (
    <>
      <circle cx="12" cy="12" r="8.5" {...F} />
      <path d="M12 7.5l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.7-2.9 1.7.7-3.2-2.4-2.2 3.2-.4z" />
    </>
  ),
  haken: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  schliessen: <path d="M6 6l12 12M18 6L6 18" />,
  lupe: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" {...F} />
      <path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6" />
    </>
  ),
  ki: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" {...F} />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  roboter: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3" {...F} />
      <path d="M12 4v4M9 13h.01M15 13h.01M9.5 17h5" />
      <circle cx="12" cy="3.5" r="1" />
    </>
  ),
  admin: (
    <>
      <path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z" {...F} />
      <path d="M4 21h16" />
    </>
  ),
  benutzer: (
    <>
      <circle cx="12" cy="8" r="3.5" {...F} />
      <path d="M5 20c0-4 3-7 7-7s7 3 7 7" />
    </>
  ),
  eltern: (
    <>
      <circle cx="8" cy="7" r="3" {...F} />
      <circle cx="16.5" cy="8" r="2.5" {...F} />
      <path d="M2.5 20c0-4 2.5-7 5.5-7s5.5 3 5.5 7M13 14.5c1-.9 2.2-1.5 3.5-1.5 2.8 0 5 2.6 5 7" />
    </>
  ),
  kind: (
    <>
      <circle cx="12" cy="12" r="9" {...F} />
      <path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2M9 10h.01M15 10h.01" />
      <path d="M9 3.5c1 1.5 2 2 3 2" />
    </>
  ),
  familie: (
    <>
      <path d="M3 11l9-8 9 8v10H3z" {...F} />
      <path d="M12 17.5s-3.5-2-3.5-4.2a1.8 1.8 0 0 1 3.5-.6 1.8 1.8 0 0 1 3.5.6c0 2.2-3.5 4.2-3.5 4.2z" />
    </>
  ),
  buch: (
    <>
      <path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z" {...F} />
      <path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z" />
    </>
  ),
  bild: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" {...F} />
      <circle cx="8.5" cy="9" r="1.8" />
      <path d="M3 17l5-5 4 4 3-3 6 6" />
    </>
  ),
  vorlesen: (
    <>
      <path d="M4 9h4l5-4v14l-5-4H4z" {...F} />
      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
    </>
  ),
  musik: (
    <>
      <circle cx="7" cy="18" r="3" {...F} />
      <circle cx="18" cy="16" r="3" {...F} />
      <path d="M10 18V5l11-2v13" />
    </>
  ),
  zauberstab: (
    <>
      <path d="M4 20L15 9" strokeWidth={2.6} />
      <path d="M15 9l2-2" />
      <path d="M17 2.5v3M20.5 6h-3M19.5 3.5l-1.6 1.6M12 3v2M21 11h-2" />
    </>
  ),
  stift: (
    <>
      <path d="M4 20l1-4L16 5l3 3L8 19z" {...F} />
      <path d="M14 7l3 3" />
    </>
  ),
  vollbild: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
  nochmal: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </>
  ),
  haus: (
    <>
      <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" {...F} />
    </>
  ),
  play: <path d="M7 4l13 8-13 8z" {...F} />,
  pause: <path d="M7 4v16M17 4v16" strokeWidth={3} />,
  stop: <rect x="5" y="5" width="14" height="14" rx="2" {...F} />,
  farbe: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.3 0 2-1 1.5-2-.6-1.2.2-2.5 1.5-2.5H18a3 3 0 0 0 3-3C21 7 17 3 12 3z" {...F} />
      <path d="M7.5 11h.01M10 7h.01M14.5 7h.01" strokeWidth={3} />
    </>
  ),
};

export type SymbolName = keyof typeof PFADE;

export function Icon({ name, gross = 22 }: { name: SymbolName; gross?: number }) {
  return (
    <svg
      className="symbol"
      width={gross}
      height={gross}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PFADE[name]}
    </svg>
  );
}

/** Knopf mit Symbol; der Text erscheint als Tooltip (Maus, Tastatur, langes Tippen) und für Screenreader. */
export function IconKnopf({
  symbol,
  titel,
  className = '',
  children,
  ...rest
}: { symbol: SymbolName; titel: string; children?: ReactNode } & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'title'
>) {
  return (
    <button
      type="button"
      className={`knopf knopf--symbol ${className}`.trim()}
      aria-label={rest['aria-label'] ?? titel}
      data-tip={titel}
      {...rest}
    >
      <Icon name={symbol} />
      {children}
    </button>
  );
}
