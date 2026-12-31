// Personalisierung (WP-08): nur relevante Felder, Änderungen sofort auf allen Seiten, gespeichert im Projekt.
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Geschichte } from '../src/api/geschichten';
import { RolleProvider } from '../src/app/RolleProvider';
import { FamilieProvider } from '../src/personalisierung/FamilieProvider';
import { felderDerGeschichte } from '../src/personalisierung/felder';
import { PlayerPage } from '../src/player/PlayerPage';
import { ladeStories } from './render/daten';

const stories = ladeStories();
const alsGeschichte = (id: string): Geschichte => {
  const s = stories.find((x) => x.id === id)!;
  return { ...s, version: 1, seiten: s.seiten };
};
let patches: { url: string; body: { personalisierung: Record<string, unknown> } }[];

beforeEach(() => {
  patches = [];
  localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      const antwort = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status });
      if (url.startsWith('/api/familie/mein')) {
        if (init?.method === 'PATCH') patches.push({ url, body: JSON.parse(init.body as string) });
        return antwort({ zugang: 'fam', personalisierung: {} });
      }
      if (url === '/api/projekte' && init?.method === 'POST') {
        const { story_id } = JSON.parse(init.body as string);
        return antwort({ zugang: `z-${story_id}`, story_id, version: 1, personalisierung: {} }, 201);
      }
      if (url.startsWith('/api/projekte/')) {
        if (init?.method === 'PATCH') patches.push({ url, body: JSON.parse(init.body as string) });
        return antwort({ zugang: 'z', story_id: 'x', version: 1, personalisierung: {} });
      }
      return antwort(alsGeschichte(url.split('/').pop()!));
    }),
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  sessionStorage.removeItem('rpf.film');
});

const zeige = (pfad: string) =>
  render(
    <RolleProvider>
      <FamilieProvider>
        <MemoryRouter initialEntries={[pfad]}>
          <Routes>
            <Route path="/geschichten/:id/seite/:nr" element={<PlayerPage />} />
          </Routes>
        </MemoryRouter>
      </FamilieProvider>
    </RolleProvider>,
  );

async function oeffnen(pfad: string) {
  zeige(pfad);
  await screen.findByLabelText(/^Seite \d+ von \d+$/);
  fireEvent.click(screen.getByRole('button', { name: /Personalisieren/ }));
  return screen.getByRole('complementary', { name: 'Personalisieren' });
}

describe('Felder je Geschichte (aus Platzhaltern, Bedingungen und Grafiken)', () => {
  const felder = (id: string) => felderDerGeschichte(alsGeschichte(id));

  it('Gute Nacht: Kuscheltier und Wohnort, kein Haustier und keine Reise', () => {
    const f = felder('gutenacht');
    expect(f).toContain('kuscheltier');
    expect(f).toContain('wohnort');
    for (const x of ['tier', 'reiseziel', 'verkehrsmittel', 'alter', 'geschenk']) expect(f).not.toContain(x);
  });

  it('Urlaub: Reiseziel, Verkehrsmittel, Urlaubsort und Postkarte', () => {
    const f = felder('urlaub');
    for (const x of ['reiseziel', 'verkehrsmittel', 'urlaubsort', 'postkarteAn', 'eltern']) expect(f).toContain(x);
    expect(f).not.toContain('geschenk');
  });

  it('Geburtstag: Alter, Geschenk, Gäste, Geschwister', () => {
    const f = felder('geburtstagsmorgen');
    for (const x of ['alter', 'geschenk', 'freund1', 'freund2', 'geschwister', 'tier', 'tierName'])
      expect(f).toContain(x);
    expect(f).not.toContain('reiseziel');
  });

  it('jede Geschichte braucht den Namen und das Aussehen', () => {
    for (const s of stories) {
      const f = felderDerGeschichte(s);
      expect(f, s.id).toContain('name');
      expect(f, s.id).toContain('haut');
    }
  });
});

describe('Personalisieren im Player', () => {
  it('zeigt nur relevante Karten', async () => {
    const gute = await oeffnen('/geschichten/gutenacht/seite/1');
    expect(within(gute).getByRole('heading', { name: 'Kuscheltier' })).toBeInTheDocument();
    expect(within(gute).queryByRole('heading', { name: 'Die Reise' })).toBeNull();
    expect(within(gute).queryByRole('heading', { name: 'Haustier' })).toBeNull();
  });

  it('Name ändern wirkt sofort auf allen Seiten und wird gespeichert', async () => {
    sessionStorage.setItem('rpf.film', 'an'); // Filmstreifen ist standardmäßig aus
    const pers = await oeffnen('/geschichten/geburtstagsmorgen/seite/2');
    const buehne = screen.getByTestId('buehne');
    expect(buehne.innerHTML).toContain('Mia');
    fireEvent.change(within(pers).getByRole('textbox', { name: 'Vorname' }), {
      target: { value: 'Lotta' },
    });
    expect(buehne.innerHTML).toContain('Lotta');
    expect(buehne.innerHTML).not.toContain('Mia');
    // alle Miniaturen (jede Seite) zeigen den neuen Namen
    const bilder = screen
      .getAllByRole('button', { name: /^Zu Seite/ })
      .map((b) => decodeURIComponent(b.querySelector('img')!.src));
    expect(bilder.filter((src) => src.includes('Lotta')).length).toBeGreaterThanOrEqual(5);
    expect(bilder.some((src) => src.includes('Mia'))).toBe(false);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(patches).toEqual([{ url: '/api/familie/mein', body: { personalisierung: { name: 'Lotta' } } }]);
  });

  it('Alter wählt die Kerzen-Grafik, Haustier per Bild', async () => {
    const pers = await oeffnen('/geschichten/geburtstagsmorgen/seite/1');
    const vorher = screen.getByTestId('buehne').innerHTML;
    fireEvent.click(within(pers).getByRole('button', { name: '9' }));
    expect(within(pers).getByRole('button', { name: '9' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('buehne').innerHTML).not.toBe(vorher);
    fireEvent.click(within(pers).getByRole('button', { name: 'Katze' }));
    expect(within(pers).getByRole('button', { name: 'Katze' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('Textstufe wird mitgespeichert', async () => {
    await oeffnen('/geschichten/urlaub/seite/4');
    fireEvent.click(screen.getByRole('button', { name: '6–8 Jahre + Wissen' }));
    expect(screen.getByTestId('buehne').innerHTML).toContain('Wusstest du?');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(patches.at(-1)!.body.personalisierung).toEqual({ stufe: '6-8' });
  });
});

describe('Rollen-Umschalter (Entwicklung)', () => {
  it('Eltern: Personalisieren ja, Bearbeiten nein; Kind: beides nicht', async () => {
    zeige('/geschichten/urlaub/seite/1');
    await screen.findByLabelText('Seite 1 von 8');
    expect(screen.getByRole('link', { name: /Bearbeiten/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Eltern' }));
    expect(screen.queryByRole('link', { name: /Bearbeiten/ })).toBeNull();
    expect(screen.getByRole('button', { name: /Personalisieren/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Kind' }));
    expect(screen.queryByRole('button', { name: /Personalisieren/ })).toBeNull();
    expect(localStorage.getItem('rpf.rolle')).toBe('kind');
  });
});

describe('Aussehen von Familie, Freunden und Haustier', () => {
  it('Mama und Papa nur, wenn sie dabei sind; Änderung wirkt sofort', async () => {
    const pers = await oeffnen('/geschichten/urlaub/seite/5');
    expect(within(pers).getByText('So sieht Mama aus')).toBeInTheDocument();
    expect(within(pers).getByText('So sieht Papa aus')).toBeInTheDocument();
    const vorher = screen.getByTestId('buehne').innerHTML;
    const mama = within(pers).getByText('So sieht Mama aus').closest('details')!;
    fireEvent.click(within(mama).getByRole('button', { name: 'Dunkelblau' }));
    expect(screen.getByTestId('buehne').innerHTML).not.toBe(vorher);
    // nur Papa dabei → keine Mama-Karte
    fireEvent.click(within(pers).getByRole('button', { name: 'Papa' }));
    expect(within(pers).queryByText('So sieht Mama aus')).toBeNull();
  });

  it('Freunde heißen in der Karte so wie in der Geschichte', async () => {
    const pers = await oeffnen('/geschichten/geburtstagsmorgen/seite/5');
    expect(within(pers).getByText('So sieht Ella aus')).toBeInTheDocument();
    expect(within(pers).getByText('So sieht Noah aus')).toBeInTheDocument();
  });

  it('Fellfarbe des Haustiers', async () => {
    const pers = await oeffnen('/geschichten/geburtstagsmorgen/seite/1');
    fireEvent.click(
      within(within(pers).getByRole('group', { name: 'Fellfarbe' })).getByRole('button', { name: 'schwarz' }),
    );
    expect(screen.getByTestId('buehne').innerHTML).toContain('#3b3b3b');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(patches.at(-1)!.body.personalisierung).toEqual({ fell: { hund: '#3b3b3b' } });
  });
});

describe('Zentrales Familienprofil (docs/03 Nr. 98)', () => {
  it('Name gilt in allen Geschichten, Reiseziel nur in der eigenen', async () => {
    const pers = await oeffnen('/geschichten/urlaub/seite/2');
    fireEvent.change(within(pers).getByRole('textbox', { name: 'Vorname' }), { target: { value: 'Ida' } });
    fireEvent.click(within(pers).getByRole('button', { name: /in die Berge/ }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(patches).toContainEqual({ url: '/api/familie/mein', body: { personalisierung: { name: 'Ida' } } });
    expect(patches).toContainEqual({
      url: '/api/projekte/z-urlaub',
      body: { personalisierung: { reiseziel: 'berge' } },
    });
  });
});
