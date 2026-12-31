// Erzeugt aus prototypes/vorlayout/index.html (Objekt STORIES) die Story-Specs für Claude Code:
//   specs/stories/<id>.md  +  specs/stories/<id>/seite-NN-start.svg / -ende.svg
// Aufruf:  node scripts/vorlayout_export.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'prototypes/vorlayout/index.html'), 'utf8');
const code = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const E = new Function(code + ';return ENGINE;')();
const P = E.DEFAULT_P;

const pos = (o, which) => {
  const p = { ...(o.at || {}), ...(o[which] || {}) };
  if (!Object.keys(p).length) return '–';
  const parts = [];
  if (p.geo) parts.push(`geo:${p.geo}${p.dx ? ` dx${p.dx}` : ''}${p.dy ? ` dy${p.dy}` : ''}`);
  if (p.x !== undefined) parts.push(`x${p.x} y${p.y}`);
  if (p.s !== undefined && p.s !== 1) parts.push(`s${p.s}`);
  if (p.r) parts.push(`r${p.r}°`);
  if (p.o !== undefined && p.o !== 1) parts.push(`o${p.o}`);
  return parts.join(' ') || '–';
};
const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

for (const s of E.STORIES) {
  const dir = path.join(root, 'specs/stories', s.id);
  fs.mkdirSync(dir, { recursive: true });
  const L = [];
  L.push(`# Geschichte: ${s.titel}`, '');
  L.push(`> Automatisch erzeugt aus \`prototypes/vorlayout/index.html\` (Objekt \`STORIES\`) mit \`node scripts/vorlayout_export.mjs\`.`);
  L.push(`> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.`);
  L.push(`> Bilder: Vorlayout mit Standardwerten (${P.name}, ${P.alter} Jahre, Haustier ${P.tierName}, Wohnort ${P.wohnort}). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.`, '');
  L.push('## Steckbrief', '', '| Feld | Wert |', '|---|---|');
  L.push(`| ID | \`${s.id}\` |`, `| Anlass | ${s.anlass} |`, `| Alter | ${s.alter} |`, `| Format | ${s.format} |`,
         `| Seiten | ${s.seiten.length} |`, `| Textstufen | ${(s.stufen||[]).join(', ')} |`, `| Wiedergabe-Modi | ${(s.modi||[]).join(', ')} |`, `| Refrain | ${cell(s.refrain)} |`, `| Erzählform | ${cell(s.erzaehlform)} |`, `| Musik | ${cell(s.musik)} |`, '');
  L.push('### Besetzung', '', ...s.besetzung.map(b => `- ${b}`), '');
  L.push('### Text-Platzhalter', '', ...s.platzhalterText.map(b => `- \`${b}\``), '');
  L.push('### Bild-Platzhalter', '', ...s.platzhalterBild.map(b => `- ${b}`), '');
  L.push('## Seiten', '');
  s.seiten.forEach((pg, i) => {
    const nr = String(i + 1).padStart(2, '0');
    for (const [t, tag] of [[0, 'start'], [1, 'ende']])
      fs.writeFileSync(path.join(dir, `seite-${nr}-${tag}.svg`), E.renderPage(s, pg, t, P, { placeholders: false }));
    L.push(`### Seite ${i + 1}: ${pg.name}`, '');
    L.push(`| Startbild | Endbild |`, `|---|---|`, `| ![Start](${s.id}/seite-${nr}-start.svg) | ![Ende](${s.id}/seite-${nr}-ende.svg) |`, '');
    L.push(`- **Hintergrund:** ${pg.hintergrund}`, `- **Animation (Start → Ende):** ${pg.animation}`, `- **Ton:** ${pg.ton}`);
    if (pg.interaktion) L.push(`- **Interaktion:** ${pg.interaktion}`);
    L.push('');
    L.push('**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)', '');
    L.push('| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |', '|---|---|---|---|---|---|---|---|');
    for (const o of pg.objekte)
      L.push(`| ${o.id} | \`${o.sym}\`${o.flip ? ' (gespiegelt)' : ''} | ${o.p ? '`' + cell(JSON.stringify(o.p)) + '`' : ''} | ${o.layer ?? 2} | ${pos(o, 'start')} | ${pos(o, 'end')} | ${cell(o.slot || '')} | ${o.cond || ''} |`);
    const ST = s.stufen || ['4-5','6-8'];
    L.push('', '**Texte**', '', `| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | ${ST.map(k=>'Text '+k.replace('-','–')).join(' | ')} |`, '|' + '---|'.repeat(4+ST.length));
    for (const tx of pg.texte) {
      const cols = ST.map(k => tx.typ === 'wissen' ? (k === '6-8' ? tx.text : '–') : (typeof tx.text === 'string' ? tx.text : (tx.text[k] ?? '(nächste Stufe)')));
      L.push(`| ${tx.typ} | ${tx.x}, ${tx.y}, ${tx.w}${tx.h ? ', ' + tx.h : ''} | ${cell(tx.sprecher || '')}${tx.tail ? ` → (${tx.tail.join(', ')})` : ''} | ${tx.zeigen || 'immer'}${tx.typ === 'wissen' ? ', nur 6–8' : ''}${tx.cond ? ', nur wenn `' + tx.cond + '`' : ''} | ${cols.map(cell).join(' | ')} |`);
    }
    L.push('');
  });
  fs.writeFileSync(path.join(root, 'specs/stories', `${s.id}.md`), L.join('\n'));
  console.log(`specs/stories/${s.id}.md  (${s.seiten.length} Seiten, ${s.seiten.length * 2} Bilder)`);
}
