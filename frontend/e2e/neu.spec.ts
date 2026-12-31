// Neue Geschichten, Seiten und eigene Bilder im Browser (WP-07 erweitert, docs/03 Nr. 91–94).
// Angelegtes wird am Ende wieder entfernt (Geschichte archiviert, Bild gelöscht).
import { expect, test } from '@playwright/test';

const titel = `Testgeschichte ${Date.now()}`;
let storyId = '';

test.afterAll(async ({ request }) => {
  if (storyId) await request.delete(`/api/geschichten/${storyId}`);
});

test('neue Geschichte anlegen, Seiten hinzufügen, Objekt einfügen, Seite löschen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten');
  await page.getByRole('button', { name: '+ Neue Geschichte' }).click();
  const dlg = page.getByRole('dialog', { name: 'Neue Geschichte' });
  await dlg.getByLabel('Titel').fill(titel);
  await dlg.getByLabel('Genre').selectOption('abenteuer');
  await dlg.getByRole('button', { name: 'Anlegen' }).click();

  await expect(page).toHaveURL(/\/editor\/testgeschichte-\d+\/seite\/1$/);
  storyId = page.url().split('/editor/')[1].split('/')[0];
  await expect(page.getByTestId('leinwand')).toContainText(titel);

  // Seite hinzufügen und mit einem Objekt aus dem Katalog füllen
  await page.getByRole('button', { name: 'Neue Seite', exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`/editor/${storyId}/seite/2$`));
  await page.getByRole('tab', { name: 'Katalog' }).click();
  await page.getByRole('button', { name: /Park/ }).first().click();
  await page.getByRole('button', { name: /Ente/ }).click();
  await expect(page.locator('[data-testid="leinwand"] [data-oid="ente"]')).toBeVisible();
  await expect(page.getByTestId('speicherstatus')).toHaveText(/Alle Änderungen sind gespeichert/, { timeout: 10_000 });

  // Kopie der Seite, dann die Kopie wieder löschen
  await page.getByRole('button', { name: 'Seite kopieren' }).click();
  await expect(page).toHaveURL(new RegExp(`/editor/${storyId}/seite/3$`));
  await expect(page.locator('[data-testid="leinwand"] [data-oid="ente"]')).toBeVisible();
  await page.getByRole('button', { name: 'Seite löschen' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Seite löschen' }).click();
  await expect(page.getByRole('button', { name: /^Zu Seite/ })).toHaveCount(2);

  // Seiten per Drag & Drop umsortieren: Seite 2 (mit Ente) vor Seite 1 ziehen
  const m2 = (await page.getByRole('button', { name: /^Zu Seite 2/ }).boundingBox())!;
  const m1 = (await page.getByRole('button', { name: /^Zu Seite 1/ }).boundingBox())!;
  await page.mouse.move(m2.x + m2.width / 2, m2.y + m2.height / 2);
  await page.mouse.down();
  await page.mouse.move(m1.x + 8, m1.y + m1.height / 2, { steps: 10 });
  await page.mouse.up();
  await expect(page).toHaveURL(new RegExp(`/editor/${storyId}/seite/1$`));
  await expect(page.locator('[data-testid="leinwand"] [data-oid="ente"]')).toBeVisible();
  await page.getByRole('button', { name: /^Zu Seite 2/ }).click();
  await expect(page.getByTestId('leinwand')).toContainText(titel);

  // im Player und in der Übersicht sofort sichtbar
  await page.goto(`/geschichten/${storyId}/seite/2`);
  await expect(page.getByLabel('Seite 2 von 2')).toBeVisible();
  await page.goto('/geschichten');
  await expect(page.getByRole('region', { name: 'Abenteuer' })).toContainText(titel);
});

test('eigenes Bild anlegen, im selben Editor gestalten, ansehen mit Zoom, löschen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('link', { name: /Bilder/ }).click();
  await page.getByRole('button', { name: '+ Neues Bild' }).click();
  const dlg = page.getByRole('dialog', { name: 'Neues Bild' });
  const name = `Testbild ${Date.now()}`;
  await dlg.getByLabel('Titel').fill(name);
  await dlg.getByRole('button', { name: 'Anlegen' }).click();

  await expect(page).toHaveURL(/\/bilder\/testbild-\d+\/bearbeiten$/);
  await page.getByRole('tab', { name: 'Katalog' }).click();
  await page.getByRole('button', { name: /Kueste/ }).click();
  await page.getByRole('button', { name: /^Leuchtturm$/ }).click();
  await expect(page.getByTestId('speicherstatus')).toHaveText(/Alle Änderungen sind gespeichert/, { timeout: 10_000 });

  await page.getByRole('link', { name: /Ansehen/ }).click();
  await expect(page.getByTestId('buehne').locator('svg')).toBeVisible();
  await expect(page.getByText('100 %')).toBeVisible();
  await page.getByRole('button', { name: 'Vergrößern' }).click();
  await expect(page.getByText('150 %')).toBeVisible();

  await page.goto('/bilder');
  await expect(page.getByRole('link', { name: new RegExp(name) })).toBeVisible();

  // aufräumen über die Oberfläche
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await page.getByRole('link', { name: /Bearbeiten/ }).click();
  await page.getByRole('button', { name: 'Bild löschen' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Bild löschen' }).click();
  await expect(page).toHaveURL(/\/bilder$/);
  await expect(page.getByRole('link', { name: new RegExp(name) })).toHaveCount(0);
});

for (const g of [
  { width: 1100, height: 820 },
  { width: 412, height: 915 },
]) {
  test(`Bildansicht ${g.width}×${g.height}: ganzes Bild sichtbar, ohne zu scrollen`, async ({ page, request }) => {
    const b = await (await request.post('/api/bilder', { data: { titel: `Layout ${Date.now()}` } })).json();
    try {
      await page.setViewportSize(g);
      await page.goto(`/bilder/${b.id}`);
      await expect(page.getByText('100 %')).toBeVisible();
      const m = await page.evaluate(() => {
        const r = document.querySelector('[data-testid="buehne"] svg > rect')!.getBoundingClientRect();
        return {
          sh: document.scrollingElement!.scrollHeight,
          ih: innerHeight,
          b: r.bottom,
          rr: r.right,
          w: innerWidth,
        };
      });
      expect(m.sh).toBeLessThanOrEqual(m.ih);
      expect(m.b).toBeLessThanOrEqual(m.ih);
      expect(m.rr).toBeLessThanOrEqual(m.w);
    } finally {
      await request.delete(`/api/bilder/${b.id}`);
    }
  });
}
