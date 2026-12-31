// WP-30: Hilfe erreichbar über (?) und Startseite; im Kindermodus keine Hilfe (docs/03 Nr. 145).
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test('(?) zeigt Seitenhilfe, Startseite führt zum Schnellstart und Handbuch', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Hilfe', exact: true }).click();
  await expect(page).toHaveURL(/\/hilfe$/);
  await expect(page.getByRole('heading', { name: 'In fünf Schritten zur eigenen Geschichte' })).toBeVisible();

  await page.getByRole('tab', { name: 'Handbuch' }).click();
  await page
    .getByRole('link', { name: /Die Geschichte persönlich machen/ })
    .first()
    .click();
  await expect(page.getByRole('heading', { level: 2, name: /persönlich machen/ })).toBeVisible();

  await page.goto('/familie');
  await page.getByRole('button', { name: 'Hilfe', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Hilfe zu dieser Seite' })).toContainText('Unsere Familie');
});

test('Kindermodus hat keine Hilfe', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'kind'));
  await page.goto('/geschichten');
  await expect(page.getByRole('button', { name: 'Hilfe', exact: true })).toHaveCount(0);
  await page.goto('/hilfe');
  await expect(page).toHaveURL(/\/$/);
});

test('Handy: Kopfzeile und Hilfe passen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/hilfe/handbuch/familie');
  await expect(page.getByRole('heading', { level: 2, name: /Unsere Familie/ })).toBeVisible();
});

test('Startseite mit Hilfe-Knopf', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Hilfe', exact: true })).toBeVisible();
});
