// Baut prototypes/editor/index.html: setzt die Engine (Script id="engine") aus prototypes/vorlayout/index.html in prototypes/editor/editor.src.html ein.
// So gibt es die Engine nur einmal, und beide Prototypen bleiben eigenständige HTML-Dateien.
// Aufruf:  node scripts/build_editor.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engine = fs.readFileSync(path.join(root, 'prototypes/vorlayout/index.html'), 'utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const src = fs.readFileSync(path.join(root, 'prototypes/editor/editor.src.html'), 'utf8');
if (!src.includes('/*ENGINE*/')) throw new Error('Platzhalter /*ENGINE*/ fehlt');
fs.writeFileSync(path.join(root, 'prototypes/editor/index.html'), src.replace('/*ENGINE*/', () => engine));
console.log('prototypes/editor/index.html gebaut');
