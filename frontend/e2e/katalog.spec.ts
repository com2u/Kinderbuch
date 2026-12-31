// Katalog-Verwaltung (Mischform, docs/03 Nr. 109): neues Objekt mit SVG anlegen, freigeben, im Editor-Katalog finden.
// Das Testobjekt wird danach wieder gelöscht.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const name = `Testsonne ${Date.now()}`;
const kennung = name.toLowerCase().replace(/[^a-z0-9]+/g, '_');

test.afterAll(async ({ request }) => {
  await request.delete(`/api/katalog/objekte/${kennung}`);
});

test('neues Katalog-Objekt mit SVG anlegen, freigeben und im Editor finden', async ({ page }) => {
  const datei = path.join(os.tmpdir(), `${kennung}.svg`);
  fs.writeFileSync(
    datei,
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -40 40 40"><circle cx="0" cy="-20" r="15" fill="#ffcc33" stroke="#8c6d0f"/></svg>',
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('link', { name: /Katalog/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Katalog' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Kind \(Avatar\)/ })).toBeVisible(); // Platzhalter sind Katalog-Einträge

  await page.getByRole('button', { name: 'Neues Objekt' }).click();
  const dlg = page.getByRole('dialog', { name: 'Neues Katalog-Objekt' });
  await dlg.getByLabel('Name').fill(name);
  await dlg.getByLabel('Kategorie').selectOption('natur');
  await dlg.getByLabel('SVG-Datei').setInputFiles(datei);
  await dlg.getByRole('button', { name: 'Anlegen' }).click();

  await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
  await expect(page.getByText(/v1 · Entwurf/)).toBeVisible();
  await page.getByRole('button', { name: 'Freigeben' }).click();
  await expect(page.getByText(/v1 · freigegeben/)).toBeVisible();

  // Eigenschaft festlegen und speichern
  await page.getByRole('button', { name: '+ Eigenschaft' }).click();
  await page.getByLabel('Titel').last().fill('Strahlen');
  await page.getByLabel('Art', { exact: true }).last().selectOption('janein');
  await page.getByRole('button', { name: 'Übernehmen' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'gespeichert' })).toBeVisible();

  // im Editor-Katalog einfügbar
  await page.goto('/editor/geburtstagsmorgen/seite/1');
  await page.getByRole('tab', { name: 'Katalog' }).click();
  await expect(page.getByRole('button', { name: new RegExp(name) })).toBeVisible();
});
