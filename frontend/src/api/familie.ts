import type { Werte } from './projekte';

export interface FamilieDaten {
  zugang: string;
  personalisierung: Werte;
}

async function senden<T>(url: string, init: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...init.headers },
  });
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  return (await res.json()) as T;
}

export const familieAnlegen = (personalisierung: Werte = {}) =>
  senden<FamilieDaten>('/api/familie', { method: 'POST', body: JSON.stringify({ personalisierung }) });
export const familieLesen = (zugang: string) =>
  senden<FamilieDaten>(`/api/familie/${encodeURIComponent(zugang)}`, { method: 'GET' });
export const familieAendern = (zugang: string, personalisierung: Werte) =>
  senden<FamilieDaten>(`/api/familie/${encodeURIComponent(zugang)}`, {
    method: 'PATCH',
    body: JSON.stringify({ personalisierung }),
  });

/** Das Profil des angemeldeten Kontos (docs/03 Nr. 151); `uebernehmen`: alter Zugangsschlüssel aus dem Browser. */
export const familieMein = (uebernehmen?: string | null) =>
  senden<FamilieDaten>(`/api/familie/mein${uebernehmen ? `?uebernehmen=${encodeURIComponent(uebernehmen)}` : ''}`, {
    method: 'GET',
  });
export const familieMeinAendern = (personalisierung: Werte) =>
  senden<FamilieDaten>('/api/familie/mein', { method: 'PATCH', body: JSON.stringify({ personalisierung }) });
