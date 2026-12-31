// Bildquelle für Vorschauen von Katalog-Objekten (Liste, Katalog-Seite, Personalisierung).
import { useMemo } from 'react';
import { useKatalog } from '../app/katalog';
import { vorschauViewBox } from '../editor/katalogMeta';
import { symbolSvg, type Personalisierung } from '../render';

/** Bildquelle der Vorschau: freigegebene SVG-Version, sonst die Platzhaltergrafik (mit Varianten-Schlüssel). */
export function useVorschauSrc(objekt: string, P: Personalisierung, params: Record<string, unknown> = {}) {
  const { svgUrl } = useKatalog();
  const schluessel = JSON.stringify(params);
  return useMemo(() => {
    const werte = JSON.parse(schluessel) as Record<string, unknown>;
    if (svgUrl[objekt] && !Object.keys(werte).length) return svgUrl[objekt];
    let svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>';
    try {
      svg = symbolSvg(objekt, werte, P, vorschauViewBox(objekt));
    } catch {
      /* manche Grafiken brauchen Parameter der Seite (z. B. ortsicon) – dann ohne Vorschau */
    }
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }, [objekt, P, svgUrl, schluessel]);
}
