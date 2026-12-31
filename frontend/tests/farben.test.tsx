// Paket H (docs/03 Nr. 130–133): Paletten, Farbdialog, Objektfarbe, Wunsch aus dem Katalog.
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { farbSchluessel } from '../src/editor/farbe';
import { FarbWahl } from '../src/personalisierung/FarbWahl';
import { FARB_PALETTE, HAARFARBEN, HAUTTOENE, farbName, hexZuHsl, hslZuHex } from '../src/personalisierung/farben';
import { DEFAULT_P, fillText, platzhalterKatalog, renderPage, type Seite } from '../src/render';

const abstand = (a: string, b: string) => {
  const rgb = (x: string) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  const [r, g, bl] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return Math.sqrt(2 * (r - r2) ** 2 + 4 * (g - g2) ** 2 + 3 * (bl - b2) ** 2);
};

describe('Paletten', () => {
  it.each([
    // Haare: Dunkelbraun und Schwarz sind Vorgaben der Figuren und liegen naturgemäß näher beieinander.
    ['Lieblingsfarben', FARB_PALETTE, 16, 40],
    ['Haarfarben', HAARFARBEN, 10, 25],
    ['Hauttöne', HAUTTOENE, 7, 40],
  ])('%s: genug Farben, keine zu ähnlich', (_n, palette, anzahl, min) => {
    expect(palette.length).toBe(anzahl);
    for (let i = 0; i < palette.length; i++)
      for (let j = i + 1; j < palette.length; j++) expect(abstand(palette[i][0], palette[j][0])).toBeGreaterThan(min);
  });

  it('HSL hin und zurück ändert die Farbe kaum', () => {
    for (const [f] of FARB_PALETTE) expect(abstand(hslZuHex(...hexZuHsl(f)), f)).toBeLessThan(12);
  });

  it('eigene Farben bekommen den Namen der ähnlichsten Palettenfarbe', () => {
    expect(farbName('#e83a48')).toBe('Rot');
    expect(farbName('#2f87dd')).toBe('Blau');
  });
});

describe('FarbWahl', () => {
  it('Farbpunkte wählen, Farbdialog übernimmt eine eigene Farbe', () => {
    const onWahl = vi.fn();
    render(<FarbWahl label="Lieblingsfarbe" wert="#e63946" palette={FARB_PALETTE} onWahl={onWahl} />);
    expect(screen.getByRole('button', { name: 'Rot' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Türkis' }));
    expect(onWahl).toHaveBeenLastCalledWith('#1fb5b0');
    fireEvent.click(screen.getByRole('button', { name: 'Andere Farbe aussuchen' }));
    const dialog = screen.getByRole('dialog');
    fireEvent.change(screen.getByLabelText('Farbton'), { target: { value: '120' } });
    fireEvent.click(screen.getByRole('button', { name: /übernehmen/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(dialog).toBeTruthy();
    const f = onWahl.mock.lastCall![0] as string;
    expect(hexZuHsl(f)[0]).toBeGreaterThan(110);
    expect(hexZuHsl(f)[0]).toBeLessThan(130);
  });

  it('eine eigene Farbe erscheint als zusätzlicher Punkt', () => {
    render(<FarbWahl label="Farbe" wert="#123456" palette={FARB_PALETTE} onWahl={() => {}} />);
    expect(screen.getByRole('button', { name: /^Eigene Farbe: / })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('Objektfarbe', () => {
  it('Ballon hat einen eigenen Farbparameter, das Auto nutzt die Lieblingsfarbe', () => {
    expect(farbSchluessel(platzhalterKatalog, 'ballon')).toBe('f');
    expect(farbSchluessel(platzhalterKatalog, 'auto')).toBe('farbe');
  });

  it('p.farbe färbt nur diese Instanz', () => {
    const seite = {
      bg: 'wiese',
      objekte: [
        { id: 'a', objekt: 'auto', x: 80, y: 180, s: 1, p: { farbe: '#123456' } },
        { id: 'b', objekt: 'auto', x: 200, y: 180, s: 1 },
      ],
      texte: [],
    } as unknown as Seite;
    const svg = renderPage(seite, 0, { ...DEFAULT_P, farbe: '#e63946' });
    expect(svg).toContain('#123456');
    expect(svg.toLowerCase()).toContain('#e63946');
  });
});

describe('Wunsch aus dem Katalog', () => {
  it('Geschenkinhalt zeichnet das Katalogobjekt, der Text nutzt geschenkEin', () => {
    const P = { ...DEFAULT_P, geschenk: 'ballon', geschenkEin: 'einen roten Ballon' };
    const seite = {
      bg: 'wiese',
      objekte: [{ id: 'g', objekt: 'geschenkinhalt', x: 150, y: 150, s: 1 }],
      texte: [],
    } as unknown as Seite;
    const mit = renderPage(seite, 0, P);
    const ohne = renderPage(seite, 0, { ...DEFAULT_P });
    expect(mit).toContain('scale(');
    expect(mit).not.toBe(ohne);
    expect(fillText('Mia wünscht sich {geschenk.ein}.', P)).toContain('einen roten Ballon');
  });
});

describe('Personalisierungskarten', () => {
  it('Frisuren als Bilder, Wunsch aus dem Katalog setzt Objekt und Text', async () => {
    const { Karten } = await import('../src/personalisierung/Karten');
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        expect(url).toContain('wunsch=true');
        return new Response(
          JSON.stringify([
            {
              id: 'papierflieger',
              name: 'Papierflieger',
              kategorie: 'objekt',
              wunsch: true,
              wunsch_ein: 'einen Papierflieger',
            },
          ]),
        );
      }),
    );
    const setze = vi.fn();
    render(<Karten felder={new Set(['haar', 'geschenk'] as const)} P={DEFAULT_P} setze={setze} />);
    const frisuren = screen.getByRole('group', { name: 'Haare' });
    expect(frisuren.querySelectorAll('img').length).toBe(8);
    fireEvent.click(screen.getByRole('button', { name: 'Pferdeschwanz' }));
    expect(setze).toHaveBeenLastCalledWith({ haar: 'zopf' });
    fireEvent.click(screen.getByRole('button', { name: /mehr aus dem katalog/i }));
    fireEvent.click(await screen.findByRole('button', { name: 'Papierflieger' }));
    expect(setze).toHaveBeenLastCalledWith({ geschenk: 'papierflieger', geschenkEin: 'einen Papierflieger' });
    vi.unstubAllGlobals();
  });
});
