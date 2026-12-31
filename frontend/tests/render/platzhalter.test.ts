// Abnahme WP-03 (specs/04 §5.1): Jede Seite wird mit allen Pronomen-, Eltern- und Haustier-Varianten (× Textstufe,
// Reiseziel, Verkehrsmittel, Geschwister) gefüllt. Gemeldet wird jeder nicht ersetzte Platzhalter {…} und jedes
// „undefined“/„NaN“. Erwartet: 0 Fehler.
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_P,
  GESCHENKE,
  TIERE,
  WOHNORTE,
  cond,
  fillText,
  platzhalterKatalog,
  renderPage,
  textAktiv,
  textInhalt,
  type Personalisierung,
} from '../../src/render';
import { ladeStories } from './daten';

const stories = ladeStories();

function* kreuz<T extends Record<string, readonly unknown[]>>(achsen: T): Generator<{ [K in keyof T]: T[K][number] }> {
  const keys = Object.keys(achsen) as (keyof T)[];
  const idx = keys.map(() => 0);
  while (true) {
    yield Object.fromEntries(keys.map((k, i) => [k, achsen[k][idx[i]]])) as { [K in keyof T]: T[K][number] };
    let i = keys.length - 1;
    while (i >= 0 && ++idx[i] === achsen[keys[i]].length) idx[i--] = 0;
    if (i < 0) return;
  }
}

const HAUPTACHSEN = {
  pron: ['sie', 'er', 'name'],
  eltern: ['beide', 'mama', 'papa'],
  tier: Object.keys(TIERE),
  stufe: ['2-3', '4-5', '6-8'],
  reiseziel: ['meer', 'berge', 'stadt'],
  verkehrsmittel: ['auto', 'zug', 'flugzeug'],
  geschwister: [0, 1],
} as const;

// Weitere Felder je einzeln durchprobiert (die übrigen bleiben auf Standard)
const EINZELWERTE: Partial<Personalisierung>[] = [
  ...Object.keys(GESCHENKE).map((geschenk) => ({ geschenk }) as Partial<Personalisierung>),
  { kuscheltier: 'teddy' },
  { kuscheltier: 'hase' },
  ...WOHNORTE.map((wohnort) => ({ wohnort })),
  { wohnort: 'Bad Hersfeld' }, // frei eingegebene Stadt ohne Kartenpunkt (docs/03 Nr. 112)
  { name: 'Max', spitz: '' }, // Genitiv „Max’“, Spitzname fällt auf den Namen zurück
  { alter: 2 },
  { alter: 12 },
];

const FEHLERMUSTER = /[{}]|undefined|NaN|\bnull\b/;

interface Fehler {
  story: string;
  seite: number | 'Titel';
  wo: string;
  variante: string;
  text: string;
}

function pruefeTexte(P: Personalisierung, fehler: Fehler[]): number {
  let geprueft = 0;
  const variante = `pron=${P.pron} eltern=${P.eltern} tier=${P.tier} stufe=${P.stufe} ziel=${P.reiseziel} mittel=${P.verkehrsmittel} geschw=${P.geschwister}`;
  for (const story of stories) {
    const titel = fillText(story.titel, P);
    geprueft++;
    if (FEHLERMUSTER.test(titel)) fehler.push({ story: story.id, seite: 'Titel', wo: 'titel', variante, text: titel });
    for (const seite of story.seiten) {
      seite.daten.texte.forEach((tx, i) => {
        if (!textAktiv(tx, P)) return;
        const text = textInhalt(tx, P);
        geprueft++;
        if (FEHLERMUSTER.test(text))
          fehler.push({ story: story.id, seite: seite.nr, wo: `text ${i} (${tx.typ})`, variante, text });
      });
    }
  }
  return geprueft;
}

describe('Platzhalter-Test über alle Varianten', () => {
  it('Texte: 0 nicht ersetzte Platzhalter', () => {
    const fehler: Fehler[] = [];
    let varianten = 0;
    let texte = 0;
    for (const achsen of kreuz(HAUPTACHSEN)) {
      texte += pruefeTexte({ ...DEFAULT_P, ...achsen } as Personalisierung, fehler);
      varianten++;
    }
    for (const werte of EINZELWERTE) {
      for (const stufe of HAUPTACHSEN.stufe) {
        texte += pruefeTexte({ ...DEFAULT_P, ...werte, stufe }, fehler);
        varianten++;
      }
    }
    expect(varianten).toBe(3 * 3 * 6 * 3 * 3 * 3 * 2 + EINZELWERTE.length * 3);
    expect(texte).toBeGreaterThan(100_000);
    expect(fehler.slice(0, 20)).toEqual([]);
  }, 180_000);

  it('Objekte: jedes sichtbare Objekt gibt es im Katalog', () => {
    const unbekannt = new Set<string>();
    for (const achsen of kreuz(HAUPTACHSEN)) {
      const P = { ...DEFAULT_P, ...achsen } as Personalisierung;
      for (const story of stories)
        for (const seite of story.seiten)
          for (const o of seite.daten.objekte)
            if (cond(o.cond, P) && !platzhalterKatalog.kennt(o.objekt))
              unbekannt.add(`${story.id}/${seite.nr}: ${o.objekt}`);
    }
    expect([...unbekannt]).toEqual([]);
  });

  it('Bilder: alle Seiten rendern in jeder Einzelvariante ohne „undefined“/„NaN“', () => {
    const fehler: string[] = [];
    const varianten: Partial<Personalisierung>[] = [
      {},
      ...HAUPTACHSEN.pron.map((pron) => ({ pron })),
      ...HAUPTACHSEN.eltern.map((eltern) => ({ eltern })),
      ...HAUPTACHSEN.tier.map((tier) => ({ tier }) as Partial<Personalisierung>),
      ...HAUPTACHSEN.stufe.map((stufe) => ({ stufe })),
      ...HAUPTACHSEN.reiseziel.map((reiseziel) => ({ reiseziel })),
      ...HAUPTACHSEN.verkehrsmittel.map((verkehrsmittel) => ({ verkehrsmittel })),
      { geschwister: 1 },
      ...EINZELWERTE,
    ];
    for (const v of varianten) {
      const P = { ...DEFAULT_P, ...v } as Personalisierung;
      for (const story of stories)
        for (const seite of story.seiten)
          for (const t of [0, 0.5, 1]) {
            const svg = renderPage(seite.daten, t, P, { placeholders: true });
            const m = svg.match(/undefined|NaN/);
            if (m) fehler.push(`${story.id}/${seite.nr} t=${t} ${JSON.stringify(v)}: „${m[0]}“`);
          }
    }
    expect(fehler.slice(0, 20)).toEqual([]);
  }, 180_000);
});
