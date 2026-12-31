// Unit-Tests der Bausteine des Render-Kerns (specs/04).
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_P,
  cond,
  ease,
  fillText,
  frame,
  genitiv,
  geoXY,
  pickText,
  renderPage,
  type Instanz,
  type Personalisierung,
  type Seite,
} from '../../src/render';

const P = (werte: Partial<Personalisierung> = {}): Personalisierung => ({ ...DEFAULT_P, ...werte });

describe('Text-Platzhalter (04 §5.1)', () => {
  it('setzt Rolle, Feld und Großschreibung ein', () => {
    expect(fillText('{kind.name} ist {kind.alter}.', P())).toBe('Mia ist 5.');
    expect(fillText('{kind.Er_sie} lacht.', P({ pron: 'er' }))).toBe('Er lacht.');
    expect(fillText('Gute Nacht, {wohnort}!', P())).toBe('Gute Nacht, Kassel!');
  });

  it('Mehrzahl nach Besetzung', () => {
    expect(fillText('{eltern.wer} {eltern?strahlen|strahlt}', P())).toBe('Mama und Papa strahlen');
    expect(fillText('{eltern.wer} {eltern?strahlen|strahlt}', P({ eltern: 'papa' }))).toBe('Papa strahlt');
  });

  it('Pronomen „nur Name“ nutzt Name und Genitiv', () => {
    expect(fillText('Das ist {kind.sein_ihr} Ball, {kind.er_sie} spielt.', P({ pron: 'name', name: 'Max' }))).toBe(
      "Das ist Max' Ball, Max spielt.",
    );
  });

  it('Genitiv: „Mias“, aber „Max’“', () => {
    expect(genitiv('Mia')).toBe('Mias');
    expect(genitiv('Max')).toBe("Max'");
    expect(genitiv('Fritz')).toBe("Fritz'");
  });

  it('Satzanfänge werden großgeschrieben', () => {
    expect(fillText('Hallo. {kind.er_sie} kommt!', P())).toBe('Hallo. Sie kommt!');
  });

  it('unbekannte Platzhalter bleiben stehen (der Platzhalter-Test findet sie)', () => {
    expect(fillText('{kind.lieblingsessen} und {gibtsnicht.x}', P())).toBe('{kind.lieblingsessen} und {gibtsnicht.x}');
  });
});

describe('Textstufen (04 §4)', () => {
  const t = { '4-5': 'mittel', '6-8': 'lang' };
  it('nimmt die gewählte, sonst die nächstliegende Stufe', () => {
    expect(pickText(t, { stufe: '6-8' })).toBe('lang');
    expect(pickText(t, { stufe: '2-3' })).toBe('mittel');
    expect(pickText('für alle', { stufe: '2-3' })).toBe('für alle');
  });
});

describe('Bedingungen (04 §5.5)', () => {
  it('Besetzung, gleich und ungleich', () => {
    expect(cond('mama', P({ eltern: 'beide' }))).toBe(true);
    expect(cond('mama', P({ eltern: 'papa' }))).toBe(false);
    expect(cond('geschwister', P({ geschwister: 1 }))).toBe(true);
    expect(cond('reiseziel:meer', P())).toBe(true);
    expect(cond('verkehrsmittel!flugzeug', P({ verkehrsmittel: 'flugzeug' }))).toBe(false);
    expect(cond(undefined, P())).toBe(true);
  });
});

describe('Morph (04 §3)', () => {
  it('Ease-in-out', () => {
    expect(ease(0)).toBe(0);
    expect(ease(0.5)).toBe(0.5);
    expect(ease(1)).toBe(1);
    expect(ease(0.25)).toBeLessThan(0.25);
  });

  it('interpoliert zwischen Start und Ende, `at` gilt für beide', () => {
    const o: Instanz = { id: 'a', objekt: 'ballon', at: { y: 100, s: 2 }, start: { x: 0, o: 0 }, end: { x: 100 } };
    expect(frame(o, 0, P())).toEqual({ x: 0, y: 100, s: 2, r: 0, o: 0 });
    expect(frame(o, 1, P())).toEqual({ x: 100, y: 100, s: 2, r: 0, o: 1 });
    expect(frame(o, 0.5, P()).x).toBe(50);
  });

  it('Geo-Position aus dem Wohnort', () => {
    const o: Instanz = { id: 'h', objekt: 'ortsicon', at: { geo: '$wohnort', dy: 3 } };
    const [x, y] = geoXY('Berlin')!;
    expect(frame(o, 0, P({ wohnort: 'Berlin' }))).toMatchObject({ x, y: y + 3 });
  });
});

describe('renderPage', () => {
  const seite: Seite = {
    schema_version: 1,
    id: 't1',
    objekte: [
      { id: 'vorne', objekt: 'ballon', layer: 3, at: { x: 10, y: 10 } },
      { id: 'hinten', objekt: 'bg_titel', layer: 0 },
      { id: 'mama', objekt: 'elternteil', p: { rolle: 'mama' }, cond: 'mama', at: { x: 50, y: 200 } },
      { id: 'weg', objekt: 'ballon', at: { x: 0, y: 0, o: 0 } },
    ],
    texte: [
      { typ: 'erzaehl', x: 10, y: 10, w: 100, text: 'Hallo {kind.name}' },
      { typ: 'blase', x: 10, y: 50, w: 50, h: 20, tail: [40, 100], zeigen: 'ende', text: 'Juhu!' },
      { typ: 'wissen', x: 10, y: 90, w: 80, text: 'Wissen' },
    ],
  };

  it('zeichnet nach Ebene, blendet Bedingungen und unsichtbare Objekte aus', () => {
    const svg = renderPage(seite, 0, P({ eltern: 'papa' }), { ids: true });
    expect(svg.indexOf('data-oid="hinten"')).toBeLessThan(svg.indexOf('data-oid="vorne"'));
    expect(svg).not.toContain('data-oid="mama"');
    expect(svg).not.toContain('data-oid="weg"');
    expect(svg).toContain('Hallo Mia');
  });

  it('Text mit zeigen:ende erscheint erst im Endbild, Wissensbox nur bei 6–8', () => {
    expect(renderPage(seite, 0, P())).not.toContain('Juhu!');
    expect(renderPage(seite, 1, P())).toContain('Juhu!');
    expect(renderPage(seite, 0, P())).not.toContain('Wusstest du?');
    expect(renderPage(seite, 0, P({ stufe: '6-8' }))).toContain('Wusstest du?');
  });

  it('Platzhalter-Rahmen nur auf Wunsch', () => {
    const mitSlot: Seite = {
      ...seite,
      objekte: [{ id: 'k', objekt: 'kuchen', at: { x: 100, y: 150 }, slot: 'Bild · kuchen.kerzen-{alter}' }],
    };
    expect(renderPage(mitSlot, 0, P())).not.toContain('stroke-dasharray');
    expect(renderPage(mitSlot, 0, P({ alter: 7 }), { placeholders: true })).toContain('kuchen.kerzen-7');
  });

  it('Texte werden für SVG maskiert', () => {
    const s: Seite = { ...seite, texte: [{ typ: 'erzaehl', x: 0, y: 0, w: 10, text: '{kind.name}' }] };
    expect(renderPage(s, 0, P({ name: '<b>&' }))).toContain('&lt;b&gt;&amp;');
  });
});
