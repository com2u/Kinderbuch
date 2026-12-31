// Rolle „Benutzer“ (docs/03 Nr. 151): eigene Geschichte anlegen und bearbeiten (einfache Ansicht), andere sehen sie nicht.
import { expect, test } from '@playwright/test';

const titel = `Mias Abenteuer ${Date.now()}`;
let storyId = '';

test.afterAll(async ({ request }) => {
  if (storyId) await request.delete(`/api/geschichten/${storyId}`, { headers: { 'X-Rolle': 'benutzer' } });
});

test('Benutzer legt eine eigene Geschichte an, bearbeitet sie ohne Profi-Werkzeuge; Eltern sehen sie nicht', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'benutzer'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten');
  await page.getByRole('button', { name: '+ Neue Geschichte' }).click();
  const dlg = page.getByRole('dialog', { name: 'Neue Geschichte' });
  await dlg.getByLabel('Titel').fill(titel);
  await dlg.getByLabel('Genre').selectOption('abenteuer');
  await dlg.getByRole('button', { name: 'Anlegen' }).click();
  await expect(page).toHaveURL(/\/editor\/mias-abenteuer-\d+\/seite\/1$/);
  storyId = page.url().split('/editor/')[1].split('/')[0];

  // einfache Ansicht: Katalog zum Einfügen ja, „Neues Objekt“ und KI-Wunschfeld nein
  await page.getByRole('tab', { name: 'Katalog' }).click();
  await expect(page.getByRole('button', { name: 'Neues Objekt' })).toHaveCount(0);
  await expect(page.getByLabel(/Wunsch/)).toHaveCount(0);

  // in der Übersicht und im Player: eigene Geschichte mit Stift-Knopf
  await page.goto('/geschichten');
  await expect(page.getByText(titel).first()).toBeVisible();

  // Eltern sehen sie nicht
  await page.evaluate(() => localStorage.setItem('rpf.rolle', 'eltern'));
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'eltern'));
  await page.goto('/geschichten');
  await expect(page.getByText(titel)).toHaveCount(0);
  await page.goto(`/editor/${storyId}/seite/1`);
  await expect(page.getByRole('tab', { name: 'Ebenen' })).toHaveCount(0); // fremde Geschichte: kein Editor
});

test('Admin öffnet eine Geschichte und kommt über den Stift in den Editor; die Verwaltungskacheln sind da', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'admin'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.admin-kachel')).toHaveCount(4);
  await page.goto('/geschichten');
  await expect(page.locator('.g-huelle__stift')).toHaveCount(0); // kein Stift auf den Kacheln
  await page.locator('.g-kachel').first().click();
  await page.getByRole('link', { name: 'Bearbeiten' }).click();
  await expect(page).toHaveURL(/\/editor\/.+\/seite\/1$/);
});
