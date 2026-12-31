// Mischform (docs/03 Nr. 109): freigegebene SVG-Versionen aus dem Katalog vor den Platzhaltergrafiken.
import type { Katalog } from './katalog';
import { platzhalterKatalog } from './platzhalter';
import type { Parameter, Personalisierung } from './typen';

export interface SvgVariante {
  schluessel: Record<string, unknown>;
  /** Inhalt des <svg> ohne Wurzel, mit eindeutig gemachten IDs */
  inhalt: string;
  ursprung: { x?: number; y?: number };
  breite?: number | null;
  hoehe?: number | null;
}

export interface SvgObjekt {
  objekt: string;
  version: number;
  varianten: SvgVariante[];
}

/** CSS einer Grafik eindeutig machen: Klassen, IDs und Namen der @keyframes bekommen das Präfix (sonst wirkt es seitenweit). */
function cssPraefix(css: string, praefix: string): string {
  const namen = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  const mitNamen = css.replace(/@keyframes\s+([\w-]+)/g, (_m, n: string) => `@keyframes ${praefix}-${n}`);
  return mitNamen.replace(/([^{}]+)\{([^{}]*)\}/g, (_m, auswahl: string, deklaration: string) => {
    const neueAuswahl = auswahl.replace(
      /([.#])([A-Za-z_][\w-]*)/g,
      (_x, z: string, n: string) => `${z}${praefix}-${n}`,
    );
    const neueDeklaration = deklaration.replace(/(animation(?:-name)?\s*:)([^;]*)/g, (_x, k: string, w: string) => {
      let wert = w;
      for (const n of namen) wert = wert.replace(new RegExp(`(^|[\\s,])${n}(?=[\\s,;]|$)`, 'g'), `$1${praefix}-${n}`);
      return k + wert;
    });
    return `${neueAuswahl}{${neueDeklaration}}`;
  });
}

/**
 * Wurzel entfernen und alles mit einem Präfix eindeutig machen, damit mehrere SVGs auf einer Seite nicht kollidieren:
 * IDs, Verweise (url(#…), href), Klassen, CSS und die Bezüge von Animationen („x.end“ in begin/end).
 */
export function svgInhalt(svg: string, praefix: string): string {
  const innen = svg.replace(/^[\s\S]*?<svg\b[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return innen
    .replace(
      /<style\b([^>]*)>([\s\S]*?)<\/style>/g,
      (_m, attr: string, css: string) => `<style${attr}>${cssPraefix(css, praefix)}</style>`,
    )
    .replace(
      /\bclass="([^"]*)"/g,
      (_m, k: string) =>
        `class="${k
          .split(/\s+/)
          .filter(Boolean)
          .map((c) => `${praefix}-${c}`)
          .join(' ')}"`,
    )
    .replace(
      /\b(begin|end)="([^"]*)"/g,
      (_m, a: string, w: string) =>
        `${a}="${w.replace(/(^|;)(\s*)([A-Za-z_][\w-]*)\.(begin|end)/g, (_x, v: string, sp: string, id: string, e: string) => `${v}${sp}${praefix}-${id}.${e}`)}"`,
    )
    .replace(/\bid="([^"]+)"/g, (_m, id: string) => `id="${praefix}-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_m, id: string) => `url(#${praefix}-${id})`)
    .replace(/\bhref="#([^"]+)"/g, (_m, id: string) => `href="#${praefix}-${id}"`);
}

/** Enthält die Grafik Animationen (SMIL oder CSS)? */
export const istAnimiert = (svg: string): boolean =>
  /<(animate|animateTransform|animateMotion|set)\b|@keyframes/.test(svg);

/** Wert einer Variante auflösen: „$alter“ → P.alter, „$farbe“ → P.farbe … */
const aufloesen = (v: unknown, P: Personalisierung): string =>
  typeof v === 'string' && v.startsWith('$') ? String(P[v.slice(1) as keyof Personalisierung]) : String(v);

/** Passende Variante: alle Schlüssel der Variante stimmen mit den Parametern der Instanz überein; die genaueste gewinnt. */
export function passendeVariante(obj: SvgObjekt, p: Parameter, P: Personalisierung): SvgVariante | undefined {
  let beste: SvgVariante | undefined;
  for (const v of obj.varianten) {
    const ok = Object.entries(v.schluessel).every(([k, w]) => k in p && aufloesen(p[k], P) === String(w));
    if (ok && (!beste || Object.keys(v.schluessel).length > Object.keys(beste.schluessel).length)) beste = v;
  }
  return beste;
}

export function mischKatalog(svgs: Record<string, SvgObjekt>, basis: Katalog = platzhalterKatalog): Katalog {
  return {
    zeichne(objekt, p, P, skala) {
      const obj = svgs[objekt];
      const v = obj && passendeVariante(obj, p, P);
      if (!v) return basis.zeichne(objekt, p, P, skala);
      return `<g transform="translate(${-(v.ursprung.x ?? 0)} ${-(v.ursprung.y ?? 0)})">${v.inhalt}</g>`;
    },
    rahmen(objekt) {
      const v = svgs[objekt]?.varianten[0];
      return v?.breite && v?.hoehe ? [v.breite, v.hoehe] : basis.rahmen(objekt);
    },
    kennt: (objekt) => objekt in svgs || basis.kennt(objekt),
  };
}
