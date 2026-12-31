import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RolleProvider } from '../src/app/RolleProvider';
import { FigurAusFotoKnopf } from '../src/personalisierung/FigurAusFoto';
import { DEFAULT_P, mitIndividuellen, platzhalterKatalog } from '../src/render';

const json = (body: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }));
const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-45 -178 90 184"><circle id="k" cx="0" cy="-100" r="9" fill="#c33"/></svg>';

afterEach(() => vi.unstubAllGlobals());

describe('individuelle Figur im Render-Kern', () => {
  const katalog = mitIndividuellen(platzhalterKatalog);
  it('ersetzt die Baukasten-Figur durch die Zeichnung und wählt die Haltung', () => {
    const P = { ...DEFAULT_P, individuell: { kind: { posen: { wave: SVG, up: SVG.replace('#c33', '#3c3') } } } };
    expect(katalog.zeichne('kind', {}, P, 1)).toContain('#c33');
    expect(katalog.zeichne('kind', { arms: 'up' }, P, 1)).toContain('#3c3');
    expect(katalog.zeichne('kind', { arms: 'down' }, P, 1)).toContain('#c33'); // fehlende Haltung → vorhandene
    expect(katalog.zeichne('elternteil', { rolle: 'mama' }, P, 1)).not.toContain('#c33'); // Mama bleibt Baukasten
  });
  it('ohne Zeichnung bleibt alles wie bisher', () => {
    const P = { ...DEFAULT_P, individuell: { kind: { posen: {} } } };
    expect(katalog.zeichne('kind', {}, P, 1)).toBe(platzhalterKatalog.zeichne('kind', {}, P, 1));
  });
});

describe('Figur aus Foto – Ablauf', () => {
  function zeige(figur: 'kind' | 'haustier', setze = vi.fn()) {
    render(
      <MemoryRouter>
        <RolleProvider>
          <FigurAusFotoKnopf figur={figur} P={DEFAULT_P} setze={setze} />
        </RolleProvider>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Aus einem Foto zeichnen/ }));
    return setze;
  }

  it('Foto → Beschreibung ändern → zeichnen → neu zeichnen → übernehmen', async () => {
    const aufrufe: string[] = [];
    const fetchMock = vi.fn((url: string) => {
      aufrufe.push(url);
      return url.endsWith('figur-beschreibung')
        ? json({ beschreibung: 'Braune Locken, runde Brille, rotes Shirt.', aufruf_id: 1 })
        : json({ svg: SVG, pose: 'wave', aufruf_id: 2 });
    });
    vi.stubGlobal('fetch', fetchMock);
    const setze = zeige('kind');
    expect(screen.getByRole('note')).toHaveTextContent('Wir speichern das Foto nicht');
    const datei = new File([new Uint8Array([0xff, 0xd8, 0xff, 0xd9])], 'ich.jpg', { type: 'image/jpeg' });
    fireEvent.change(document.querySelector('input[type=file]')!, { target: { files: [datei] } });
    const auswerten = screen.getByRole('button', { name: 'Foto auswerten' });
    expect(auswerten).toBeDisabled();
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(auswerten);
    const feld = await screen.findByLabelText('So soll die Figur aussehen');
    expect(feld).toHaveValue('Braune Locken, runde Brille, rotes Shirt.');
    fireEvent.change(feld, { target: { value: 'Braune Locken, runde Brille, gelbes Shirt.' } });
    fireEvent.click(screen.getByRole('button', { name: /Zeichnen/ }));
    expect(await screen.findByAltText('Die gezeichnete Figur')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Neu zeichnen/ }));
    await vi.waitFor(() => expect(aufrufe.filter((u) => u.endsWith('figur-zeichnen'))).toHaveLength(2));
    fireEvent.click(await screen.findByRole('button', { name: 'Übernehmen' }));
    expect(setze).toHaveBeenCalledWith({
      individuell: { kind: { posen: { wave: SVG }, beschreibung: 'Braune Locken, runde Brille, gelbes Shirt.' } },
    });
  });

  it('geht auch nur mit Text und zeigt Fehler als Satz', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json({ detail: 'Dein Guthaben ist aufgebraucht.' }, 402)),
    );
    zeige('haustier');
    fireEvent.click(screen.getByRole('button', { name: 'Nur mit Text' }));
    fireEvent.change(screen.getByLabelText('So soll die Figur aussehen'), {
      target: { value: 'Brauner Dackel mit Schlappohren' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Zeichnen/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Guthaben');
  });
});
