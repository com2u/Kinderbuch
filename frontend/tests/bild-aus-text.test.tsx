import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BildAusTextDialog } from '../src/components/BildAusText';

const json = (body: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }));
const LEER = { schema_version: 1, id: 'b', objekte: [], texte: [] };

afterEach(() => vi.unstubAllGlobals());

function zeige() {
  render(
    <MemoryRouter>
      <BildAusTextDialog onSchliessen={() => {}} />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Was soll auf dem Bild zu sehen sein?'), {
    target: { value: 'Ein Wohnzimmer mit einem Ballon' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Bild machen/ }));
}

describe('Bild aus Text', () => {
  it('legt das Bild an, wendet den Vorschlag an und speichert ihn', async () => {
    const aufrufe: string[] = [];
    let gespeichert: { daten?: { objekte: unknown[] } } = {};
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string, init?: RequestInit) => {
        aufrufe.push(`${init?.method ?? 'GET'} ${url}`);
        if (url === '/api/bilder' && init?.method === 'POST')
          return json({ id: 'wohnzimmer', titel: 'x', typ: 'wimmelbild', thema: null, daten: LEER }, 201);
        if (url.includes('bild-vorschlag'))
          return json({
            erklaerung: 'ok',
            operationen: [{ op: 'add_instance', katalog: 'bg_wohnzimmer', position: { x: 0, y: 0 } }],
            abgelehnt: [],
            aufruf_id: 1,
            kontext: {},
          });
        if (init?.method === 'PATCH') {
          gespeichert = JSON.parse(String(init.body));
          return json({ id: 'wohnzimmer', titel: 'x', typ: 'wimmelbild', thema: null, daten: LEER });
        }
        return json({});
      }),
    );
    zeige();
    await waitFor(() => expect(gespeichert.daten).toBeTruthy());
    expect(gespeichert.daten?.objekte).toHaveLength(1);
    expect(aufrufe.some((a) => a.startsWith('DELETE'))).toBe(false);
  });

  it('entfernt das leere Bild wieder, wenn die KI nichts liefert', async () => {
    const aufrufe: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string, init?: RequestInit) => {
        aufrufe.push(`${init?.method ?? 'GET'} ${url}`);
        if (url === '/api/bilder' && init?.method === 'POST')
          return json({ id: 'wohnzimmer', titel: 'x', typ: 'wimmelbild', thema: null, daten: LEER }, 201);
        if (url.includes('bild-vorschlag'))
          return json({ detail: 'Aus der Beschreibung ist leider kein Bild geworden.' }, 502);
        return Promise.resolve(new Response(null, { status: 204 }));
      }),
    );
    zeige();
    expect(await screen.findByRole('alert')).toHaveTextContent('kein Bild geworden');
    expect(aufrufe).toContain('DELETE /api/bilder/wohnzimmer');
  });
});
