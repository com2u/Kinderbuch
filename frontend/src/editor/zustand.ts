// Zustand des Admin-Editors: je Seite ein Verlauf und der zuletzt gespeicherte Stand.
import type { Seite } from '../render';
import { aendern, neuerVerlauf, rueckgaengig, vorschau, wiederholen, type SeitenVerlauf } from './verlauf';

export interface EditorZustand {
  verlaeufe: Record<number, SeitenVerlauf>;
  gespeichert: Record<number, Seite>;
}

export type EditorAktion =
  | { typ: 'laden'; seiten: { nr: number; daten: Seite }[] }
  | { typ: 'aendern'; nr: number; neu: Seite; vorher?: Seite; gruppe?: string }
  | { typ: 'vorschau'; nr: number; neu: Seite }
  | { typ: 'rueck'; nr: number }
  | { typ: 'vor'; nr: number }
  | { typ: 'gespeichert'; nr: number; seite: Seite };

export const leererZustand: EditorZustand = { verlaeufe: {}, gespeichert: {} };

export function editorReducer(z: EditorZustand, a: EditorAktion): EditorZustand {
  switch (a.typ) {
    case 'laden':
      return {
        verlaeufe: Object.fromEntries(a.seiten.map((s) => [s.nr, neuerVerlauf(s.daten)])),
        gespeichert: Object.fromEntries(a.seiten.map((s) => [s.nr, s.daten])),
      };
    case 'aendern': {
      const v = z.verlaeufe[a.nr];
      // nach dem Ziehen ist der Stand schon als Vorschau übernommen – dann zählt `vorher`
      if (!v || (a.neu === v.aktuell && !a.vorher)) return z;
      return { ...z, verlaeufe: { ...z.verlaeufe, [a.nr]: aendern(v, a.neu, { vorher: a.vorher, gruppe: a.gruppe }) } };
    }
    case 'vorschau': {
      const v = z.verlaeufe[a.nr];
      return v ? { ...z, verlaeufe: { ...z.verlaeufe, [a.nr]: vorschau(v, a.neu) } } : z;
    }
    case 'rueck':
    case 'vor': {
      const v = z.verlaeufe[a.nr];
      if (!v) return z;
      return { ...z, verlaeufe: { ...z.verlaeufe, [a.nr]: a.typ === 'rueck' ? rueckgaengig(v) : wiederholen(v) } };
    }
    case 'gespeichert':
      return { ...z, gespeichert: { ...z.gespeichert, [a.nr]: a.seite } };
  }
}

/** Seiten, deren aktueller Stand noch nicht gespeichert ist. */
export const ungespeichert = (z: EditorZustand): number[] =>
  Object.keys(z.verlaeufe)
    .map(Number)
    .filter((nr) => z.verlaeufe[nr].aktuell !== z.gespeichert[nr]);
