// In der Entwicklung bestimmt der Umschalter die Rolle (Header X-Rolle). Damit jede Anfrage dieselbe Rolle meldet,
// ergänzt dieser Aufsatz den Header bei allen /api-Aufrufen. Im Betrieb (Authelia) ignoriert der Server ihn,
// außer zum Herabstufen auf „Kind“.
import { gespeicherteRolle } from '../app/rolle';
import { apiBasis } from './basis';

let aktiv = false;

export function rolleKopfAktivieren() {
  if (aktiv || typeof window === 'undefined') return;
  aktiv = true;
  const original = window.fetch.bind(window);
  window.fetch = (eingabe: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof eingabe === 'string' ? eingabe : eingabe instanceof URL ? eingabe.pathname : eingabe.url;
    if (!url.startsWith('/api/')) return original(eingabe, init);
    const kopf = new Headers(init?.headers ?? (eingabe instanceof Request ? eingabe.headers : undefined));
    if (!kopf.has('X-Rolle')) kopf.set('X-Rolle', gespeicherteRolle());
    // Liegt die API auf einer anderen Adresse, geht die Anfrage dorthin und trägt das Login-Cookie mit (Authelia)
    const basis = apiBasis();
    if (basis && typeof eingabe === 'string')
      return original(basis + eingabe, { ...init, headers: kopf, credentials: 'include' });
    return original(eingabe, { ...init, headers: kopf });
  };
}
