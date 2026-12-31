// Render-Kern (specs/01 §4): eine Logik für Player, Editor, Thumbnails und alle Exporte.
export { cond } from './bedingung';
export type { Katalog } from './katalog';
export { ease, frame, lerp, type Frame } from './morph';
export {
  DEFAULT_P,
  FARBEN,
  FELLFARBEN,
  GEO,
  GESCHENKE,
  TIERE,
  WOHNORTE,
  figurStandard,
  geoXY,
} from './personalisierung';
export { PLATZHALTER_OBJEKTE, platzhalterKatalog, symbolSvg } from './platzhalter';
export { fillSlot, renderPage, textAktiv, textInhalt, type RenderOptionen } from './seite';
export { DEFS } from './svg';
export { STUFEN, fillText, genitiv, pickText, rollen } from './text';
export type * from './typen';
export { mitIndividuellen, rolleVon, zeichnungFuer } from './individuell';
export {
  istAnimiert,
  mischKatalog,
  passendeVariante,
  svgInhalt,
  type SvgObjekt,
  type SvgVariante,
} from './mischkatalog';
export { starteAnimationen, zeichneAbgleichend } from './animation';
