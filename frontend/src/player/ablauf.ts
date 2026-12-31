// Zeitablauf je Seite (specs/04 §3): Startbild halten → Morph → Endbild halten.
export const HALTEN_START_MS = 700;
export const MORPH_MS = 2500;
/** beim Abspielen: so lange bleibt das Endbild stehen, bevor es weitergeht (bis zum Vorlesen in WP-16) */
export const HALTEN_ENDE_MS = 2500;

/** Fortschritt t (0..1) des Morphs nach `ms` Millisekunden seit Seitenbeginn. */
export function morphT(ms: number): number {
  if (ms <= HALTEN_START_MS) return 0;
  return Math.min(1, (ms - HALTEN_START_MS) / MORPH_MS);
}

export const SEITE_FERTIG_MS = HALTEN_START_MS + MORPH_MS;
export const SEITE_GESAMT_MS = SEITE_FERTIG_MS + HALTEN_ENDE_MS;
