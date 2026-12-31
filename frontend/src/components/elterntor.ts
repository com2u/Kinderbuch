// Eltern-Tor (specs/07 §5, docs/03 Nr. 137): Aufgabe, die ein Kind im Kindergartenalter nicht löst.
export const HALTEN_MS = 3000;

export interface Aufgabe {
  a: number;
  b: number;
  ergebnis: number;
}

/** Einmaleins mit Faktoren 6–9 (z. B. 7 × 8); `zufall` liefert Zahlen in [0, 1). */
export function neueAufgabe(zufall: () => number = Math.random, letzte?: Aufgabe): Aufgabe {
  for (let i = 0; i < 20; i++) {
    const a = 6 + Math.floor(zufall() * 4);
    const b = 6 + Math.floor(zufall() * 4);
    if (!letzte || a !== letzte.a || b !== letzte.b) return { a, b, ergebnis: a * b };
  }
  return { a: 7, b: 8, ergebnis: 56 };
}

export function istRichtig(aufgabe: Aufgabe, eingabe: string): boolean {
  return /^\d{1,3}$/.test(eingabe.trim()) && Number(eingabe) === aufgabe.ergebnis;
}
