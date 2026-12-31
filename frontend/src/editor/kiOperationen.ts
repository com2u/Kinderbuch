// Ausführung der KI-Operationen (specs/08 §4) auf einer Seite. Der Server hat sie bereits geprüft (WP-10);
// hier wird nur angewendet. Reine Funktionen wie in operationen.ts.
import type { Seite, SeitenText, Stufe } from '../render';
import {
  aendereObjekt,
  aendereText,
  feldSetzen,
  instanzEinfuegen,
  instanzKopieren,
  objekt,
  objektLoeschen,
  r1,
  setzeWert,
  textHinzufuegen,
  varianteSetzen,
  type Bild,
  type Wert,
} from './operationen';

export type KiOperation = { op: string; [feld: string]: unknown };

const WERTE: Wert[] = ['x', 'y', 's', 'r', 'o'];

function transform(seite: Seite, op: KiOperation): Seite {
  const bild = (op.bild as 'start' | 'ende' | 'beide') ?? 'beide';
  return aendereObjekt(seite, String(op.id), (o) => {
    let n = o;
    for (const k of WERTE) {
      if (typeof op[k] !== 'number') continue;
      const v = k === 'x' || k === 'y' ? r1(op[k] as number) : (op[k] as number);
      if (bild === 'beide') {
        // in beiden Bildern: gemeinsamer Wert, eigene Start-/Endwerte dafür entfernen
        n = { ...n, at: { ...(n.at || {}), [k]: v } };
        if (n.start && k in n.start) n = { ...n, start: feldSetzen(n.start, k, undefined) };
        if (n.end && k in n.end) n = { ...n, end: feldSetzen(n.end, k, undefined) };
      } else n = setzeWert(n, bild as Bild, k, v);
    }
    if (n.start && !Object.keys(n.start).length) n = feldSetzen(n, 'start', undefined);
    if (n.end && !Object.keys(n.end).length) n = feldSetzen(n, 'end', undefined);
    return n;
  });
}

/** Wendet die Operationen der Reihe nach an; liefert die neue Seite und die ID des zuletzt betroffenen Objekts. */
export function kiAnwenden(
  seite: Seite,
  ops: KiOperation[],
  bild: Bild,
  stufe: Stufe,
): { seite: Seite; zuletzt?: string } {
  let s = seite;
  let zuletzt: string | undefined;
  for (const op of ops) {
    switch (op.op) {
      case 'transform':
        s = transform(s, op);
        zuletzt = String(op.id);
        break;
      case 'set_variant':
        s = varianteSetzen(s, String(op.id), String(op.achse), op.wert as string | number | boolean);
        zuletzt = String(op.id);
        break;
      case 'add_instance': {
        const r = instanzEinfuegen(s, String(op.katalog));
        s = r.seite;
        const pos = op.position as { x: number; y: number; s?: number } | undefined;
        s = aendereObjekt(s, r.id, (o) => ({
          ...o,
          ...(op.variante && Object.keys(op.variante).length ? { p: op.variante as Record<string, unknown> } : {}),
          ...(typeof op.ebene === 'number' ? { layer: op.ebene } : {}),
          ...(pos && !o.objekt.startsWith('bg_')
            ? { at: { ...o.at, x: r1(pos.x), y: r1(pos.y), ...(pos.s ? { s: pos.s } : {}) } }
            : {}),
        }));
        zuletzt = r.id;
        break;
      }
      case 'add_text': {
        const typ = op.typ as 'erzaehl' | 'blase' | 'wissen';
        const r = textHinzufuegen(s, typ);
        const pos = op.position as { x: number; y: number } | undefined;
        s = aendereText(r.seite, r.index, (t) => {
          const n: SeitenText = { ...t, text: String(op.text) };
          if (pos) Object.assign(n, { x: r1(pos.x), y: r1(pos.y) });
          if (typ === 'blase') {
            const sprecher = op.sprecher ? objekt(s, String(op.sprecher)) : undefined;
            const z = sprecher?.at ?? sprecher?.end ?? sprecher?.start;
            n.sprecher = String(op.sprecher ?? t.sprecher ?? '?');
            // Zeiger auf den Sprecher (etwas über dem Fußpunkt), sonst unter die Blase
            n.tail =
              z?.x !== undefined && z?.y !== undefined ? [r1(z.x), r1(z.y - 40)] : [n.x + 30, n.y + (n.h ?? 16) + 20];
          }
          return n;
        });
        break;
      }
      case 'set_text': {
        const i = Number(String(op.id).replace(/^t/, ''));
        const st = (op.stufe as Stufe | undefined) ?? stufe;
        s = aendereText(s, i, (t) => ({
          ...t,
          text: typeof t.text === 'string' ? String(op.text) : { ...t.text, [st]: String(op.text) },
        }));
        break;
      }
      case 'delete':
        s = objektLoeschen(s, String(op.id));
        break;
      case 'copy': {
        const r = instanzKopieren(s, String(op.id), bild);
        if (r) {
          s = r.seite;
          zuletzt = r.id;
        }
        break;
      }
      case 'reorder':
        s = aendereObjekt(s, String(op.id), (o) => ({ ...o, layer: Number(op.ebene) }));
        zuletzt = String(op.id);
        break;
      case 'set_background': {
        const bg = s.objekte.find((o) => o.objekt.startsWith('bg_') && (o.layer ?? 2) <= 0.5);
        if (bg) s = aendereObjekt(s, bg.id, (o) => ({ ...o, objekt: String(op.katalog), p: undefined }));
        else s = instanzEinfuegen(s, String(op.katalog)).seite;
        break;
      }
    }
  }
  return { seite: s, zuletzt };
}

/** Lesbarer Satz je Operation (Admin-Ansicht; technisch darf sie sein). */
export function beschreibung(op: KiOperation): string {
  const w = WERTE.filter((k) => typeof op[k] === 'number')
    .map((k) => `${k}=${op[k]}`)
    .join(', ');
  switch (op.op) {
    case 'transform':
      return `${op.id}: ${w} (${op.bild === 'ende' ? 'Endbild' : op.bild === 'start' ? 'Startbild' : 'beide Bilder'})`;
    case 'set_variant':
      return `${op.id}: ${op.achse} = ${String(op.wert)}`;
    case 'add_instance':
      return `neu: ${op.katalog}${op.position ? ` bei x=${(op.position as { x: number }).x}, y=${(op.position as { y: number }).y}` : ''}`;
    case 'add_text':
      return `neuer Text (${op.typ}): „${op.text}“`;
    case 'set_text':
      return `Text ${op.id}: „${op.text}“`;
    case 'delete':
      return `${op.id} löschen`;
    case 'copy':
      return `${op.id} kopieren`;
    case 'reorder':
      return `${op.id}: Ebene ${op.ebene}`;
    case 'set_background':
      return `Hintergrund: ${op.katalog}`;
    default:
      return op.op;
  }
}
