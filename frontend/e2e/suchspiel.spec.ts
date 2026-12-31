// Wimmelbild mit Suchspiel: Tipp auf ein gesuchtes Ding zählt, ein falscher Tipp nicht (docs/03 Nr. 164).
import { expect, test } from '@playwright/test';

test('Suchspiel im Wimmelbild zählt gefundene Dinge', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/bilder/wimmelpark');
  const leiste = page.getByTestId('suchleiste');
  await expect(leiste).toBeVisible();
  await expect(leiste).toContainText('0 / 8');
  await expect(leiste).toContainText('0 / 1');

  const ziel = page.locator('[data-oid="kind-1"]');
  await ziel.scrollIntoViewIfNeeded();
  const r = (await ziel.boundingBox())!;
  await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
  await expect(leiste).toContainText('1 / 1');
  await expect(page.locator('[data-oid="kind-1"].gefunden')).toHaveCount(1);

  // ein Fleck ohne gesuchtes Ding (oben im Himmel links) ändert nichts
  const b = (await page.getByTestId('buehne').boundingBox())!;
  await page.mouse.click(b.x + b.width * 0.02, b.y + b.height * 0.03);
  await expect(leiste).toContainText('0 / 3');

  // Zoomen zeichnet neu (Bildausschnitt des SVG), kein vergrößertes Pixelbild
  const breite = async () => Number((await page.locator('[data-testid="buehne"] > svg').getAttribute('viewBox'))!.split(' ')[2]);
  const vorher = await breite();
  await page.getByLabel('Vergrößern').click();
  await page.getByLabel('Vergrößern').click();
  expect(await breite()).toBeLessThan(vorher * 0.5);
  expect(await page.getByTestId('buehne').evaluate((e) => (e as HTMLElement).style.transform)).toBe('');
});
