// WP-24/25 (docs/03 Nr. 146): Mein Konto mit Guthaben, Benutzerverwaltung für den Admin. Im Entwicklungsmodus gibt es
// je Rolle ein Platzhalter-Konto. Es werden keine Konten angelegt oder geändert.
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 } });

test('Mein Konto zeigt Guthaben, Kopfzeile verlinkt dorthin', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Mein Konto', exact: true }).click();
  await expect(page).toHaveURL(/\/konto$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Mein Konto' })).toBeVisible();
  await expect(page.locator('.konto__zahl')).toHaveText(/^\d+$/);
  await expect(page.getByText('dev-admin')).toBeVisible();
});

test('Admin sieht die Benutzerliste, Eltern nicht', async ({ page }) => {
  await page.goto('/admin/nutzer');
  await expect(page.getByRole('heading', { level: 1, name: 'Benutzer' })).toBeVisible();
  await expect(page.getByText('dev-admin')).toBeVisible();
  await page
    .getByRole('button', { name: /^Credits: \d+/ })
    .first()
    .click();
  await expect(page.getByLabel('Grund')).toBeVisible();

  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'eltern'));
  await page.goto('/admin/nutzer');
  await expect(page.getByText('Die Benutzer verwaltet der Admin.')).toBeVisible();
});
