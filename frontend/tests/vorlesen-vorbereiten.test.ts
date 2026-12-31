import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { _stimmenVergessen, sprich, vorbereiten, vorleseDatei } from '../src/player/vorlesen';

const DATEI = { url: '/api/vorlesen/datei/x.mp3', stimme: 'thorsten', dauer: 1, saetze: [] };

function antwort(ok = true) {
  return Promise.resolve(new Response(JSON.stringify(ok ? DATEI : { detail: 'kaputt' }), { status: ok ? 200 : 500 }));
}

beforeEach(() => _stimmenVergessen());
afterEach(() => vi.unstubAllGlobals());

describe('Vorlesen: Vorbereitung und Rückmeldung', () => {
  it('bereitet neue Texte nacheinander vor, nicht alle gleichzeitig', async () => {
    let gleichzeitig = 0;
    let hoechstens = 0;
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        gleichzeitig++;
        hoechstens = Math.max(hoechstens, gleichzeitig);
        await new Promise((r) => setTimeout(r, 5));
        gleichzeitig--;
        return antwort();
      }),
    );
    for (const t of ['eins', 'zwei', 'drei', 'vier']) vorbereiten(t);
    await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(4));
    expect(hoechstens).toBe(1);
  });

  it('▶ hat Vorrang: ein wartender Text wird sofort angefordert und danach nicht doppelt geholt', async () => {
    const aufrufe: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_u: string, init: RequestInit) => {
        aufrufe.push(JSON.parse(String(init.body)).text);
        await new Promise((r) => setTimeout(r, 20));
        return antwort();
      }),
    );
    vorbereiten('erster');
    vorbereiten('zweiter');
    vorbereiten('dritter');
    await vorleseDatei('dritter'); // sofort, ohne auf die anderen zu warten
    await vi.waitFor(() => expect(aufrufe).toContain('zweiter'));
    expect(aufrufe.filter((t) => t === 'dritter')).toHaveLength(1);
  });

  it('meldet einen Fehler, wenn die Stimme nicht erzeugt werden kann', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubGlobal(
      'fetch',
      vi.fn(() => antwort(false)),
    );
    const onFehler = vi.fn();
    const onEnde = vi.fn();
    sprich('Hallo Welt', undefined, { onFehler, onEnde });
    await vi.waitFor(() => expect(onFehler).toHaveBeenCalledTimes(1));
    expect(onEnde).toHaveBeenCalled();
  });
});
