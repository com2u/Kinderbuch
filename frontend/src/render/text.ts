// Text-Platzhalter (specs/04 §5.1) und Textstufen (§4). Port aus prototypes/vorlayout (Script `engine`).
import { GESCHENKE, TIERE } from './personalisierung';
import type { Personalisierung, Stufe } from './typen';

const PRONOMEN_FELDER = ['er_sie', 'ihn_sie', 'ihm_ihr', 'sein_ihr', 'seine_ihre', 'seinen_ihren'] as const;
const PRON: Record<'er' | 'sie', Record<(typeof PRONOMEN_FELDER)[number], string>> = {
  er: { er_sie: 'er', ihn_sie: 'ihn', ihm_ihr: 'ihm', sein_ihr: 'sein', seine_ihre: 'seine', seinen_ihren: 'seinen' },
  sie: { er_sie: 'sie', ihn_sie: 'sie', ihm_ihr: 'ihr', sein_ihr: 'ihr', seine_ihre: 'ihre', seinen_ihren: 'ihren' },
};

/** Genitiv: „Mias“, bei Namen auf s/x/z/ß aber „Max’“. */
export const genitiv = (name: string): string => name + (/[sxzß]$/i.test(name) ? "'" : 's');

type Rolle = Record<string, string | boolean | undefined>;

/** Werte je Rolle für {rolle.feld}. `_pl` = Mehrzahl für {rolle?mehrzahl|einzahl}. */
export function rollen(P: Personalisierung): Record<string, Rolle> {
  const kind: Rolle = { name: P.name, spitzname: P.spitz || P.name, name_gen: genitiv(P.name), alter: String(P.alter) };
  for (const key of PRONOMEN_FELDER) {
    const pron = P.pron === 'er' || P.pron === 'sie' ? PRON[P.pron] : undefined;
    kind[key] = pron ? pron[key] : ['er_sie', 'ihn_sie', 'ihm_ihr'].includes(key) ? P.name : genitiv(P.name);
  }
  const T = TIERE[P.tier];
  const z = P.reiseziel;
  const v = P.verkehrsmittel;
  return {
    kind,
    eltern: { wer: { beide: 'Mama und Papa', mama: 'Mama', papa: 'Papa' }[P.eltern], _pl: P.eltern === 'beide' },
    geschwister: { name: P.geschwName },
    haustier: { name: P.tierName, laut: T.laut, der_die: T.der_die, art: T.art },
    geschenk: { ein: GESCHENKE[P.geschenk as keyof typeof GESCHENKE]?.ein ?? P.geschenkEin ?? 'ein Geschenk' },
    freund1: { name: P.freund1 },
    freund2: { name: P.freund2 },
    urlaub: {
      ort: P.urlaubsort,
      ziel: { meer: 'ans Meer', berge: 'in die Berge', stadt: 'in die große Stadt' }[z],
      sache: { meer: 'Eimer und Schaufel', berge: 'ein Fernglas', stadt: 'einen Fotoapparat' }[z],
      fahrzeug: { auto: 'mit dem Auto', zug: 'mit dem Zug', flugzeug: 'mit dem Flugzeug' }[v],
      laut: { auto: 'Brumm, brumm!', zug: 'Tschu-tschu!', flugzeug: 'Wuuusch!' }[v],
      draussen: v === 'flugzeug' ? 'Wolken und Vögel' : 'Bäume, Kühe und Windräder',
      ankunft: {
        meer: 'Vor ihnen glitzert das Meer, und der Sand ist warm unter den Füßen.',
        berge: 'Vor ihnen ragen riesige Berge in den Himmel, und auf den Gipfeln liegt Schnee.',
        stadt: 'Überall sind hohe Häuser, bunte Straßen und ganz viele Menschen.',
      }[z],
      tag: {
        meer: 'Am ersten Tag bauen sie die größte Sandburg am ganzen Strand.',
        berge: 'Am ersten Tag wandern sie hoch zu einer kleinen Hütte. Dort gibt es für alle einen heißen Kakao.',
        stadt: 'Am ersten Tag laufen sie durch die Stadt und essen ein riesiges Eis mit drei Kugeln.',
      }[z],
      wissen: {
        meer: 'Am Meer kommt das Wasser zweimal am Tag und geht zweimal wieder weg. Das nennt man Ebbe und Flut.',
        berge: 'Je höher man auf einen Berg steigt, desto kälter wird es.',
        stadt: 'In großen Städten fahren manche Züge unter der Erde. Das nennt man U-Bahn.',
      }[z],
    },
    postkarte: { an: P.postkarteAn },
    kuscheltier: { name: P.kuschelName, art: P.kuscheltier === 'hase' ? 'Hase' : 'Teddy' },
    wohnort: { '': P.wohnort },
  };
}

const PLATZHALTER = /\{(\w+)(?:\.(\w+))?(?:\?([^|}]*)\|([^}]*))?\}/g;

/**
 * Setzt Text-Platzhalter ein: {rolle.feld} · {Rolle.Feld} großgeschrieben · {rolle?mehrzahl|einzahl} · {wohnort}.
 * Unbekannte Platzhalter bleiben stehen (der Platzhalter-Test findet sie). Satzanfänge werden großgeschrieben.
 */
export function fillText(s: string, P: Personalisierung): string {
  const R = rollen(P);
  const out = s.replace(PLATZHALTER, (m, role: string, key: string | undefined, a?: string, b?: string) => {
    const r = R[role];
    if (!r) return m;
    if (a !== undefined) return r._pl ? a : (b as string);
    const k = key || '';
    const cap = !!k && k[0] !== k[0].toLowerCase();
    const v = r[k.toLowerCase()] ?? r[k];
    if (v == null || typeof v !== 'string') return m;
    return cap ? v[0].toUpperCase() + v.slice(1) : v;
  });
  return out.replace(/(^|[.!?…:]\s+)([a-zäöü])/g, (_m, p: string, c: string) => p + c.toUpperCase());
}

export const STUFEN: Stufe[] = ['2-3', '4-5', '6-8'];

/** Text der gewählten Stufe, sonst die nächstliegende vorhandene Stufe. */
export function pickText(t: string | Partial<Record<Stufe, string>>, P: Pick<Personalisierung, 'stufe'>): string {
  if (typeof t === 'string') return t;
  if (t[P.stufe] != null) return t[P.stufe] as string;
  const i = STUFEN.indexOf(P.stufe);
  const reihenfolge = [...STUFEN].sort((a, b) => Math.abs(STUFEN.indexOf(a) - i) - Math.abs(STUFEN.indexOf(b) - i));
  for (const k of reihenfolge) if (t[k] != null) return t[k] as string;
  return Object.values(t)[0] as string;
}
