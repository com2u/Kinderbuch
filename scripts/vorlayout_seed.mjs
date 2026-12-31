// Erzeugt aus prototypes/vorlayout/index.html (Objekt STORIES) die Seed-Dateien data/stories/<id>.json
// im Seitenformat von specs/04 (Instanz-Feld `objekt` statt `sym`, siehe docs/03 Nr. 49).
// Der Import in die Datenbank liest diese Dateien: python -m app.cli import
//
// Aufruf:  node scripts/vorlayout_seed.mjs          schreibt die Dateien
//          node scripts/vorlayout_seed.mjs --check  prüft nur, ob die Dateien zum Vorlayout passen (Exit 1 sonst)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'prototypes/vorlayout/index.html'), 'utf8');
const code = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const E = new Function(code + ';return ENGINE;')();

export const SCHEMA_VERSION = 1;

// Genre je Geschichte (specs/02 §2, Reihen aus specs/05 §4)
// Wenige, gut gefüllte Reihen (docs/03 Nr. 166); „Wissen“ gibt es als Genre nicht mehr
const GENRE = {
  deutschlandreise: 'reisen', urlaub: 'reisen', mondreise: 'reisen', meer: 'reisen', afrika: 'reisen', eis: 'reisen',
  verschwunden: 'abenteuer', bauernhof: 'abenteuer', stadt: 'abenteuer',
  elternundich: 'familie', picknick: 'familie', geburtstagsmorgen: 'familie',
  regen: 'alltag', gutenacht: 'alltag', berufe: 'alltag', zeit: 'alltag',
  // Lerngeschichten Nr. 170
  dinos: 'reisen', sonnensystem: 'reisen', regenwald: 'reisen', wueste: 'reisen', pharaonen: 'reisen',
  wassertropfen: 'abenteuer', koerper: 'abenteuer', bienen: 'abenteuer', erdinneres: 'abenteuer', burg: 'abenteuer', boden: 'abenteuer',
  brot: 'alltag', banane: 'alltag', winterschlaf: 'alltag', orchester: 'alltag',
};
const STECKBRIEF = ['anlass', 'alter', 'format', 'stufen', 'modi', 'besetzung', 'platzhalterText', 'platzhalterBild', 'refrain', 'erzaehlform', 'musik'];

const objekt = ({ sym, ...rest }) => ({ id: rest.id, objekt: sym, ...rest });

function seed(s) {
  if (!GENRE[s.id]) throw new Error(`Kein Genre für Geschichte ${s.id} hinterlegt`);
  const steckbrief = {};
  for (const k of STECKBRIEF) if (s[k] !== undefined) steckbrief[k] = s[k];
  const extra = Object.keys(s).filter((k) => !['id', 'titel', 'seiten', ...STECKBRIEF].includes(k));
  if (extra.length) throw new Error(`${s.id}: unbekannte Steckbrief-Felder ${extra.join(', ')}`);
  return {
    schema_version: SCHEMA_VERSION,
    id: s.id,
    titel: s.titel,
    genre: GENRE[s.id],
    steckbrief,
    seiten: s.seiten.map(({ name, ...pg }, i) => ({
      nr: i + 1,
      name,
      status: 'layout',
      daten: { schema_version: SCHEMA_VERSION, ...pg, objekte: pg.objekte.map(objekt) },
    })),
  };
}

const dir = path.join(root, 'data/stories');
const check = process.argv.includes('--check');
let abweichungen = 0;
fs.mkdirSync(dir, { recursive: true });
for (const s of E.STORIES) {
  const file = path.join(dir, `${s.id}.json`);
  const text = JSON.stringify(seed(s), null, 2) + '\n';
  if (check) {
    const ok = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text;
    if (!ok) { abweichungen++; console.log(`✘ ${path.relative(root, file)} passt nicht zum Vorlayout`); }
  } else {
    fs.writeFileSync(file, text);
    console.log(`${path.relative(root, file)}  (${s.seiten.length} Seiten)`);
  }
}
if (check) {
  if (abweichungen) { console.log('Neu erzeugen mit: node scripts/vorlayout_seed.mjs'); process.exit(1); }
  console.log(`✔ ${E.STORIES.length} Seed-Dateien passen zum Vorlayout`);
}
