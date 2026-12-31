import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RolleProvider } from '../src/app/RolleProvider';
import { useRolle } from '../src/app/rolle';
import { ElternTor } from '../src/components/ElternTor';
import { HALTEN_MS, istRichtig, neueAufgabe } from '../src/components/elterntor';

function Anzeige() {
  return <span data-testid="rolle">{useRolle().rolle}</span>;
}
const aufbau = () =>
  render(
    <RolleProvider>
      <Anzeige />
      <ElternTor />
    </RolleProvider>,
  );

describe('Aufgaben', () => {
  it('Einmaleins 6–9, nie zweimal dieselbe nacheinander', () => {
    const a = neueAufgabe(() => 0);
    expect([a.a, a.b, a.ergebnis]).toEqual([6, 6, 36]);
    const b = neueAufgabe(() => 0, a);
    expect(b.a !== a.a || b.b !== a.b).toBe(true);
    for (let i = 0; i < 50; i++) {
      const x = neueAufgabe();
      expect(x.a).toBeGreaterThanOrEqual(6);
      expect(x.b).toBeLessThanOrEqual(9);
      expect(x.ergebnis).toBe(x.a * x.b);
    }
  });
  it('prüft nur ganze, richtige Zahlen', () => {
    const a = { a: 7, b: 8, ergebnis: 56 };
    expect(istRichtig(a, '56')).toBe(true);
    expect(istRichtig(a, ' 56 ')).toBe(true);
    expect(istRichtig(a, '55')).toBe(false);
    expect(istRichtig(a, '')).toBe(false);
    expect(istRichtig(a, '5e1')).toBe(false);
  });
});

describe('Eltern-Tor', () => {
  beforeEach(() => {
    localStorage.setItem('rpf.rolle', 'kind');
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'performance'] });
  });
  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });
  const halten = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

  it('kurzes Antippen öffnet nichts', () => {
    aufbau();
    const tor = screen.getByTestId('elterntor');
    fireEvent.pointerDown(tor);
    halten(HALTEN_MS - 500);
    fireEvent.pointerUp(tor);
    halten(1000);
    expect(screen.queryByTestId('tor-aufgabe')).toBeNull();
    expect(screen.getByTestId('rolle').textContent).toBe('kind');
  });

  it('3 Sekunden halten zeigt die Aufgabe; falsche Antwort bleibt im Kindermodus, richtige öffnet', () => {
    aufbau();
    fireEvent.pointerDown(screen.getByTestId('elterntor'));
    halten(HALTEN_MS + 100);
    const aufgabe = screen.getByTestId('tor-aufgabe').textContent!;
    const [, a, b] = /(\d) × (\d)/.exec(aufgabe)!.map(Number);

    fireEvent.change(screen.getByTestId('tor-eingabe'), { target: { value: String(a * b + 1) } });
    fireEvent.submit(screen.getByTestId('tor-eingabe').closest('form')!);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByTestId('rolle').textContent).toBe('kind');

    const neu = screen.getByTestId('tor-aufgabe').textContent!;
    const [, c, d] = /(\d) × (\d)/.exec(neu)!.map(Number);
    fireEvent.change(screen.getByTestId('tor-eingabe'), { target: { value: String(c * d) } });
    fireEvent.submit(screen.getByTestId('tor-eingabe').closest('form')!);
    expect(screen.getByTestId('rolle').textContent).toBe('eltern');
    expect(screen.queryByTestId('tor-aufgabe')).toBeNull();
  });

  it('Abbrechen lässt den Kindermodus an', () => {
    aufbau();
    fireEvent.pointerDown(screen.getByTestId('elterntor'));
    halten(HALTEN_MS + 100);
    fireEvent.click(screen.getByText('Abbrechen'));
    expect(screen.getByTestId('rolle').textContent).toBe('kind');
  });
});
