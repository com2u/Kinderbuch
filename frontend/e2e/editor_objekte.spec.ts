// Editor-Paket (docs/03 Nr. 143): Ebenen mit Vorschaubild, „Im Katalog bearbeiten“, neues Objekt nur in der Geschichte
// und „Für alle freigeben“. Geschichte und Objekt werden danach wieder entfernt.
import { expect, test } from '@playwright/test';

const titel = `Objekttest ${Date.now()}`;
// je Lauf eigener Name: Reste eines abgebrochenen Laufs (Objekt in archivierter Geschichte) blockieren sonst die Kennung
const LAUF = String(Date.now());
const OBJEKT = `e2e_wolke_${LAUF}`;
const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 20"><ellipse cx="0" cy="-8" rx="15" ry="8" fill="#9bd" stroke="#000" stroke-width="1"/></svg>';
let storyId = '';

test.afterAll(async ({ request }) => {
  if (storyId) await request.delete(`/api/geschichten/${storyId}`);
  await request.delete(`/api/katalog/objekte/${OBJEKT}`);
});

test('Ebenen mit Bild, Katalog-Link, neues Objekt nur in der Geschichte und Freigabe', async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten');
  await page.getByRole('button', { name: '+ Neue Geschichte' }).click();
  const dlg = page.getByRole('dialog', { name: 'Neue Geschichte' });
  await dlg.getByLabel('Titel').fill(titel);
  await dlg.getByLabel('Genre').selectOption('abenteuer');
  await dlg.getByRole('button', { name: 'Anlegen' }).click();
  await expect(page).toHaveURL(/\/editor\/objekttest-\d+\/seite\/1$/);
  storyId = page.url().split('/editor/')[1].split('/')[0];

  // Neues Objekt aus dem Katalog-Panel: Datei hochladen
  await page.getByRole('tab', { name: 'Katalog' }).click();
  await page.getByRole('button', { name: 'Neues Objekt' }).click();
  const neu = page.getByRole('dialog');
  await neu.getByLabel('Name').fill(`E2E Wolke ${LAUF}`);
  await neu
    .locator('input[type=file]')
    .setInputFiles({ name: 'wolke.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(SVG) });
  await neu.getByRole('button', { name: 'Anlegen' }).click();

  // Das Objekt wird gleich eingefügt: Ebene mit Vorschaubild
  await page.getByRole('tab', { name: 'Ebenen' }).click();
  const ebene = page.getByRole('list', { name: 'Ebenen' }).getByRole('button', { name: OBJEKT, exact: true });
  await expect(ebene).toBeVisible();
  await expect(ebene.locator('img.ebene__bild')).toBeVisible();

  // „Im Katalog bearbeiten“ führt zum Objekt
  await ebene.click();
  await expect(page.getByRole('link', { name: 'Im Katalog bearbeiten' })).toHaveAttribute(
    'href',
    `/admin/katalog?objekt=${OBJEKT}`,
  );

  // nur in dieser Geschichte sichtbar
  const ids = async (q = '') =>
    ((await (await request.get(`/api/katalog/objekte${q}`)).json()) as { id: string }[]).map((o) => o.id);
  expect(await ids()).not.toContain(OBJEKT);
  expect(await ids(`?geschichte=${storyId}`)).toContain(OBJEKT);

  // Verwaltung: Direktlink öffnet das Objekt, „Für alle freigeben“
  await page.goto(`/admin/katalog?objekt=${OBJEKT}`);
  await expect(page.getByText('Dieses Objekt gibt es bisher nur in einer Geschichte.')).toBeVisible();
  await page.getByRole('button', { name: 'Für alle freigeben' }).click();
  await expect(page.getByText('Das Objekt steht jetzt im allgemeinen Katalog.')).toBeVisible();
  expect(await ids()).toContain(OBJEKT);
});
