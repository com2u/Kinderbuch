// Morph zwischen Startbild (t = 0) und Endbild (t = 1) (specs/04 §3).
import { geoXY } from './personalisierung';
import type { Instanz, Personalisierung, Zustand } from './typen';

export interface Frame {
  x: number;
  y: number;
  s: number;
  r: number;
  o: number;
}

/** Ease-in-out (quadratisch). */
export const ease = (t: number): number => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const D0: Frame = { x: 0, y: 0, s: 1, r: 0, o: 1 };

type Voll = Frame & Zustand;

function resolvePos(p: Voll, P: Personalisierung): Voll {
  if (!p.geo) return p;
  const g = geoXY(p.geo === '$wohnort' ? P.wohnort : p.geo);
  if (!g) return { ...p, o: 0 }; // unbekannter Ort: Objekt ausblenden
  const [x, y] = g;
  return { ...p, x: x + (p.dx || 0), y: y + (p.dy || 0) };
}

/** Position, Skalierung, Drehung und Deckkraft eines Objekts zum Zeitpunkt t (0..1). */
export function frame(o: Instanz, t: number, P: Personalisierung): Frame {
  const A = resolvePos({ ...D0, ...o.at, ...o.start } as Voll, P);
  const B = resolvePos({ ...D0, ...o.at, ...o.end } as Voll, P);
  const e = ease(t);
  return {
    x: lerp(A.x, B.x, e),
    y: lerp(A.y, B.y, e),
    s: lerp(A.s, B.s, e),
    r: lerp(A.r, B.r, e),
    o: lerp(A.o, B.o, e),
  };
}
