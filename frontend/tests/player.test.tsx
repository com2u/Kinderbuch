// Geschichten-Übersicht und Player (WP-05) mit echten Seed-Daten und gemockter API.
import { act, fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Geschichte } from '../src/api/geschichten';
import { GeschichtenPage } from '../src/pages/GeschichtenPage';
import { FamilieProvider } from '../src/personalisierung/FamilieProvider';
import { RolleProvider } from '../src/app/RolleProvider';
import { PlayerPage } from '../src/player/PlayerPage';
import { ladeStories } from './render/daten';

const stories = ladeStories();
const alsGeschichte = (id: string): Geschichte => {
  const s = stories.find((x) => x.id === id)!;
  return {
    id: s.id,
    titel: s.titel,
    genre: s.genre,
    version: 1,
    steckbrief: s.steckbrief,
    seiten: s.seiten,
  };
};

function mockApi() {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      const body =
        url === '/api/geschichten'
          ? {
              reihen: [
                {
                  genre: 'reisen',
                  titel: 'Reisen',
                  geschichten: ['deutschlandreise', 'urlaub'].map((id) => {
                    const g = alsGeschichte(id);
                    return {
                      id,
                      titel: g.titel,
                      genre: 'reisen',
                      alter: '3–8 Jahre',
                      stufen: ['4-5', '6-8'],
                      modi: ['live'],
                      seitenzahl: g.seiten.length,
                      titelseite: g.seiten[0].daten,
                    };
                  }),
                },
              ],
            }
          : url.startsWith('/api/geschichten/gibtsnicht')
            ? null
            : alsGeschichte(url.split('/').pop()!);
      return new Response(JSON.stringify(body ?? { status: 404 }), {
        status: body ? 200 : 404,
      });
    }),
  );
}

function Ort() {
  return <span data-testid="ort">{useLocation().pathname}</span>;
}

const zeige = (pfad: string) =>
  render(
    <FamilieProvider>
      <MemoryRouter initialEntries={[pfad]}>
        <Routes>
          <Route path="/geschichten" element={<GeschichtenPage />} />
          <Route path="/geschichten/:id" element={<PlayerPage />} />
          <Route path="/geschichten/:id/seite/:nr" element={<PlayerPage />} />
        </Routes>
        <Ort />
      </MemoryRouter>
    </FamilieProvider>,
  );

beforeEach(() => {
  mockApi();
  vi.stubGlobal('matchMedia', () => ({ matches: true })); // reduzierte Bewegung: Endbild sofort
});
afterEach(() => {
  vi.unstubAllGlobals();
  sessionStorage.removeItem('rpf.film');
});

describe('Geschichten-Übersicht', () => {
  it('zeigt Genre-Reihen mit Kacheln, Alter und Seitenzahl', async () => {
    zeige('/geschichten');
    const reihe = await screen.findByRole('region', { name: 'Reisen' });
    const links = within(reihe).getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['/geschichten/deutschlandreise', '/geschichten/urlaub']);
    expect(within(reihe).getByText('Reise durch Deutschland')).toBeInTheDocument();
    expect(within(reihe).getAllByText('3–8 Jahre')).toHaveLength(2);
    expect(within(reihe).getByText('9 Seiten')).toBeInTheDocument();
  });
});

describe('Player', () => {
  it('zeigt die erste Seite und blättert vor und zurück', async () => {
    zeige('/geschichten/urlaub');
    expect(await screen.findByLabelText('Seite 1 von 8')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByTestId('buehne').querySelector('svg')).not.toBeNull());
    fireEvent.click(screen.getByRole('button', { name: 'Nächste Seite' }));
    expect(screen.getByLabelText('Seite 2 von 8')).toBeInTheDocument();
    expect(screen.getByTestId('ort')).toHaveTextContent('/geschichten/urlaub/seite/2');
    fireEvent.click(screen.getByRole('button', { name: 'Vorherige Seite' }));
    expect(screen.getByLabelText('Seite 1 von 8')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Vorherige Seite' })).toBeDisabled();
  });

  it('Tastatur und Miniaturen', async () => {
    sessionStorage.setItem('rpf.film', 'an'); // Filmstreifen ist standardmäßig aus
    zeige('/geschichten/geburtstagsmorgen/seite/3');
    expect(await screen.findByLabelText('Seite 3 von 8')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'End' });
    expect(screen.getByLabelText('Seite 8 von 8')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByLabelText('Seite 7 von 8')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Zu Seite 2:/ }));
    expect(screen.getByLabelText('Seite 2 von 8')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Zu Seite/ })).toHaveLength(8);
  });

  it('Textstufe 6–8 zeigt die Wissensbox', async () => {
    zeige('/geschichten/urlaub/seite/4');
    await screen.findByLabelText('Seite 4 von 8');
    const buehne = screen.getByTestId('buehne');
    expect(buehne.innerHTML).not.toContain('Wusstest du?');
    fireEvent.click(screen.getByRole('button', { name: '6–8 Jahre + Wissen' }));
    expect(buehne.innerHTML).toContain('Wusstest du?');
  });

  it('Startbild und Endbild umschalten', async () => {
    zeige('/geschichten/geburtstagsmorgen/seite/2');
    await screen.findByLabelText('Seite 2 von 8');
    const buehne = screen.getByTestId('buehne');
    fireEvent.click(screen.getByRole('button', { name: 'Startbild' }));
    const start = buehne.innerHTML;
    fireEvent.click(screen.getByRole('button', { name: 'Endbild' }));
    expect(buehne.innerHTML).not.toBe(start);
  });

  it('Abspielen blättert nach dem Endbild weiter', async () => {
    vi.useFakeTimers();
    zeige('/geschichten/gutenacht');
    await vi.waitFor(() => screen.getByLabelText('Seite 1 von 8'));
    fireEvent.click(screen.getByRole('button', { name: 'Abspielen' }));
    await act(async () => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByLabelText('Seite 2 von 8')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Anhalten' }));
    vi.useRealTimers();
  });

  it('unbekannte Geschichte: freundlicher Satz', async () => {
    zeige('/geschichten/gibtsnicht');
    expect(await screen.findByText('Diese Geschichte gibt es leider nicht.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Zu allen Geschichten' })).toBeInTheDocument();
  });
});

describe('Kind-Modus', () => {
  it('zeigt nur das Bild mit großen Knöpfen – ohne Miniaturen, Leiste und Personalisieren', async () => {
    localStorage.setItem('rpf.rolle', 'kind');
    render(
      <RolleProvider>
        <FamilieProvider>
          <MemoryRouter initialEntries={['/geschichten/urlaub']}>
            <Routes>
              <Route path="/geschichten/:id" element={<PlayerPage />} />
              <Route path="/geschichten/:id/seite/:nr" element={<PlayerPage />} />
            </Routes>
          </MemoryRouter>
        </FamilieProvider>
      </RolleProvider>,
    );
    expect(await screen.findByTestId('buehne')).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Alle Seiten' })).toBeNull();
    expect(screen.queryByRole('button', { name: /Personalisieren/ })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Startbild' })).toBeNull();
    expect(screen.queryByLabelText('Seite 1 von 8')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Nächste Seite' }));
    expect(screen.getByText('Seite 2 von 8')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Zu allen Geschichten' })).toHaveAttribute('href', '/geschichten');
    localStorage.removeItem('rpf.rolle');
  });
});
