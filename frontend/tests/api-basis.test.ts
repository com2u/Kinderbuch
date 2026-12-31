import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiBasis, apiUrl } from '../src/api/basis';
import { rolleKopfAktivieren } from '../src/api/rolleKopf';

afterEach(() => {
  delete window.RPF_API;
});

describe('API-Adresse (Betrieb: Webseite und Backend getrennt)', () => {
  it('ohne Einstellung bleibt alles relativ (Entwicklung auf dem Laptop)', () => {
    expect(apiBasis()).toBe('');
    expect(apiUrl('/api/bilder')).toBe('/api/bilder');
  });

  it('mit Einstellung gehen /api-Adressen an das Backend, andere nicht', () => {
    window.RPF_API = 'https://api.rainbowpopcornfactory.com/';
    expect(apiUrl('/api/katalog/varianten/1.svg')).toBe(
      'https://api.rainbowpopcornfactory.com/api/katalog/varianten/1.svg',
    );
    expect(apiUrl('/favicon.svg')).toBe('/favicon.svg');
  });

  it('fetch geht an die API-Adresse und trägt Cookie und Rolle mit', async () => {
    const original = vi.fn(() => Promise.resolve(new Response('{}')));
    vi.stubGlobal('fetch', original);
    const vorher = window.fetch;
    rolleKopfAktivieren();
    window.RPF_API = 'https://api.example.com';
    await window.fetch('/api/geschichten');
    const [url, init] = original.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.example.com/api/geschichten');
    expect(init.credentials).toBe('include');
    expect(new Headers(init.headers).has('X-Rolle')).toBe(true);
    window.fetch = vorher;
    vi.unstubAllGlobals();
  });
});
