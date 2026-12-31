// Bunte kleine Bildzeichen im Stil „Klare Linien“ (farbige Kontur, runde Enden, kein Text im Bild).
// Sie ersetzen Beschriftungen und graue Linien-Symbole dort, wo Eltern und Kinder Bilder besser verstehen als Wörter.
import type { ReactNode } from 'react';

export type BuntName =
  | 'pdf'
  | 'svg'
  | 'hilfe'
  | 'neueGeschichte'
  | 'ausText'
  | 'seite'
  | 'startbild'
  | 'endbild'
  | 'filmstreifen'
  | 'alter23'
  | 'alter45'
  | 'alter68'
  | 'konto'
  | 'loeschen'
  | 'neuesBild'
  | 'bildAusText'
  | 'abbrechen'
  | 'personalisieren'
  | 'lupe'
  | 'objektNeu'
  | 'alle'
  | 'figuren'
  | 'tiere'
  | 'dinge'
  | 'fahrzeuge'
  | 'gebaeude'
  | 'natur'
  | 'hintergruende'
  | 'sticker'
  | 'geschichten'
  | 'bilder'
  | 'katalog'
  | 'nutzer'
  | 'ki'
  | 'musik'
  | 'familie'
  | 'stift'
  | 'gespeichert';

const S = { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 2.4 } as const;

/** Kopf mit Augen und Wangen: gemeinsame Kinderköpfe für die Altersbilder. */
const Gesicht = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x - r * 0.38} cy={y} r={r * 0.11} fill="#2b2d42" />
    <circle cx={x + r * 0.38} cy={y} r={r * 0.11} fill="#2b2d42" />
    <path
      d={`M${x - r * 0.25} ${y + r * 0.35}q${r * 0.25} ${r * 0.25} ${r * 0.5} 0`}
      fill="none"
      stroke="#a8472f"
      strokeWidth={1.6}
      strokeLinecap="round"
    />
    <circle cx={x - r * 0.62} cy={y + r * 0.3} r={r * 0.14} fill="#ff9aa2" opacity={0.7} />
    <circle cx={x + r * 0.62} cy={y + r * 0.3} r={r * 0.14} fill="#ff9aa2" opacity={0.7} />
  </>
);

/**
 * Familien-Schema: Mutter, Kind und Vater als Umriss. Ohne eigene Angaben bleibt es schwarz-weiß mit einem gelben Kind
 * und einem Herz; mit Angaben (`farbig`) sind alle drei bunt.
 */
export function FamilieSchema({ farbig = false }: { farbig?: boolean }) {
  const linie = '#2b2d42';
  const haut = farbig ? '#ffd9b8' : '#fff';
  return (
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} stroke={linie}>
      {/* Mutter */}
      <path d="M4 43l6-20q2-3 5 0l6 20z" fill={farbig ? '#e63946' : '#fff'} />
      <circle cx="12.5" cy="14" r="5.2" fill={haut} />
      {/* Vater */}
      <rect x="29" y="22" width="14" height="14" rx="4" fill={farbig ? '#2e86de' : '#fff'} />
      <path d="M32.5 36v8M39.5 36v8" fill="none" />
      <circle cx="36" cy="14" r="5.2" fill={haut} />
      {/* Kind: immer mit Farbe */}
      <path d="M18.5 44l2.5-12q3-2.6 6 0l2.5 12z" fill="#ffc300" />
      <circle cx="24" cy="26" r="4.4" fill={haut} />
      <path
        d="M24 9.5c-2.4-2.2-5.4.4-3.2 2.8l3.2 3 3.2-3c2.2-2.4-.8-5-3.2-2.8z"
        fill="#ff6b81"
        stroke="#b83a52"
        strokeWidth={1.6}
      />
    </g>
  );
}

const FIGUR: Record<BuntName, ReactNode> = {
  // Buch mit Lesezeichen und grünem Pfeil nach unten: „als Buch speichern“
  pdf: (
    <g {...S}>
      <path d="M8 8h22a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H8z" fill="#ff9f43" stroke="#a85a0f" />
      <path d="M8 8v34" stroke="#a85a0f" />
      <rect x="13" y="14" width="16" height="12" rx="2" fill="#fff8e1" stroke="#a85a0f" strokeWidth={1.8} />
      <path d="M15 31h12M15 35h8" stroke="#fff8e1" />
      <path d="M24 8v12l3-2.5 3 2.5V8" fill="#e63946" stroke="#9c1e2a" strokeWidth={1.8} />
      <circle cx="35" cy="35" r="10" fill="#5cb85c" stroke="#2f7a2f" />
      <path d="M35 29v11M30 36l5 5 5-5" fill="none" stroke="#fff" strokeWidth={3} />
    </g>
  ),
  // Bild als Vektordatei speichern: Bildrahmen mit Berg und Sonne, grüner Pfeil nach unten
  svg: (
    <g {...S}>
      <rect x="6" y="8" width="30" height="26" rx="4" fill="#e3f2fd" stroke="#2a6fb0" />
      <circle cx="16" cy="17" r="4" fill="#ffc300" stroke="#b58900" strokeWidth={1.8} />
      <path
        d="M6 30l10-8 7 6 5-4 8 7v3a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z"
        fill="#8fd18f"
        stroke="#2f7a2f"
        strokeWidth={1.8}
      />
      <circle cx="35" cy="35" r="10" fill="#5cb85c" stroke="#2f7a2f" />
      <path d="M35 29v11M30 36l5 5 5-5" fill="none" stroke="#fff" strokeWidth={3} />
    </g>
  ),
  // Rettungsring: überall verstanden als „Hilfe“
  hilfe: (
    <g {...S}>
      <circle cx="24" cy="24" r="17" fill="#fff" stroke="#9c1e2a" />
      <circle
        cx="24"
        cy="24"
        r="11.5"
        fill="none"
        stroke="#e63946"
        strokeWidth={9}
        strokeDasharray="9 9"
        strokeLinecap="butt"
        transform="rotate(-22 24 24)"
      />
      <circle cx="24" cy="24" r="7" fill="#e8f4ff" stroke="#9c1e2a" />
      <circle cx="24" cy="24" r="16.6" fill="none" stroke="#9c1e2a" strokeWidth={1.2} opacity={0} />
    </g>
  ),
  // offenes Buch mit grünem Plus
  neueGeschichte: (
    <g {...S}>
      <path d="M5 12q9-4 19 2 10-6 19-2v26q-9-4-19 2-10-6-19-2z" fill="#fff8e1" stroke="#a85a0f" />
      <path d="M24 14v26" stroke="#a85a0f" />
      <path d="M10 19q5-1 9 1M10 25q5-1 9 1M29 20q4-2 9-1" fill="none" stroke="#2e86de" strokeWidth={2} />
      <circle cx="37" cy="36" r="9.5" fill="#5cb85c" stroke="#2f7a2f" />
      <path d="M37 31v10M32 36h10" stroke="#fff" strokeWidth={3} />
    </g>
  ),
  // Text-Blatt, das mit dem Zauberstab zur Geschichte wird
  ausText: (
    <g {...S}>
      <rect x="5" y="7" width="26" height="34" rx="3" fill="#fff" stroke="#4553b8" />
      <path d="M10 15h16M10 21h16M10 27h10" stroke="#8e9bff" />
      <path d="M22 40l17-17" stroke="#7a4e22" strokeWidth={3.4} />
      <path d="M39 23l-2.5-2.5 2.5-2.5 2.5 2.5z" fill="#ffc300" stroke="#b58300" strokeWidth={1.6} />
      <path
        d="M38 7l1.8 4.4 4.4 1.8-4.4 1.8L38 19.4l-1.8-4.4-4.4-1.8 4.4-1.8z"
        fill="#ffc300"
        stroke="#b58300"
        strokeWidth={1.6}
      />
      <path
        d="M14 38l1.2 2.8 2.8 1.2-2.8 1.2L14 46l-1.2-2.8L10 42l2.8-1.2z"
        fill="#ff6b81"
        stroke="#b83a52"
        strokeWidth={1.2}
      />
    </g>
  ),
  // Seite: Blatt mit Sonne und Wiese
  seite: (
    <g {...S}>
      <path d="M10 5h20l9 9v29H10z" fill="#fff" stroke="#6b6358" />
      <path d="M30 5v9h9" fill="#ffe9a8" stroke="#6b6358" strokeWidth={2} />
      <circle cx="19" cy="21" r="4.5" fill="#ffc300" stroke="#b58300" strokeWidth={1.8} />
      <path d="M10 40q8-11 15-4t14-5v12H10z" fill="#8fd18f" stroke="#2f7a2f" strokeWidth={1.8} />
    </g>
  ),
  // Startbild: der Ball steht links, sein Weg ist angedeutet
  startbild: (
    <g {...S}>
      <rect x="4" y="9" width="40" height="30" rx="5" fill="#fff" stroke="#6b6358" />
      <circle cx="31" cy="29" r="4" fill="#5cb85c" opacity={0.25} stroke="none" />
      <circle cx="38" cy="29" r="4" fill="#5cb85c" opacity={0.12} stroke="none" />
      <circle cx="15" cy="27" r="7.5" fill="#5cb85c" stroke="#2f7a2f" />
      <path d="M12 24.5a4.5 4.5 0 0 1 4-1.5" fill="none" stroke="#fff" strokeWidth={2} />
      <path d="M9 15v-3M9 15l5-1.5-5-1.5" fill="#e63946" stroke="#9c1e2a" strokeWidth={1.8} />
    </g>
  ),
  // Endbild: der Ball ist am Ziel (rechts), die Spur liegt hinter ihm
  endbild: (
    <g {...S}>
      <rect x="4" y="9" width="40" height="30" rx="5" fill="#fff" stroke="#6b6358" />
      <circle cx="10" cy="29" r="4" fill="#ff9f43" opacity={0.12} stroke="none" />
      <circle cx="17" cy="29" r="4" fill="#ff9f43" opacity={0.25} stroke="none" />
      <circle cx="33" cy="27" r="7.5" fill="#ff9f43" stroke="#a85a0f" />
      <path d="M30 24.5a4.5 4.5 0 0 1 4-1.5" fill="none" stroke="#fff" strokeWidth={2} />
      <path d="M39 15v-4M39 11h-5v3h5" fill="#2b2d42" stroke="#2b2d42" strokeWidth={1.6} />
    </g>
  ),
  // Filmstreifen mit drei Bildern
  filmstreifen: (
    <g {...S}>
      <rect x="3" y="12" width="42" height="24" rx="3" fill="#3b3f58" stroke="#23263a" />
      <rect x="8" y="17" width="9" height="14" rx="1.5" fill="#ffd166" stroke="none" />
      <rect x="19.5" y="17" width="9" height="14" rx="1.5" fill="#8fd18f" stroke="none" />
      <rect x="31" y="17" width="9" height="14" rx="1.5" fill="#8ecae6" stroke="none" />
      {[8, 17, 26, 35].map((x) => (
        <rect key={x} x={x} y="13.5" width="4" height="2" rx="0.8" fill="#fff" stroke="none" />
      ))}
      {[8, 17, 26, 35].map((x) => (
        <rect key={x} x={x} y="32.5" width="4" height="2" rx="0.8" fill="#fff" stroke="none" />
      ))}
    </g>
  ),
  // 2–3 Jahre: Kleinkind mit großem Kopf, Haarbüschel, gelber Strampler
  alter23: (
    <g {...S}>
      <path d="M17 33q-2 8 2 11h4l1-8M31 33q2 8-2 11h-4l-1-8" fill="#ffd9b8" stroke="#b9774f" strokeWidth={2} />
      <path d="M15 31q0-6 9-6t9 6v6q0 2-3 2H18q-3 0-3-2z" fill="#ffd166" stroke="#b58300" />
      <circle cx="24" cy="17" r="11.5" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M24 5.5q-4-3 0-4.5M24 5.5q3-1 5 1" fill="none" stroke="#7a4e22" strokeWidth={2.2} />
      <Gesicht x={24} y={17} r={11.5} />
    </g>
  ),
  // 4–5 Jahre: Mädchen mit Zöpfen und rotem Kleid, hält einen Luftballon
  alter45: (
    <g {...S}>
      <path d="M38 24v-8" stroke="#6b6358" strokeWidth={1.6} />
      <ellipse cx="38" cy="10" rx="5.5" ry="6.5" fill="#2e86de" stroke="#1b4f8a" strokeWidth={2} />
      <path d="M18 36v8M28 36v8" stroke="#b9774f" strokeWidth={3} />
      <path d="M24 22l-9 17h18z" fill="#e63946" stroke="#9c1e2a" />
      <path d="M17 25l-4 8M31 26l6-3" stroke="#b9774f" strokeWidth={3} fill="none" />
      <path d="M12 11q-6 4-3 11M36 11q6 4 3 11" fill="none" stroke="#7a4e22" strokeWidth={3} />
      <circle cx="24" cy="13" r="9" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M15.5 11q1-8 8.5-8t8.5 8q-8-1-17 0z" fill="#7a4e22" stroke="#4e2f12" strokeWidth={1.6} />
      <Gesicht x={24} y={14} r={9} />
    </g>
  ),
  // 6–8 Jahre: Schulkind mit Ranzen, kurzes Haar, blaues Shirt
  alter68: (
    <g {...S}>
      <rect x="29" y="22" width="10" height="16" rx="3" fill="#ff9f43" stroke="#a85a0f" />
      <path d="M17 38v7M26 38v7" stroke="#2b2d42" strokeWidth={3.4} />
      <rect x="12" y="20" width="19" height="19" rx="4" fill="#2e86de" stroke="#1b4f8a" />
      <path d="M12 25l-4 9M31 25l3 9" stroke="#b9774f" strokeWidth={3} fill="none" />
      <circle cx="21.5" cy="12.5" r="8.5" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M13 12q0-9 9-9t8.5 8q-3-3-8-3t-9.5 4z" fill="#3b2a1a" stroke="#241608" strokeWidth={1.6} />
      <Gesicht x={21.5} y={13.5} r={8.5} />
    </g>
  ),
  // Neues Bild: Bilderrahmen mit grünem Plus
  neuesBild: (
    <g {...S}>
      <rect x="4" y="8" width="38" height="30" rx="4" fill="#fff" stroke="#a85a0f" strokeWidth={3} />
      <rect x="8" y="12" width="30" height="22" rx="2" fill="#bfe3ff" stroke="none" />
      <circle cx="29" cy="19" r="3.4" fill="#ffc300" stroke="none" />
      <path d="M8 34l9-10 6 6 4-3 11 7z" fill="#5cb85c" stroke="none" />
      <circle cx="37" cy="36" r="9.5" fill="#5cb85c" stroke="#2f7a2f" />
      <path d="M37 31v10M32 36h10" stroke="#fff" strokeWidth={3} />
    </g>
  ),
  // Bild aus Text: Textblatt, Zauberstab und kleines Bild
  bildAusText: (
    <g {...S}>
      <rect x="4" y="6" width="24" height="30" rx="3" fill="#fff" stroke="#4553b8" />
      <path d="M9 13h14M9 19h14M9 25h8" stroke="#8e9bff" />
      <rect x="22" y="24" width="22" height="18" rx="3" fill="#bfe3ff" stroke="#a85a0f" strokeWidth={2.4} />
      <circle cx="37" cy="30" r="2.6" fill="#ffc300" stroke="none" />
      <path d="M22 40l7-7 5 4 3-2 5 5z" fill="#5cb85c" stroke="none" />
      <path d="M26 20l12-12" stroke="#7a4e22" strokeWidth={3.2} />
      <path
        d="M40 4l1.6 3.8 3.8 1.6-3.8 1.6L40 14.8l-1.6-3.8-3.8-1.6 3.8-1.6z"
        fill="#ffc300"
        stroke="#b58300"
        strokeWidth={1.4}
      />
    </g>
  ),
  // Löschen: Papierkorb mit Deckel
  loeschen: (
    <g {...S}>
      <path d="M12 14h24l-2 28a3 3 0 0 1-3 2.8H17a3 3 0 0 1-3-2.8z" fill="#ff8a80" stroke="#b83a3a" />
      <path d="M7 14h34" stroke="#b83a3a" strokeWidth={3} />
      <path d="M18 14l1.5-6h9L30 14" fill="#ffb3ac" stroke="#b83a3a" />
      <path d="M19 21l1 16M24 21v16M29 21l-1 16" stroke="#fff" strokeWidth={2.4} />
    </g>
  ),
  // Konto: Zahnrad mit Person
  konto: (
    <g {...S}>
      <path
        d="M21 4h6l1 5 4 1.7 4.4-2.8 4.2 4.2-2.8 4.4L39 21l5 1v6l-5 1-1.7 4 2.8 4.4-4.2 4.2-4.4-2.8L27 40l-1 5h-6l-1-5-4-1.7-4.4 2.8-4.2-4.2 2.8-4.4L9 29l-5-1v-6l5-1 1.7-4-2.8-4.4 4.2-4.2 4.4 2.8L20 9z"
        fill="#9db4d6"
        stroke="#4a6491"
        strokeWidth={2}
      />
      <circle cx="24" cy="24" r="11" fill="#fff" stroke="#4a6491" strokeWidth={2} />
      <circle cx="24" cy="21" r="4" fill="#ffd9b8" stroke="#b9774f" strokeWidth={1.8} />
      <path d="M16.5 31q1.5-6 7.5-6t7.5 6" fill="#2e86de" stroke="#1b4f8a" strokeWidth={1.8} />
    </g>
  ),
  // Personalisieren: dasselbe Familien-Schema wie auf der Startseite, dazu ein Funke
  personalisieren: (
    <>
      <FamilieSchema />
      <path
        d="M41 3l1.6 3.8 3.8 1.6-3.8 1.6L41 13.8l-1.6-3.8-3.8-1.6 3.8-1.6z"
        fill="#ffc300"
        stroke="#b58300"
        strokeWidth={1.4}
      />
    </>
  ),
  abbrechen: (
    <g {...S}>
      <circle cx="24" cy="24" r="18" fill="#ff8a80" stroke="#b83a3a" />
      <path d="M17 17l14 14M31 17L17 31" stroke="#fff" strokeWidth={4} />
    </g>
  ),
  lupe: (
    <g {...S}>
      <circle cx="20" cy="20" r="13" fill="#e8f4ff" stroke="#2e86de" strokeWidth={3.4} />
      <path d="M14 15q3-4 8-3" fill="none" stroke="#fff" strokeWidth={3} />
      <path d="M30 30l13 13" stroke="#a85a0f" strokeWidth={6} />
    </g>
  ),
  // Neues Objekt: offene Kiste mit Stern und grünem Plus
  objektNeu: (
    <g {...S}>
      <path d="M6 22h30v18a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="#e2a65c" stroke="#a85a0f" />
      <path d="M4 16h34v6H4z" fill="#f2c27e" stroke="#a85a0f" />
      <path
        d="M21 4l2.6 5.2 5.8.9-4.2 4 1 5.8L21 17.2l-5.2 2.7 1-5.8-4.2-4 5.8-.9z"
        fill="#ffc300"
        stroke="#b58300"
        strokeWidth={1.8}
      />
      <circle cx="37" cy="36" r="9.5" fill="#5cb85c" stroke="#2f7a2f" />
      <path d="M37 31v10M32 36h10" stroke="#fff" strokeWidth={3} />
    </g>
  ),
  alle: (
    <g {...S}>
      <rect x="5" y="5" width="16" height="16" rx="4" fill="#ff6b81" stroke="#b83a52" />
      <rect x="27" y="5" width="16" height="16" rx="4" fill="#ffc300" stroke="#b58300" />
      <rect x="5" y="27" width="16" height="16" rx="4" fill="#5cb85c" stroke="#2f7a2f" />
      <rect x="27" y="27" width="16" height="16" rx="4" fill="#2e86de" stroke="#1b4f8a" />
    </g>
  ),
  figuren: (
    <g {...S}>
      <circle cx="24" cy="13" r="8" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M12 44q0-17 12-17t12 17z" fill="#e63946" stroke="#9c1e2a" />
      <circle cx="21" cy="13" r="1.2" fill="#2b2d42" stroke="none" />
      <circle cx="27" cy="13" r="1.2" fill="#2b2d42" stroke="none" />
      <path d="M21 17q3 2.4 6 0" fill="none" stroke="#a8472f" strokeWidth={1.8} />
    </g>
  ),
  tiere: (
    <g {...S}>
      <path d="M10 18q-6-2-4 10 1 5 6 2M38 18q6-2 4 10-1 5-6 2" fill="#c98a4b" stroke="#7a4e22" />
      <ellipse cx="24" cy="26" rx="14" ry="15" fill="#e2b273" stroke="#7a4e22" />
      <ellipse cx="24" cy="32" rx="7" ry="5.5" fill="#fff3dd" stroke="#7a4e22" strokeWidth={1.8} />
      <circle cx="18" cy="23" r="2" fill="#2b2d42" stroke="none" />
      <circle cx="30" cy="23" r="2" fill="#2b2d42" stroke="none" />
      <ellipse cx="24" cy="30" rx="2.6" ry="2" fill="#2b2d42" stroke="none" />
    </g>
  ),
  dinge: (
    <g {...S}>
      <rect x="6" y="20" width="36" height="24" rx="3" fill="#9b5de5" stroke="#5c2f99" />
      <rect x="4" y="14" width="40" height="9" rx="3" fill="#b88af0" stroke="#5c2f99" />
      <path d="M24 14v30" stroke="#ffc300" strokeWidth={4} />
      <path d="M24 14q-9-10-11-3t11 3q9-10 11-3t-11 3z" fill="#ffc300" stroke="#b58300" strokeWidth={1.8} />
    </g>
  ),
  fahrzeuge: (
    <g {...S}>
      <path d="M4 32v-7q0-3 3-3h4l5-8h14l5 8h4q4 0 4 4v6z" fill="#e63946" stroke="#9c1e2a" />
      <path d="M17 22l3-5h8l3 5z" fill="#cdeaff" stroke="#9c1e2a" strokeWidth={1.8} />
      <circle cx="14" cy="34" r="5.5" fill="#444" stroke="#222" />
      <circle cx="34" cy="34" r="5.5" fill="#444" stroke="#222" />
      <circle cx="14" cy="34" r="1.8" fill="#ddd" stroke="none" />
      <circle cx="34" cy="34" r="1.8" fill="#ddd" stroke="none" />
    </g>
  ),
  gebaeude: (
    <g {...S}>
      <path d="M8 42V22L24 8l16 14v20z" fill="#f4d9a8" stroke="#a85a0f" />
      <path d="M4 24L24 6l20 18" fill="none" stroke="#c0392b" strokeWidth={4} />
      <rect x="19" y="29" width="10" height="13" rx="2" fill="#a8602a" stroke="#6b3c14" strokeWidth={1.8} />
      <rect x="11" y="25" width="6" height="6" fill="#cdeaff" stroke="#6b3c14" strokeWidth={1.6} />
      <rect x="31" y="25" width="6" height="6" fill="#cdeaff" stroke="#6b3c14" strokeWidth={1.6} />
    </g>
  ),
  natur: (
    <g {...S}>
      <path d="M22 44V31" stroke="#7a4e22" strokeWidth={4} />
      <path d="M22 4l11 14h-5l9 12H7l9-12h-5z" fill="#5cb85c" stroke="#2f7a2f" />
      <circle cx="38" cy="38" r="3.4" fill="#ff6b81" stroke="#b83a52" strokeWidth={1.6} />
      <path d="M38 41v4" stroke="#2f7a2f" strokeWidth={1.8} />
    </g>
  ),
  hintergruende: (
    <g {...S}>
      <rect x="4" y="7" width="40" height="34" rx="5" fill="#bfe3ff" stroke="#4a6491" />
      <circle cx="33" cy="17" r="5" fill="#ffc300" stroke="#b58300" strokeWidth={1.8} />
      <path
        d="M4 36q10-14 20-6t20-4v10a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"
        fill="#8fd18f"
        stroke="#2f7a2f"
        strokeWidth={1.8}
      />
    </g>
  ),
  sticker: (
    <g {...S}>
      <path
        d="M24 4l5.3 10.7 11.7 1.7-8.5 8.3 2 11.7L24 30.8 13.5 36.4l2-11.7L7 16.4l11.7-1.7z"
        fill="#ffc300"
        stroke="#b58300"
      />
      <circle cx="20" cy="20" r="1.6" fill="#2b2d42" stroke="none" />
      <circle cx="28" cy="20" r="1.6" fill="#2b2d42" stroke="none" />
      <path d="M20 25q4 3 8 0" fill="none" stroke="#a8472f" strokeWidth={1.8} />
    </g>
  ),
  geschichten: (
    <g {...S}>
      <path d="M8 6h28a3 3 0 0 1 3 3v34H11a3 3 0 0 1-3-3z" fill="#2e86de" stroke="#1b4f8a" />
      <path d="M8 40a3 3 0 0 1 3-3h28v6H11a3 3 0 0 1-3-3z" fill="#fff8e1" stroke="#1b4f8a" strokeWidth={2} />
      <circle cx="23" cy="19" r="5.5" fill="#ffc300" stroke="#b58300" strokeWidth={1.8} />
      <path d="M13 29q6-6 10-1t12-3" fill="none" stroke="#8fd18f" strokeWidth={3} />
    </g>
  ),
  bilder: (
    <g {...S}>
      <rect x="4" y="9" width="40" height="30" rx="4" fill="#fff" stroke="#a85a0f" strokeWidth={3} />
      <rect x="8" y="13" width="32" height="22" rx="2" fill="#bfe3ff" stroke="none" />
      <circle cx="31" cy="20" r="3.6" fill="#ffc300" stroke="none" />
      <path d="M8 35l10-11 7 7 5-4 10 8z" fill="#5cb85c" stroke="none" />
    </g>
  ),
  katalog: (
    <g {...S}>
      <rect x="5" y="9" width="38" height="5" rx="2" fill="#c98a4b" stroke="#7a4e22" />
      <rect x="5" y="27" width="38" height="5" rx="2" fill="#c98a4b" stroke="#7a4e22" />
      <path d="M13 9l2.5-5 2.5 5z" fill="#ffc300" stroke="#b58300" strokeWidth={1.6} />
      <circle cx="27" cy="5.5" r="3.5" fill="#e63946" stroke="#9c1e2a" strokeWidth={1.6} />
      <rect x="32" y="2" width="7" height="7" rx="1" fill="#9b5de5" stroke="#5c2f99" strokeWidth={1.6} />
      <rect x="9" y="18" width="10" height="9" rx="1.5" fill="#2e86de" stroke="#1b4f8a" strokeWidth={1.6} />
      <circle cx="29" cy="22.5" r="4.5" fill="#5cb85c" stroke="#2f7a2f" strokeWidth={1.6} />
      <path d="M34 27l4-8 4 8z" fill="#ff9f43" stroke="#a85a0f" strokeWidth={1.6} />
      <path d="M8 32v11M40 32v11M8 43h32" stroke="#7a4e22" />
    </g>
  ),
  nutzer: (
    <g {...S}>
      <circle cx="16" cy="14" r="7" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M3 40q0-15 13-15t13 15z" fill="#5cb85c" stroke="#2f7a2f" />
      <circle cx="34" cy="17" r="6" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M26 31q2-7 9-7t10 7v9H29" fill="#2e86de" stroke="#1b4f8a" />
    </g>
  ),
  ki: (
    <g {...S}>
      <path d="M24 9V4" stroke="#555" />
      <circle cx="24" cy="4" r="3" fill="#ff6b81" stroke="#b83a52" strokeWidth={1.8} />
      <rect x="8" y="9" width="32" height="26" rx="9" fill="#8e9bff" stroke="#4553b8" />
      <circle cx="18" cy="21" r="4.5" fill="#fff" stroke="#4553b8" strokeWidth={1.8} />
      <circle cx="30" cy="21" r="4.5" fill="#fff" stroke="#4553b8" strokeWidth={1.8} />
      <circle cx="18.5" cy="22" r="1.8" fill="#2b2d42" stroke="none" />
      <circle cx="30.5" cy="22" r="1.8" fill="#2b2d42" stroke="none" />
      <path d="M18 29q6 4 12 0" fill="none" stroke="#4553b8" strokeWidth={2} />
      <rect x="14" y="37" width="20" height="8" rx="3" fill="#b9c1ff" stroke="#4553b8" strokeWidth={1.8} />
    </g>
  ),
  musik: (
    <g {...S}>
      <path d="M17 36V10l22-5v26" fill="none" stroke="#2b2d42" strokeWidth={3} />
      <ellipse cx="11" cy="37" rx="7" ry="5.4" fill="#9b5de5" stroke="#5c2f99" />
      <ellipse cx="33" cy="32" rx="7" ry="5.4" fill="#e76f51" stroke="#9c3a22" />
      <path d="M17 14l22-5" stroke="#2b2d42" strokeWidth={4} />
    </g>
  ),
  familie: (
    <g {...S}>
      <circle cx="12" cy="13" r="5.5" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M3 34q0-13 9-13t9 13z" fill="#e63946" stroke="#9c1e2a" />
      <circle cx="36" cy="13" r="5.5" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M27 34q0-13 9-13t9 13z" fill="#2e86de" stroke="#1b4f8a" />
      <circle cx="24" cy="27" r="4.5" fill="#ffd9b8" stroke="#b9774f" />
      <path d="M17 44q0-11 7-11t7 11z" fill="#ffc300" stroke="#b58300" />
    </g>
  ),
  stift: (
    <g {...S}>
      <path d="M8 40l2-9L33 8l8 8-23 23z" fill="#ffc300" stroke="#b58300" />
      <path d="M33 8l8 8 3-3a3 3 0 0 0 0-4.2l-3.8-3.8a3 3 0 0 0-4.2 0z" fill="#ff6b81" stroke="#b83a52" />
      <path d="M8 40l2-9 7 7z" fill="#ffe9c9" stroke="#b9774f" strokeWidth={1.8} />
      <path d="M8 40l1.2-4.2 3 3z" fill="#2b2d42" stroke="none" />
    </g>
  ),
  // gespeichert: grüner Haken im Kreis
  gespeichert: (
    <g {...S}>
      <circle cx="24" cy="24" r="17" fill="#d6f5d6" stroke="#2f7a2f" />
      <path d="M15 25l6 6 12-13" fill="none" stroke="#2f7a2f" strokeWidth={4} />
    </g>
  ),
};

export function Bunt({ name, gross = 28, className = '' }: { name: BuntName; gross?: number; className?: string }) {
  return (
    <svg
      className={`bunt ${className}`.trim()}
      width={gross}
      height={gross}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      {FIGUR[name]}
    </svg>
  );
}

/** Knopf, der nur aus einem bunten Bild besteht; der Text steht im Tooltip und für Screenreader. */
export function BuntKnopf({
  name,
  titel,
  gross = 30,
  className = '',
  ...rest
}: {
  name: BuntName;
  titel: string;
  gross?: number;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'title'>) {
  return (
    <button
      type="button"
      className={`knopf knopf--symbol knopf--bunt ${className}`.trim()}
      aria-label={rest['aria-label'] ?? titel}
      data-tip={titel}
      {...rest}
    >
      <Bunt name={name} gross={gross} />
    </button>
  );
}
