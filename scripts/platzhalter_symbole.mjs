// Erzeugt frontend/src/render/platzhalter/symbole.ts aus prototypes/vorlayout/index.html:
// die Abschnitte „Figuren“ und „Katalog-Symbole“ des Scripts `engine` (von `function person` bis `const BOX`).
//
// Aufruf:  node scripts/platzhalter_symbole.mjs          schreibt die Datei
//          node scripts/platzhalter_symbole.mjs --check  prüft nur, ob sie zum Vorlayout passt (Exit 1 sonst)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'prototypes/vorlayout/index.html'), 'utf8');
const engine = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1].split('\n');
const start = engine.findIndex((l) => l.startsWith('// =============================================================== Figuren'));
const ende = engine.findIndex((l) => l.startsWith('const BOX = '));
if (start < 0 || ende < 0) throw new Error('Abschnitte „Figuren“ bzw. „const BOX“ im Vorlayout nicht gefunden');

const ersetzen = [
  [/^function person\(c\)\{/, 'function person(c: any): El[] {'],
  [/^const S = \{\};/, 'const S: Record<string, Sym> = {};'],
  [/^const kidCfg = P => /, 'const kidCfg = (P: Personalisierung) => '],
  [/^const BOX = /, 'const BOX: Record<string, [number, number]> = '],
];
const body = engine.slice(start, ende + 1).map((l) => ersetzen.reduce((z, [re, neu]) => z.replace(re, neu), l));

const text = `// Platzhaltergrafiken im Stil „Klare Linien“ (89 Katalog-Elemente), wörtlich übernommen aus
// prototypes/vorlayout/index.html (Script \`engine\`, Abschnitte „Figuren“ und „Katalog-Symbole“).
// Sie stehen für den Katalog, bis WP-04 echte SVGs liefert.
// ERZEUGT mit \`node scripts/platzhalter_symbole.mjs\` – nicht von Hand bearbeiten, Änderungen im Vorlayout machen.
// Typprüfung ist hier bewusst aus: wörtlicher Prototyp-Code. Abgesichert durch den Bildvergleich
// (tests/render/bildvergleich.test.ts); die Exporte unten sind typisiert.
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
import { GX, GY, geoXY } from '../personalisierung';
import { E, darken, mix, n, res, type El } from '../svg';
import type { Personalisierung } from '../typen';

type Sym = (p: any, P: Personalisierung) => El[];

${body.join('\n')}

const SYMBOLE = S as Record<string, Sym>;
const RAHMEN = BOX as Record<string, [number, number]>;
const PERSON = person as (c: Record<string, unknown>) => El[];
export { PERSON as person, RAHMEN as BOX, SYMBOLE as S };
export type { Sym };
`;

const ziel = path.join(root, 'frontend/src/render/platzhalter/symbole.ts');
if (process.argv.includes('--check')) {
  if (!fs.existsSync(ziel) || fs.readFileSync(ziel, 'utf8') !== text) {
    console.log('✘ frontend/src/render/platzhalter/symbole.ts passt nicht zum Vorlayout. Neu erzeugen: node scripts/platzhalter_symbole.mjs');
    process.exit(1);
  }
  console.log('✔ Platzhaltergrafiken passen zum Vorlayout');
} else {
  fs.writeFileSync(ziel, text);
  console.log(`${path.relative(root, ziel)} (${ende - start + 1} Zeilen aus dem Vorlayout)`);
}
