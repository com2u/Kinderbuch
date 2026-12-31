// Abnahme WP-08 im Browser: nur relevante Felder; Änderungen wirken sofort auf allen Seiten und bleiben gespeichert.
import { expect, test, type Page } from '@playwright/test';

async function blattSichtbar(page: Page) {
  const m = await page.evaluate(() => {
    const b = document.querySelector('[data-testid="buehne"] svg > rect')!.getBoundingClientRect();
    const pers = document.querySelector('#personalisieren')?.getBoundingClientRect();
    return {
      b: { t: b.top, l: b.left, r: b.right, u: b.bottom },
      ih: innerHeight,
      iw: innerWidth,
      sh: document.scrollingElement!.scrollHeight,
      pers: pers ? { t: pers.top, l: pers.left } : null,
    };
  });
  expect(m.sh).toBeLessThanOrEqual(m.ih);
  expect(m.b.t).toBeGreaterThanOrEqual(0);
  expect(m.b.u).toBeLessThanOrEqual(m.ih);
  expect(m.b.r).toBeLessThanOrEqual(m.iw);
  // die Personalisierung verdeckt das Blatt nicht
  if (m.pers) expect(m.pers.t >= m.b.u - 0.5 || m.pers.l >= m.b.r - 0.5).toBe(true);
}

for (const g of [
  { width: 1440, height: 900 },
  { width: 1100, height: 820 },
  { width: 412, height: 915 },
]) {
  test(`${g.width}×${g.height}: Name ändern wirkt sofort und bleibt nach dem Neuladen`, async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('rpf.film', 'an')); // Filmstreifen ist standardmäßig aus
    await page.setViewportSize(g);
    await page.goto('/geschichten/geburtstagsmorgen/seite/2');
    await expect(page.getByLabel('Seite 2 von 8')).toBeVisible();
    await page.getByRole('button', { name: /Personalisieren/ }).click();
    const pers = page.getByRole('complementary', { name: 'Personalisieren' });
    await expect(pers).toBeVisible();
    await blattSichtbar(page);

    await pers.getByRole('textbox', { name: 'Vorname' }).fill('Lotta');
    await expect(page.getByTestId('buehne')).toContainText('Lotta');
    await pers.getByRole('button', { name: '9', exact: true }).click();
    await page.waitForTimeout(900); // speichert nach 0,5 s

    await page.reload();
    await expect(page.getByTestId('buehne')).toContainText('Lotta');
    await page.getByRole('button', { name: /Personalisieren/ }).click();
    await expect(page.getByRole('textbox', { name: 'Vorname' })).toHaveValue('Lotta');
    await expect(page.getByRole('button', { name: '9', exact: true })).toHaveAttribute('aria-pressed', 'true');
    // andere Seite derselben Geschichte (auf dem Handy liegt die Personalisierung über den Miniaturen)
    await page.getByRole('button', { name: 'Fertig' }).click();
    await page.getByRole('button', { name: /: Psst!$/ }).click();
    await expect(page.getByTestId('buehne')).toContainText('Lotta');
  });
}

test('Gute Nacht zeigt nur passende Fragen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/geschichten/gutenacht/seite/1');
  await page.getByRole('button', { name: /Personalisieren/ }).click();
  const pers = page.getByRole('complementary', { name: 'Personalisieren' });
  await expect(pers.getByRole('heading', { name: 'Kuscheltier' })).toBeVisible();
  await expect(pers.getByRole('heading', { name: 'Die Reise' })).toHaveCount(0);
  await expect(pers.getByRole('heading', { name: 'Haustier' })).toHaveCount(0);
});
