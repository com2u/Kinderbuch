// Admin-Editor (WP-06): Auswahl, Eigenschaften, Texte, Rückgängig, automatisches Speichern.
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Geschichte } from '../src/api/geschichten';
import { EditorPage } from '../src/editor/EditorPage';
import { ladeStories } from './render/daten';

const story = ladeStories().find((s) => s.id === 'geburtstagsmorgen')!;
const geschichte: Geschichte = { ...story, version: 1, seiten: story.seiten };
let gespeichert: {
  url: string;
  body: { daten: { objekte: { id: string; at?: { x?: number } }[]; texte: unknown[] } };
}[];

beforeEach(() => {
  gespeichert = [];
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === 'PUT') {
        gespeichert.push({ url, body: JSON.parse(init.body as string) });
        return new Response(JSON.stringify({ version: 1, seite: 1 }), { status: 200 });
      }
      return new Response(JSON.stringify(geschichte), { status: 200 });
    }),
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const zeige = () =>
  render(
    <MemoryRouter initialEntries={['/editor/geburtstagsmorgen/seite/1']}>
      <Routes>
        <Route path="/editor/:id/seite/:nr" element={<EditorPage />} />
      </Routes>
    </MemoryRouter>,
  );

const xFeld = () => screen.getByLabelText('x (mm)') as HTMLInputElement;

describe('Admin-Editor', () => {
  it('zeigt Seiten, Ebenen und Leinwand', async () => {
    zeige();
    expect(await screen.findByRole('list', { name: 'Ebenen' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Zu Seite/ })).toHaveLength(8);
    expect(screen.getByTestId('leinwand').querySelector('svg [data-oid="kind"]')).not.toBeNull();
    expect(screen.getByTestId('speicherstatus')).toHaveTextContent('Alle Änderungen sind gespeichert.');
  });

  it('Objekt über die Ebenen wählen, Wert ändern, automatisch speichern, rückgängig', async () => {
    zeige();
    const ebenen = await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(within(ebenen).getByRole('button', { name: /^kind$/ }));
    expect(screen.getByRole('heading', { name: 'kind' })).toBeInTheDocument();
    expect(xFeld().value).toBe('118');

    fireEvent.change(xFeld(), { target: { value: '140' } });
    expect(xFeld().value).toBe('140');
    expect(screen.getByTestId('speicherstatus')).toHaveTextContent('gleich gespeichert');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(gespeichert).toHaveLength(1);
    expect(gespeichert[0].url).toBe('/api/geschichten/geburtstagsmorgen/seiten/1');
    expect(gespeichert[0].body.daten.objekte.find((o) => o.id === 'kind')!.at!.x).toBe(140);
    expect(screen.getByTestId('speicherstatus')).toHaveTextContent('Alle Änderungen sind gespeichert.');

    fireEvent.click(screen.getByRole('button', { name: 'Rückgängig' }));
    expect(xFeld().value).toBe('118');
    fireEvent.click(screen.getByRole('button', { name: 'Wiederholen' }));
    expect(xFeld().value).toBe('140');
  });

  it('Tastatur: Pfeile verschieben, Strg+Z nimmt zurück, Entf löscht', async () => {
    zeige();
    const ebenen = await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(within(ebenen).getByRole('button', { name: /^kind$/ }));
    fireEvent.keyDown(window, { key: 'ArrowRight', shiftKey: true });
    expect(xFeld().value).toBe('128');
    fireEvent.keyDown(window, { key: 'z', ctrlKey: true });
    expect(xFeld().value).toBe('118');
    fireEvent.keyDown(window, { key: 'Delete' });
    expect(within(ebenen).queryByRole('button', { name: /^kind$/ })).toBeNull();
  });

  it('Endbild-Änderung erzeugt einen Morph, Startbild bleibt', async () => {
    zeige();
    const ebenen = await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(within(ebenen).getByRole('button', { name: /^kind$/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Endbild' }));
    fireEvent.change(xFeld(), { target: { value: '200' } });
    expect(screen.getByText('animiert', { exact: false })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Startbild' }));
    expect(xFeld().value).toBe('118');
  });

  it('Sprechblase hinzufügen und Text mit Platzhalter ändern', async () => {
    zeige();
    await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(screen.getByRole('button', { name: 'Sprechblase hinzufügen' }));
    const feld = screen.getByRole('textbox', { name: 'Text' }) as HTMLTextAreaElement;
    expect(feld.value).toBe('Hallo!');
    fireEvent.change(feld, { target: { value: 'Hallo ' } });
    fireEvent.click(screen.getByRole('button', { name: '{kind.name}' }));
    expect((screen.getByRole('textbox', { name: 'Text' }) as HTMLTextAreaElement).value).toBe('Hallo {kind.name}');
    expect(screen.getByText(/Hallo Mia/, { selector: '.vorschau' })).toBeInTheDocument();
    expect(screen.getByTestId('leinwand').innerHTML).toContain('Hallo Mia');
  });

  it('Ebene nach vorne, Sperre umschalten', async () => {
    zeige();
    const ebenen = await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(within(ebenen).getByRole('button', { name: 'ballon1 nach vorne' }));
    fireEvent.click(within(ebenen).getByRole('button', { name: 'ballon1 Sperre' }));
    expect(within(ebenen).getByRole('button', { name: 'ballon1 Sperre' })).toHaveAttribute(
      'data-tip',
      'Sperre: für Eltern gesperrt',
    );
    fireEvent.click(within(ebenen).getByRole('button', { name: /^ballon1$/ }));
    expect((screen.getByLabelText('Ebene') as HTMLInputElement).value).toBe('1.01'); // vor die Girlande (Ebene 1)
  });
});
