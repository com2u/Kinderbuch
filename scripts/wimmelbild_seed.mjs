// Erzeugt data/bilder/wimmelpark.json: das große Wimmelbild „Was ist im Park los?“ (docs/03 Nr. 164).
// Von Hand komponierte Szenen (Spielplatz, Kiosk, Bauernhofecke, Teich, zwei Picknicks, Weg); Größe nach Tiefe.
// Aufruf: node scripts/wimmelbild_seed.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r1 = (v) => Math.round(v * 100) / 100;
/** feinere Konturen: die Strichbreite bleibt sonst unabhängig von der Größe gleich und wirkt bei kleinen Figuren zu dick */
const LW = 2.6;
const objekte = [{ id: 'hintergrund', objekt: 'bg_park', layer: 0 }];
const zaehler = {};
/** Tiefenfaktor: am Horizont (y≈128) klein, ganz vorn (y≈208) groß */
const tiefe = (y) => 0.62 + ((y - 128) / 80) * 0.5;
const klein = { apfel: 0.6, getraenk: 0.7, ball: 0.65, lupe: 0.65, schnecke: 0.7, sandburg: 0.7, napf: 0.7, gummistiefel: 0.7, blume: 0.75, ameise: 0.7, eis: 0.8, kueken: 0.85, picknickkorb: 0.75, pfotenspur: 0.7, frosch: 0.8 };

/** s = Größe in Bildmitte-Tiefe (≈ y 168), wird mit der Tiefe skaliert; fest = Größe ohne Tiefe */
function put(objekt, x, y, { s = 0.3, fest = false, p, flip = false, layer, dl = 0 } = {}) {
  const n = (zaehler[objekt] = (zaehler[objekt] || 0) + 1);
  const o = { id: `${objekt}-${n}`, objekt, layer: layer ?? r1(1 + y / 300 + dl), at: { x: r1(x), y: r1(y), s: r1((klein[objekt] ?? 1) * (fest ? s : (s * tiefe(y)) / tiefe(168))) } };
  if (LW) o.lw = LW;
  if (p) o.p = p;
  if (flip) o.flip = true;
  objekte.push(o);
}
const P = 0.095; // Menschen
const HAAR = ['#2b2b2b', '#6b3e26', '#f2d16b', '#b5541c', '#8a5a2b', '#d9d9d9', '#3b2a20'];
const HAUT = ['#f8d0b0', '#e0a96d', '#8d5524', '#c68642', '#ffdbac', '#a9703f'];
const KLEID = ['#e63946', '#2e86de', '#5cb85c', '#ffc300', '#9b5de5', '#f78fb3', '#ff7b54', '#4cc9f0', '#2a9d8f'];
const STIL = ['kurz', 'lang', 'locken'];
let vz = 3;
/** abwechslungsreiches Aussehen für Nebenfiguren */
const vielfalt = () => { vz += 1; return { hair: STIL[vz % 3], hairC: HAARX(vz), skin: HAUT[(vz * 5) % 6], coat: KLEID[(vz * 7) % 9] }; };
const HAARX = (i) => HAAR[(i * 3) % 7];
const person = (obj, x, y, arms, expr, extra = {}, o = {}) =>
  put(obj, x, y, { s: P, p: { arms, expr, ...(obj === 'freund' || obj === 'elternteil' ? vielfalt() : {}), ...extra }, ...o });

// ---------- weit hinten: Häuser auf dem Hügel
const hang = (x) => 128 - 8 * (1 - ((x - 148.5) / 148.5) ** 2) + 3;
for (const [x, o, s, p] of [
  [58, 'haus', 0.2, { f: '#f4a261', h: 60 }], [78, 'huette', 0.2], [112, 'haus', 0.24, { f: '#e9c46a', h: 80 }],
  [178, 'baeckerei', 0.2], [212, 'haus', 0.22, { f: '#a8dadc', h: 66 }], [244, 'huette', 0.2],
]) put(o, x, hang(x), { s, fest: true, p, layer: 0.5 });
put('windrad', 36, hang(36) + 2, { s: 0.2, fest: true, layer: 0.5 });
for (const [x, y, s] of [[112, 134, 0.42], [172, 132, 0.4], [206, 134, 0.44], [300 - 40, 138, 0.46]]) put('baum', x, y, { s, fest: true, layer: 0.8 });

// ---------- A: Spielplatz links hinten
put('rutsche', 40, 152, { s: 0.42, fest: true });
put('schaukelgeruest', 84, 151, { s: 0.42, fest: true });
person('freund', 22, 156, 'wave', 'happy', { v: 1 });
person('freund', 58, 155, 'up', 'happy', { v: 2 });
person('freund', 70, 154, 'down', 'wow', { v: 1 });
person('freund', 98, 155, 'wave', 'happy', { v: 2 }, { flip: true });
person('elternteil', 106, 152, 'down', 'happy', { rolle: 'mama' });
put('ballon', 12, 148, { s: 0.24, fest: true, p: { f: '#e63946' } });
put('ballon', 20, 146, { s: 0.24, fest: true, p: { f: '#2e86de' } });

// ---------- B: Kiosk in der Mitte
put('baeckerei', 148, 146, { s: 0.34, fest: true });
person('baecker', 148, 149, 'wave', 'happy', {}, { dl: 0.02 });
person('freund', 126, 152, 'wave', 'happy', { v: 1 });
person('freund', 134, 153, 'down', 'happy', { v: 2 });
person('elternteil', 172, 152, 'down', 'happy', { rolle: 'papa' });
person('freund', 184, 153, 'up', 'wow', { v: 1 }, { flip: true });
put('eis', 158, 160, { s: 0.2 });
put('eis', 166, 161, { s: 0.2 });
put('ballon', 190, 148, { s: 0.24, fest: true, p: { f: '#ffc300' } });
put('ballon', 196, 150, { s: 0.24, fest: true, p: { f: '#9b5de5' } });

// ---------- C: Bauernhofecke rechts hinten
put('zaun', 256, 150, { s: 0.55, fest: true, p: { n: 7 } });
put('heuballen', 292, 160, { s: 0.3 });
person('bauer', 226, 154, 'wave', 'happy');
put('schaf', 238, 158, { s: 0.28 });
put('schaf', 254, 156, { s: 0.28, flip: true });
put('schaf', 270, 157, { s: 0.28 });
put('kuh', 284, 154, { s: 0.28, flip: true });
put('schwein', 242, 168, { s: 0.28 });
person('kind', 214, 160, 'wave', 'happy'); // das gesuchte Kind

// ---------- D: Teich
for (const [x, y, f] of [[168, 171, 0], [150, 183, 0], [232, 168, 1], [250, 184, 1]]) put('ente', x, y, { s: 0.26, flip: !!f });
for (const [x, y] of [[124, 180], [266, 180], [222, 196]]) put('frosch', x, y, { s: 0.3, fest: true });
put('boot', 200, 178, { s: 0.3, fest: true, layer: 1.6 });
person('freund', 200, 175, 'wave', 'happy', { v: 2 }, { fest: true, layer: 1.62 });
objekte[objekte.length - 1].at.s = 0.075;
put('gummistiefel', 116, 191, { s: 0.28 });
put('ball', 212, 196, { s: 0.3, p: { f: '#2e86de' } });

// ---------- E: Picknick links mitte
put('picknickdecke', 52, 184, { s: 0.38 });
put('picknickkorb', 40, 181, { s: 0.3, p: { offen: true } });
put('apfel', 56, 183, { s: 0.4 });
put('getraenk', 66, 182, { s: 0.3 });
put('ameise', 61, 187, { s: 0.35, fest: false });
person('elternteil', 34, 192, 'down', 'happy', { rolle: 'mama' });
person('elternteil', 74, 191, 'wave', 'happy', { rolle: 'papa' }, { flip: true });
person('freund', 46, 176, 'up', 'happy', { v: 2 });
put('haustier', 20, 186, { s: 0.3, p: { schlaf: true } });

// ---------- F: Hühner und Küken zwischen Spielplatz und Teich
put('huhn', 104, 172, { s: 0.28 });
put('huhn', 124, 166, { s: 0.28, flip: true });
put('huhn', 92, 178, { s: 0.28 });
for (const [x, y] of [[112, 176], [98, 170], [118, 172], [134, 170]]) put('kueken', x, y, { s: 0.3 });

// ---------- G: Weg vorn links
person('elternteil', 18, 204, 'wave', 'happy', { rolle: 'papa' });
person('freund', 34, 205, 'up', 'happy', { v: 1 });
put('haustier', 52, 204, { s: 0.34 });
put('ball', 100, 205, { s: 0.3, p: { f: '#e63946' } });
person('freund', 116, 204, 'up', 'wow', { v: 2 }, { flip: true });
put('pfotenspur', 66, 207, { s: 0.28, p: { n: 4, d: 14 } });
put('lupe', 140, 205, { s: 0.3 });
put('napf', 276, 205, { s: 0.3 });

// ---------- H: Picknick rechts vorn
put('picknickdecke', 242, 203, { s: 0.38 });
put('picknickkorb', 232, 200, { s: 0.3, p: { offen: false } });
put('apfel', 246, 202, { s: 0.4 });
put('getraenk', 254, 200, { s: 0.3 });
put('ameise', 250, 206, { s: 0.35 });
put('huhn', 222, 205, { s: 0.28, flip: true });
put('kueken', 270, 200, { s: 0.3 });
put('kueken', 226, 207, { s: 0.3 });
person('freund', 262, 196, 'wave', 'happy', { v: 1 }, { flip: true });
put('haustier', 285, 198, { s: 0.3 });

// ---------- Sandkasten
put('sandburg', 156, 200, { s: 0.3 });
person('freund', 170, 202, 'up', 'happy', { v: 2 });

// ---------- Schnecken
for (const [x, y] of [[132, 186], [178, 193], [8, 168], [286, 176], [196, 207]]) put('schnecke', x, y, { s: 0.3 });

// ---------- Blumen entlang der Ränder und Wege
const farben = ['#f78fb3', '#ffffff', '#9b5de5', '#ffd23f', '#ff7b54'];
[[8, 162], [28, 168], [92, 166], [104, 190], [124, 197], [140, 176], [150, 196], [188, 190], [198, 160], [206, 150], [262, 164], [276, 186],
 [290, 190], [10, 198], [78, 170], [180, 178], [140, 160], [66, 158], [166, 186], [222, 186]].forEach(([x, y], i) =>
  put('blume', x, y, { s: 0.26, p: { f: farben[i % 5], h: 20 + (i % 4) * 4 } }));

// ---------- Luft
[[60, 46, 0.36], [150, 30, 0.34], [232, 58, 0.4]].forEach(([x, y, s]) => put('drachen', x, y, { s, fest: true, layer: 3 }));
[[40, 84, '#f78fb3'], [96, 62, '#ffd23f'], [130, 100, '#9b5de5'], [178, 80, '#4cc9f0'], [212, 112, '#f78fb3'], [262, 92, '#ffd23f'], [20, 130, '#9b5de5'], [168, 124, '#4cc9f0']]
  .forEach(([x, y, f]) => put('schmetterling', x, y, { s: 0.32, fest: true, layer: 3, flip: x % 2 === 0, p: { f } }));

const suchen = [
  { typ: 'suchen', objekt: 'kind', anzahl: 1 },
  { typ: 'suchen', objekt: 'schmetterling', anzahl: 8 },
  { typ: 'suchen', objekt: 'frosch', anzahl: 3 },
  { typ: 'suchen', objekt: 'schnecke', anzahl: 5 },
  { typ: 'suchen', objekt: 'kueken', anzahl: 6 },
];
for (const s of suchen) {
  const n = objekte.filter((o) => o.objekt === s.objekt).length;
  if (n !== s.anzahl) throw new Error(`${s.objekt}: ${n} statt ${s.anzahl}`);
}
const bild = {
  id: 'wimmelpark', titel: 'Was ist im Park los?', typ: 'wimmelbild', thema: null, interaktionen: suchen,
  daten: { schema_version: 1, id: 'wimmelpark', hintergrund: 'Park (bg_park) voller Leben', objekte, texte: [] },
};
fs.mkdirSync(path.join(root, 'data/bilder'), { recursive: true });
fs.writeFileSync(path.join(root, 'data/bilder/wimmelpark.json'), JSON.stringify(bild, null, 2) + '\n');
console.log(`data/bilder/wimmelpark.json (${objekte.length} Objekte)`);
