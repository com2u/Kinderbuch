// Personalisierung einer Geschichte: im Projekt gespeichert, im Browser gemerkt (bis zum Login in Phase 6).
import { useCallback, useEffect, useRef, useState } from 'react';
import { projektAendern, projektAnlegen, projektLesen, type Werte } from '../api/projekte';

const SCHLUESSEL = 'rpf.projekte';
const SPEICHERN_NACH_MS = 500;

function merkliste(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(SCHLUESSEL) || '{}') as Record<string, string>;
  } catch {
    return {};
  }
}

function merken(storyId: string, zugang: string) {
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify({ ...merkliste(), [storyId]: zugang }));
  } catch {
    /* ohne Speicher gilt die Personalisierung nur für diesen Besuch */
  }
}

/**
 * Liefert die Werte der Personalisierung und `setze`, das sofort wirkt und kurz danach speichert.
 * Ist der Dienst nicht erreichbar, funktioniert alles weiter – nur ohne Speichern.
 */
export function useProjekt(storyId: string) {
  const [stand, setStand] = useState<{ storyId: string; werte: Werte }>({ storyId: '', werte: {} });
  const zugang = useRef<string | null>(null);
  const offen = useRef<Werte>({});
  const timer = useRef<number | undefined>(undefined);

  const speichern = useCallback(() => {
    const z = zugang.current;
    const teil = offen.current;
    if (!z || !Object.keys(teil).length) return;
    offen.current = {};
    projektAendern(z, teil).catch(() => {
      offen.current = { ...teil, ...offen.current }; // beim nächsten Mal erneut versuchen
    });
  }, []);

  useEffect(() => {
    let aktiv = true;
    zugang.current = null;
    const bekannt = merkliste()[storyId];
    const laden = bekannt
      ? projektLesen(bekannt).catch((e: { status?: number }) => {
          if (e.status === 404) return projektAnlegen(storyId);
          throw e;
        })
      : projektAnlegen(storyId);
    laden
      .then((p) => {
        if (!aktiv) return;
        zugang.current = p.zugang;
        merken(storyId, p.zugang);
        // Änderungen, die vor dem Laden gemacht wurden, gewinnen
        setStand((alt) => ({
          storyId,
          werte: { ...p.personalisierung, ...(alt.storyId === storyId ? alt.werte : {}) },
        }));
      })
      .catch(() => {
        /* Dienst nicht erreichbar: lokal weiterarbeiten */
      });
    return () => {
      aktiv = false;
      window.clearTimeout(timer.current);
      speichern(); // Offenes noch für diese Geschichte speichern
    };
  }, [storyId, speichern]);

  const setze = useCallback(
    (teil: Werte) => {
      setStand((alt) => ({ storyId, werte: { ...(alt.storyId === storyId ? alt.werte : {}), ...teil } }));
      offen.current = { ...offen.current, ...teil };
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(speichern, SPEICHERN_NACH_MS);
    },
    [storyId, speichern],
  );

  return { werte: stand.storyId === storyId ? stand.werte : {}, setze };
}
