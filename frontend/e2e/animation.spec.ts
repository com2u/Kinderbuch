// Animierte SVG laufen wirklich: in der Katalog-Vorschau und in einem Galerie-Bild (zwei Aufnahmen unterscheiden sich).
import { expect, test } from '@playwright/test';

const kopf = { 'X-Rolle': 'admin' };
const id = `e2e_kreisel_${Date.now()}`;
const bildId = `e2e-kreisel-bild-${Date.now()}`;
let geschId = String(Date.now());
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -60 60 62">
<rect x="-20" y="-52" width="40" height="40" fill="#e63946" stroke="#7a1d25" stroke-width="1.5">
<animateTransform attributeName="transform" type="rotate" from="0 0 -32" to="360 0 -32" dur="2s" repeatCount="indefinite"/>
</rect></svg>`;

test.afterAll(async ({ request }) => {
  await request.delete(`/api/geschichten/${geschId}`, { headers: kopf });
  await request.delete(`/api/bilder/${bildId}`, { headers: kopf });
  await request.delete(`/api/katalog/objekte/${id}`, { headers: kopf });
});

test('animiertes Katalog-Objekt bewegt sich in Vorschau und im Bild', async ({ page, request }) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'admin'));
  await page.setViewportSize({ width: 1280, height: 900 });

  await request.post('/api/katalog/objekte', { headers: kopf, data: { id, name: 'Kreisel', kategorie: 'dinge' } });
  const v = await (await request.post(`/api/katalog/objekte/${id}/versionen`, { headers: kopf, data: {} })).json();
  const hoch = await request.post(`/api/katalog/versionen/${v.id}/varianten`, {
    headers: kopf,
    multipart: {
      datei: { name: 'kreisel.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(SVG) },
      schluessel: '{}',
    },
  });
  expect(hoch.status(), await hoch.text()).toBe(201);
  expect((await request.post(`/api/katalog/versionen/${v.id}/freigabe`, { headers: kopf })).ok()).toBe(true);

  // 1) Katalog-Vorschau
  await page.goto(`/admin/katalog?objekt=${id}`);
  const vorschau = page.locator('.katalog-seite__gross img').first();
  await expect(vorschau).toBeVisible();
  const a = await vorschau.screenshot();
  await page.waitForTimeout(700);
  const b = await vorschau.screenshot();
  expect(Buffer.compare(a, b), 'Katalog-Vorschau bewegt sich').not.toBe(0);

  // 2) in einem Galerie-Bild
  await request.post('/api/bilder', { headers: kopf, data: { titel: bildId, typ: 'wimmelbild' } });
  const bild = await (await request.get(`/api/bilder/${bildId}`, { headers: kopf })).json();
  const daten = {
    ...bild.daten,
    objekte: [{ id: 'k', objekt: id, layer: 2, at: { x: 150, y: 150, s: 2 } }],
  };
  expect((await request.patch(`/api/bilder/${bildId}`, { headers: kopf, data: { daten } })).ok()).toBe(true);
  await page.goto(`/bilder/${bildId}`);
  await expect(page.locator('[data-testid=buehne] svg')).toBeVisible();
  expect(await sichtbareBreiten(page), 'Galerie-Bild bewegt sich').toBeGreaterThan(1);

  // 3) im Player: nach dem Übergang läuft die Animation im Endbild
  const geschichte = await (
    await request.post('/api/geschichten', { headers: kopf, data: { titel: `Kreisel ${geschId}`, genre: 'abenteuer' } })
  ).json();
  const seite = {
    schema_version: 1,
    id: 's1',
    objekte: [{ id: 'k', objekt: id, layer: 2, at: { x: 150, y: 150, s: 2 } }],
    texte: [],
  };
  expect(
    (await request.put(`/api/geschichten/${geschichte.id}/seiten/1`, { headers: kopf, data: { daten: seite } })).ok(),
  ).toBe(true);
  geschId = geschichte.id as string;
  await page.goto(`/geschichten/${geschichte.id}/seite/1`);
  await page.getByRole('button', { name: 'Endbild' }).click();
  await expect(page.locator('[data-testid=buehne] svg')).toBeVisible();
  expect(await sichtbareBreiten(page), 'Player bewegt sich').toBeGreaterThan(1);
});

/** Breite des animierten Quadrats mehrmals messen: dreht es sich, ändert sie sich (Quadrat 40 → Raute 57). */
async function sichtbareBreiten(page: import('@playwright/test').Page): Promise<number> {
  await page.waitForSelector('[data-testid=buehne] svg rect:not([width="297"])');
  const breiten = new Set<number>();
  for (let i = 0; i < 8; i++) {
    breiten.add(
      await page.evaluate(() => {
        const el = document.querySelector('[data-testid=buehne] svg rect:not([width="297"])') as SVGGraphicsElement;
        return Math.round(el.getBoundingClientRect().width / 10);
      }),
    );
    await page.waitForTimeout(230);
  }
  return breiten.size;
}

test('die Animation läuft auch während des Übergangs von Start- nach Endbild', async ({ page, request }) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'admin'));
  await page.setViewportSize({ width: 1280, height: 900 });
  const objektId = `e2e_kreisel_morph_${Date.now()}`;
  await request.post('/api/katalog/objekte', {
    headers: kopf,
    data: { id: objektId, name: 'Kreisel', kategorie: 'dinge' },
  });
  const v = await (
    await request.post(`/api/katalog/objekte/${objektId}/versionen`, { headers: kopf, data: {} })
  ).json();
  await request.post(`/api/katalog/versionen/${v.id}/varianten`, {
    headers: kopf,
    multipart: { datei: { name: 'k.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(SVG) }, schluessel: '{}' },
  });
  await request.post(`/api/katalog/versionen/${v.id}/freigabe`, { headers: kopf });
  const g = await (
    await request.post('/api/geschichten', {
      headers: kopf,
      data: { titel: `Kreisel Morph ${Date.now()}`, genre: 'abenteuer' },
    })
  ).json();
  const seite = {
    schema_version: 1,
    id: 's1',
    objekte: [{ id: 'k', objekt: objektId, layer: 2, start: { x: 60, y: 150, s: 2 }, end: { x: 240, y: 150, s: 2 } }],
    texte: [],
  };
  try {
    expect(
      (await request.put(`/api/geschichten/${g.id}/seiten/1`, { headers: kopf, data: { daten: seite } })).ok(),
    ).toBe(true);
    await page.goto(`/geschichten/${g.id}/seite/1`);
    await page.waitForSelector('[data-testid=buehne] svg [data-oid="k"] rect');
    await page.getByRole('button', { name: 'Abspielen', exact: true }).click();
    const lagen = new Set<string>();
    const breiten = new Set<number>();
    for (let i = 0; i < 12; i++) {
      const m = await page.evaluate(() => {
        const gr = document.querySelector('[data-testid=buehne] svg [data-oid="k"]') as SVGGraphicsElement | null;
        const r = gr?.querySelector('rect') as SVGGraphicsElement | null;
        return gr && r
          ? { lage: gr.getAttribute('transform') ?? '', breite: Math.round(r.getBoundingClientRect().width / 10) }
          : null;
      });
      if (m) {
        lagen.add(m.lage);
        breiten.add(m.breite);
      }
      await page.waitForTimeout(200);
    }
    expect(lagen.size, 'das Objekt bewegt sich vom Start zum Ende').toBeGreaterThan(3);
    expect(breiten.size, 'die Animation dreht das Quadrat währenddessen weiter').toBeGreaterThan(1);
  } finally {
    await request.delete(`/api/geschichten/${g.id}`, { headers: kopf });
    await request.delete(`/api/katalog/objekte/${objektId}`, { headers: kopf });
  }
});
