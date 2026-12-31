// Abnahme WP-06: Admin-Editor im Browser – Auswahl, Ziehen, Skalieren, Drehen, Ebenen, Start/Ende, Texte,
// Speichern (bleibt nach Neuladen) und Rückgängig über 50 Schritte. Die Seite wird danach wiederhergestellt.
import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

const STORY = 'geburtstagsmorgen';
const NAME = 'Psst!'; // Seite über den Namen finden – die Reihenfolge kann sich ändern
let NR = 3;
let URL = `/editor/${STORY}/seite/${NR}`;

async function seiteLesen(request: APIRequestContext) {
  const g = await (await request.get(`/api/geschichten/${STORY}`)).json();
  const i = g.seiten.findIndex((x: { name: string }) => x.name === NAME);
  NR = i + 1;
  URL = `/editor/${STORY}/seite/${NR}`;
  return g.seiten[i].daten;
}

let original: unknown;
test.beforeAll(async ({ request }) => {
  original = await seiteLesen(request);
});
test.afterAll(async ({ request }) => {
  await request.put(`/api/geschichten/${STORY}/seiten/${NR}`, { data: { daten: original } });
});

async function waehle(page: Page, id: string) {
  await page
    .getByRole('list', { name: 'Ebenen' })
    .getByRole('button', { name: new RegExp(`^${id}$`) })
    .click();
  await expect(page.getByRole('heading', { name: id })).toBeVisible();
}
const wert = (page: Page, label: string) => page.getByLabel(label, { exact: true }).inputValue().then(Number);
const gespeichert = (page: Page) =>
  expect(page.getByTestId('speicherstatus')).toHaveText(/Alle Änderungen sind gespeichert/, { timeout: 10_000 });

test.describe('Desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('Ziehen, Skalieren, Drehen mit der Maus; gespeichert nach Neuladen', async ({ page }) => {
    await page.goto(URL);
    await waehle(page, 'kind');
    const x0 = await wert(page, 'x (mm)');
    const s0 = await wert(page, 'Größe');

    // Verschieben: Objekt anfassen und ziehen
    const kind = page.locator('[data-testid="leinwand"] [data-oid="kind"]');
    const box = (await kind.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2, { steps: 8 });
    await page.mouse.up();
    const x1 = await wert(page, 'x (mm)');
    expect(x1).toBeGreaterThan(x0 + 5);

    // Skalieren am Eckgriff
    const ecke = (await page.locator('[data-h="scale"]').boundingBox())!;
    await page.mouse.move(ecke.x + ecke.width / 2, ecke.y + ecke.height / 2);
    await page.mouse.down();
    await page.mouse.move(ecke.x + ecke.width / 2 + 40, ecke.y + ecke.height / 2 + 40, { steps: 8 });
    await page.mouse.up();
    expect(await wert(page, 'Größe')).toBeGreaterThan(s0);

    // Drehen am Kreis oben
    const rot = (await page.locator('[data-h="rot"]').boundingBox())!;
    await page.mouse.move(rot.x + rot.width / 2, rot.y + rot.height / 2);
    await page.mouse.down();
    await page.mouse.move(rot.x + rot.width / 2 + 120, rot.y + rot.height / 2 + 40, { steps: 8 });
    await page.mouse.up();
    expect(await wert(page, 'Drehung °')).not.toBe(0);

    await gespeichert(page);
    await page.reload();
    await waehle(page, 'kind');
    expect(await wert(page, 'x (mm)')).toBe(x1);
    expect(await wert(page, 'Drehung °')).not.toBe(0);
  });

  test('Objekt hinten: per Drag & Drop in den Ebenen nach hinten, trotzdem verschiebbar; Antippen wählt dahinter', async ({
    page,
  }) => {
    await page.goto(URL);
    await waehle(page, 'kind');
    const x0 = await wert(page, 'x (mm)');
    const ebenen = page.getByRole('list', { name: 'Ebenen' });
    // Griff von „kind“ auf die untere Hälfte des hintersten Objekts ziehen
    const griff = (await ebenen.locator('li[data-sortier="kind"] .ebene__griff').boundingBox())!;
    const letzte = ebenen.locator('li[data-sortier]').last();
    const ziel = (await letzte.boundingBox())!;
    await page.mouse.move(griff.x + griff.width / 2, griff.y + griff.height / 2);
    await page.mouse.down();
    await page.mouse.move(ziel.x + 60, ziel.y + ziel.height - 4, { steps: 12 });
    await page.mouse.up();
    await expect(ebenen.locator('li[data-sortier]').last()).toHaveAttribute('data-sortier', 'kind');
    await expect(page.getByRole('heading', { name: 'kind' })).toBeVisible();

    // Im Auswahlrahmen anfassen und ziehen: bewegt „kind“, obwohl es ganz hinten liegt
    const rahmen = (await page.locator('[data-testid="leinwand"] [data-oid="kind"]').boundingBox())!;
    const mx = rahmen.x + rahmen.width / 2;
    const my = rahmen.y + rahmen.height / 2;
    await page.mouse.move(mx, my);
    await page.mouse.down();
    await page.mouse.move(mx + 50, my, { steps: 8 });
    await page.mouse.up();
    await expect(page.getByRole('heading', { name: 'kind' })).toBeVisible();
    expect(await wert(page, 'x (mm)')).toBeGreaterThan(x0 + 5);

    // Antippen ohne Ziehen auf das Ausgewählte wählt das nächste Objekt an dieser Stelle
    await page.mouse.click(mx + 50, my);
    await expect(page.getByRole('heading', { name: 'kind' })).toBeHidden();
  });

  test('Rückgängig über 50 Schritte', async ({ page }) => {
    await page.goto(URL);
    await expect(page.getByRole('list', { name: 'Ebenen' })).toBeVisible();
    const sperre = page.getByRole('button', { name: 'kind Sperre' });
    const ZYKLUS = ['frei', 'für Eltern gesperrt', 'ganz gesperrt'].map((x) => `Sperre: ${x}`);
    await expect(sperre).toHaveAttribute('data-tip', ZYKLUS[0]);
    for (let i = 1; i <= 60; i++) {
      await sperre.click();
      await expect(sperre).toHaveAttribute('data-tip', ZYKLUS[i % 3]);
    }
    for (let i = 0; i < 50; i++) await page.keyboard.press('Control+z');
    await expect(sperre).toHaveAttribute('data-tip', ZYKLUS[10 % 3]); // Stand nach Schritt 10
    await expect(page.getByRole('button', { name: 'Rückgängig' })).toBeEnabled();
    for (let i = 0; i < 10; i++) await page.keyboard.press('Control+z');
    await expect(sperre).toHaveAttribute('data-tip', ZYKLUS[0]);
    await expect(page.getByRole('button', { name: 'Rückgängig' })).toBeDisabled();
    for (let i = 0; i < 60; i++) await page.keyboard.press('Control+y');
    await expect(sperre).toHaveAttribute('data-tip', ZYKLUS[60 % 3]);
    await gespeichert(page);
  });

  test('Ebenen, Endbild-Animation und Sprechblase', async ({ page }) => {
    await page.goto(URL);
    await waehle(page, 'tuer');
    const ebene = await wert(page, 'Ebene');
    await page.getByRole('button', { name: 'tuer nach vorne' }).click();
    expect(await wert(page, 'Ebene')).toBeGreaterThan(ebene);

    await page.getByRole('button', { name: 'Endbild', exact: true }).click();
    await page.getByLabel('y (mm)', { exact: true }).fill('120');
    await expect(page.getByText('animiert', { exact: false })).toBeVisible();
    await page.getByRole('button', { name: 'Startbild', exact: true }).click();
    expect(await wert(page, 'y (mm)')).not.toBe(120);

    await page.getByRole('button', { name: 'Sprechblase hinzufügen' }).click();
    await page.getByRole('textbox', { name: 'Text' }).fill('Guten Morgen, ');
    await page.getByRole('button', { name: '{kind.name}' }).click();
    await expect(page.getByTestId('leinwand')).toContainText('Guten Morgen, Mia');
    await gespeichert(page);
  });
});

for (const g of [
  { width: 1440, height: 900, spalten: 3 },
  { width: 1100, height: 820, spalten: 2 },
]) {
  test(`Layout ${g.width}×${g.height}: ganze Seite sichtbar, ohne zu scrollen`, async ({ page }) => {
    await page.setViewportSize(g);
    await page.goto(URL);
    await expect(page.getByRole('list', { name: 'Ebenen' })).toBeVisible();
    const m = await page.evaluate(() => {
      const blatt = document.querySelector('[data-testid="leinwand"] svg > rect')!.getBoundingClientRect();
      return {
        sh: document.scrollingElement!.scrollHeight,
        ih: innerHeight,
        b: blatt.bottom,
        r: blatt.right,
        w: blatt.width,
      };
    });
    expect(m.sh).toBeLessThanOrEqual(m.ih);
    expect(m.b).toBeLessThanOrEqual(m.ih);
    expect(m.r).toBeLessThanOrEqual(g.width);
    expect(m.w).toBeGreaterThan(g.width * 0.4);
  });
}

test('Handy: Hinweis „größeres Gerät“', async ({ page }) => {
  await page.setViewportSize({ width: 412, height: 915 });
  await page.goto(URL);
  await expect(page.getByText(/für größere Bildschirme gedacht/)).toBeVisible();
});
