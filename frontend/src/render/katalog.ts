// Schnittstelle zwischen Render-Kern und Katalog. Bis WP-04 liefert der Platzhalter-Katalog die Grafiken.
import type { Parameter, Personalisierung } from './typen';

export interface Katalog {
  /**
   * SVG-Fragment eines Katalog-Objekts im eigenen Koordinatensystem (Ursprung = Fußpunkt, mm).
   * `skala` ist die aktuelle Skalierung, damit die sichtbare Strichstärke gleich bleibt.
   */
  zeichne(objekt: string, p: Parameter, P: Personalisierung, skala: number): string;
  /** Größe des Platzhalter-Rahmens [Breite, Höhe] in Objekt-Einheiten (für die Admin-Ansicht). */
  rahmen(objekt: string): [number, number];
  /** Ob das Objekt im Katalog bekannt ist. */
  kennt(objekt: string): boolean;
}
