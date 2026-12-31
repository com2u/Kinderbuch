// Aktiver Katalog der App: Platzhaltergrafiken + freigegebene SVG-Versionen (docs/03 Nr. 109).
import { createContext, useContext } from 'react';
import { mitIndividuellen, platzhalterKatalog, type Katalog } from '../render';

export const KatalogKontext = createContext<{
  katalog: Katalog;
  stand: number;
  neuLaden: () => void;
  /** Vorschaubild je Objekt mit freigegebener SVG-Version */
  svgUrl: Record<string, string>;
}>({
  katalog: mitIndividuellen(platzhalterKatalog),
  stand: 0,
  neuLaden: () => {},
  svgUrl: {},
});

export const useKatalog = () => useContext(KatalogKontext);
