// WP-16: Vorlesen mit Stimmen vom eigenen Server (docs/03 Nr. 137) und Hintergrundmusik.
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Geschichte } from '../src/api/geschichten';
import { RolleProvider } from '../src/app/RolleProvider';
import { FamilieProvider } from '../src/personalisierung/FamilieProvider';
import { musikDerSeite } from '../src/player/musik';
import { PlayerPage } from '../src/player/PlayerPage';
import { _stimmenVergessen, stimmeFuer, vorleseListe, wortBei, type VorleseDatei } from '../src/player/vorlesen';
import { DEFAULT_P, type Seite, type SeitenText } from '../src/render';
import { ladeStories } from './render/daten';

describe('Reihenfolge und Stimmen', () => {
  it('erst Startbild, dann Texte, die am Ende erscheinen; ausgeblendete Texte fehlen', () => {
    const seite = {
      texte: [
        { typ: 'blase', x: 0, y: 0, w: 10, text: 'Später', zeigen: 'ende' },
        { typ: 'erzaehl', x: 0, y: 0, w: 10, text: 'Zuerst {kind.name}' },
        { typ: 'wissen', x: 0, y: 0, w: 10, text: 'Nur für Große' },
      ],
      objekte: [],
    } as unknown as Seite;
    expect(vorleseListe(seite, { ...DEFAULT_P, stufe: '4-5' })).toEqual([
      { index: 1, ende: false },
      { index: 0, ende: true },
    ]);
  });

  it('Sprechblasen nutzen die Blasen-Stimme der Geschichte, sonst den Erzähler', () => {
    const blase = { typ: 'blase' } as SeitenText;
    const erzaehl = { typ: 'erzaehl' } as SeitenText;
    expect(stimmeFuer(blase, { stimme: 'thorsten', stimmeBlase: 'kerstin' })).toBe('kerstin');
    expect(stimmeFuer(blase, { stimme: 'thorsten' })).toBe('thorsten');
    expect(stimmeFuer(erzaehl, { stimme: 'thorsten', stimmeBlase: 'kerstin' })).toBe('thorsten');
    expect(stimmeFuer(erzaehl, {})).toBeUndefined();
  });

  it('Wort zur Abspielzeit aus den Satzzeiten', () => {
    const text = 'Eins zwei drei. Vier fünf.';
    const d: VorleseDatei = {
      url: '',
      stimme: 'thorsten',
      dauer: 5,
      saetze: [
        { von: 0, bis: 15, start: 0, ende: 3 },
        { von: 16, bis: 26, start: 3.4, ende: 5 },
      ],
    };
    expect(wortBei(text, d, 0.1)).toEqual([0, 4]);
    expect(wortBei(text, d, 2.9)).toEqual([10, 5]);
    expect(wortBei(text, d, 3.2)).toBeNull(); // Pause
    expect(wortBei(text, d, 4.9)).toEqual([21, 5]);
  });

  it('Musik: Seite vor Geschichte, „aus“ schaltet ab', () => {
    const s = (musik?: number | 'aus') => ({ musik }) as unknown as Seite;
    expect(musikDerSeite(s(), { musik: 3 })).toBe(3);
    expect(musikDerSeite(s(5), { musik: 3 })).toBe(5);
    expect(musikDerSeite(s('aus'), { musik: 3 })).toBeNull();
    expect(musikDerSeite(s(), {})).toBeNull();
  });
});

// ---- Player mit simuliertem Server und Audio
const stories = ladeStories();
let anfragen: { text: string; stimme?: string }[];
let stimmenBereit: boolean;
type FakeAudio = {
  src: string;
  play: ReturnType<typeof vi.fn>;
  currentTime: number;
  ontimeupdate: (() => void) | null;
  onended: (() => void) | null;
};
let audios: FakeAudio[];
const vorlese = () => audios.filter((a) => a.src.startsWith('/api/vorlesen/'));

function player(steckbrief: Record<string, unknown>) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      if (url === '/api/vorlesen/stimmen')
        return new Response(JSON.stringify({ bereit: stimmenBereit, standard: 'thorsten', stimmen: [] }));
      if (url === '/api/vorlesen') {
        const b = JSON.parse(init!.body as string);
        anfragen.push(b);
        return new Response(
          JSON.stringify({
            url: `/api/vorlesen/datei/${anfragen.length}.mp3`,
            stimme: b.stimme ?? 'thorsten',
            dauer: 2,
            saetze: [{ von: 0, bis: b.text.length, start: 0, ende: 2 }],
          }),
        );
      }
      const s = stories.find((x) => x.id === 'urlaub')!;
      const g: Geschichte = { ...s, version: 1, steckbrief: { ...s.steckbrief, ...steckbrief } };
      return new Response(JSON.stringify(url.startsWith('/api/geschichten/') ? g : {}));
    }),
  );
  return render(
    <RolleProvider>
      <FamilieProvider>
        <MemoryRouter initialEntries={['/geschichten/urlaub/seite/2']}>
          <Routes>
            <Route path="/geschichten/:id/seite/:nr" element={<PlayerPage />} />
          </Routes>
        </MemoryRouter>
      </FamilieProvider>
    </RolleProvider>,
  );
}

beforeEach(() => {
  anfragen = [];
  audios = [];
  stimmenBereit = true;
  _stimmenVergessen();
  localStorage.clear();
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal(
    'Audio',
    class {
      src: string;
      loop = false;
      volume = 0;
      paused = true;
      currentTime = 0;
      ontimeupdate: (() => void) | null = null;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      play = vi.fn(async () => {
        this.paused = false;
      });
      pause = vi.fn();
      removeAttribute = vi.fn();
      constructor(src: string) {
        this.src = src;
        audios.push(this as never);
      }
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

const ende = (a: FakeAudio) => act(() => a.onended?.());

describe('Player: Vorlesen', () => {
  it('▶ an jedem Text spielt die Server-Datei, hebt Text und Wort hervor', async () => {
    player({ stimmeBlase: 'kerstin' });
    const knoepfe = await screen.findAllByRole('button', { name: 'Diesen Text vorlesen' });
    await waitFor(() => expect(anfragen.length).toBeGreaterThanOrEqual(2)); // vorgeladen
    fireEvent.click(knoepfe.at(-1)!); // Sprechblase
    await waitFor(() => expect(vorlese()).toHaveLength(1));
    const a = vorlese()[0];
    expect(a.play).toHaveBeenCalled();
    expect(anfragen.find((x) => a.src.endsWith(`/${anfragen.indexOf(x) + 1}.mp3`))?.stimme).toBe('kerstin');
    expect(anfragen.every((x) => !/\{/.test(x.text))).toBe(true); // Platzhalter ersetzt
    await waitFor(() => expect(screen.getByTestId('buehne').querySelector('.liest')).not.toBeNull());
    act(() => {
      a.currentTime = 0.1;
      a.ontimeupdate?.();
    });
    expect(screen.getByTestId('vorlese-zeile').querySelector('mark')).not.toBeNull();
    expect(screen.getAllByRole('button', { name: 'Vorlesen beenden' })).toHaveLength(2);
    ende(a);
    await waitFor(() => expect(screen.getByTestId('buehne').querySelector('.liest')).toBeNull());
  });

  it('automatisch: liest Erzähltext, dann Sprechblase', async () => {
    player({ vorlesen: 'auto' });
    await waitFor(() => expect(vorlese()).toHaveLength(1));
    ende(vorlese()[0]);
    await waitFor(() => expect(vorlese()).toHaveLength(2));
    expect(vorlese()[1].play).toHaveBeenCalled();
  });

  it('aus: keine ▶-Knöpfe, „Vorlesen“ in der Leiste liest trotzdem', async () => {
    player({ vorlesen: 'aus' });
    await screen.findByLabelText(/Seite 2 von/);
    expect(screen.queryByRole('button', { name: 'Diesen Text vorlesen' })).toBeNull();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Vorlesen' })).toBeEnabled());
    fireEvent.click(screen.getByRole('button', { name: 'Vorlesen' }));
    await waitFor(() => expect(vorlese()).toHaveLength(1));
  });

  it('ohne Stimmen auf dem Server: Hinweis statt Knöpfe', async () => {
    stimmenBereit = false;
    player({});
    await screen.findByLabelText(/Seite 2 von/);
    expect(screen.queryByRole('button', { name: 'Diesen Text vorlesen' })).toBeNull();
    expect(screen.getByRole('button', { name: /Vorlese-Stimmen werden gerade eingerichtet/ })).toBeDisabled();
  });
});

describe('Player: Musik', () => {
  it('spielt die Musik der Geschichte in Schleife; der Knopf schaltet sie aus', async () => {
    player({ musik: 7 });
    await screen.findByLabelText(/Seite 2 von/);
    await waitFor(() => expect(audios.find((a) => a.src === '/api/musik/7/datei')).toBeDefined());
    expect(audios.find((a) => a.src === '/api/musik/7/datei')!.play).toHaveBeenCalled();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Musik ausschalten' }));
    });
    expect(screen.getByRole('button', { name: 'Musik einschalten' })).toBeInTheDocument();
  });

  it('ohne Musik kein Musik-Knopf', async () => {
    player({});
    await screen.findByLabelText(/Seite 2 von/);
    expect(screen.queryByRole('button', { name: /Musik/ })).toBeNull();
    expect(audios.filter((a) => a.src.startsWith('/api/musik'))).toHaveLength(0);
  });
});
