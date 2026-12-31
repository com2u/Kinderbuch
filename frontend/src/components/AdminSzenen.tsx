// Kleine Szenen für die Verwaltungskacheln der Startseite (Stil „Klare Linien“: farbige Kontur, runde Enden).
// Jede Szene passt zum Thema: Katalog = Regal mit Dingen, KI = Roboter mit Zauberstab, Musik = Noten und Kopfhörer.
import type { ReactNode } from 'react';

const K = { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 2.2 } as const;

const Rahmen = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 120 84" className="admin-kachel__svg" aria-hidden="true">
    {children}
  </svg>
);

/** Katalog: Regal mit Stern, Baum, Auto und Ball. */
export const KatalogSzene = () => (
  <Rahmen>
    <g {...K}>
      <rect x="8" y="30" width="104" height="5" rx="2" fill="#c98a4b" stroke="#7a4e22" />
      <rect x="8" y="64" width="104" height="5" rx="2" fill="#c98a4b" stroke="#7a4e22" />
      <path d="M12 35v29M108 35v29" stroke="#7a4e22" />
      {/* oben: Stern, Baum, Ball */}
      <path
        d="M24 8l3.2 6.6 7.2 1-5.2 5 1.3 7.2L24 24.4l-6.5 3.4 1.3-7.2-5.2-5 7.2-1z"
        fill="#ffc300"
        stroke="#b58300"
      />
      <path d="M60 28v-5" stroke="#7a4e22" />
      <path d="M60 4l11 14H49z M60 12l13 14H47z" fill="#5cb85c" stroke="#2f7a2f" />
      <circle cx="96" cy="19" r="9" fill="#e63946" stroke="#9c1e2a" />
      <path d="M90 15q6 4 12 0" fill="none" stroke="#fff" />
      {/* unten: Auto, Geschenk, Herz */}
      <path d="M16 62v-8q0-3 3-3h4l4-6h14l4 6h4q3 0 3 3v8z" fill="#2e86de" stroke="#1b4f8a" />
      <circle cx="26" cy="62" r="4.5" fill="#444" stroke="#222" />
      <circle cx="46" cy="62" r="4.5" fill="#444" stroke="#222" />
      <rect x="64" y="46" width="22" height="16" rx="2" fill="#9b5de5" stroke="#5c2f99" />
      <path d="M75 46v16M64 54h22" stroke="#ffc300" />
      <path d="M96 62c-9-6-9-12-4-14 3-1 4 1 4 2 0-1 1-3 4-2 5 2 5 8-4 14z" fill="#ff6b81" stroke="#b83a52" />
    </g>
  </Rahmen>
);

/** KI: freundlicher Roboter mit Zauberstab und Funken. */
export const KiSzene = () => (
  <Rahmen>
    <g {...K}>
      <path d="M44 14V8" stroke="#555" />
      <circle cx="44" cy="6" r="3.5" fill="#ff6b81" stroke="#b83a52" />
      <rect x="26" y="14" width="36" height="28" rx="9" fill="#8e9bff" stroke="#4553b8" />
      <circle cx="37" cy="27" r="4.5" fill="#fff" stroke="#4553b8" />
      <circle cx="51" cy="27" r="4.5" fill="#fff" stroke="#4553b8" />
      <circle cx="38" cy="28" r="1.8" fill="#222" stroke="none" />
      <circle cx="52" cy="28" r="1.8" fill="#222" stroke="none" />
      <path d="M38 36q6 4 12 0" fill="none" stroke="#4553b8" />
      <rect x="30" y="44" width="28" height="26" rx="7" fill="#b9c1ff" stroke="#4553b8" />
      <circle cx="44" cy="57" r="4" fill="#ffc300" stroke="#b58300" />
      <path d="M30 52l-9 8M58 52l12-14" fill="none" stroke="#4553b8" />
      <path d="M70 38l22-22" stroke="#7a4e22" strokeWidth="3" />
      <path d="M92 16l-3-3 3-3 3 3z" fill="#ffc300" stroke="#b58300" />
      <path
        d="M100 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM84 8l1.2 3 3 1.2-3 1.2L84 16.4l-1.2-3-3-1.2 3-1.2zM104 30l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4z"
        fill="#ffc300"
        stroke="#b58300"
        strokeWidth="1.4"
      />
      <path d="M78 66q14-10 28 0" fill="none" stroke="#ff9f43" strokeWidth="4" />
      <path d="M78 74q14-10 28 0" fill="none" stroke="#5cb85c" strokeWidth="4" />
    </g>
  </Rahmen>
);

/** Musik: Kopfhörer, große Note, Schallwellen. */
export const MusikSzene = () => (
  <Rahmen>
    <g {...K}>
      <path d="M22 46v-8a24 24 0 0 1 48 0v8" fill="none" stroke="#c0392b" strokeWidth="4" />
      <rect x="15" y="44" width="14" height="22" rx="6" fill="#e76f51" stroke="#9c3a22" />
      <rect x="63" y="44" width="14" height="22" rx="6" fill="#e76f51" stroke="#9c3a22" />
      <path d="M88 52V22l22-6v30" fill="none" stroke="#2b2d42" strokeWidth="3" />
      <ellipse cx="82" cy="54" rx="7" ry="5.4" fill="#9b5de5" stroke="#5c2f99" />
      <ellipse cx="104" cy="48" rx="7" ry="5.4" fill="#9b5de5" stroke="#5c2f99" />
      <path d="M88 26l22-6" stroke="#2b2d42" strokeWidth="4" />
      <path d="M40 16q4 4 0 8M46 12q8 8 0 16" fill="none" stroke="#ffc300" />
      <path d="M32 72q8 6 16 0t16 0" fill="none" stroke="#2e86de" />
      <circle cx="38" cy="8" r="2.2" fill="#5cb85c" stroke="none" />
      <circle cx="74" cy="10" r="2.2" fill="#ff6b81" stroke="none" />
    </g>
  </Rahmen>
);
