// Render-Kern: Seite + Personalisierung + t (0..1) → vollständiges SVG (specs/01 §4).
// Port von renderPage/renderText aus prototypes/vorlayout (Script `engine`). Gleiche Logik für Player, Editor,
// Thumbnails und alle Exporte.
import { cond } from './bedingung';
import type { Katalog } from './katalog';
import { ease, frame } from './morph';
import { FARBEN, GESCHENKE } from './personalisierung';
import { platzhalterKatalog } from './platzhalter';
import { DEFS, esc, n } from './svg';
import { fillText, pickText } from './text';
import type { Personalisierung, Seite, SeitenText, TextTyp } from './typen';

export interface RenderOptionen {
  /** Platzhalter-Rahmen mit Beschriftung einblenden (Admin-Ansicht) */
  placeholders?: boolean;
  /** data-oid / data-tid für Auswahl im Editor */
  ids?: boolean;
  /** nur data-tid an den Texten (Player: Hervorhebung beim Vorlesen) */
  textIds?: boolean;
  /** keine Textebenen zeichnen (PDF A4 hoch: Text steht im Textband unter dem Bild) */
  ohneText?: boolean;
  /** Katalog für die Grafiken (Standard: Platzhaltergrafiken) */
  katalog?: Katalog;
}

const STY: Record<TextTyp, string> = {
  titel:
    'font:800 118px/1.1 system-ui,sans-serif;color:#2b2d42;text-align:center;text-shadow:0 0 18px #fff,0 0 8px #fff;',
  titelhell: 'font:800 118px/1.1 system-ui,sans-serif;color:#fff8e1;text-align:center;text-shadow:0 0 14px #1b2a49;',
  untertitelhell: 'font:600 64px/1.2 system-ui,sans-serif;color:#fff8e1;text-align:center;',
  untertitel: 'font:600 64px/1.2 system-ui,sans-serif;color:#2b2d42;text-align:center;text-shadow:0 0 12px #fff;',
  erzaehl:
    'font:500 56px/1.38 system-ui,sans-serif;color:#2b2d42;background:rgba(255,255,255,.9);border-radius:32px;padding:22px 32px;box-shadow:0 4px 0 rgba(0,0,0,.08);',
  blase:
    'font:700 52px/1.25 system-ui,sans-serif;color:#2b2d42;background:#fff;border:7px solid #2b2d42;border-radius:70px;padding:12px 30px;display:flex;align-items:center;justify-content:center;text-align:center;',
  wissen:
    'font:500 42px/1.35 system-ui,sans-serif;color:#3d3420;background:#fff6cc;border:6px solid #f2c14e;border-radius:28px;padding:18px 26px;',
};

/** Fertiger Text einer Textebene (Stufe gewählt, Platzhalter eingesetzt). */
export const textInhalt = (tx: SeitenText, P: Personalisierung): string => fillText(pickText(tx.text, P), P);

/** Ist die Textebene bei dieser Personalisierung überhaupt Teil der Seite? (unabhängig von t) */
export const textAktiv = (tx: SeitenText, P: Personalisierung): boolean =>
  !(tx.typ === 'wissen' && P.stufe !== '6-8') && (!tx.cond || cond(tx.cond, P));

function renderText(tx: SeitenText, P: Personalisierung, op: number): string {
  if (op <= 0.001) return '';
  const txt = esc(textInhalt(tx, P));
  let out = '';
  if (tx.typ === 'blase' && tx.tail) {
    const [tX, tY] = tx.tail;
    // ohne Höhe zeigt der Zeiger wie im Prototyp immer von der Oberkante aus
    const below = tx.h !== undefined && tY > tx.y + tx.h;
    const by = below ? tx.y + (tx.h as number) - 1 : tx.y + 1;
    const bx = Math.max(tx.x + 10, Math.min(tx.x + tx.w - 10, tX));
    out += `<polygon points="${n(bx - 4.5)},${n(by)} ${n(bx + 4.5)},${n(by)} ${n(tX)},${n(tY)}" fill="#fff" stroke="#2b2d42" stroke-width=".7" stroke-linejoin="round"/>`;
  }
  const label = tx.typ === 'wissen' ? '<b style="display:block;color:#b07d00">Wusstest du?</b>' : '';
  const h = tx.h || 110;
  out +=
    `<foreignObject x="0" y="0" width="${tx.w * 10}" height="${h * 10}" transform="translate(${tx.x} ${tx.y}) scale(.1)">` +
    `<div xmlns="http://www.w3.org/1999/xhtml" style="${STY[tx.typ]}${tx.h ? `height:${tx.h * 10}px;box-sizing:border-box;` : ''}">${label}${txt}</div></foreignObject>`;
  return `<g opacity="${n(op)}">${out}</g>`;
}

/** Größe des Geschenkinhalts (BOX im Vorlayout); Katalog-Wünsche werden darauf eingepasst. */
const GESCHENK_BOX: [number, number] = [44, 34];

/**
 * Eine Instanz zeichnen. Ergänzungen gegenüber dem Vorlayout (docs/03 Nr. 131, 132):
 * `p.farbe` ersetzt die Lieblingsfarbe nur für diese Instanz; ein Geschenk aus dem Katalog (P.geschenk = Kennung
 * eines Objekts mit Kennzeichen „wunsch“) erscheint als Geschenkinhalt, eingepasst in dessen Größe.
 */
export function zeichneInstanz(
  katalog: Katalog,
  objekt: string,
  p: Record<string, unknown>,
  P: Personalisierung,
  skala: number,
): string {
  // Wahl beim Personalisieren (P.objekte) füllt nur, was die Instanz selbst nicht festlegt
  const eigene = P.objekte?.[objekt];
  if (eigene) p = { ...eigene, ...p };
  const PI = p.farbe ? { ...P, farbe: String(p.farbe) } : P;
  if (objekt === 'geschenkinhalt' && !(PI.geschenk in GESCHENKE) && katalog.kennt(PI.geschenk)) {
    const [w, h] = katalog.rahmen(PI.geschenk);
    const k = Math.min(GESCHENK_BOX[0] / (w || 1), GESCHENK_BOX[1] / (h || 1), 1);
    return `<g transform="scale(${n(k)})">${katalog.zeichne(PI.geschenk, {}, PI, skala * k)}</g>`;
  }
  return katalog.zeichne(objekt, p, PI, skala);
}

/** Beschriftung eines Platzhalter-Rahmens, z. B. „Bild · kuchen.kerzen-5“. */
export const fillSlot = (s: string, P: Personalisierung): string =>
  s
    .replace('{alter}', String(P.alter))
    .replace('{tier}', P.tier)
    .replace('{geschenk}', P.geschenk)
    .replace('{farbe}', FARBEN[P.farbe] || P.farbe)
    .replace('{kuscheltier}', P.kuscheltier)
    .replace('{reiseziel}', P.reiseziel)
    .replace('{verkehrsmittel}', P.verkehrsmittel);

/**
 * Rendert eine Seite zum Zeitpunkt t (0 = Startbild, 1 = Endbild) als SVG im Format A4 quer (297 × 210 mm).
 * Objekte werden nach Ebene (`layer`, Standard 2) und Reihenfolge gezeichnet, Texte liegen darüber.
 */
export function renderPage(seite: Seite, t: number, P: Personalisierung, opt: RenderOptionen = {}): string {
  const katalog = opt.katalog ?? platzhalterKatalog;
  const e = ease(t);
  const liste = seite.objekte
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => cond(o.cond, P))
    .sort((a, b) => (a.o.layer ?? 2) - (b.o.layer ?? 2) || a.i - b.i);
  let body = '';
  let overlay = '';
  for (const { o } of liste) {
    const f = frame(o, t, P);
    if (f.o <= 0.001) continue;
    const sx = o.flip ? -f.s : f.s;
    body +=
      `<g${opt.ids ? ` data-oid="${o.id}"` : ''} transform="translate(${n(f.x)} ${n(f.y)}) rotate(${n(f.r)}) scale(${n(sx)} ${n(f.s)})" opacity="${n(f.o)}">` +
      zeichneInstanz(katalog, o.objekt, o.p || {}, P, f.s * (o.lw || 1)) +
      '</g>';
    if (opt.placeholders && o.slot) {
      const [bw, bh] = katalog.rahmen(o.objekt);
      const w = bw * f.s;
      const h = bh * f.s;
      const y0 = o.objekt === 'girlande' ? f.y - 2 : f.y - h;
      const col = o.slot.startsWith('Avatar') ? '#2e6fd8' : o.slot.startsWith('Farbe') ? '#d6336c' : '#c98a00';
      overlay +=
        `<rect x="${n(f.x - w / 2)}" y="${n(y0)}" width="${n(w)}" height="${n(h)}" fill="${col}" fill-opacity=".07" stroke="${col}" stroke-width=".6" stroke-dasharray="2.5 1.5" rx="2"/>` +
        `<text x="${n(f.x - w / 2 + 1)}" y="${n(y0 - 1.4)}" font-size="3.6" font-family="system-ui" font-weight="700" fill="${col}">${esc(fillSlot(o.slot, P))}</text>`;
    }
  }
  for (const [ti, tx] of (opt.ohneText ? [] : seite.texte || []).entries()) {
    if (!textAktiv(tx, P)) continue;
    const op = tx.zeigen === 'ende' ? e : tx.zeigen === 'start' ? 1 - e : 1;
    body += opt.ids || opt.textIds ? `<g data-tid="${ti}">${renderText(tx, P, op)}</g>` : renderText(tx, P, op);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 297 210">${DEFS}<rect width="297" height="210" fill="#fff"/>${body}${overlay}</svg>`;
}
