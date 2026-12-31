// Paket D (docs/03 Nr. 138): Karten aus den Eigenschaften der Katalog-Objekte.
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ObjektEigenschaften } from '../src/api/katalog';
import { objektKarten } from '../src/personalisierung/felder';
import { ObjektKarten } from '../src/personalisierung/ObjektKarten';
import { DEFAULT_P, mischKatalog, platzhalterKatalog, type Katalog, type Seite } from '../src/render';
import { zeichneInstanz } from '../src/render/seite';

const seite = (objekte: Seite['objekte']): { daten: Seite } => ({ daten: { objekte, texte: [] } as unknown as Seite });
const eig = (e: Partial<ObjektEigenschaften['eigenschaften'][number]>) => ({
  schluessel: 'farbe',
  titel: 'Welche Farbe?',
  typ: 'auswahl' as const,
  werte: ['rot', 'gruen'],
  ziel: 'geschichte' as const,
  achse: 'farbe',
  ...e,
});
const drache = (e = eig({})): ObjektEigenschaften => ({ objekt: 'drache', name: 'Drache', eigenschaften: [e] });
const o = (objekt: string, p?: Record<string, unknown>) =>
  ({ id: objekt, objekt, p }) as unknown as Seite['objekte'][number];

describe('objektKarten', () => {
  it('zeigt Eigenschaften nur für Objekte der Geschichte', () => {
    expect(objektKarten({ seiten: [seite([o('drache')])] }, [drache()])).toHaveLength(1);
    expect(objektKarten({ seiten: [seite([o('baum')])] }, [drache()])).toHaveLength(0);
  });
  it('lässt Eigenschaften mit festem Feld, für die Familie oder ohne Achse aus', () => {
    const story = { seiten: [seite([o('drache')])] };
    expect(objektKarten(story, [drache(eig({ feld: 'haar' }))])).toHaveLength(0);
    expect(objektKarten(story, [drache(eig({ ziel: 'familie' }))])).toHaveLength(0);
    expect(objektKarten(story, [drache(eig({ achse: null }))])).toHaveLength(0);
  });
  it('lässt aus, was jede Instanz in der Geschichte selbst festlegt', () => {
    const alle = { seiten: [seite([o('drache', { farbe: 'rot' })]), seite([o('drache', { farbe: 'gruen' })])] };
    expect(objektKarten(alle, [drache()])).toHaveLength(0);
    const teils = { seiten: [seite([o('drache', { farbe: 'rot' }), o('drache')])] };
    expect(objektKarten(teils, [drache()])).toHaveLength(1);
  });
});

describe('objektKarten: Sichtbarkeit', () => {
  it('Objekte, die wegen ihrer Bedingung gerade nicht sichtbar sind, bekommen keine Karte', () => {
    const story = { seiten: [seite([{ ...o('drache'), cond: 'verkehrsmittel:auto' } as Seite['objekte'][number]])] };
    expect(objektKarten(story, [drache()], { ...DEFAULT_P, verkehrsmittel: 'zug' })).toHaveLength(0);
    expect(objektKarten(story, [drache()], { ...DEFAULT_P, verkehrsmittel: 'auto' })).toHaveLength(1);
  });
});

describe('Zeichnen mit Wahl der Eltern', () => {
  const gesehen: Record<string, unknown>[] = [];
  const katalog: Katalog = {
    ...mischKatalog({}),
    zeichne: (_objekt, p) => {
      gesehen.push(p);
      return '';
    },
  };
  it('Autofarbe aus der Wahl färbt das Auto statt der Lieblingsfarbe', () => {
    const P = { ...DEFAULT_P, farbe: '#2e86de', objekte: { auto: { farbe: '#e63946' } } };
    const svg = zeichneInstanz(platzhalterKatalog, 'auto', {}, P, 1);
    expect(svg).toContain('#e63946');
    expect(svg).not.toContain('#2e86de');
  });
  it('P.objekte füllt die Achse; die Instanz selbst hat Vorrang', () => {
    const P = { ...DEFAULT_P, objekte: { drache: { farbe: 'gruen', groesse: 'gross' } } };
    zeichneInstanz(katalog, 'drache', { farbe: 'rot' }, P, 1);
    zeichneInstanz(katalog, 'drache', {}, P, 1);
    zeichneInstanz(katalog, 'baum', {}, P, 1);
    expect(gesehen).toEqual([{ farbe: 'rot', groesse: 'gross' }, { farbe: 'gruen', groesse: 'gross' }, {}]);
  });
});

describe('Karten', () => {
  it('Auswahl speichert unter Objekt und Achse und erhält andere Wahlen', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('', { status: 404 })),
    );
    const setze = vi.fn();
    const karten = objektKarten({ seiten: [seite([o('drache')])] }, [drache()]);
    const P = { ...DEFAULT_P, objekte: { drache: { groesse: 'gross' }, baum: { hoehe: 3 } } };
    render(<ObjektKarten karten={karten} P={P} setze={setze} />);
    expect(screen.getByRole('heading', { name: 'Welche Farbe?' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'gruen' }));
    expect(setze).toHaveBeenCalledWith({
      objekte: { drache: { groesse: 'gross', farbe: 'gruen' }, baum: { hoehe: 3 } },
    });
  });
  it('Ja/Nein speichert einen Wahrheitswert', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('', { status: 404 })),
    );
    const setze = vi.fn();
    const karten = objektKarten({ seiten: [seite([o('drache')])] }, [
      drache(eig({ typ: 'janein', achse: 'feuer', titel: 'Spuckt Feuer?' })),
    ]);
    render(<ObjektKarten karten={karten} P={DEFAULT_P} setze={setze} />);
    fireEvent.click(screen.getByRole('button', { name: 'ja' }));
    expect(setze).toHaveBeenCalledWith({ objekte: { drache: { feuer: true } } });
  });
});
