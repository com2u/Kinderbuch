// Welche Personalisierungs-Felder braucht eine Geschichte? (specs/02 §3, specs/05 §5)
// Abgeleitet aus Text-Platzhaltern, Bedingungen und den Werten, die die Grafiken tatsächlich lesen.
import {
  cond,
  DEFAULT_P,
  platzhalterKatalog,
  pickText,
  type FigurRolle,
  type Katalog,
  type Personalisierung,
  type Seite,
  type StoryDatei,
} from '../render';

import type { Eigenschaft, ObjektEigenschaften } from '../api/katalog';

export type Feld = keyof Personalisierung;

const PRONOMEN = ['er_sie', 'ihn_sie', 'ihm_ihr', 'sein_ihr', 'seine_ihre', 'seinen_ihren'];

/** {rolle.feld} → benötigte Felder */
function textFelder(rolle: string, feld: string): Feld[] {
  const f = feld.toLowerCase();
  switch (rolle) {
    case 'kind':
      if (f === 'spitzname') return ['spitz', 'name'];
      if (f === 'alter') return ['alter'];
      if (PRONOMEN.includes(f)) return ['pron', 'name'];
      return ['name'];
    case 'eltern':
      return ['eltern'];
    case 'geschwister':
      return ['geschwister', 'geschwName'];
    case 'haustier':
      return f === 'name' ? ['tierName'] : ['tier'];
    case 'geschenk':
      return ['geschenk'];
    case 'freund1':
      return ['freund1'];
    case 'freund2':
      return ['freund2'];
    case 'urlaub':
      if (f === 'ort') return ['urlaubsort'];
      if (['fahrzeug', 'laut', 'draussen'].includes(f)) return ['verkehrsmittel'];
      return ['reiseziel'];
    case 'postkarte':
      return ['postkarteAn'];
    case 'kuscheltier':
      return f === 'name' ? ['kuschelName'] : ['kuscheltier'];
    case 'wohnort':
      return ['wohnort'];
    default:
      return [];
  }
}

const PLATZHALTER = /\{(\w+)(?:\.(\w+))?(?:\?[^|}]*\|[^}]*)?\}/g;

function ausText(text: string, felder: Set<Feld>) {
  for (const m of text.matchAll(PLATZHALTER)) textFelder(m[1], m[2] ?? '').forEach((f) => felder.add(f));
}

function ausBedingung(c: string | undefined, felder: Set<Feld>) {
  if (!c) return;
  const m = c.match(/^(\w+)[:!]/);
  if (m) felder.add(m[1] as Feld);
  else if (c === 'mama' || c === 'papa') felder.add('eltern');
  else if (c === 'geschwister') felder.add('geschwister');
}

/** Zeichnet ein Objekt mit einer „mithörenden“ Personalisierung und notiert, was die Grafik liest. */
function ausGrafik(katalog: Katalog, objekt: string, p: Record<string, unknown>, felder: Set<Feld>) {
  const gelesen = new Set<Feld>();
  const P = new Proxy(DEFAULT_P, {
    get(ziel, k: string | symbol) {
      if (typeof k === 'string' && k in ziel) gelesen.add(k as Feld);
      return Reflect.get(ziel, k);
    },
  });
  try {
    katalog.zeichne(objekt, p, P, 1);
  } catch {
    /* unbekannte Grafik: nichts ableiten */
  }
  gelesen.forEach((f) => felder.add(f));
}

export function felderDerSeite(seite: Seite, katalog: Katalog = platzhalterKatalog, felder = new Set<Feld>()) {
  for (const o of seite.objekte) {
    ausBedingung(o.cond, felder);
    ausGrafik(katalog, o.objekt, o.p ?? {}, felder);
    for (const z of [o.at, o.start, o.end]) if (z?.geo === '$wohnort') felder.add('wohnort');
  }
  for (const tx of seite.texte) {
    ausBedingung(tx.cond, felder);
    const varianten = typeof tx.text === 'string' ? [tx.text] : Object.values(tx.text);
    varianten.forEach((v) => v && ausText(v, felder));
  }
  return felder;
}

/** Alle Felder, die in dieser Geschichte irgendwo eine Wirkung haben. */
export function felderDerGeschichte(
  story: Pick<StoryDatei, 'titel'> & { seiten: { daten: Seite }[] },
  katalog: Katalog = platzhalterKatalog,
): Set<Feld> {
  const felder = new Set<Feld>();
  ausText(story.titel, felder);
  story.seiten.forEach((s) => felderDerSeite(s.daten, katalog, felder));
  felder.delete('stufe'); // Textstufe steht im Player („Vorlesen für“)
  return felder;
}

export { pickText };

/** Weitere Figuren, die in der Geschichte vorkommen (für die Karten „So sieht … aus“). */
export function figurenDerGeschichte(story: { seiten: { daten: Seite }[] }): Set<FigurRolle> {
  const rollen = new Set<FigurRolle>();
  for (const s of story.seiten)
    for (const o of s.daten.objekte) {
      if (o.objekt === 'elternteil') rollen.add(o.p?.rolle === 'papa' ? 'papa' : 'mama');
      else if (o.objekt === 'geschwister') rollen.add('geschwister');
      else if (o.objekt === 'freund') rollen.add(o.p?.v === 2 ? 'freund2' : 'freund1');
    }
  return rollen;
}

/** Eine Karte aus den personalisierbaren Eigenschaften eines Katalog-Objekts (Paket D, docs/03 Nr. 138). */
export interface ObjektKarte {
  objekt: string;
  name: string;
  eigenschaft: Eigenschaft;
  /** Schlüssel in `P.objekte[objekt]` */
  achse: string;
}

/**
 * Welche Katalog-Eigenschaften soll Eltern in dieser Geschichte angeboten werden?
 * Nur Eigenschaften je Geschichte mit Varianten-Achse und ohne festes Feld (die festen Felder haben eigene Karten),
 * nur für Objekte, die in der Geschichte vorkommen, und nur, wenn nicht jede Instanz die Achse selbst festlegt.
 */
export function objektKarten(
  story: { seiten: { daten: Seite }[] },
  katalogEigenschaften: ObjektEigenschaften[],
  /** mit Personalisierung: Objekte, die gerade nicht sichtbar sind (cond), bekommen keine Karte */
  P?: Personalisierung,
): ObjektKarte[] {
  const vorkommen = new Map<string, { gesamt: number; fest: Map<string, number> }>();
  for (const s of story.seiten)
    for (const o of s.daten.objekte) {
      if (P && !cond(o.cond, P)) continue;
      const e = vorkommen.get(o.objekt) ?? { gesamt: 0, fest: new Map<string, number>() };
      e.gesamt++;
      for (const k of Object.keys(o.p ?? {})) e.fest.set(k, (e.fest.get(k) ?? 0) + 1);
      vorkommen.set(o.objekt, e);
    }
  const karten: ObjektKarte[] = [];
  for (const k of katalogEigenschaften) {
    const v = vorkommen.get(k.objekt);
    if (!v) continue;
    for (const e of k.eigenschaften) {
      if (e.ziel !== 'geschichte' || !e.achse || e.feld) continue;
      if ((v.fest.get(e.achse) ?? 0) >= v.gesamt) continue;
      karten.push({ objekt: k.objekt, name: k.name, eigenschaft: e, achse: e.achse });
    }
  }
  return karten;
}
