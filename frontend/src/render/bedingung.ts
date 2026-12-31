// Bedingungen `cond` für Objekte und Texte (specs/04 §5.5).
import type { Personalisierung } from './typen';

/**
 * - `feld:wert` → Personalisierungsfeld ist gleich, `feld!wert` → ungleich
 * - `mama`, `papa`, `geschwister` → Besetzung (bei „beide“ sind Mama und Papa sichtbar)
 * - leer oder unbekannt → sichtbar
 */
export function cond(c: string | undefined, P: Personalisierung): boolean {
  if (!c) return true;
  const m = c.match(/^(\w+)([:!])(.+)$/);
  if (m) return (String(P[m[1] as keyof Personalisierung]) === m[3]) === (m[2] === ':');
  const besetzung: Record<string, boolean> = {
    mama: ['beide', 'mama'].includes(P.eltern),
    papa: ['beide', 'papa'].includes(P.eltern),
    geschwister: +P.geschwister > 0,
  };
  return besetzung[c] ?? true;
}
