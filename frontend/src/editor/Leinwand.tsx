import { useLayoutEffect, useRef } from 'react';
import { renderPage, starteAnimationen, type Personalisierung, type Seite, type SeitenText } from '../render';
import {
  drehe,
  objekt,
  skaliere,
  textVerschieben,
  verschiebbar,
  verschiebe,
  werte,
  type Auswahl,
  type Bild,
  type Werte,
} from './operationen';
import { useKatalog } from '../app/katalog';

const NS = 'http://www.w3.org/2000/svg';
/** Griffe: sichtbar ~14 px, Trefferfläche mindestens 44 px (specs/07 §1) */
const GRIFF_PX = 7;
const TREFFER_PX = 22;

interface Props {
  seite: Seite;
  P: Personalisierung;
  t: number;
  bild: Bild;
  /** false während der Morph-Vorschau: nur ansehen */
  bearbeitbar: boolean;
  auswahl: Auswahl;
  ausgeblendet: Set<string>;
  onAuswahl: (a: Auswahl) => void;
  onLive: (seite: Seite) => void;
  onFertig: (vorher: Seite, nachher: Seite) => void;
}

interface Ziehen {
  art: 'move' | 'scale' | 'rot' | 'text';
  vorher: Seite;
  id?: string;
  index?: number;
  werte?: Werte;
  text?: SeitenText;
  pt: DOMPoint;
  letzte?: Seite;
}

function svgPunkt(svg: SVGSVGElement, x: number, y: number): DOMPoint | null {
  const ctm = svg.getScreenCTM?.();
  if (!ctm) return null;
  return new DOMPoint(x, y).matrixTransform(ctm.inverse());
}

interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** Alle Objekte und Texte unter dem Punkt, von vorne nach hinten (auch verdeckte). */
function treffer(x: number, y: number, ziel: Element): Element[] {
  const liste = typeof document.elementsFromPoint === 'function' ? document.elementsFromPoint(x, y) : [ziel];
  const aus: Element[] = [];
  for (const el of liste) {
    const g = el.closest?.('[data-oid],[data-tid]');
    if (g && !aus.includes(g)) aus.push(g);
  }
  return aus;
}

const kennung = (g: Element) => g.getAttribute('data-oid') ?? `t${g.getAttribute('data-tid')}`;

function auswahlZeichnen(svg: SVGSVGElement, auswahl: Auswahl, griffe: boolean): Box | null {
  if (!auswahl) return null;
  const el = svg.querySelector(
    auswahl.art === 'objekt' ? `[data-oid="${CSS.escape(auswahl.id)}"]` : `[data-tid="${auswahl.index}"]`,
  );
  const ctm = svg.getScreenCTM?.();
  if (!el || !ctm) return null;
  const r = el.getBoundingClientRect();
  if (!r.width && !r.height) return null;
  const a = svgPunkt(svg, r.left, r.top)!;
  const b = svgPunkt(svg, r.right, r.bottom)!;
  const k = 1 / ctm.a; // SVG-Einheiten je Bildschirmpixel
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('data-auswahl', '');
  let h = `<rect x="${a.x}" y="${a.y}" width="${b.x - a.x}" height="${b.y - a.y}" fill="none" stroke="#7b2cbf" stroke-width="${1.5 * k}" stroke-dasharray="${5 * k} ${3 * k}" pointer-events="none"/>`;
  if (griffe) {
    const mx = (a.x + b.x) / 2;
    const ry = a.y - 26 * k;
    h +=
      `<line x1="${mx}" y1="${a.y}" x2="${mx}" y2="${ry}" stroke="#7b2cbf" stroke-width="${1.2 * k}" pointer-events="none"/>` +
      `<circle data-h="scale" cx="${b.x}" cy="${b.y}" r="${TREFFER_PX * k}" fill="transparent" style="cursor:nwse-resize"/>` +
      `<rect x="${b.x - GRIFF_PX * k}" y="${b.y - GRIFF_PX * k}" width="${2 * GRIFF_PX * k}" height="${2 * GRIFF_PX * k}" fill="#fff" stroke="#7b2cbf" stroke-width="${1.5 * k}" pointer-events="none"/>` +
      `<circle data-h="rot" cx="${mx}" cy="${ry}" r="${TREFFER_PX * k}" fill="transparent" style="cursor:grab"/>` +
      `<circle cx="${mx}" cy="${ry}" r="${GRIFF_PX * k}" fill="#fff" stroke="#7b2cbf" stroke-width="${1.5 * k}" pointer-events="none"/>`;
  }
  g.innerHTML = h;
  svg.appendChild(g);
  return { x0: a.x, y0: a.y, x1: b.x, y1: b.y };
}

/** Bearbeitbare Seite: Antippen wählt aus, Ziehen verschiebt, Griffe skalieren (Ecke) und drehen (Kreis oben).
 * Im Rahmen des ausgewählten Objekts wird immer dieses gezogen – auch wenn es hinter anderen liegt.
 * Nochmals Antippen (ohne Ziehen) wählt das nächste Objekt dahinter. */
export function Leinwand(props: Props) {
  const { seite, P, t, bearbeitbar, auswahl, ausgeblendet } = props;
  const ref = useRef<HTMLDivElement>(null);
  const { katalog } = useKatalog();
  const propsRef = useRef(props);
  const boxRef = useRef<Box | null>(null);
  useLayoutEffect(() => {
    propsRef.current = props;
  });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sichtbar = ausgeblendet.size
      ? { ...seite, objekte: seite.objekte.filter((o) => !ausgeblendet.has(o.id)) }
      : seite;
    el.innerHTML = renderPage(sichtbar, t, P, { ids: true, katalog });
    starteAnimationen(el);
    const svg = el.querySelector('svg');
    const o = auswahl?.art === 'objekt' ? objekt(seite, auswahl.id) : undefined;
    boxRef.current = svg ? auswahlZeichnen(svg, auswahl, bearbeitbar && !!o && verschiebbar(o)) : null;
  }, [seite, P, t, auswahl, ausgeblendet, bearbeitbar, katalog]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = propsRef.current;
    const svg = ref.current?.querySelector('svg');
    if (!svg) return;
    const pt = svgPunkt(svg, e.clientX, e.clientY);
    const ziel = e.target as Element;
    let ziehen: Ziehen | null = null;

    const griff = ziel.getAttribute?.('data-h');
    if (griff && p.auswahl?.art === 'objekt' && pt && p.bearbeitbar) {
      const o = objekt(p.seite, p.auswahl.id)!;
      ziehen = { art: griff as 'scale' | 'rot', vorher: p.seite, id: o.id, werte: werte(o, p.bild), pt };
    } else {
      const unter = treffer(e.clientX, e.clientY, ziel);
      // Nur ein verschiebbares Objekt (oder ein Text) hält die Auswahl fest; ein gesperrter Hintergrund nicht.
      const ausgewaehlt = p.auswahl?.art === 'objekt' ? objekt(p.seite, p.auswahl.id) : undefined;
      const gewaehlt =
        p.auswahl?.art === 'objekt'
          ? ausgewaehlt && verschiebbar(ausgewaehlt) && p.bearbeitbar
            ? p.auswahl.id
            : null
          : p.auswahl?.art === 'text'
            ? `t${p.auswahl.index}`
            : null;
      const box = boxRef.current;
      const imRahmen = !!box && !!pt && pt.x >= box.x0 && pt.x <= box.x1 && pt.y >= box.y0 && pt.y <= box.y1;
      const altes = gewaehlt
        ? (unter.find((g) => kennung(g) === gewaehlt) ??
          (imRahmen
            ? svg.querySelector(
                p.auswahl?.art === 'text' ? `[data-tid="${p.auswahl.index}"]` : `[data-oid="${CSS.escape(gewaehlt)}"]`,
              )
            : null))
        : null;
      const g = altes ?? unter[0];
      if (!g) {
        p.onAuswahl(null);
        return;
      }
      if (altes) {
        // Antippen ohne Ziehen auf das Ausgewählte: zum nächsten Objekt dahinter wechseln
        const x0 = e.clientX;
        const y0 = e.clientY;
        const tippen = (ev: PointerEvent) => {
          window.removeEventListener('pointerup', tippen);
          if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 4 || unter.length < 2) return;
          const i = unter.indexOf(altes);
          const naechstes = unter[(i + 1) % unter.length];
          const id = naechstes.getAttribute('data-oid');
          propsRef.current.onAuswahl(
            id !== null ? { art: 'objekt', id } : { art: 'text', index: Number(naechstes.getAttribute('data-tid')) },
          );
        };
        window.addEventListener('pointerup', tippen);
      }
      const oid = g.getAttribute('data-oid');
      if (oid !== null) {
        p.onAuswahl({ art: 'objekt', id: oid });
        const o = objekt(p.seite, oid);
        if (o && verschiebbar(o) && pt && p.bearbeitbar)
          ziehen = { art: 'move', vorher: p.seite, id: oid, werte: werte(o, p.bild), pt };
      } else {
        const index = Number(g.getAttribute('data-tid'));
        p.onAuswahl({ art: 'text', index });
        if (pt && p.bearbeitbar) ziehen = { art: 'text', vorher: p.seite, index, text: p.seite.texte[index], pt };
      }
    }
    if (!ziehen) return;
    e.preventDefault();
    const z = ziehen;

    const bewegen = (ev: PointerEvent) => {
      const q = propsRef.current;
      const s = ref.current?.querySelector('svg');
      const pp = s && svgPunkt(s, ev.clientX, ev.clientY);
      if (!pp) return;
      const dx = pp.x - z.pt.x;
      const dy = pp.y - z.pt.y;
      const v = z.werte!;
      let neu: Seite;
      if (z.art === 'move') neu = verschiebe(z.vorher, z.id!, q.bild, v.x + dx, v.y + dy);
      else if (z.art === 'scale') {
        const d0 = Math.hypot(z.pt.x - v.x, z.pt.y - v.y) || 1;
        const d1 = Math.hypot(pp.x - v.x, pp.y - v.y);
        neu = skaliere(z.vorher, z.id!, q.bild, (v.s * d1) / d0);
      } else if (z.art === 'rot')
        neu = drehe(z.vorher, z.id!, q.bild, (Math.atan2(pp.y - v.y, pp.x - v.x) * 180) / Math.PI + 90);
      else neu = textVerschieben(z.vorher, z.index!, z.text!, dx, dy);
      z.letzte = neu;
      q.onLive(neu);
    };
    const loslassen = () => {
      // nur echtes Ziehen zählt; ein Tippen ändert nichts an der Seite
      window.removeEventListener('pointermove', bewegen);
      window.removeEventListener('pointerup', loslassen);
      window.removeEventListener('pointercancel', loslassen);
      if (z.letzte) propsRef.current.onFertig(z.vorher, z.letzte);
    };
    window.addEventListener('pointermove', bewegen);
    window.addEventListener('pointerup', loslassen);
    window.addEventListener('pointercancel', loslassen);
  };

  return <div ref={ref} className="leinwand" data-testid="leinwand" onPointerDown={onPointerDown} />;
}
