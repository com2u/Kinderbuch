// Admin löscht eine Geschichte, ein Bild und ein Katalog-Objekt (Rückfrage, danach weg).
import { expect, test } from '@playwright/test';

const kopf = { 'X-Rolle': 'admin' };
const lauf = Date.now();

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'admin'));
  await page.setViewportSize({ width: 1440, height: 900 });
});

test('Geschichte löschen: Rückfrage, dann weg aus der Übersicht', async ({ page, request }) => {
  const res = await request.post('/api/geschichten', {
    headers: kopf,
    data: { titel: `Weg damit ${lauf}`, genre: 'abenteuer' },
  });
  const id = (await res.json()).id as string;
  await page.goto(`/geschichten/${id}`);
  await page.getByRole('button', { name: 'Geschichte löschen' }).click();
  await expect(page.getByRole('alertdialog')).toContainText('wirklich löschen');
  await page.getByRole('alertdialog').getByRole('button', { name: 'Geschichte löschen' }).click();
  await expect(page).toHaveURL(/\/geschichten$/);
  expect((await request.get(`/api/geschichten/${id}`, { headers: kopf })).status()).toBe(404);
});

test('Bild löschen: Rückfrage, dann weg aus der Galerie', async ({ page, request }) => {
  const res = await request.post('/api/bilder', {
    headers: kopf,
    data: { titel: `Bild weg ${lauf}`, typ: 'wimmelbild' },
  });
  const id = (await res.json()).id as string;
  await page.goto(`/bilder/${id}`);
  await page.getByRole('button', { name: 'Bild löschen' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Bild löschen' }).click();
  await expect(page).toHaveURL(/\/bilder$/);
  expect((await request.get(`/api/bilder/${id}`, { headers: kopf })).status()).toBe(404);
});

test('Katalog-Objekt löschen', async ({ page, request }) => {
  const id = `loeschtest_${lauf}`;
  await request.post('/api/katalog/objekte', {
    headers: kopf,
    data: { id, name: `Löschtest ${lauf}`, kategorie: 'dinge' },
  });
  await page.goto(`/admin/katalog?objekt=${id}`);
  await page.getByRole('button', { name: 'Objekt löschen' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Objekt löschen' }).click();
  await expect(page.getByText('Das Objekt ist gelöscht.')).toBeVisible();
  expect((await request.get(`/api/katalog/objekte/${id}`, { headers: kopf })).status()).toBe(404);
});
