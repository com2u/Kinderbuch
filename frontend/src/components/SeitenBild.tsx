import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { renderPage, type Personalisierung, type Seite } from '../render';
import { useKatalog } from '../app/katalog';

type Props = {
  seite: Seite;
  P: Personalisierung;
  alt: string;
  t?: number;
};

/**
 * Warteschlange: sichtbar gewordene Kacheln werden nacheinander gezeichnet (eine pro Takt), damit die Seite beim
 * Scrollen durch lange Galerien flüssig bleibt. Wer vorher wieder aus dem Bild läuft, wird aus der Schlange genommen.
 */
const schlange: (() => void)[] = [];
let laeuft = false;
function pumpen() {
  if (laeuft) return;
  laeuft = true;
  const naechster = () => {
    const job = schlange.shift();
    if (!job) {
      laeuft = false;
      return;
    }
    job();
    // dem Browser Zeit zum Zeichnen und Scrollen lassen, bevor die nächste Kachel drankommt
    requestAnimationFrame(() => setTimeout(naechster, 0));
  };
  requestAnimationFrame(naechster);
}
function einreihen(job: () => void): () => void {
  schlange.push(job);
  pumpen();
  return () => {
    const i = schlange.indexOf(job);
    if (i >= 0) schlange.splice(i, 1);
  };
}

function Gezeichnet({ seite, P, alt, t = 1 }: Props) {
  const { katalog } = useKatalog();
  const src = useMemo(
    () => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(renderPage(seite, t, P, { katalog })),
    [seite, P, t, katalog],
  );
  return <img className="seitenbild" src={src} alt={alt} draggable={false} decoding="async" />;
}

/**
 * Kleines, statisches Bild einer Seite (Endbild) als <img>, z. B. für Kacheln und Miniaturen.
 * Berechnet und gezeichnet wird erst, wenn die Kachel (fast) im sichtbaren Bereich ist – große Wimmelbilder
 * in langen Galerien bremsen die Seite so nicht mehr. Bis dahin steht ein leerer Platzhalter in gleicher Größe da.
 */
export const SeitenBild = memo(function SeitenBild(props: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [sichtbar, setSichtbar] = useState(typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (sichtbar || !ref.current) return;
    let abbrechen: (() => void) | undefined;
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        const drin = eintraege.some((e) => e.isIntersecting);
        if (drin && !abbrechen) {
          abbrechen = einreihen(() => {
            setSichtbar(true);
            beobachter.disconnect();
          });
        } else if (!drin && abbrechen) {
          abbrechen();
          abbrechen = undefined;
        }
      },
      { rootMargin: '300px' },
    );
    beobachter.observe(ref.current);
    return () => {
      abbrechen?.();
      beobachter.disconnect();
    };
  }, [sichtbar]);
  if (sichtbar) return <Gezeichnet {...props} />;
  return <span ref={ref} className="seitenbild" aria-hidden="true" />;
});
