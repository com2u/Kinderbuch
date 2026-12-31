// Aussehen weiterer Figuren und Fellfarbe (docs/03 Nr. 84): ohne Angaben unverändert, mit Angaben sichtbar.
import { describe, expect, it } from 'vitest';
import { DEFAULT_P, FELLFARBEN, renderPage, type Personalisierung, type Seite } from '../../src/render';

const seite = (objekte: Seite['objekte']): Seite => ({ schema_version: 1, id: 't', objekte, texte: [] });
const P = (w: Partial<Personalisierung> = {}): Personalisierung => ({ ...DEFAULT_P, ...w });

const familie = seite([
  { id: 'mama', objekt: 'elternteil', p: { rolle: 'mama' }, at: { x: 50, y: 200 } },
  { id: 'papa', objekt: 'elternteil', p: { rolle: 'papa' }, at: { x: 100, y: 200 } },
  { id: 'geschw', objekt: 'geschwister', at: { x: 150, y: 200 } },
  { id: 'f1', objekt: 'freund', at: { x: 200, y: 200 } },
  { id: 'f2', objekt: 'freund', p: { v: 2 }, at: { x: 250, y: 200 } },
  { id: 'tier', objekt: 'haustier', at: { x: 280, y: 200 } },
]);
const nur = (id: string) => seite(familie.objekte.filter((o) => o.id === id));

describe('Aussehen der Figuren', () => {
  it('leere Angaben ändern nichts', () => {
    expect(renderPage(familie, 0, P({ figuren: {}, fell: {} }))).toBe(renderPage(familie, 0, P()));
    expect(renderPage(familie, 0, P({ figuren: { mama: {} } }))).toBe(renderPage(familie, 0, P()));
  });

  it('Kleidung, Haarfarbe, Hautton und Brille wirken nur auf die gewählte Figur', () => {
    const mamaNeu = P({
      figuren: { mama: { kleidung: '#123456', haarfarbe: '#abcdef', haut: '#654321', brille: true } },
    });
    const svg = renderPage(nur('mama'), 0, mamaNeu);
    for (const f of ['#123456', '#abcdef', '#654321']) expect(svg).toContain(f);
    expect(renderPage(nur('papa'), 0, mamaNeu)).toBe(renderPage(nur('papa'), 0, P()));
  });

  it('Frisur ändert die Form', () => {
    expect(renderPage(nur('papa'), 0, P({ figuren: { papa: { haar: 'locken' } } }))).not.toBe(
      renderPage(nur('papa'), 0, P()),
    );
  });

  it('Freund 1 und Freund 2 sind getrennt einstellbar', () => {
    const w = P({ figuren: { freund2: { kleidung: '#123456' } } });
    expect(renderPage(nur('f2'), 0, w)).toContain('#123456');
    expect(renderPage(nur('f1'), 0, w)).not.toContain('#123456');
  });
});

describe('Fellfarbe', () => {
  it('färbt das gewählte Tier, andere Tierarten bleiben gleich', () => {
    const schwarz = P({ fell: { hund: '#3b3b3b' } });
    expect(renderPage(nur('tier'), 0, schwarz)).toContain('#3b3b3b');
    expect(renderPage(nur('tier'), 0, P({ tier: 'katze', fell: { hund: '#3b3b3b' } }))).toBe(
      renderPage(nur('tier'), 0, P({ tier: 'katze' })),
    );
  });

  it('alle Fellfarben aller Tiere ergeben gültige Bilder', () => {
    for (const [tier, farben] of Object.entries(FELLFARBEN))
      for (const [f] of farben) {
        const svg = renderPage(nur('tier'), 0, P({ tier: tier as Personalisierung['tier'], fell: { [tier]: f } }));
        expect(svg).not.toMatch(/undefined|NaN|#ff00ff/);
      }
  });
});

describe('Wohnort als freier Text (docs/03 Nr. 112)', () => {
  const karte = seite([
    { id: 'route', objekt: 'route', layer: 2 },
    { id: 'pin', objekt: 'ortsicon', p: { icon: 'dom' }, at: { geo: '$wohnort', dy: -4 } },
  ]);
  it('bekannte Stadt: Route mit Haus und Kartenpunkt', () => {
    const svg = renderPage(karte, 1, P({ wohnort: 'Berlin' }));
    expect(svg).toContain('polygon');
    expect(svg).toMatch(/data-oid|opacity="1"/);
  });
  it('unbekannte Stadt: kein Absturz, Route ohne Haus, kein Kartenpunkt', () => {
    const svg = renderPage(karte, 1, P({ wohnort: 'Bad Hersfeld' }));
    expect(svg).not.toMatch(/undefined|NaN/);
    const ohneHaus = renderPage(seite([karte.objekte[0]]), 1, P({ wohnort: 'Bad Hersfeld' }));
    const mitHaus = renderPage(seite([karte.objekte[0]]), 1, P({ wohnort: 'Berlin' }));
    expect(ohneHaus.length).toBeLessThan(mitHaus.length);
    expect(renderPage(seite([karte.objekte[1]]), 1, P({ wohnort: 'Bad Hersfeld' }))).not.toContain('<g transform');
  });
});
