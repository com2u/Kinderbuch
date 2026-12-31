// Abnahme WP-22: Ein Kind kann den Kindermodus nicht ohne Eltern-Tor verlassen (docs/03 Nr. 137).
import { expect, test } from '@playwright/test';

test('Kindermodus: nur mit gehaltenem Schloss und richtiger Rechenaufgabe zu den Eltern', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('rpf.rolle', 'kind'));
  await page.setViewportSize({ width: 1100, height: 820 });
  await page.goto('/geschichten/gutenacht');
  await expect(page.locator('.player--kind')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Admin' })).toHaveCount(0);

  const tor = page.getByTestId('elterntor');
  const box = (await tor.boundingBox())!;
  expect(box.width).toBeGreaterThanOrEqual(44);
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;

  // zu kurz gehalten: nichts passiert
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(1200);
  await page.mouse.up();
  await expect(page.getByTestId('tor-aufgabe')).toHaveCount(0);

  // 3 Sekunden halten → Aufgabe; falsche Antwort lässt das Tor zu
  await page.mouse.move(x, y);
  await page.mouse.down();
  await expect(page.getByTestId('tor-aufgabe')).toBeVisible({ timeout: 5000 });
  await page.mouse.up();
  const rechne = async () => {
    const [, a, b] = /(\d) × (\d)/.exec((await page.getByTestId('tor-aufgabe').textContent())!)!;
    return Number(a) * Number(b);
  };
  await page.getByTestId('tor-eingabe').fill(String((await rechne()) + 1));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.locator('.player--kind')).toBeVisible();

  await page.getByTestId('tor-eingabe').fill(String(await rechne()));
  await page.keyboard.press('Enter');
  await expect(page.locator('.player--kind')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('rpf.rolle'))).toBe('eltern');
});
