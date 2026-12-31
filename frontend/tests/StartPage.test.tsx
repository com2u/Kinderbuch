import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StartPage } from '../src/pages/StartPage';

function mockFetch(impl: () => Promise<Response>) {
  const fn = vi.fn(impl);
  vi.stubGlobal('fetch', fn);
  return fn;
}

const json = (body: unknown, status = 200) =>
  Promise.resolve(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );

afterEach(() => vi.unstubAllGlobals());

describe('Startseite', () => {
  it('zeigt Titel und die Bereiche Bilder und Geschichten', () => {
    mockFetch(() => new Promise(() => {}));
    render(
      <MemoryRouter>
        <StartPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Willkommen!' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bilder' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Geschichten' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Persönliche Geschichten/ })).toHaveAttribute('href', '/geschichten');
    expect(screen.getByRole('status')).toHaveTextContent('Wir schauen kurz');
  });

  it('fragt /api/health ab und meldet „Alles bereit.“', async () => {
    const fetch = mockFetch(() =>
      json({
        status: 'ok',
        version: '0.1.0',
        db: 'ok',
        redis: 'ok',
        worker: 'ok',
      }),
    );
    render(
      <MemoryRouter>
        <StartPage />
      </MemoryRouter>,
    );
    expect(await screen.findByText('Alles bereit.')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/health', expect.anything());
  });

  it('meldet eingeschränkten Betrieb als Satz', async () => {
    mockFetch(() =>
      json({
        status: 'eingeschraenkt',
        version: '0.1.0',
        db: 'ok',
        redis: 'fehler',
        worker: 'fehler',
      }),
    );
    render(
      <MemoryRouter>
        <StartPage />
      </MemoryRouter>,
    );
    expect(await screen.findByText(/Fast alles bereit/)).toBeInTheDocument();
  });

  it('zeigt bei Fehlern einen Satz ohne Technik', async () => {
    mockFetch(() => json({ title: 'x' }, 503));
    render(
      <MemoryRouter>
        <StartPage />
      </MemoryRouter>,
    );
    const status = await screen.findByText(/nicht erreichbar/);
    expect(status).toBeInTheDocument();
    expect(status.textContent).not.toMatch(/503|HTTP|api/i);
  });
});
