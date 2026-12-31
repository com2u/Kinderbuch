import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RolleProvider } from '../src/app/RolleProvider';
import { HilfeKnopf } from '../src/hilfe/HilfeKnopf';
import { HilfePage } from '../src/hilfe/HilfePage';
import { FACHBEGRIFFE, SCHNELLSTART, THEMEN, themaFuerPfad, themenFuer } from '../src/hilfe/inhalt';

beforeEach(() =>
  vi.stubGlobal(
    'fetch',
    vi.fn(() => new Promise(() => {})),
  ),
);
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

function seite(pfad: string, rolle: 'admin' | 'eltern' | 'kind') {
  localStorage.setItem('rpf.rolle', rolle);
  return render(
    <RolleProvider>
      <MemoryRouter initialEntries={[pfad]}>
        <Routes>
          <Route path="/hilfe" element={<HilfePage ansicht="schnellstart" />} />
          <Route path="/hilfe/handbuch" element={<HilfePage ansicht="handbuch" />} />
          <Route path="/hilfe/handbuch/:thema" element={<HilfePage ansicht="handbuch" />} />
          <Route path="*" element={<HilfeKnopf />} />
        </Routes>
      </MemoryRouter>
    </RolleProvider>,
  );
}

describe('Hilfe: Inhalte', () => {
  it('jede Seite der App hat ein passendes Thema', () => {
    const pfade: [string, string][] = [
      ['/', 'start'],
      ['/geschichten', 'geschichten'],
      ['/geschichten/gute-nacht', 'lesen'],
      ['/geschichten/gute-nacht/seite/3', 'lesen'],
      ['/familie', 'familie'],
      ['/bilder', 'bilder'],
      ['/bilder/wimmel', 'bilder'],
      ['/konto', 'konto'],
    ];
    for (const [pfad, id] of pfade) expect(themaFuerPfad(pfad, 'eltern')?.id, pfad).toBe(id);
    const admin: [string, string][] = [
      ['/editor/x/seite/1', 'editor'],
      ['/bilder/x/bearbeiten', 'editor'],
      ['/admin/katalog', 'katalog'],
      ['/admin/ki', 'ki'],
      ['/admin/musik', 'musik'],
      ['/admin/nutzer', 'nutzer'],
    ];
    for (const [pfad, id] of admin) expect(themaFuerPfad(pfad, 'admin')?.id, pfad).toBe(id);
  });

  it('Eltern sehen keine Admin-Themen und keine Fachbegriffe', () => {
    const eltern = themenFuer('eltern');
    expect(eltern.every((x) => x.fuer === 'eltern')).toBe(true);
    for (const x of eltern) {
      const text = ` ${[x.titel, x.kurz, ...x.schritte.map((s) => s.text), ...x.tipps].join(' ').toLowerCase()} `;
      for (const b of FACHBEGRIFFE) expect(text.includes(b), `${x.id}: ${b}`).toBe(false);
    }
  });

  it('Verweise zeigen auf vorhandene Themen', () => {
    const ids = new Set(THEMEN.map((x) => x.id));
    for (const x of THEMEN) for (const w of x.weiter ?? []) expect(ids.has(w), `${x.id} → ${w}`).toBe(true);
    for (const s of SCHNELLSTART) expect(ids.has(s.thema)).toBe(true);
  });
});

describe('Hilfe: Oberfläche', () => {
  it('(?) öffnet die Hilfe zu dieser Seite mit Links zu Schnellstart und Handbuch', () => {
    seite('/familie', 'eltern');
    fireEvent.click(screen.getByRole('button', { name: 'Hilfe' }));
    const dlg = screen.getByRole('dialog', { name: 'Hilfe zu dieser Seite' });
    expect(dlg).toHaveTextContent('Unsere Familie');
    expect(screen.getByRole('link', { name: 'Schnellstart' })).toHaveAttribute('href', '/hilfe');
    expect(screen.getByRole('link', { name: 'Ganzes Handbuch' })).toHaveAttribute('href', '/hilfe/handbuch');
  });

  it('im Kindermodus gibt es keinen (?)-Knopf', () => {
    seite('/geschichten/x', 'kind');
    expect(screen.queryByRole('button', { name: 'Hilfe' })).toBeNull();
  });

  it('Schnellstart zeigt fünf Schritte', () => {
    seite('/hilfe', 'eltern');
    expect(screen.getByRole('heading', { name: 'In fünf Schritten zur eigenen Geschichte' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Mehr dazu' })).toHaveLength(5);
  });

  it('Handbuch: Suche filtert, Admin-Themen nur für Admins', () => {
    const { unmount } = seite('/hilfe/handbuch', 'eltern');
    expect(screen.queryByRole('link', { name: /Der Editor/ })).toBeNull();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Zauberstab' } });
    const inhalt = within(screen.getByRole('navigation', { name: 'Handbuch' }));
    expect(inhalt.getByRole('link', { name: /Die Geschichte persönlich machen/ })).toBeInTheDocument();
    expect(inhalt.queryByRole('link', { name: /Bilder entdecken/ })).toBeNull();
    unmount();
    seite('/hilfe/handbuch/editor', 'admin');
    expect(screen.getByRole('heading', { level: 2, name: /Der Editor/ })).toBeInTheDocument();
  });
});
