import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { mischKatalog, mitIndividuellen, platzhalterKatalog, svgInhalt, type SvgObjekt } from '../render';
import { KatalogKontext } from './katalog';

interface Zeichnen {
  objekt: string;
  version: number;
  varianten: {
    schluessel: Record<string, unknown>;
    url: string;
    breite: number | null;
    hoehe: number | null;
    ursprung: { x?: number; y?: number };
  }[];
}

async function ladeSvgs(signal?: AbortSignal): Promise<Record<string, SvgObjekt>> {
  const res = await fetch('/api/katalog/zeichnen', { signal });
  if (!res.ok) return {};
  const liste = (await res.json()) as Zeichnen[];
  const neu: Record<string, SvgObjekt> = {};
  for (const o of liste) {
    const varianten = await Promise.all(
      o.varianten.map(async (v, i) => {
        const text = await (await fetch(v.url, { signal })).text();
        return { ...v, inhalt: svgInhalt(text, `k-${o.objekt}-${o.version}-${i}`) };
      }),
    );
    neu[o.objekt] = { objekt: o.objekt, version: o.version, varianten, url: o.varianten[0]?.url } as SvgObjekt;
  }
  return neu;
}

/** Lädt die freigegebenen SVG-Versionen; bis dahin (oder ohne Verbindung) gelten die Platzhaltergrafiken. */
export function KatalogProvider({ children }: { children: ReactNode }) {
  const [svgs, setSvgs] = useState<Record<string, SvgObjekt>>({});
  const [stand, setStand] = useState(0);

  const uebernehmen = useCallback((neu: Record<string, SvgObjekt>) => {
    setSvgs(neu);
    setStand((s) => s + 1);
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    ladeSvgs(ctrl.signal).then(uebernehmen, () => {});
    return () => ctrl.abort();
  }, [uebernehmen]);

  const katalog = useMemo(
    () => mitIndividuellen(Object.keys(svgs).length ? mischKatalog(svgs) : platzhalterKatalog),
    [svgs],
  );
  const neuLaden = useCallback(() => void ladeSvgs().then(uebernehmen, () => {}), [uebernehmen]);
  const svgUrl = useMemo(
    () => Object.fromEntries(Object.entries(svgs).map(([k, v]) => [k, (v as SvgObjekt & { url?: string }).url ?? ''])),
    [svgs],
  );
  return <KatalogKontext.Provider value={{ katalog, stand, neuLaden, svgUrl }}>{children}</KatalogKontext.Provider>;
}
