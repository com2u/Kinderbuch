// Testdaten: Seed-Geschichten aus /data und Referenzbilder aus /specs/stories (Repo-Wurzel, im Container /srv).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StoryDatei } from '../../src/render';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export function ladeStories(): StoryDatei[] {
  const dir = path.join(ROOT, 'data/stories');
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as StoryDatei);
}

export const referenzBild = (storyId: string, nr: number, zustand: 'start' | 'ende'): string =>
  fs.readFileSync(
    path.join(ROOT, 'specs/stories', storyId, `seite-${String(nr).padStart(2, '0')}-${zustand}.svg`),
    'utf8',
  );
