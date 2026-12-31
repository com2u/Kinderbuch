// Individuelle Figuren (docs/03 Nr. 150): Hat die Familie für eine Rolle eine Zeichnung aus einem Foto, ersetzt sie die
// Baukasten-Figur in allen Geschichten. Die SVGs hat der Server geprüft; je Haltung gibt es eine eigene Zeichnung.
import type { Katalog } from './katalog';
import { svgInhalt } from './mischkatalog';
import type { IndividuellRolle, Parameter, Personalisierung, Pose } from './typen';

/** Zu welcher Rolle ein Katalog-Objekt mit diesen Parametern gehört. */
export function rolleVon(objekt: string, p: Parameter): IndividuellRolle | null {
  switch (objekt) {
    case 'kind':
    case 'geschwister':
    case 'haustier':
      return objekt;
    case 'elternteil':
      return ['mama', 'papa', 'oma', 'opa'].includes(String(p.rolle)) ? (p.rolle as IndividuellRolle) : null;
    case 'freund':
      return p.v === 2 ? 'freund2' : 'freund1';
    default:
      return null;
  }
}

function poseVon(p: Parameter): Pose {
  if (p.arms === 'up') return 'up';
  if (p.arms === 'down' || p.schlaf === true) return 'down';
  return 'wave';
}

/** Fehlt die gewünschte Haltung, nimmt die Figur die vorhandene. */
export function zeichnungFuer(P: Personalisierung, rolle: IndividuellRolle, pose: Pose): string | undefined {
  const posen = P.individuell?.[rolle]?.posen;
  return posen?.[pose] ?? posen?.wave ?? posen?.down ?? posen?.up;
}

export function mitIndividuellen(basis: Katalog): Katalog {
  return {
    zeichne(objekt, p, P, skala) {
      const rolle = P.individuell ? rolleVon(objekt, p) : null;
      const pose = poseVon(p);
      const svg = rolle ? zeichnungFuer(P, rolle, pose) : undefined;
      if (!rolle || !svg) return basis.zeichne(objekt, p, P, skala);
      return `<g>${svgInhalt(svg, `ind-${rolle}-${pose}`)}</g>`;
    },
    rahmen: (objekt) => basis.rahmen(objekt),
    kennt: (objekt) => basis.kennt(objekt),
  };
}
