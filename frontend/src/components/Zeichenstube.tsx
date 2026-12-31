// Animierte Wartescene im Stil des Buchs (docs/03 Nr. 150): Beim Foto-Lesen gleitet eine Lupe über das Bild, beim
// Zeichnen malt ein Stift eine Figur. Ohne Text im Bild; der Satz darunter ist eine eigene Zeile.
import type { ReactNode } from 'react';
import { t } from '../i18n';
import { Icon } from './Symbol';

export function Zeichenstube({ art, children }: { art: 'foto' | 'zeichnen' | 'schreiben'; children?: ReactNode }) {
  return (
    <div className={`zeichenstube zeichenstube--${art}`} role="status" aria-live="polite">
      <svg viewBox="0 0 200 150" aria-hidden="true" className="zeichenstube__bild">
        <rect x="8" y="8" width="184" height="134" rx="14" fill="#fff8e7" stroke="#bfb8af" strokeWidth="2" />
        {art === 'schreiben' ? (
          <>
            <rect x="44" y="20" width="112" height="112" rx="8" fill="#ffffff" stroke="#9d968d" strokeWidth="2" />
            {[44, 62, 80, 98, 116].map((y, i) => (
              <path
                key={y}
                className="zeichenstube__zeile"
                style={{ animationDelay: `${i * 0.5}s` }}
                pathLength="1"
                d={`M58 ${y}h${i % 2 ? 62 : 84}`}
                stroke="#0060ff"
                strokeOpacity=".6"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
            <g className="zeichenstube__stift">
              <path d="M0 0l8-18 10 4-8 18z" fill="#fec037" stroke="#3a3a3a" strokeWidth="1.5" />
              <path d="M0 0l2-5 5 2z" fill="#3a3a3a" />
            </g>
          </>
        ) : art === 'foto' ? (
          <>
            <rect x="52" y="26" width="96" height="98" rx="8" fill="#e6e2dc" stroke="#9d968d" strokeWidth="2" />
            <circle cx="100" cy="66" r="20" fill="#f8d0b0" stroke="#9d968d" strokeWidth="1.5" />
            <path d="M62 120c4-22 20-30 38-30s34 8 38 30z" fill="#0060ff" fillOpacity=".55" />
            <g className="zeichenstube__lupe">
              <circle cx="0" cy="0" r="22" fill="#ffffff" fillOpacity=".45" stroke="#fe8623" strokeWidth="5" />
              <path d="M16 16l24 24" stroke="#fe8623" strokeWidth="7" strokeLinecap="round" />
            </g>
          </>
        ) : (
          <>
            <ellipse cx="100" cy="128" rx="34" ry="5" fill="#000" opacity=".15" />
            <g className="zeichenstube__figur">
              <circle cx="100" cy="44" r="20" fill="#f8d0b0" className="zeichenstube__fuell" />
              <path d="M70 124V82q30-12 60 0v42z" fill="#0060ff" fillOpacity=".7" className="zeichenstube__fuell" />
              <path
                className="zeichenstube__strich"
                pathLength="1"
                d="M100 24a20 20 0 1 1-.1 0zM70 124V82q30-12 60 0v42zM70 90l-14 22M130 90l14-22"
                fill="none"
                stroke="#3a3a3a"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g className="zeichenstube__stift">
              <path d="M0 0l8-18 10 4-8 18z" fill="#fec037" stroke="#3a3a3a" strokeWidth="1.5" />
              <path d="M0 0l2-5 5 2z" fill="#3a3a3a" />
            </g>
          </>
        )}
        <g className="zeichenstube__funken" fill="#fec037">
          <path d="M28 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
          <path d="M170 104l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" />
          <path d="M172 34l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" />
        </g>
      </svg>
      {children && <p className="zeichenstube__satz">{children}</p>}
    </div>
  );
}

/** Drei Schritte als Bilder: Foto → Beschreibung → Zeichnung. */
export function Schritte({ aktuell }: { aktuell: 0 | 1 | 2 }) {
  const symbole = ['bild', 'skript', 'stift'] as const;
  return (
    <ol className="schritte" aria-hidden="true">
      {symbole.map((s, i) => (
        <li key={s} className={i < aktuell ? 'schritte__fertig' : i === aktuell ? 'schritte__jetzt' : ''}>
          <Icon name={i < aktuell ? 'haken' : s} gross={28} />
        </li>
      ))}
    </ol>
  );
}

/** Preis in Credits: Münze und Zahl. */
export function Preis({ n }: { n: number }) {
  return (
    <span className="preis" title={t('figur.preis').replace('{n}', String(n))}>
      <Icon name="credit" gross={16} />
      {n}
    </span>
  );
}
