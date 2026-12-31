// SVG-Bausteine im Stil „Klare Linien“ v0.2 (Stil-Guide §0). Port aus prototypes/vorlayout (Script `engine`).

export const PAL: Record<string, string> = {
  sky: '#9ad8f2',
  sun: '#ffcc33',
  cloud: '#ffffff',
  sea: '#2e86de',
  wave: '#a5d8ff',
  boat: '#f1f2f6',
  sail: '#ffffff',
  hill: '#5cb85c',
  tower: '#ffffff',
  stripe: '#e63946',
  light: '#ffe066',
  sand: '#f6d38b',
  gull: '#ffffff',
  legs: '#34495e',
  shoes: '#2b2d42',
  coat: '#ffc300',
  skin: '#f1c27d',
  hair: '#d35400',
  cheek: '#f5a3a3',
  ink: '#2b2d42',
  white: '#ffffff',
  wood: '#c68642',
  woodlight: '#e0a96d',
  cake: '#fff3e0',
  icing: '#ff8fab',
  candle: '#8ecae6',
  flame: '#ffb703',
  dog: '#c98b4f',
  doglight: '#f6e3c8',
  dogdark: '#7a4b24',
  cat: '#9aa5b1',
  bunny: '#efe9e1',
  pig: '#d9a066',
  bird: '#7bc96f',
  stone: '#a39e94',
  roof: '#5d7fa3',
  castle: '#f6f1e7',
  mountain: '#8aa1b8',
  paper: '#fbf4e4',
  land: '#b8e0a0',
  train: '#e63946',
};

/** Grund-Strichstärke in mm (A4 quer = 297 × 210). */
export const W = 1.3;

/** Zahl auf zwei Nachkommastellen, ohne überflüssige Nullen. */
export const n = (v: number | string): number => +(+v).toFixed(2);

const hex = (h: string): number[] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (a: number[]): string =>
  '#' +
  a
    .map((v) =>
      Math.max(0, Math.min(255, Math.round(v)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
export const mix = (a: string, b: string, t: number): string => {
  const x = hex(a);
  const y = hex(b);
  return toHex(x.map((v, i) => v * (1 - t) + y[i] * t));
};
export const darken = (a: string, t: number): string => toHex(hex(a).map((v) => v * (1 - t)));

export const esc = (s: unknown): string =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

type AttrWert = string | number | boolean | null | undefined;

export const tag = (t: string, a: Record<string, AttrWert>): string =>
  '<' +
  t +
  ' ' +
  Object.entries(a)
    .filter(([, v]) => v !== undefined && v !== false && v !== null)
    .map(([k, v]) => `${k}="${typeof v === 'number' ? n(v) : esc(v)}"`)
    .join(' ') +
  '/>';

/** Palettenschlüssel oder Hex-Farbe → Hex-Farbe (unbekannt = Magenta, damit Fehler auffallen). */
export const res = (c: string): string => (c.startsWith('#') ? c : PAL[c] || '#ff00ff');

/** Ein Zeichenelement der Platzhaltergrafiken. */
export interface El {
  t?: string;
  a?: Record<string, AttrWert>;
  /** Füllfarbe (Palettenschlüssel oder Hex) */
  f?: string;
  o?: number;
  /** ohne Kontur */
  ns?: number | boolean;
  /** Ebene für die Strichstärke: bg · far · mid · fg */
  l?: string;
  /** Schraffur */
  tex?: number | boolean;
  /** reine Linie in dieser Farbe ('ink' = Tinte) */
  line?: string;
  w?: number;
  sw?: number;
  /** Gruppe mit transform */
  g?: string;
  s?: number;
  items?: El[];
  raw?: string;
}

const STRICH: Record<string, number> = { bg: 0, far: 0.5, mid: 0.8, fg: 1.15 };

/** Element → SVG. Konturfarbe = Flächenfarbe 55 % dunkler, Stärke abgestuft nach Ebene; `scale` hält sie sichtbar gleich. */
export function E(el: El | null | undefined | false, scale: number): string {
  if (!el) return '';
  if (el.raw) return el.raw;
  if (el.g)
    return (
      `<g transform="${el.g}"${el.o != null ? ` opacity="${el.o}"` : ''}>` +
      (el.items ?? []).map((x) => E(x, scale * (el.s || 1))).join('') +
      '</g>'
    );
  if (el.line) {
    const c = el.line === 'ink' ? PAL.ink : res(el.line);
    return tag(el.t!, {
      ...el.a,
      fill: 'none',
      stroke: c,
      'stroke-width': (W * (el.w || 1)) / scale,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      opacity: el.o,
    });
  }
  const layer = el.l || 'fg';
  const fill = res(el.f!);
  const strokeOn = !el.ns && layer !== 'bg';
  const df = STRICH[layer];
  let out = tag(el.t!, {
    ...el.a,
    fill,
    opacity: el.o,
    stroke: strokeOn ? darken(fill, 0.55) : 'none',
    'stroke-width': strokeOn ? (W * df * (el.sw || 1)) / scale : undefined,
    'stroke-linejoin': 'round',
  });
  if (el.tex) out += tag(el.t!, { ...el.a, fill: 'url(#p-hatch)', stroke: 'none' });
  return out;
}

export const DEFS =
  '<defs><pattern id="p-hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
  '<line x1="0" y1="0" x2="0" y2="3" stroke="#000" stroke-width=".55" opacity=".14"/></pattern></defs>';
