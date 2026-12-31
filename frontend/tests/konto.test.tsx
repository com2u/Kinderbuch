import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AnmeldungAbgleich, RolleProvider } from '../src/app/RolleProvider';
import { useRolle } from '../src/app/rolle';
import { KontoPage } from '../src/pages/KontoPage';
import { NutzerPage } from '../src/pages/NutzerPage';

const json = (body: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }));

const ich = {
  id: 1,
  kennung: 'anna',
  name: 'Anna A.',
  email: 'anna@example.org',
  rolle: 'eltern',
  aktiv: true,
  erstellt_am: '2026-12-01T10:00:00Z',
  letzter_login: null,
  credits: 25,
  geltende_rolle: 'eltern',
  modus: 'header',
  konto_url: 'https://auth.example.org',
};
const buchung = {
  id: 1,
  betrag: 25,
  art: 'start',
  grund: 'Startguthaben',
  saldo_danach: 25,
  erstellt_am: '2026-12-01T10:00:00Z',
};

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

function Rolle() {
  const { rolle, sso } = useRolle();
  return <p data-testid="rolle">{`${rolle}:${sso}`}</p>;
}

describe('Anmeldung', () => {
  it('übernimmt die Rolle vom Server, wenn über Authelia angemeldet', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json({ ...ich, rolle: 'benutzer' })),
    );
    localStorage.setItem('rpf.rolle', 'admin'); // gefälschte Browser-Rolle zählt nicht
    render(
      <RolleProvider>
        <AnmeldungAbgleich />
        <Rolle />
      </RolleProvider>,
    );
    await waitFor(() => expect(screen.getByTestId('rolle')).toHaveTextContent('benutzer:true'));
  });

  it('im Entwicklungsmodus bleibt der Umschalter maßgeblich', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json({ ...ich, modus: 'dev' })),
    );
    render(
      <RolleProvider>
        <AnmeldungAbgleich />
        <Rolle />
      </RolleProvider>,
    );
    await new Promise((r) => setTimeout(r, 20));
    expect(screen.getByTestId('rolle')).toHaveTextContent('admin:false');
  });
});

describe('Mein Konto', () => {
  it('zeigt Guthaben und Buchungen und speichert den Namen', async () => {
    const fetchMock = vi.fn((url: string, init?: RequestInit) => {
      if (init?.method === 'PATCH') return json({ ...ich, name: 'Anna Neu' });
      return url.endsWith('/credits') ? json({ saldo: 25, buchungen: [buchung] }) : json(ich);
    });
    vi.stubGlobal('fetch', fetchMock);
    render(
      <MemoryRouter>
        <RolleProvider>
          <KontoPage />
        </RolleProvider>
      </MemoryRouter>,
    );
    expect(await screen.findByText('25', { selector: '.konto__zahl' })).toBeInTheDocument();
    expect(screen.getByText('Startguthaben')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Passwort und Sicherheit verwalten' })).toHaveAttribute(
      'href',
      'https://auth.example.org',
    );
    fireEvent.change(screen.getByLabelText('Dein Name'), { target: { value: 'Anna Neu' } });
    fireEvent.click(screen.getByRole('button', { name: 'Speichern' }));
    expect(await screen.findByText('Gespeichert.')).toBeInTheDocument();
    const patch = fetchMock.mock.calls.find((c) => c[1]?.method === 'PATCH')!;
    expect(JSON.parse(patch[1]!.body as string)).toEqual({ name: 'Anna Neu' });
  });
});

describe('Benutzer verwalten', () => {
  it('Admin ändert die Rolle und bucht Credits', async () => {
    const nutzer = { ...ich, credits: 25 };
    const fetchMock = vi.fn((url: string, init?: RequestInit) => {
      if (url.includes('/credits')) {
        return init?.method === 'POST'
          ? json(
              {
                saldo: 35,
                buchungen: [{ ...buchung, id: 2, betrag: 10, grund: 'Dankeschön', saldo_danach: 35 }, buchung],
              },
              201,
            )
          : json({ saldo: 25, buchungen: [buchung] });
      }
      if (init?.method === 'PATCH') return json({ ...nutzer, rolle: 'benutzer' });
      return json([nutzer]);
    });
    vi.stubGlobal('fetch', fetchMock);
    render(
      <MemoryRouter>
        <RolleProvider>
          <NutzerPage />
        </RolleProvider>
      </MemoryRouter>,
    );
    fireEvent.change(await screen.findByLabelText('Rolle: anna'), { target: { value: 'benutzer' } });
    await waitFor(() => expect(fetchMock.mock.calls.some((c) => c[1]?.method === 'PATCH')).toBe(true));
    const patch = fetchMock.mock.calls.find((c) => c[1]?.method === 'PATCH')!;
    expect(String(patch[0])).toBe('/api/admin/nutzer/1');
    expect(JSON.parse(patch[1]!.body as string)).toEqual({ rolle: 'benutzer' });

    fireEvent.click(screen.getByRole('button', { name: /Credits: 25/ }));
    fireEvent.change(await screen.findByLabelText('Grund'), { target: { value: 'Dankeschön' } });
    fireEvent.click(screen.getByRole('button', { name: 'Buchen' }));
    expect(await screen.findByText('Gebucht.')).toBeInTheDocument();
    const post = fetchMock.mock.calls.find((c) => c[1]?.method === 'POST')!;
    expect(JSON.parse(post[1]!.body as string)).toEqual({ betrag: 10, grund: 'Dankeschön' });
  });

  it('Eltern sehen die Verwaltung nicht', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json([])),
    );
    localStorage.setItem('rpf.rolle', 'eltern');
    render(
      <MemoryRouter>
        <RolleProvider>
          <NutzerPage />
        </RolleProvider>
      </MemoryRouter>,
    );
    expect(screen.getByText('Die Benutzer verwaltet der Admin.')).toBeInTheDocument();
  });
});
