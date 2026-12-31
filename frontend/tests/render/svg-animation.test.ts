import { describe, expect, it } from 'vitest';
import { istAnimiert, svgInhalt } from '../../src/render';

const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -40 40 40">' +
  '<style>.wippe{animation:wippen 2s infinite;transform-origin:0 0}@keyframes wippen{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}#kopf{fill:#ff0000}</style>' +
  '<g class="wippe a"><circle id="kopf" r="5" fill="#e63946"><animate id="x" attributeName="r" to="8" dur="1s" begin="0s"/>' +
  '<animate attributeName="opacity" to="0.5" dur="1s" begin="x.end+0.5s;y.begin"/></circle></g>' +
  '<use href="#kopf"/></svg>';

describe('animierte SVG im Katalog', () => {
  it('erkennt Animationen (SMIL und CSS)', () => {
    expect(istAnimiert(SVG)).toBe(true);
    expect(istAnimiert('<svg><circle r="1"/></svg>')).toBe(false);
    expect(istAnimiert('<svg><set attributeName="opacity" to="1" begin="1s"/></svg>')).toBe(true);
  });

  it('macht Kennungen, Klassen, CSS und Animations-Bezüge je Grafik eindeutig', () => {
    const innen = svgInhalt(SVG, 'k1');
    expect(innen).toContain('id="k1-kopf"');
    expect(innen).toContain('href="#k1-kopf"');
    expect(innen).toContain('class="k1-wippe k1-a"');
    expect(innen).toContain('.k1-wippe{animation:k1-wippen 2s infinite');
    expect(innen).toContain('@keyframes k1-wippen');
    expect(innen).toContain('#k1-kopf{fill:#ff0000}'); // Farben mit # bleiben unberührt
    expect(innen).toContain('begin="k1-x.end+0.5s;k1-y.begin"');
    expect(innen).toContain('begin="0s"');
    expect(innen).not.toContain('<svg');
  });

  it('zwei Grafiken mit gleichen Klassennamen stören sich nicht', () => {
    const a = svgInhalt(SVG, 'k1');
    const b = svgInhalt(SVG, 'k2');
    expect(a).not.toContain('k2-');
    expect(b).not.toContain('k1-');
  });
});
