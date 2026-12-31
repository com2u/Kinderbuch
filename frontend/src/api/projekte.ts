import type { Personalisierung } from '../render';

export type Werte = Partial<Personalisierung>;

export interface Projekt {
  zugang: string;
  story_id: string;
  version: number;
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

export const projektAnlegen = (storyId: string, personalisierung: Werte = {}) =>
  senden<Projekt>('/api/projekte', { method: 'POST', body: JSON.stringify({ story_id: storyId, personalisierung }) });

export const projektLesen = (zugang: string) =>
  senden<Projekt>(`/api/projekte/${encodeURIComponent(zugang)}`, { method: 'GET' });

export const projektAendern = (zugang: string, personalisierung: Werte) =>
  senden<Projekt>(`/api/projekte/${encodeURIComponent(zugang)}`, {
    method: 'PATCH',
    body: JSON.stringify({ personalisierung }),
  });
