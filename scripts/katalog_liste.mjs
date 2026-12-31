// Erzeugt data/katalog/platzhalter.json: alle Platzhaltergrafiken mit Name, Kategorie und Varianten-Achsen.
// Quellen wie frontend/src/editor/katalogMeta.ts: Objektnamen aus der Engine im Vorlayout, Namen/Kategorien/Varianten
// aus prototypes/editor/editor.src.html (META, VARIANTS). Das Backend nutzt die Datei für den KI-Kontext (WP-10).
//
// Aufruf:  node scripts/katalog_liste.mjs          schreibt die Datei
//          node scripts/katalog_liste.mjs --check  prüft nur (Exit 1, wenn veraltet)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'prototypes/vorlayout/index.html'), 'utf8');
const E = new Function(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1] + ';return ENGINE;')();
const editor = fs.readFileSync(path.join(root, 'prototypes/editor/editor.src.html'), 'utf8');
const wert = (name) => new Function(`return (${editor.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\});\\n`))[1]})`)();
const META = wert('META');
const VARIANTS = wert('VARIANTS');

const objekte = Object.keys(E.S)
  .sort()
  .map((id) => {
    const bg = id.startsWith('bg_');
    const m = META[id] || {
      name: bg ? id.slice(3).replace(/^./, (c) => c.toUpperCase()) : id[0].toUpperCase() + id.slice(1),
      kat: bg ? 'Hintergründe' : 'Dinge',
      info: '',
    };
    return { id, name: m.name, kategorie: m.kat, info: m.info, varianten: VARIANTS[id] || {} };
  });

const text = JSON.stringify({ quelle: 'Platzhaltergrafiken aus dem Vorlayout (WP-03)', objekte }, null, 2) + '\n';
const ziel = path.join(root, 'data/katalog/platzhalter.json');
if (process.argv.includes('--check')) {
  if (!fs.existsSync(ziel) || fs.readFileSync(ziel, 'utf8') !== text) {
    console.log('✘ data/katalog/platzhalter.json ist veraltet. Neu erzeugen: node scripts/katalog_liste.mjs');
    process.exit(1);
  }
  console.log('✔ Katalog-Liste passt');
} else {
  fs.writeFileSync(ziel, text);
  console.log(`data/katalog/platzhalter.json (${objekte.length} Objekte)`);
}
