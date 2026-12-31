// Standardwerte und Wertelisten der Personalisierung. Port aus prototypes/vorlayout (Script `engine`).
import type { Aussehen, FigurRolle, Geschenk, Personalisierung, TierArt } from './typen';

export const DEFAULT_P: Personalisierung = {
  name: 'Mia',
  spitz: 'Mimi',
  pron: 'sie',
  alter: 5,
  stufe: '4-5',
  haut: '#f1c27d',
  haar: 'locken',
  haarfarbe: '#d35400',
  brille: true,
  farbe: '#2e86de',
  eltern: 'beide',
  geschwister: 0,
  geschwName: 'Ben',
  tier: 'hund',
  tierName: 'Bello',
  geschenk: 'fahrrad',
  wohnort: 'Kassel',
  freund1: 'Ella',
  freund2: 'Noah',
  kuscheltier: 'teddy',
  kuschelName: 'Brummi',
  reiseziel: 'meer',
  verkehrsmittel: 'auto',
  urlaubsort: 'Italien',
  postkarteAn: 'Oma und Opa',
};

export const TIERE: Record<TierArt, { art: string; der_die: string; laut: string }> = {
  hund: { art: 'Hund', der_die: 'der Hund', laut: 'Wuff!' },
  katze: { art: 'Katze', der_die: 'die Katze', laut: 'Miau!' },
  hase: { art: 'Hase', der_die: 'der Hase', laut: 'Schnupper!' },
  meerschweinchen: { art: 'Meerschweinchen', der_die: 'das Meerschweinchen', laut: 'Quiek!' },
  vogel: { art: 'Wellensittich', der_die: 'der Wellensittich', laut: 'Piep!' },
  ki: { art: 'Fantasietier', der_die: 'das Fantasietier', laut: 'Juchu!' },
};

export const GESCHENKE: Record<Geschenk, { ein: string }> = {
  fahrrad: { ein: 'ein Fahrrad' },
  teddy: { ein: 'ein Teddybär' },
  dino: { ein: 'ein Dino' },
  buch: { ein: 'ein Buch' },
};

export const FARBEN: Record<string, string> = {
  '#e63946': 'Rot',
  '#2e86de': 'Blau',
  '#5cb85c': 'Grün',
  '#9b5de5': 'Lila',
  '#f78fb3': 'Rosa',
  '#ffc300': 'Gelb',
};

/** Geokoordinaten [Länge, Breite] für Karten-Positionen. Großgeschriebene Schlüssel sind wählbare Wohnorte. */
export const GEO: Record<string, [number, number]> = {
  nordsee: [8.75, 54.35],
  hamburg: [9.99, 53.55],
  koeln: [6.96, 50.94],
  schloss: [10.75, 47.56],
  Kassel: [9.48, 51.31],
  Berlin: [13.4, 52.52],
  Hannover: [9.73, 52.37],
  'Frankfurt am Main': [8.68, 50.11],
  Leipzig: [12.37, 51.34],
  Stuttgart: [9.18, 48.78],
  Dresden: [13.74, 51.05],
  München: [11.58, 48.14],
};

export const WOHNORTE = Object.keys(GEO).filter((k) => /^[A-ZÄÖÜ]/.test(k));

export const GX = (lon: number): number => 95 + (lon - 5.9) * 13.75;
export const GY = (lat: number): number => 12 + (55.1 - lat) * 21.9;
/** Kartenposition eines Orts; unbekannte Orte (freie Eingabe, docs/03 Nr. 112) → null = kein Kartenpunkt. */
export const geoXY = (k: string): [number, number] | null => {
  const g = GEO[k];
  return g ? [GX(g[0]), GY(g[1])] : null;
};

/** Standard-Aussehen der weiteren Figuren – so zeichnet sie der Platzhalter-Katalog ohne Angaben. */
export function figurStandard(rolle: FigurRolle, P: Personalisierung): Required<Aussehen> {
  switch (rolle) {
    case 'mama':
      return { haut: P.haut, haar: 'lang', haarfarbe: '#6b3e26', brille: false, kleidung: '#e76f9a' };
    case 'papa':
      return { haut: P.haut, haar: 'kurz', haarfarbe: '#3b2a20', brille: false, kleidung: '#3f7cc4' };
    case 'geschwister':
      return { haut: P.haut, haar: 'kurz', haarfarbe: P.haarfarbe, brille: false, kleidung: '#7bc96f' };
    case 'freund1':
      return { haut: '#f8d0b0', haar: 'lang', haarfarbe: '#f2d16b', brille: false, kleidung: '#9b5de5' };
    case 'freund2':
      return { haut: '#8d5524', haar: 'kurz', haarfarbe: '#2b2b2b', brille: false, kleidung: '#5cb85c' };
  }
}

/** Fellfarben je Tierart; die erste ist der Standard. */
export const FELLFARBEN: Record<Exclude<TierArt, 'ki'>, [string, string][]> = {
  hund: [
    ['#c98b4f', 'braun'],
    ['#3b3b3b', 'schwarz'],
    ['#f2efe9', 'weiß'],
    ['#e0b35a', 'gold'],
    ['#8a8a8a', 'grau'],
  ],
  katze: [
    ['#9aa5b1', 'grau'],
    ['#e08a3c', 'rot'],
    ['#3b3b3b', 'schwarz'],
    ['#f2efe9', 'weiß'],
    ['#e8d3b0', 'creme'],
  ],
  hase: [
    ['#efe9e1', 'hell'],
    ['#b08968', 'braun'],
    ['#9aa5b1', 'grau'],
    ['#3b3b3b', 'schwarz'],
  ],
  meerschweinchen: [
    ['#d9a066', 'hellbraun'],
    ['#f2efe9', 'weiß'],
    ['#8b5a2b', 'braun'],
    ['#3b3b3b', 'schwarz'],
  ],
  vogel: [
    ['#7bc96f', 'grün'],
    ['#5aa9e6', 'blau'],
    ['#f2d16b', 'gelb'],
    ['#4cc9c0', 'türkis'],
  ],
};
