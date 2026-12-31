// KI im Editor (WP-10): Operationen anwenden; Wunsch → Vorschau → Annehmen/Verwerfen; ein Schritt im Verlauf.
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EditorPage } from '../src/editor/EditorPage';
import { kiAnwenden } from '../src/editor/kiOperationen';
import { objekt, werte } from '../src/editor/operationen';
import { ladeStories } from './render/daten';

const story = ladeStories().find((s) => s.id === 'geburtstagsmorgen')!;
const g1 = story.seiten[0].daten;

describe('Operationen anwenden', () => {
  it('transform in beiden Bildern, nur im Endbild, Variante, Löschen, Hinzufügen', () => {
    let r = kiAnwenden(g1, [{ op: 'transform', id: 'haustier', bild: 'beide', s: 1.5, x: 170 }], 'start', '4-5');
    expect(objekt(r.seite, 'haustier')!.at).toMatchObject({ x: 170, s: 1.5 });
    // ballon1 hat eigene Start-/Endwerte für x → „beide“ ersetzt sie
    r = kiAnwenden(g1, [{ op: 'transform', id: 'ballon1', bild: 'beide', x: 100 }], 'start', '4-5');
    expect(werte(objekt(r.seite, 'ballon1')!, 'start').x).toBe(100);
    expect(werte(objekt(r.seite, 'ballon1')!, 'ende').x).toBe(100);
    r = kiAnwenden(g1, [{ op: 'transform', id: 'kind', bild: 'ende', x: 200 }], 'start', '4-5');
    expect(werte(objekt(r.seite, 'kind')!, 'start').x).toBe(118);
    expect(werte(objekt(r.seite, 'kind')!, 'ende').x).toBe(200);
    r = kiAnwenden(
      g1,
      [
        { op: 'set_variant', id: 'haustier', achse: 'schlaf', wert: true },
        { op: 'delete', id: 'ballon3' },
        { op: 'add_instance', katalog: 'ballon', position: { x: 20, y: 140 } },
        { op: 'add_instance', katalog: 'ballon', position: { x: 80, y: 150 } },
        { op: 'set_background', katalog: 'bg_park' },
        { op: 'set_text', id: 't1', text: 'Ein Tag nur für {kind.name}' },
        { op: 'add_text', typ: 'blase', text: 'Wuff!', sprecher: 'haustier' },
      ],
      'start',
      '4-5',
    );
    expect(objekt(r.seite, 'haustier')!.p).toEqual({ schlaf: true });
    expect(objekt(r.seite, 'ballon3')).toBeUndefined();
    expect(objekt(r.seite, 'ballon')!.at).toMatchObject({ x: 20, y: 140 });
    expect(objekt(r.seite, 'ballon_2')!.at).toMatchObject({ x: 80, y: 150 });
    expect(objekt(r.seite, 'hintergrund')!.objekt).toBe('bg_park');
    expect(r.seite.texte[1].text).toBe('Ein Tag nur für {kind.name}');
    expect(r.seite.texte.at(-1)).toMatchObject({ typ: 'blase', text: 'Wuff!', sprecher: 'haustier', tail: [160, 159] });
    expect(r.zuletzt).toBe('ballon_2');
  });
});

describe('Wunsch an die KI im Editor', () => {
  let anfragen: { url: string; body: Record<string, unknown> }[];
  beforeEach(() => {
    anfragen = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init?: RequestInit) => {
        const body = init?.body ? JSON.parse(init.body as string) : {};
        anfragen.push({ url, body });
        const json = (b: unknown) => new Response(JSON.stringify(b), { status: 200 });
        if (url === '/api/ki/operationen')
          return json({
            erklaerung: '{haustier.name} wird größer.',
            operationen: [{ op: 'transform', id: 'haustier', bild: 'beide', s: 1.6 }],
            abgelehnt: [{ operation: { op: 'generate_object' }, grund: 'Neue Grafiken … späteren Schritt.' }],
            aufruf_id: 1,
            kontext: { seite: { nr: 1 } },
          });
        if (init?.method === 'PUT') return json({ version: 1, seite: 1 });
        return json({ ...story, version: 1, seiten: story.seiten });
      }),
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  const zeige = () =>
    render(
      <MemoryRouter initialEntries={['/editor/geburtstagsmorgen/seite/1']}>
        <Routes>
          <Route path="/editor/:id/seite/:nr" element={<EditorPage />} />
        </Routes>
      </MemoryRouter>,
    );

  it('Vorschau, dann Annehmen als ein Schritt (Rückgängig stellt alles wieder her)', async () => {
    zeige();
    const ebenen = await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(within(ebenen).getByRole('button', { name: /^haustier$/ }));
    const ki = screen.getByRole('region', { name: 'Wunsch an die KI' });
    expect(within(ki).getByText('Auswahl: haustier')).toBeInTheDocument();
    fireEvent.change(within(ki).getByRole('textbox'), { target: { value: 'Mach das größer' } });
    fireEvent.click(within(ki).getByRole('button', { name: 'Vorschlag holen' }));

    expect(await within(ki).findByText('{haustier.name} wird größer.')).toBeInTheDocument();
    expect(within(ki).getByText(/haustier: s=1.6/)).toBeInTheDocument();
    expect(within(ki).getByText(/späteren Schritt/)).toBeInTheDocument();
    const gesendet = anfragen.find((a) => a.url === '/api/ki/operationen')!.body;
    expect(gesendet).toMatchObject({ auswahl: ['haustier'], bild: 'start', prompt: 'Mach das größer', seite_nr: 1 });
    expect(screen.getByText(/Vorschau des KI-Vorschlags/)).toBeInTheDocument();
    // vor dem Annehmen ist nichts geändert
    expect((screen.getByLabelText('Größe') as HTMLInputElement).value).toBe('1.1');

    fireEvent.click(within(ki).getByRole('button', { name: 'Annehmen' }));
    expect((screen.getByLabelText('Größe') as HTMLInputElement).value).toBe('1.6');
    fireEvent.click(screen.getByRole('button', { name: 'Rückgängig' }));
    expect((screen.getByLabelText('Größe') as HTMLInputElement).value).toBe('1.1');
    expect(within(ki).getByText(/angenommen/)).toBeInTheDocument();
  });

  it('Verwerfen ändert nichts', async () => {
    zeige();
    await screen.findByRole('list', { name: 'Ebenen' });
    const ki = screen.getByRole('region', { name: 'Wunsch an die KI' });
    fireEvent.click(within(ki).getByRole('button', { name: 'Der Hund soll schlafen' }));
    fireEvent.click(within(ki).getByRole('button', { name: 'Vorschlag holen' }));
    await within(ki).findByRole('button', { name: 'Verwerfen' });
    const vorschau = screen.getByTestId('leinwand').innerHTML;
    fireEvent.click(within(ki).getByRole('button', { name: 'Verwerfen' }));
    expect(screen.getByTestId('leinwand').innerHTML).not.toBe(vorschau);
    expect(screen.getByRole('button', { name: 'Rückgängig' })).toBeDisabled();
  });
});
