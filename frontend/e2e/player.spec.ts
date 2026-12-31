// Abnahme WP-05: Auf 1440×900, 1100×820 und 412×915 ist die ganze Seite sichtbar, ohne zu scrollen;
// der Morph läuft flüssig (≥ 30 fps auf Desktop; siehe Kommentar beim Morph-Test).
import { expect, test, type Page } from '@playwright/test';

const GROESSEN = [
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Tablet', width: 1100, height: 820 },
  { name: 'Handy', width: 412, height: 915 },
];
const GESCHICHTEN = ['geburtstagsmorgen', 'deutschlandreise', 'elternundich', 'gutenacht', 'urlaub'];

async function seiteGanzSichtbar(page: Page) {
  const m = await page.evaluate(() => {
    const doc = document.scrollingElement!;
    // das weiße Seitenrechteck (297 × 210) ist die eigentliche Buchseite
    const blatt = document.querySelector('[data-testid="buehne"] svg > rect')!.getBoundingClientRect();
    return {
      scrollH: doc.scrollHeight,
      scrollW: doc.scrollWidth,
      innerH: innerHeight,
      innerW: innerWidth,
      blatt: { l: blatt.left, t: blatt.top, r: blatt.right, b: blatt.bottom, w: blatt.width, h: blatt.height },
    };
  });
  expect(m.scrollH, 'senkrecht scrollbar').toBeLessThanOrEqual(m.innerH);
  expect(m.scrollW, 'waagerecht scrollbar').toBeLessThanOrEqual(m.innerW);
  expect(m.blatt.l).toBeGreaterThanOrEqual(0);
  expect(m.blatt.t).toBeGreaterThanOrEqual(0);
  expect(m.blatt.r).toBeLessThanOrEqual(m.innerW + 0.5);
  expect(m.blatt.b).toBeLessThanOrEqual(m.innerH + 0.5);
  expect(m.blatt.w / m.blatt.h).toBeCloseTo(297 / 210, 2);
  return m.blatt;
}

for (const g of GROESSEN) {
  test.describe(`${g.name} ${g.width}×${g.height}`, () => {
    test.use({ viewport: { width: g.width, height: g.height } });

    test('ganze Seite ohne Scrollen sichtbar, in allen Geschichten', async ({ page }) => {
      for (const id of GESCHICHTEN) {
        await page.goto(`/geschichten/${id}`);
        await expect(page.getByLabel(/^Seite 1 von \d+$/)).toBeVisible();
        const blatt = await seiteGanzSichtbar(page);
        // das Bild soll den Platz auch nutzen
        expect(blatt.w).toBeGreaterThan(g.width * (g.width < 860 ? 0.9 : 0.5));
        await page.getByRole('button', { name: 'Nächste Seite' }).click();
        await expect(page.getByLabel(/^Seite 2 von \d+$/)).toBeVisible();
        await seiteGanzSichtbar(page);
      }
    });

    test('Bedienelemente mindestens 44 px', async ({ page }) => {
      await page.goto('/geschichten/urlaub');
      await expect(page.getByLabel('Seite 1 von 8')).toBeVisible();
      const klein = await page.$$eval('.player button', (els) =>
        els
          .map((e) => e.getBoundingClientRect())
          .filter((r) => r.width > 0 && (r.width < 44 || r.height < 44))
          .map((r) => `${r.width}×${r.height}`),
      );
      expect(klein).toEqual([]);
    });
  });
}

test.describe('Morph', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  // Im Container ohne Grafikkarte drosselt Chromium requestAnimationFrame (auch eine leere Schleife erreicht dort
  // oft keine 30 Takte). Gemessen wird deshalb der Aufwand je Bild: Render-Kern + DOM + Layout.
  // Den echten Bildtakt zeigt der Player im Browser mit ?fps=1 an.
  test('ein Bild kostet weniger als 1/30 s (≥ 30 fps möglich)', async ({ page }) => {
    await page.goto('/geschichten/urlaub/seite/4'); // Parallaxe: viele bewegte Objekte
    await expect(page.getByLabel('Seite 4 von 8')).toBeVisible();
    const ms = await page.evaluate(async () => {
      const pfad = '/src/render/index.ts'; // vom Vite-Dev-Server ausgeliefert
      const R = (await import(/* @vite-ignore */ pfad)) as typeof import('../src/render');
      const g = await fetch('/api/geschichten/urlaub').then((x) => x.json());
      const el = document.querySelector('[data-testid="buehne"]') as HTMLElement;
      const N = 120;
      const t0 = performance.now();
      for (let i = 0; i < N; i++) {
        el.innerHTML = R.renderPage(g.seiten[3].daten, i / N, R.DEFAULT_P);
        el.getBoundingClientRect(); // Layout erzwingen
      }
      return (performance.now() - t0) / N;
    });
    console.log(`Morph: ${ms.toFixed(2)} ms je Bild → bis zu ${Math.round(1000 / ms)} Bilder/s`);
    expect(ms).toBeLessThan(1000 / 30);
  });

  test('zeichnet während des Morphs fortlaufend neu', async ({ page }) => {
    await page.goto('/geschichten/urlaub/seite/4?fps=1');
    await expect(page.getByLabel('Seite 4 von 8')).toBeVisible();
    await expect(page.getByTestId('fps')).toHaveText(/\d+ fps/, { timeout: 5000 });
    const bilder = await page.evaluate(
      () =>
        new Promise<number>((fertig) => {
          const buehne = document.querySelector('[data-testid="buehne"]')!;
          let n = 0;
          new MutationObserver(() => n++).observe(buehne, { childList: true, subtree: true, attributes: true });
          (document.querySelector('[aria-label="Seite noch einmal abspielen"]') as HTMLButtonElement).click();
          setTimeout(() => fertig(n), 3400);
        }),
    );
    expect(bilder).toBeGreaterThan(10);
  });
});

test('Start → Geschichten → Player', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('link', { name: /Persönliche Geschichten/ }).click();
  await expect(page.getByRole('heading', { name: 'Reisen' })).toBeVisible();
  await page.getByRole('link', { name: /Reise durch Deutschland/ }).click();
  await expect(page.getByLabel('Seite 1 von 9')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/\/geschichten\/deutschlandreise\/seite\/2$/);
});
