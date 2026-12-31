// Hintergrundmusik (WP-16, docs/03 Nr. 125, 135): Admin lädt ein Stück hoch, ordnet es einer Geschichte zu,
// der Player zeigt den Musik-Knopf. Stück und Zuordnung werden danach wieder entfernt.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const titel = `Testlied ${Date.now()}`;
let musikId: number | null = null;
let vorher: unknown;

test.afterAll(async ({ request }) => {
  await request.patch('/api/geschichten/gutenacht', { data: { musik: vorher ?? null } });
  if (musikId !== null) await request.delete(`/api/musik/${musikId}`);
});

test('Musik hochladen, der Geschichte zuordnen und im Player ausschalten', async ({ page, request }) => {
  vorher = (await (await request.get('/api/geschichten/gutenacht')).json()).steckbrief.musik;
  const datei = path.join(os.tmpdir(), 'testlied.mp3');
  fs.writeFileSync(datei, Buffer.concat([Buffer.from('ID3\x04\x00\x00\x00\x00\x00\x00', 'latin1'), Buffer.alloc(256)]));

  await page.setViewportSize({ width: 1280, height: 860 });
  await page.goto('/');
  await page.getByRole('link', { name: /^Musik/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Musik' })).toBeVisible();
  await page.getByLabel(/^Datei/).setInputFiles(datei);
  await page.getByLabel('Titel').fill(titel);
  await page.getByLabel('Quelle').fill('Test');
  await page.getByRole('button', { name: 'Hochladen' }).click();
  await expect(page.getByText('Das Musikstück ist gespeichert.')).toBeVisible();
  await expect(page.getByText(titel)).toBeVisible();
  const liste = (await (await request.get('/api/musik')).json()) as { id: number; titel: string }[];
  musikId = liste.find((m) => m.titel === titel)!.id;

  // im Editor der Geschichte zuordnen (Story-Skript)
  await page.goto('/editor/gutenacht/seite/2');
  await page.getByRole('button', { name: /Story-Skript/ }).click();
  const dlg = page.getByRole('dialog');
  await dlg.getByLabel('Musik der Geschichte').selectOption({ label: titel });
  await dlg.getByRole('button', { name: 'Übernehmen' }).click();
  await expect(dlg.getByText('Alle Änderungen sind gespeichert.')).toBeVisible();

  // Player: Musik-Knopf, ausschalten merkt sich die Familie
  await page.goto('/geschichten/gutenacht/seite/2');
  await page.getByRole('button', { name: 'Musik ausschalten' }).click();
  await expect(page.getByRole('button', { name: 'Musik einschalten' })).toBeVisible();
  await page.getByRole('button', { name: 'Musik einschalten' }).click();

  // Löschen fragt nach
  await page.goto('/admin/musik');
  await page.getByRole('listitem').filter({ hasText: titel }).getByRole('button', { name: 'Löschen' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Löschen' }).click();
  await expect(page.getByText(titel)).toHaveCount(0);
  musikId = null;
});
