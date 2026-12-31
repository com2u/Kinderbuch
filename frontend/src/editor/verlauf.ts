// Verlauf je Seite mit Rückgängig/Wiederholen (specs/06 §8). Abnahme WP-06: mindestens 50 Schritte.
import type { Seite } from '../render';

export const VERLAUF_GRENZE = 100;
/** Änderungen mit derselben Gruppe kurz hintereinander (Tippen, Pfeiltasten) bilden einen Schritt. */
export const GRUPPE_MS = 1000;

export interface SeitenVerlauf {
  aktuell: Seite;
  zurueck: Seite[];
  vor: Seite[];
  gruppe?: string;
  gruppeZeit?: number;
}

export const neuerVerlauf = (seite: Seite): SeitenVerlauf => ({ aktuell: seite, zurueck: [], vor: [] });

/**
 * Neue Fassung übernehmen. `vorher` = Stand vor der Änderung (bei Ziehen: Stand beim Loslegen),
 * `gruppe` fasst schnelle Folgeänderungen zusammen.
 */
export function aendern(
  v: SeitenVerlauf,
  neu: Seite,
  opt: { vorher?: Seite; gruppe?: string; jetzt?: number } = {},
): SeitenVerlauf {
  const jetzt = opt.jetzt ?? Date.now();
  const zusammen =
    opt.gruppe !== undefined &&
    opt.gruppe === v.gruppe &&
    v.gruppeZeit !== undefined &&
    jetzt - v.gruppeZeit < GRUPPE_MS;
  if (zusammen) return { ...v, aktuell: neu, vor: [], gruppeZeit: jetzt };
  const zurueck = [...v.zurueck, opt.vorher ?? v.aktuell].slice(-VERLAUF_GRENZE);
  return { aktuell: neu, zurueck, vor: [], gruppe: opt.gruppe, gruppeZeit: jetzt };
}

/** Anzeige ohne Verlaufseintrag (z. B. während des Ziehens). */
export const vorschau = (v: SeitenVerlauf, neu: Seite): SeitenVerlauf => ({ ...v, aktuell: neu });

export function rueckgaengig(v: SeitenVerlauf): SeitenVerlauf {
  if (!v.zurueck.length) return v;
  const zurueck = v.zurueck.slice(0, -1);
  return { aktuell: v.zurueck[v.zurueck.length - 1], zurueck, vor: [v.aktuell, ...v.vor] };
}

export function wiederholen(v: SeitenVerlauf): SeitenVerlauf {
  if (!v.vor.length) return v;
  const [naechste, ...rest] = v.vor;
  return { aktuell: naechste, zurueck: [...v.zurueck, v.aktuell], vor: rest };
}
