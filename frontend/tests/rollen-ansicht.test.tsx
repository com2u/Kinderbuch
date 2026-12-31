import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { RolleKontext, type Rolle } from '../src/app/rolle';
import { Kopf } from '../src/components/Kopf';

function zeige(rolle: Rolle, echte: Rolle, setRolle = vi.fn()) {
  render(
    <MemoryRouter>
      <RolleKontext.Provider value={{ rolle, setRolle, sso: true, echteRolle: echte, anmelden: () => {} }}>
        <Kopf />
      </RolleKontext.Provider>
    </MemoryRouter>,
  );
  return setRolle;
}

describe('Ansicht als … im Betrieb (angemeldet)', () => {
  it('Admin kann Admin, Eltern und Benutzer wählen und den Kindermodus starten', () => {
    const setze = zeige('admin', 'admin');
    expect(screen.getByRole('button', { name: 'Admin' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Eltern' }));
    expect(setze).toHaveBeenCalledWith('eltern');
    expect(screen.getByRole('button', { name: 'Benutzer' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Kindermodus/ })).toBeInTheDocument();
  });

  it('Eltern sehen nur Eltern und Benutzer, nie Admin', () => {
    zeige('eltern', 'eltern');
    expect(screen.queryByRole('button', { name: 'Admin' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Benutzer' })).toBeInTheDocument();
  });

  it('Benutzer haben keinen Umschalter, nur den Kindermodus', () => {
    zeige('benutzer', 'benutzer');
    expect(screen.queryByRole('group', { name: /Ansicht/ })).toBeNull();
    expect(screen.getByRole('button', { name: /Kindermodus/ })).toBeInTheDocument();
  });
});
