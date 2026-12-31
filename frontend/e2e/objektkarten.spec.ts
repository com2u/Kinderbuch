// Paket D: Eigenschaften eines Katalog-Objekts erscheinen beim Personalisieren als Karte (docs/03 Nr. 138).
// Das Objekt „ente“ bekommt vorübergehend eine Eigenschaft; Geschichte und Eigenschaft werden danach wieder entfernt.
import { expect, test } from '@playwright/test';

const titel = `Kartentest ${Date.now()}`;
let storyId = '';
let vorher: unknown[] | null = null;

test.afterAll(async ({ request }) => {
  if (storyId) await request.delete(`/api/geschichten/${storyId}`);
  if (vorher) await request.patch('/api/katalog/objekte/ente', { data: { eigenschaften: vorher } });
});

test('Eigenschaft eines Katalog-Objekts wird beim Personalisieren gewählt und gespeichert', async ({
  page,
  request,
}) => {
  vorher = (await (await request.get('/api/katalog/objekte/ente')).json()).eigenschaften;
  const neu = [
    {
      schluessel: 'schnabel',
      titel: 'Welchen Schnabel hat die Ente?',
      typ: 'auswahl',
      werte: ['gelb', 'orange'],
      ziel: 'geschichte',
      achse: 'schnabel',
    },
  ];
  expect((await request.patch('/api/katalog/objekte/ente', { data: { eigenschaften: neu } })).ok()).toBe(true);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten');
  await page.getByRole('button', { name: '+ Neue Geschichte' }).click();
  const dlg = page.getByRole('dialog', { name: 'Neue Geschichte' });
  await dlg.getByLabel('Titel').fill(titel);
  await dlg.getByLabel('Genre').selectOption('abenteuer');
  await dlg.getByRole('button', { name: 'Anlegen' }).click();
  await expect(page).toHaveURL(/\/editor\/kartentest-\d+\/seite\/1$/);
  storyId = page.url().split('/editor/')[1].split('/')[0];

  // Geschichte ohne Ente: keine Karte
  await page.goto(`/geschichten/${storyId}/seite/1`);
  await page.getByRole('button', { name: 'Personalisieren' }).first().click();
  await expect(page.getByRole('heading', { name: 'Welchen Schnabel hat die Ente?' })).toHaveCount(0);

  // mit Ente: Karte erscheint
  await page.goto(`/editor/${storyId}/seite/1`);
  await page.getByRole('tab', { name: 'Katalog' }).click();
  await page.getByRole('button', { name: /Park/ }).first().click();
  await page.getByRole('button', { name: /Ente/ }).click();
  await expect(page.getByTestId('speicherstatus')).toHaveText(/Alle Änderungen sind gespeichert/, { timeout: 10_000 });

  await page.goto(`/geschichten/${storyId}/seite/1`);
  await page.getByRole('button', { name: 'Personalisieren' }).first().click();
  await expect(page.getByRole('heading', { name: 'Welchen Schnabel hat die Ente?' })).toBeVisible();
  const gespeichert = page.waitForRequest((r) => r.method() === 'PATCH' && /\/api\/projekte\//.test(r.url()));
  await page.getByRole('button', { name: 'orange' }).click();
  expect((await gespeichert).postDataJSON().personalisierung.objekte).toEqual({ ente: { schnabel: 'orange' } });
  await expect(page.getByRole('button', { name: 'orange' })).toHaveAttribute('aria-pressed', 'true');

  await page.reload();
  await page.getByRole('button', { name: 'Personalisieren' }).first().click();
  await expect(page.getByRole('button', { name: 'orange' })).toHaveAttribute('aria-pressed', 'true');
});
