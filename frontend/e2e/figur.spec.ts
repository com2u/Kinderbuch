// Figur aus Foto (docs/03 Nr. 150). Die KI wird nicht aufgerufen (Antworten sind simuliert), das Familienprofil bleibt unverändert.
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 900 } });

const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-45 -178 90 184"><ellipse cx="0" cy="0" rx="30" ry="4" fill="#000" opacity="0.18"/><circle cx="0" cy="-100" r="40" fill="#c0392b"/></svg>';

test('Figur aus Foto zeichnen, übernehmen, Haltung ergänzen und zurück zum Baukasten', async ({ page }) => {
  const gesendet: string[] = [];
  await page.route('**/api/ki/figur-beschreibung', (r) =>
    r.fulfill({ json: { beschreibung: 'Braune Locken, runde Brille, rotes Shirt.', aufruf_id: 1 } }),
  );
  await page.route('**/api/ki/figur-zeichnen', (r) => {
    gesendet.push(r.request().postData() ?? '');
    return r.fulfill({ json: { svg: SVG, pose: 'wave', aufruf_id: 2 } });
  });
  await page.route('**/api/familie/mein', async (route) => {
    if (route.request().method() === 'GET') return route.continue();
    await route.fulfill({ json: {} });
  });
  await page.goto('/familie');
  await expect(page.getByRole('group', { name: 'Haarfarbe' })).toBeVisible();
  await page
    .getByRole('button', { name: /Aus einem Foto zeichnen/ })
    .first()
    .click();
  const dlg = page.getByRole('dialog', { name: 'Figur aus einem Foto zeichnen' });
  await expect(dlg).toContainText('Wir speichern das Foto nicht');
  await dlg.locator('input[type=file]').setInputFiles({
    name: 'ich.jpg',
    mimeType: 'image/jpeg',
    buffer: Buffer.from([0xff, 0xd8, 0xff, 0xd9]),
  });
  await dlg.getByRole('checkbox').check();
  await dlg.getByRole('button', { name: 'Foto auswerten' }).click();
  const feld = dlg.getByLabel('So soll die Figur aussehen');
  await expect(feld).toHaveValue(/Locken/);
  await feld.fill('Braune Locken, runde Brille, gelbes Shirt.');
  await dlg.getByRole('button', { name: /Zeichnen/ }).click();
  await expect(dlg.getByAltText('Die gezeichnete Figur')).toBeVisible();
  expect(gesendet[0]).toContain('gelbes Shirt');
  await dlg.getByRole('button', { name: 'Übernehmen' }).click();
  await expect(dlg).toHaveCount(0);
  // Die Baukasten-Einstellungen sind weg, die Zeichnung ist da
  await expect(page.getByRole('group', { name: 'Haarfarbe' }).first()).toBeHidden();
  await expect(page.getByText('nach deinem Foto gezeichnet').first()).toBeVisible();
  // weitere Haltung
  await page
    .getByRole('button', { name: /Stehen/ })
    .first()
    .click();
  await expect(page.getByRole('img', { name: 'Stehen' }).first()).toBeVisible();
  // zurück
  await page.getByRole('button', { name: 'Standard-Figur nehmen' }).first().click();
  await expect(page.getByRole('group', { name: 'Haarfarbe' }).first()).toBeVisible();
});
