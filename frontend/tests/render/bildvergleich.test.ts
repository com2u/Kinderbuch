// Abnahme WP-03: Der Render-Kern erzeugt dieselben Bilder wie die Referenz-Engine im Vorlayout
// (specs/stories/<id>/seite-NN-start|ende.svg, erzeugt mit node scripts/vorlayout_export.mjs).
import { describe, expect, it } from 'vitest';
import { DEFAULT_P, renderPage } from '../../src/render';
import { ladeStories, referenzBild } from './daten';

const stories = ladeStories();

describe('Bildvergleich gegen specs/stories', () => {
  it('findet alle 16 Geschichten mit 141 Seiten', () => {
    expect(stories.map((s) => s.id)).toEqual([
      'afrika',
      'bauernhof',
      'berufe',
      'deutschlandreise',
      'eis',
      'elternundich',
      'geburtstagsmorgen',
      'gutenacht',
      'meer',
      'mondreise',
      'picknick',
      'regen',
      'stadt',
      'urlaub',
      'verschwunden',
      'zeit',
    ]);
    expect(stories.reduce((n, s) => n + s.seiten.length, 0)).toBe(141);
  });

  for (const story of stories) {
    describe(story.id, () => {
      for (const seite of story.seiten) {
        for (const [t, zustand] of [
          [0, 'start'],
          [1, 'ende'],
        ] as const) {
          it(`Seite ${seite.nr} (${seite.name}), ${zustand === 'start' ? 'Startbild' : 'Endbild'}`, () => {
            const svg = renderPage(seite.daten, t, DEFAULT_P, { placeholders: false });
            // zeichengleich = pixelgleich
            expect(svg).toBe(referenzBild(story.id, seite.nr, zustand));
          });
        }
      }
    });
  }
});
