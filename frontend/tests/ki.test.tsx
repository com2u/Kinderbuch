// KI-Protokoll-Seite (WP-09)
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { RolleProvider } from '../src/app/RolleProvider';
import { KiProtokollPage } from '../src/pages/KiProtokollPage';

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      const json = (b: unknown) => new Response(JSON.stringify(b), { status: 200 });
      if (url === '/api/ki/status')
        return json({
          cloud_eingerichtet: true,
          cloud_adresse: 'https://openrouter.ai/api/v1',
          lokal_an: false,
          lokal_adresse: 'http://ollama:11434/v1',
          tageslimit: 0,
          heute_kosten: 0.0123,
          aufgaben: [{ aufgabe: 'svg', anbieter: 'cloud', modell: 'anthropic/claude-opus-5.6' }],
        });
      if (url.startsWith('/api/ki/protokoll'))
        return json([
          {
            id: 7,
            erstellt_am: '2026-12-26T20:00:00Z',
            rolle: 'admin',
            art: 'operationen',
            modell: 'cloud:anthropic/claude-sonnet-5.6',
            status: 'ok',
            kosten: 0.001,
            dauer: 1.2,
            prompt: '[{"role":"user","content":"{kind.name} winkt"}]',
            antwort: { text: 'OK' },
            moderation: {},
          },
        ]);
      if (url === '/api/ki/test' && init?.method === 'POST')
        return json({ antwort: 'OK', modell: 'cloud:anthropic/claude-sonnet-5.6', dauer: 0.8, kosten: 0.0001 });
      return new Response('{}', { status: 404 });
    }),
  );
});
afterEach(() => vi.unstubAllGlobals());

it('zeigt Einstellungen, Kosten, Aufrufe und testet die Verbindung', async () => {
  render(
    <RolleProvider>
      <MemoryRouter>
        <KiProtokollPage />
      </MemoryRouter>
    </RolleProvider>,
  );
  expect(await screen.findByText('anthropic/claude-opus-5.6')).toBeInTheDocument();
  expect(screen.getByText(/kein Limit/)).toBeInTheDocument();
  expect(await screen.findByText('cloud:anthropic/claude-sonnet-5.6')).toBeInTheDocument();
  fireEvent.click(screen.getByText('operationen'));
  expect(screen.getByText(/\{kind\.name\} winkt/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Verbindung testen' }));
  expect(await screen.findByText(/Die KI antwortet/)).toBeInTheDocument();
});
