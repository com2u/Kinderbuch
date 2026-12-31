// KI-Protokoll im Browser (WP-09). Bewusst ohne „Verbindung testen“: das würde den echten KI-Dienst aufrufen.
import { expect, test } from '@playwright/test';

test('KI-Protokoll zeigt Modell je Aufgabe und ist nur für Admins', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('link', { name: /KI-Protokoll/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'KI-Protokoll' })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'operationen' }).first()).toBeVisible();
  await expect(page.getByText(/Cloud \(OpenRouter\)/)).toBeVisible();
  await page.getByRole('button', { name: 'Eltern' }).click();
  await expect(page.getByText('Das KI-Protokoll sehen nur Admins.')).toBeVisible();
  await page.getByRole('button', { name: 'Admin' }).click();
});
