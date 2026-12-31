import { useEffect, useRef, type ReactNode } from 'react';
import { renderPage, starteAnimationen, zeichneAbgleichend, type Personalisierung, type Seite } from '../render';
import { SEITE_FERTIG_MS, SEITE_GESAMT_MS, morphT } from './ablauf';
import { useKatalog } from '../app/katalog';

interface Props {
  seite: Seite;
  P: Personalisierung;
  /** Erhöht sich bei jedem neuen Durchlauf (Seitenwechsel, „noch einmal“) */
  lauf: number;
  /** fester Zeitpunkt statt Animation (Startbild/Endbild); null = Animation */
  festT: number | null;
  /** ganze Geschichte abspielen: nach dem Endbild weiterblättern */
  abspielen: boolean;
  onSeiteFertig: () => void;
  onWischen: (richtung: -1 | 1) => void;
  label: string;
  /** Bildtakt anzeigen (Entwicklung: ?fps=1) */
  fpsAnzeigen?: boolean;
  /** Index des Textes, der gerade vorgelesen wird (wird hervorgehoben) */
  liest?: number | null;
  /** Knöpfe über dem Bild, in Prozent der Seite positioniert (▶ zum Vorlesen) */
  ebene?: ReactNode;
}

const reduzierteBewegung = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Zeigt die Seite als Inline-SVG aus dem Render-Kern. Während des Morphs wird direkt ins DOM gezeichnet
 * (ohne React-Neuaufbau je Bild), damit die Animation flüssig bleibt.
 */
export function Buehne({
  seite,
  P,
  lauf,
  festT,
  abspielen,
  onSeiteFertig,
  onWischen,
  label,
  fpsAnzeigen,
  liest = null,
  ebene,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { katalog } = useKatalog();
  const fpsRef = useRef<HTMLSpanElement>(null);
  const fertigRef = useRef(onSeiteFertig);
  const liestRef = useRef(liest);
  const markiere = () => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll('[data-tid].liest').forEach((g) => g.classList.remove('liest'));
    if (liestRef.current !== null) el.querySelector(`[data-tid="${liestRef.current}"]`)?.classList.add('liest');
  };
  useEffect(() => {
    liestRef.current = liest;
    markiere();
  }, [liest]);
  useEffect(() => {
    fertigRef.current = onSeiteFertig;
  }, [onSeiteFertig]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let letztesT = -1;
    let zaehler = 0;
    let seit = performance.now();
    const zeichne = (t: number) => {
      if (t === letztesT) return;
      letztesT = t;
      // Animierte Objekte bleiben im Übergang erhalten (nur Lage und Deckkraft ändern sich), damit sie weiterlaufen
      if (zeichneAbgleichend(el, renderPage(seite, t, P, { katalog, textIds: true, ids: true }))) starteAnimationen(el);
      markiere();
      if (fpsRef.current) {
        zaehler++;
        const jetzt = performance.now();
        if (jetzt - seit >= 500) {
          fpsRef.current.textContent = `${Math.round((zaehler * 1000) / (jetzt - seit))} fps`;
          zaehler = 0;
          seit = jetzt;
        }
      }
    };
    if (festT !== null) {
      zeichne(festT);
      return;
    }
    if (reduzierteBewegung()) {
      zeichne(1);
      if (abspielen) {
        const id = window.setTimeout(() => fertigRef.current(), SEITE_GESAMT_MS - SEITE_FERTIG_MS);
        return () => window.clearTimeout(id);
      }
      return;
    }
    let frame = 0;
    let start: number | null = null;
    const schritt = (jetzt: number) => {
      start ??= jetzt;
      const ms = jetzt - start;
      zeichne(morphT(ms));
      if (abspielen ? ms < SEITE_GESAMT_MS : ms < SEITE_FERTIG_MS) {
        frame = requestAnimationFrame(schritt);
      } else if (abspielen) {
        fertigRef.current();
      }
    };
    zeichne(0);
    frame = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(frame);
  }, [seite, P, lauf, festT, abspielen, katalog]);

  // Wischen mit Finger oder Maus
  const startX = useRef<number | null>(null);
  return (
    <>
      {fpsAnzeigen && (
        <span ref={fpsRef} className="fps" data-testid="fps" aria-hidden="true">
          – fps
        </span>
      )}
      <div className="buehne-huelle">
        <div
          ref={ref}
          className="buehne"
          role="img"
          aria-label={label}
          data-testid="buehne"
          onPointerDown={(e) => {
            startX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 50) onWischen(dx < 0 ? 1 : -1);
          }}
        />
        {ebene && (
          <div className="buehne__ebene">
            <div className="buehne__flaeche">{ebene}</div>
          </div>
        )}
      </div>
    </>
  );
}
