// Mischform (docs/03 Nr. 109): freigegebene SVG-Versionen vor den Platzhaltergrafiken.
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_P,
  mischKatalog,
  passendeVariante,
  platzhalterKatalog,
  renderPage,
  svgInhalt,
  type Seite,
} from '../../src/render';

const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -20 20 20"><defs><linearGradient id="v"/></defs><rect id="r" width="1" height="1" fill="url(#v)"/><use href="#r"/></svg>';

describe('Mischkatalog', () => {
  const katalog = mischKatalog({
    ballon: {
      objekt: 'ballon',
      version: 2,
      varianten: [
        { schluessel: {}, inhalt: svgInhalt(SVG, 'k1'), ursprung: { x: 0, y: 0 }, breite: 20, hoehe: 20 },
        { schluessel: { f: '#e63946' }, inhalt: '<circle data-rot="1"/>', ursprung: { x: 0, y: 0 } },
      ],
    },
  });

  it('IDs werden eindeutig gemacht, die Wurzel entfernt', () => {
    const innen = svgInhalt(SVG, 'k1');
    expect(innen).not.toContain('<svg');
    expect(innen).toContain('id="k1-v"');
    expect(innen).toContain('url(#k1-v)');
    expect(innen).toContain('href="#k1-r"');
  });

  it('wählt die genaueste passende Variante, sonst den Standard', () => {
    expect(katalog.zeichne('ballon', { f: '#e63946' }, DEFAULT_P, 1)).toContain('data-rot');
    expect(katalog.zeichne('ballon', { f: '#000000' }, DEFAULT_P, 1)).toContain('k1-v');
    const obj = { objekt: 'kuchen', version: 1, varianten: [{ schluessel: { n: 5 }, inhalt: 'x', ursprung: {} }] };
    expect(passendeVariante(obj, { n: '$alter' }, DEFAULT_P)).toBeDefined(); // $alter = 5
    expect(passendeVariante(obj, { n: '$alter' }, { ...DEFAULT_P, alter: 7 })).toBeUndefined();
  });

  it('ohne SVG-Version zeichnet weiter die Platzhaltergrafik', () => {
    expect(katalog.zeichne('kuchen', { n: 5 }, DEFAULT_P, 1)).toBe(
      platzhalterKatalog.zeichne('kuchen', { n: 5 }, DEFAULT_P, 1),
    );
    expect(katalog.kennt('ballon') && katalog.kennt('kuchen')).toBe(true);
    expect(katalog.rahmen('ballon')).toEqual([20, 20]);
  });

  it('renderPage nutzt den übergebenen Katalog', () => {
    const seite: Seite = {
      schema_version: 1,
      id: 't',
      objekte: [{ id: 'b', objekt: 'ballon', at: { x: 10, y: 10 } }],
      texte: [],
    };
    expect(renderPage(seite, 0, DEFAULT_P, { katalog })).toContain('k1-v');
    expect(renderPage(seite, 0, DEFAULT_P)).not.toContain('k1-v');
  });
});
