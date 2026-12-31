// Zentrales Familienprofil (docs/03 Nr. 98): gilt für alle Geschichten. Nur Geschichts-Extras bleiben je Geschichte.
import { createContext, useContext } from 'react';
import type { Werte } from '../api/projekte';
import type { Personalisierung } from '../render';

/** Diese Felder gehören zur einzelnen Geschichte, alle anderen zum Familienprofil. */
export const GESCHICHTS_FELDER: (keyof Personalisierung)[] = [
  'reiseziel',
  'verkehrsmittel',
  'urlaubsort',
  'postkarteAn',
  'geschenk',
  'geschenkEin',
  'objekte',
];

export const istGeschichtsFeld = (k: string) => GESCHICHTS_FELDER.includes(k as keyof Personalisierung);

/** Werte aufteilen: [für das Familienprofil, für die Geschichte] */
export function aufteilen(teil: Werte): [Werte, Werte] {
  const familie: Werte = {};
  const geschichte: Werte = {};
  for (const [k, v] of Object.entries(teil)) {
    if (istGeschichtsFeld(k)) (geschichte as Record<string, unknown>)[k] = v;
    else (familie as Record<string, unknown>)[k] = v;
  }
  return [familie, geschichte];
}

export const FamilieKontext = createContext<{ werte: Werte; bereit: boolean; setze: (teil: Werte) => void }>({
  werte: {},
  bereit: false,
  setze: () => {},
});

export const useFamilie = () => useContext(FamilieKontext);
