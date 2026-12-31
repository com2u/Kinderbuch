// PDF-Export (WP-13): Knopf nur für Admin, Eltern und Benutzer; Ablauf mit nachgestelltem Server.
import { expect, test } from '@playwright/test';

for (const rolle of ['admin', 'eltern', 'benutzer']) {
  test(`${rolle} sieht „Als PDF speichern“ im Player`, async ({ page }) => {
    await page.addInitScript((r) => localStorage.setItem('rpf.rolle', r), rolle);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/geschichten/geburtstagsmorgen');
    await expect(page.getByRole('button', { name: 'Als PDF speichern' })).toBeVisible();
  });
}

test('im Kindermodus gibt es keinen PDF-Knopf', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'kind'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten/geburtstagsmorgen');
  await expect(page.getByRole('button', { name: 'Vorlesen' }).first())
    .toBeAttached()
    .catch(() => {});
  await expect(page.getByRole('button', { name: 'Als PDF speichern' })).toHaveCount(0);
});

test('Format wählen, PDF erstellen, herunterladen', async ({ page }) => {
  let angefragt: Record<string, unknown> = {};
  await page.route('**/api/export/pdf', async (route) => {
    angefragt = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({ json: { id: 'x'.repeat(30), zustand: 'wartet', meldung: '', seiten: 8 } });
  });
  await page.route('**/api/export/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', (route) =>
    route.fulfill({ json: { id: 'x'.repeat(30), zustand: 'fertig', meldung: '', seiten: 8 } }),
  );
  await page.route('**/api/export/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx/datei', (route) =>
    route.fulfill({ body: '%PDF-1.4 test', contentType: 'application/pdf' }),
  );
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'eltern'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten/geburtstagsmorgen');
  await page.getByRole('button', { name: 'Als PDF speichern' }).click();
  const dlg = page.getByRole('dialog', { name: 'Geschichte als PDF speichern' });
  await dlg.getByRole('button', { name: /Hochformat/ }).click();
  await dlg.getByLabel(/Rand zum Abschneiden/).check();
  await dlg.getByRole('button', { name: 'PDF erstellen' }).click();
  await expect(dlg.getByText('Fertig! Dein Buch ist bereit.')).toBeVisible({ timeout: 15_000 });
  expect(angefragt).toMatchObject({ geschichte_id: 'geburtstagsmorgen', format: 'hoch', beschnitt: true });
  const download = page.waitForEvent('download');
  await dlg.getByRole('button', { name: 'PDF herunterladen' }).click();
  expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
});
