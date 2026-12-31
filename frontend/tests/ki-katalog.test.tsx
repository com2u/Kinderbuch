// KI im Katalog (WP-11): Aufträge version/variante/kopie und Anzeige von Erfolg bzw. Ablehnung mit Bericht.
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { KatalogKi } from '../src/pages/KatalogKi';

let antwort: Record<string, unknown>;
let gesendet: Record<string, unknown> | null;

beforeEach(() => {
  gesendet = null;
  antwort = {
    ok: true,
    objekt_id: 'hund',
    version_id: 3,
    variante_url: '/api/katalog/varianten/9/svg',
    bericht: { hinweise: ['Fußpunkt passt'] },
    versuche: 1,
  };
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      if (url === '/api/ki/katalog' && init?.method === 'POST') {
        gesendet = JSON.parse(String(init.body));
        return new Response(JSON.stringify(antwort), { status: 200 });
      }
      return new Response('{}', { status: 404 });
    }),
  );
});
afterEach(() => vi.unstubAllGlobals());

it('schickt eine neue Version mit Referenzgrafik und meldet den Erfolg', async () => {
  const fertig = vi.fn();
  render(<KatalogKi objekt="hund" name="Hund" onFertig={fertig} />);
  const los = screen.getByRole('button', { name: 'Grafik erzeugen' });
  expect(los).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Was soll sich ändern?'), { target: { value: 'mit Sommersprossen' } });
  fireEvent.click(los);
  expect(await screen.findByText(/hat die Prüfung bestanden/)).toBeInTheDocument();
  expect(gesendet).toMatchObject({ art: 'version', objekt_id: 'hund', beschreibung: 'mit Sommersprossen' });
  expect(String(gesendet?.referenz_svg)).toContain('<svg');
  expect(fertig).toHaveBeenCalledWith('hund');
  // Ergebnis antippen → groß als Dialog
  fireEvent.click(screen.getByRole('button', { name: 'Ergebnis der KI – Groß ansehen' }));
  const dlg = screen.getByRole('dialog', { name: 'Ergebnis der KI' });
  expect(dlg.querySelector('img')).toHaveAttribute('src', '/api/katalog/varianten/9/svg');
});

it('verlangt für eine Variante Achse und Wert', async () => {
  render(<KatalogKi objekt="hund" name="Hund" onFertig={() => {}} />);
  fireEvent.click(screen.getByRole('button', { name: 'Neue Variante' }));
  fireEvent.change(screen.getByLabelText('Was soll sich ändern?'), { target: { value: 'Halsband rot' } });
  const los = screen.getByRole('button', { name: 'Grafik erzeugen' });
  expect(los).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Achse'), { target: { value: 'Halsband' } });
  fireEvent.change(screen.getByLabelText('Wert'), { target: { value: 'rot' } });
  expect(los).toBeEnabled();
  fireEvent.click(los);
  await screen.findByText(/hat die Prüfung bestanden/);
  expect(gesendet).toMatchObject({ art: 'variante', achse: 'halsband', wert: 'rot' });
});

it('zeigt bei einer Kopie den Bericht, wenn die Grafik abgelehnt wurde', async () => {
  antwort = {
    ok: false,
    objekt_id: 'hund_2',
    version_id: 4,
    variante_url: null,
    bericht: { abgelehnt: { stil: ['Zu viele Farben (7, höchstens 4).'] } },
    versuche: 2,
  };
  const fertig = vi.fn();
  render(<KatalogKi objekt="hund" name="Hund" onFertig={fertig} />);
  fireEvent.click(screen.getByRole('button', { name: 'Kopie' }));
  fireEvent.change(screen.getByLabelText('Name der Kopie'), { target: { value: 'Dackel' } });
  fireEvent.change(screen.getByLabelText('Was soll sich ändern?'), { target: { value: 'kurze Beine' } });
  fireEvent.click(screen.getByRole('button', { name: 'Grafik erzeugen' }));
  expect(await screen.findByText(/zweimal nicht bestanden/)).toBeInTheDocument();
  expect(screen.getByText('Zu viele Farben (7, höchstens 4).')).toBeInTheDocument();
  expect(gesendet).toMatchObject({ art: 'kopie', name: 'Dackel' });
  expect(fertig).toHaveBeenCalledWith('hund_2');
});
