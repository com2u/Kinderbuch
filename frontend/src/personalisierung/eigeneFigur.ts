import type { IndividuellRolle, Personalisierung } from '../render';

/** Hat die Familie für diese Rolle eine Zeichnung aus einem Foto? */
export const hatEigeneFigur = (P: Personalisierung, figur: IndividuellRolle) =>
  Object.values(P.individuell?.[figur]?.posen ?? {}).some(Boolean);
