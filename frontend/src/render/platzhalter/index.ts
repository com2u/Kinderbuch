// Katalog aus den Platzhaltergrafiken des Vorlayouts – bis WP-04 echte SVGs liefert.
import type { Katalog } from '../katalog';
import { DEFS, E } from '../svg';
import type { Parameter, Personalisierung } from '../typen';
import { BOX, S } from './symbole';

export const platzhalterKatalog: Katalog = {
  zeichne(objekt: string, p: Parameter, P: Personalisierung, skala: number): string {
    const sym = S[objekt];
    if (!sym) return '';
    return sym(p, P)
      .map((it) => E(it, skala))
      .join('');
  },
  rahmen: (objekt) => BOX[objekt] || [30, 30],
  kennt: (objekt) => objekt in S,
};

/** Alle Namen der Platzhaltergrafiken. */
export const PLATZHALTER_OBJEKTE = Object.keys(S);

/** Ein einzelnes Katalog-Objekt als eigenständiges SVG (z. B. für Vorschaubilder). */
export function symbolSvg(objekt: string, p: Parameter, P: Personalisierung, viewBox: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${DEFS}` +
    platzhalterKatalog.zeichne(objekt, p, P, 1) +
    '</svg>'
  );
}
