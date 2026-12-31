// Zentrales Familienprofil (docs/03 Nr. 98): einmal einstellen, in allen Geschichten.
import { expect, test } from '@playwright/test';

test('Name aus einer Geschichte gilt auch in einer anderen; Reiseziel bleibt je Geschichte', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten/urlaub/seite/1');
  await page.getByRole('button', { name: /Personalisieren/ }).click();
  const pers = page.getByRole('complementary', { name: 'Personalisieren' });
  await pers.getByRole('textbox', { name: 'Vorname' }).fill('Juna');
  await pers.getByRole('button', { name: /in die Berge/ }).click();
  await page.waitForTimeout(900);

  await page.goto('/geschichten/gutenacht/seite/2');
  await expect(page.getByTestId('buehne')).toContainText('Juna');
  await page.goto('/geschichten/urlaub/seite/1');
  await page.getByRole('button', { name: /Personalisieren/ }).click();
  await expect(page.getByRole('button', { name: /in die Berge/ })).toHaveAttribute('aria-pressed', 'true');
});

test('„Unsere Familie“ auf der Startseite ändert alle Geschichten', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 820 });
  await page.goto('/');
  await page.getByRole('link', { name: /Unsere Familie/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Unsere Familie' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Vorname' }).fill('Malu');
  await page.getByText('So sieht Papa aus').click();
  await page.waitForTimeout(900);
  for (const id of ['geburtstagsmorgen', 'deutschlandreise']) {
    await page.goto(`/geschichten/${id}/seite/2`);
    await expect(page.getByTestId('buehne')).toContainText('Malu');
  }
});
