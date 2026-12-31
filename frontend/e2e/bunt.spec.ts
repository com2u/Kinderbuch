// Bildzeichen statt Text im Player: Seitenzähler, Altersbilder, Filmstreifen ein-/ausblenden.
import { expect, test } from '@playwright/test';

test('Filmstreifen lässt sich ausblenden (und bleibt aus), Altersstufen sind Bilder', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'eltern'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten/geburtstagsmorgen');
  await expect(page.locator('.miniaturen')).toHaveCount(0); // Standard: aus
  await expect(page.getByText('Vorlesen für')).toHaveCount(0);
  const stufen = page.getByRole('group', { name: 'Vorlesen für' }).getByRole('button');
  await expect(stufen).toHaveCount(2);
  await expect(stufen.first()).toHaveText('');
  await expect(page.getByLabel('Seite 1 von 8').locator('.bunt')).toHaveCount(2);

  await page.getByRole('button', { name: 'Filmstreifen einblenden' }).click();
  await expect(page.locator('.miniaturen')).toBeVisible();
  await page.reload(); // in derselben Sitzung bleibt er an
  await expect(page.locator('.miniaturen')).toBeVisible();
  await page.getByRole('button', { name: 'Filmstreifen ausblenden' }).click();
  await expect(page.locator('.miniaturen')).toHaveCount(0);
});
