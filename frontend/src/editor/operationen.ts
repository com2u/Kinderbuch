// Bearbeitungs-Operationen auf einer Seite (specs/06 §5). Reine Funktionen: Eingabe bleibt unverändert,
// Ergebnis ist eine neue Seite. Port der Editor-Logik aus prototypes/editor (frameVals, setVal, Ebenen …).
import type { Instanz, Seite, SeitenText, TextTyp, Zustand } from '../render';

export type Bild = 'start' | 'ende';
export type Wert = 'x' | 'y' | 's' | 'r' | 'o';
export type Auswahl = { art: 'objekt'; id: string } | { art: 'text'; index: number } | null;
export type Sperre = 'kunde' | 'alle' | undefined;

export interface Werte {
  x: number;
  y: number;
  s: number;
  r: number;
  o: number;
}

export const r1 = (v: number): number => Math.round(v * 10) / 10;
const r2 = (v: number): number => Math.round(v * 100) / 100;
const klon = <T>(x: T): T => structuredClone(x);

/** Werte eines Objekts im gewählten Bild (`at` gilt für beide, `start`/`end` überschreiben). */
export function werte(o: Instanz, bild: Bild): Werte {
  const basis = { x: 0, y: 0, s: 1, r: 0, o: 1, ...(o.at || {}) };
  return { ...basis, ...((bild === 'start' ? o.start : o.end) || {}) } as Werte;
}

/**
 * Setzt einen Wert im gewählten Bild. Im **Startbild** gilt er für beide Bilder (`at`), außer das Objekt hat für
 * diesen Wert schon einen eigenen Startwert. Im **Endbild** entsteht ein eigener Endwert – und damit ein Morph.
 */
export function setzeWert(o: Instanz, bild: Bild, k: Wert, v: number): Instanz {
  const n = klon(o);
  if (bild === 'start') {
    if (n.start && k in n.start) n.start[k] = v;
    else n.at = { ...(n.at || {}), [k]: v };
  } else {
    n.end = { ...(n.end || {}), [k]: v };
  }
  return n;
}

const hatGeo = (o: Instanz): boolean => !!(o.at?.geo || o.start?.geo || o.end?.geo);

/** Admin darf alles verschieben, außer Objekten mit Geo-Position oder Sperre „alle“. */
export const verschiebbar = (o: Instanz): boolean => !hatGeo(o) && o.lock !== 'alle';

export const animiert = (o: Instanz): boolean => !!(o.start || o.end);

export function objekt(seite: Seite, id: string): Instanz | undefined {
  return seite.objekte.find((o) => o.id === id);
}

export function aendereObjekt(seite: Seite, id: string, f: (o: Instanz) => Instanz): Seite {
  return { ...seite, objekte: seite.objekte.map((o) => (o.id === id ? f(o) : o)) };
}

export function aendereText(seite: Seite, index: number, f: (t: SeitenText) => SeitenText): Seite {
  return { ...seite, texte: seite.texte.map((t, i) => (i === index ? f(t) : t)) };
}

export function verschiebe(seite: Seite, id: string, bild: Bild, x: number, y: number): Seite {
  return aendereObjekt(seite, id, (o) => setzeWert(setzeWert(o, bild, 'x', r1(x)), bild, 'y', r1(y)));
}

export function skaliere(seite: Seite, id: string, bild: Bild, s: number): Seite {
  return aendereObjekt(seite, id, (o) => setzeWert(o, bild, 's', Math.max(0.05, r2(s))));
}

export function drehe(seite: Seite, id: string, bild: Bild, r: number): Seite {
  return aendereObjekt(seite, id, (o) => setzeWert(o, bild, 'r', Math.round(r)));
}

export function textVerschieben(seite: Seite, index: number, vorher: SeitenText, dx: number, dy: number): Seite {
  return aendereText(seite, index, (t) => ({
    ...t,
    x: r1(vorher.x + dx),
    y: r1(vorher.y + dy),
    ...(vorher.tail ? { tail: [r1(vorher.tail[0] + dx), r1(vorher.tail[1] + dy)] as [number, number] } : {}),
  }));
}

/** Eine Ebene nach vorne (+1) oder hinten (−1): knapp vor bzw. hinter die nächste belegte Ebene. */
export function ebeneVerschieben(seite: Seite, id: string, richtung: 1 | -1): Seite {
  const o = objekt(seite, id);
  if (!o) return seite;
  const aktuell = o.layer ?? 2;
  const ebenen = [...new Set(seite.objekte.filter((x) => x.id !== id).map((x) => x.layer ?? 2))].sort((a, b) => a - b);
  const nachbar = richtung > 0 ? ebenen.find((l) => l >= aktuell) : [...ebenen].reverse().find((l) => l <= aktuell);
  if (nachbar === undefined) return seite;
  return aendereObjekt(seite, id, (x) => ({ ...x, layer: r2(nachbar + richtung * 0.01) }));
}

/** Objekte von vorne nach hinten – genau umgekehrt zur Zeichenreihenfolge des Render-Kerns (layer, dann Index). */
export function vonVorneNachHinten(seite: Seite) {
  return seite.objekte
    .map((o, i) => ({ o, i }))
    .sort((a, b) => (b.o.layer ?? 2) - (a.o.layer ?? 2) || b.i - a.i)
    .map((x) => x.o);
}

/** Drag & Drop in den Ebenen: `id` direkt vor (`hinter` = false) bzw. hinter das Objekt `zielId` legen.
 * Das Objekt übernimmt die Ebene des Nachbarn dahinter und kommt in der Liste direkt nach ihm (also davor gezeichnet);
 * ganz nach hinten übernimmt es die Ebene des hintersten Objekts und kommt an den Anfang der Liste. */
export function ebeneEinordnen(seite: Seite, id: string, zielId: string, hinter: boolean): Seite {
  const o = objekt(seite, id);
  if (!o || id === zielId) return seite;
  const reihe = vonVorneNachHinten(seite).filter((x) => x.id !== id);
  const z = reihe.findIndex((x) => x.id === zielId);
  if (z < 0) return seite;
  const pos = hinter ? z + 1 : z; // Einfügeposition in der Reihe von vorne nach hinten
  const dahinter = reihe[pos];
  const rest = seite.objekte.filter((x) => x.id !== id);
  if (dahinter) {
    const neu = { ...o, layer: dahinter.layer ?? 2 };
    const i = rest.indexOf(dahinter);
    return { ...seite, objekte: [...rest.slice(0, i + 1), neu, ...rest.slice(i + 1)] };
  }
  const vorne = reihe[pos - 1];
  return { ...seite, objekte: [{ ...o, layer: vorne?.layer ?? o.layer ?? 2 }, ...rest] };
}

/** Sperre durchschalten: frei → für Kunden gesperrt → ganz gesperrt → frei (specs/06 §7). */
export function sperreUmschalten(seite: Seite, id: string): Seite {
  return aendereObjekt(seite, id, (o) => {
    const neu: Sperre = o.lock === undefined ? 'kunde' : o.lock === 'kunde' ? 'alle' : undefined;
    return feldSetzen(o, 'lock', neu);
  });
}

/** Neue Textebene mit den Startwerten aus dem Prototyp. */
export function textHinzufuegen(seite: Seite, typ: Extract<TextTyp, 'blase' | 'erzaehl' | 'wissen'>) {
  const text: SeitenText =
    typ === 'blase'
      ? { typ, x: 120, y: 60, w: 70, h: 16, tail: [150, 110], sprecher: '?', text: 'Hallo!' }
      : typ === 'wissen'
        ? { typ, x: 200, y: 14, w: 88, text: 'Wusstest du …?' }
        : { typ: 'erzaehl', x: 12, y: 150, w: 150, text: 'Neuer Erzähltext …' };
  return { seite: { ...seite, texte: [...seite.texte, text] }, index: seite.texte.length };
}

export const objektLoeschen = (seite: Seite, id: string): Seite => ({
  ...seite,
  objekte: seite.objekte.filter((o) => o.id !== id),
});

export const textLoeschen = (seite: Seite, index: number): Seite => ({
  ...seite,
  texte: seite.texte.filter((_, i) => i !== index),
});

/** Optionales Feld setzen oder (bei leerem Wert) entfernen. */
export function feldSetzen<T extends object, K extends keyof T>(x: T, k: K, v: T[K] | undefined | ''): T {
  const n = { ...x };
  if (v === undefined || v === '') delete n[k];
  else n[k] = v as T[K];
  return n;
}

export type { Zustand };

// ------------------------------------------------------------ Katalog einfügen, kopieren, Varianten (WP-07)

const FIGUREN = ['kind', 'elternteil', 'geschwister', 'freund', 'baecker'];

/** Eindeutige, sprechende ID in der Seite: „ballon“, „ballon_2“ … (specs/02 §4) */
export function eindeutigeId(seite: Seite, basis: string): string {
  const ids = new Set(seite.objekte.map((o) => o.id));
  let id = basis;
  let i = 1;
  while (ids.has(id)) id = `${basis}_${++i}`;
  return id;
}

/** Katalog-Objekt in die Mitte der Seite einfügen (Startwerte wie im Prototyp). */
export function instanzEinfuegen(seite: Seite, katalogObjekt: string): { seite: Seite; id: string } {
  const id = eindeutigeId(seite, katalogObjekt);
  const hintergrund = katalogObjekt.startsWith('bg_');
  const o: Instanz = hintergrund
    ? { id, objekt: katalogObjekt, layer: 0, neu: true }
    : {
        id,
        objekt: katalogObjekt,
        layer: 3,
        at: { x: 148, y: 175, s: FIGUREN.includes(katalogObjekt) ? 0.44 : 1 },
        neu: true,
      };
  return { seite: { ...seite, objekte: [...seite.objekte, o] }, id };
}

/** Instanz kopieren: gleiche Grafik, gleiche Variante, etwas versetzt, ohne Animation (specs/06 §4). */
export function instanzKopieren(seite: Seite, id: string, bild: Bild): { seite: Seite; id: string } | null {
  const o = objekt(seite, id);
  if (!o) return null;
  const v = werte(o, bild);
  const neueId = eindeutigeId(seite, id.replace(/_\d+$/, ''));
  const kopie: Instanz = { ...klon(o), id: neueId, neu: true, at: { ...(o.at || {}), x: r1(v.x + 12), y: r1(v.y) } };
  delete kopie.start;
  delete kopie.end;
  return { seite: { ...seite, objekte: [...seite.objekte, kopie] }, id: neueId };
}

export function varianteSetzen(seite: Seite, id: string, achse: string, wert: string | number | boolean): Seite {
  return aendereObjekt(seite, id, (o) => ({ ...o, p: { ...(o.p || {}), [achse]: wert } }));
}

/** Farbe einer Instanz setzen; `undefined` entfernt den Wert (dann gilt die Lieblingsfarbe). */
export function farbeSetzen(seite: Seite, id: string, schluessel: 'f' | 'farbe', wert: string | undefined): Seite {
  return aendereObjekt(seite, id, (o) => {
    const p = { ...(o.p || {}) };
    if (wert === undefined) delete p[schluessel];
    else p[schluessel] = wert;
    if (Object.keys(p).length) return { ...o, p };
    const rest = { ...o };
    delete rest.p;
    return rest;
  });
}

export type SeitenStatus = 'text' | 'skizze' | 'layout' | 'animiert' | 'fertig';

/** Wie im Backend (docs/03 Nr. 96): text → skizze → layout → animiert. */
export function seitenstatus(seite: Seite): SeitenStatus {
  const bg = seite.objekte.filter((o) => o.objekt.startsWith('bg_'));
  if (seite.objekte.some((o) => o.start || o.end)) return 'animiert';
  if (seite.objekte.length > bg.length) return 'layout';
  if (bg.length) return 'skizze';
  return 'text';
}
