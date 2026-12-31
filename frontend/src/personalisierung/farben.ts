// Farbpaletten der Personalisierung (docs/03 Nr. 133): gut unterscheidbar, nach Farbton geordnet.
// Was nicht passt, wählt man im Farbdialog („Eigene Farbe“). Werte sind #rrggbb.

export type Palette = [string, string][];

/** Lieblingsfarbe, Kleidung, Objektfarben – 16 klar verschiedene Farben. */
export const FARB_PALETTE: Palette = [
  ['#e63946', 'Rot'],
  ['#f4842d', 'Orange'],
  ['#ffc300', 'Gelb'],
  ['#a6d854', 'Hellgrün'],
  ['#5cb85c', 'Grün'],
  ['#2d7d46', 'Dunkelgrün'],
  ['#1fb5b0', 'Türkis'],
  ['#7cc6f2', 'Hellblau'],
  ['#2e86de', 'Blau'],
  ['#24408e', 'Dunkelblau'],
  ['#9b5de5', 'Lila'],
  ['#e76f9a', 'Pink'],
  ['#f9b4c9', 'Rosa'],
  ['#8b5a2b', 'Braun'],
  ['#8a8f98', 'Grau'],
  ['#2b2b2b', 'Schwarz'],
];

export const HAARFARBEN: Palette = [
  ['#efe3c2', 'hellblond'],
  ['#f2d16b', 'blond'],
  ['#e0a458', 'rotblond'],
  ['#d35400', 'rot'],
  ['#8e3b1f', 'kastanienbraun'],
  ['#6b3e26', 'braun'],
  ['#3b2a20', 'dunkelbraun'],
  ['#2b2b2b', 'schwarz'],
  ['#a7a7a7', 'grau'],
  ['#f1efe9', 'weiß'],
];

export const HAUTTOENE: Palette = [
  ['#fde0c5', 'sehr hell'],
  ['#f8d0b0', 'hell'],
  ['#f1c27d', 'mittelhell'],
  ['#d9a066', 'mittel'],
  ['#a86b3c', 'mitteldunkel'],
  ['#8d5524', 'dunkel'],
  ['#5c3317', 'sehr dunkel'],
];

/** #rrggbb → [h 0–360, s 0–100, l 0–100] */
export function hexZuHsl(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return [210, 70, 50];
  const v = parseInt(m[1], 16);
  const r = ((v >> 16) & 255) / 255;
  const g = ((v >> 8) & 255) / 255;
  const b = (v & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

export function hslZuHex(h: number, s: number, l: number): string {
  const S = s / 100;
  const L = l / 100;
  const c = (1 - Math.abs(2 * L - 1)) * S;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = L - c / 2;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  const hex = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

/** Name der ähnlichsten Palettenfarbe – für Texte und Vorlesen bei eigenen Farben. */
export function farbName(hex: string, palette: Palette = FARB_PALETTE): string {
  const rgb = (x: string) => {
    const v = parseInt(x.slice(1), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  };
  const [r, g, b] = rgb(hex);
  let best = palette[0][1];
  let d0 = Infinity;
  for (const [f, name] of palette) {
    const [r2, g2, b2] = rgb(f);
    const d = 2 * (r - r2) ** 2 + 4 * (g - g2) ** 2 + 3 * (b - b2) ** 2;
    if (d < d0) [d0, best] = [d, name];
  }
  return best;
}
