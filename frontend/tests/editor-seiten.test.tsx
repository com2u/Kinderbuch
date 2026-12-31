// Editor (WP-07 erweitert): Katalog, Varianten, Kopieren, Seiten verwalten, Bilder bearbeiten.
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EditorPage } from '../src/editor/EditorPage';
import { BildPage } from '../src/pages/BildPage';
import { ladeStories } from './render/daten';

const story = ladeStories().find((s) => s.id === 'gutenacht')!;
let aufrufe: { url: string; method: string; body?: unknown }[];
let seiten: typeof story.seiten;

beforeEach(() => {
  aufrufe = [];
  seiten = structuredClone(story.seiten);
  localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      const method = init?.method ?? 'GET';
      const body = init?.body ? JSON.parse(init.body as string) : undefined;
      aufrufe.push({ url, method, body });
      const json = (b: unknown, status = 200) => new Response(b === undefined ? null : JSON.stringify(b), { status });
      if (url.startsWith('/api/bilder/')) {
        const bild = {
          id: 'wimmel',
          titel: 'Wimmel',
          typ: 'wimmelbild',
          thema: null,
          thema_titel: null,
          daten: seiten[0].daten,
        };
        return json(bild);
      }
      if (method === 'POST' && url.endsWith('/seiten')) {
        const neu = {
          nr: 0,
          name: 'Neue Seite',
          status: 'text',
          daten: { schema_version: 1, id: 'neu', objekte: [], texte: [] },
        };
        seiten.splice(body.nach, 0, neu as never);
        seiten.forEach((s, i) => (s.nr = i + 1));
        return json({ version: 1, seite: body.nach + 1 }, 201);
      }
      if (method === 'DELETE') {
        const nr = Number(url.split('/').pop());
        seiten.splice(nr - 1, 1);
        seiten.forEach((s, i) => (s.nr = i + 1));
        return new Response(null, { status: 204 });
      }
      if (method === 'PUT') return json({ version: 1, seite: 1 });
      return json({ ...story, version: 1, seiten });
    }),
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function Ort() {
  return <span data-testid="ort">{useLocation().pathname}</span>;
}
const zeige = (pfad: string) =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Routes>
        <Route path="/editor/:id/seite/:nr" element={<EditorPage />} />
        <Route path="/bilder/:id/bearbeiten" element={<EditorPage art="bild" />} />
        <Route path="/bilder/:id" element={<BildPage />} />
      </Routes>
      <Ort />
    </MemoryRouter>,
  );

describe('Katalog, Varianten, Kopieren', () => {
  it('Objekt aus dem Katalog einfügen, Variante wählen, kopieren', async () => {
    zeige('/editor/gutenacht/seite/1');
    await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(screen.getByRole('tab', { name: 'Katalog' }));
    fireEvent.click(screen.getByRole('button', { name: /Kind \(Avatar\)/ }));
    expect(screen.getByRole('heading', { name: /^kind/ })).toBeInTheDocument();
    const arme = screen.getByRole('combobox', { name: /Variante: arms/ });
    fireEvent.change(arme, { target: { value: 'up' } });
    expect((arme as HTMLSelectElement).value).toBe('up');
    fireEvent.click(screen.getByRole('button', { name: 'Kopieren' }));
    const id = screen.getByRole('heading', { level: 3 }).textContent!;
    expect(id).toMatch(/^kind_\d+$/);
    expect(screen.getByTestId('leinwand').querySelector(`[data-oid="${id}"]`)).not.toBeNull();
  });
});

describe('Seiten verwalten', () => {
  it('neue Seite hinter der aktuellen', async () => {
    zeige('/editor/gutenacht/seite/2');
    await screen.findByRole('list', { name: 'Ebenen' });
    const vorher = screen.getAllByRole('button', { name: /^Zu Seite/ }).length;
    fireEvent.click(screen.getByRole('button', { name: 'Neue Seite' }));
    await vi.waitFor(() => expect(screen.getAllByRole('button', { name: /^Zu Seite/ })).toHaveLength(vorher + 1));
    expect(screen.getByTestId('ort')).toHaveTextContent('/editor/gutenacht/seite/3');
    expect(aufrufe.find((a) => a.method === 'POST')!.body).toEqual({ nach: 2 });
  });

  it('Seite löschen fragt vorher nach', async () => {
    zeige('/editor/gutenacht/seite/3');
    await screen.findByRole('list', { name: 'Ebenen' });
    const vorher = screen.getAllByRole('button', { name: /^Zu Seite/ }).length;
    fireEvent.click(screen.getByRole('button', { name: 'Seite löschen' }));
    const frage = screen.getByRole('alertdialog');
    expect(frage).toHaveTextContent(/Seite 3 .* wirklich löschen/);
    fireEvent.click(within(frage).getByRole('button', { name: 'Abbrechen' }));
    expect(aufrufe.some((a) => a.method === 'DELETE')).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Seite löschen' }));
    fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Seite löschen' }));
    await vi.waitFor(() => expect(screen.getAllByRole('button', { name: /^Zu Seite/ })).toHaveLength(vorher - 1));
    expect(aufrufe.find((a) => a.method === 'DELETE')!.url).toBe('/api/geschichten/gutenacht/seiten/3');
  });

  it('Story-Skript zeigt alle Seiten mit Status', async () => {
    zeige('/editor/gutenacht/seite/1');
    await screen.findByRole('list', { name: 'Ebenen' });
    fireEvent.click(screen.getByRole('button', { name: 'Story-Skript' }));
    const dlg = screen.getByRole('dialog', { name: /Story-Skript/ });
    expect(within(dlg).getAllByRole('listitem')).toHaveLength(story.seiten.length);
    expect(within(dlg).getAllByText('animiert').length).toBeGreaterThan(0);
  });
});

describe('Bilder', () => {
  it('Bild im selben Editor bearbeiten und speichern', async () => {
    zeige('/bilder/wimmel/bearbeiten');
    await screen.findByRole('list', { name: 'Ebenen' });
    expect(screen.queryByRole('button', { name: 'Neue Seite' })).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: 'Katalog' }));
    fireEvent.click(screen.getByRole('button', { name: /Ente/ }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    const patch = aufrufe.find((a) => a.method === 'PATCH')!;
    expect(patch.url).toBe('/api/bilder/wimmel');
    expect(
      (patch.body as { daten: { objekte: { objekt: string }[] } }).daten.objekte.some((o) => o.objekt === 'ente'),
    ).toBe(true);
  });

  it('Bildansicht zoomt mit den Knöpfen und passt wieder ein', async () => {
    zeige('/bilder/wimmel');
    expect(await screen.findByText('100 %')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Vergrößern' }));
    expect(screen.getByText('150 %')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ganzes Bild' }));
    expect(screen.getByText('100 %')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Verkleinern' })).toBeDisabled();
  });
});
