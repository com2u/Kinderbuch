import type { Seite } from '../render';
import { adminAnfrage } from './geschichten';

export type BildTyp = 'wimmelbild' | 'bigpicture';

export interface Bild {
  id: string;
  titel: string;
  typ: BildTyp;
  thema: string | null;
  thema_titel: string | null;
  daten: Seite;
  /** Suchaufgaben („Finde 5 Schmetterlinge“); leer bei Bildern ohne Spiel */
  interaktionen?: Suchaufgabe[];
  /** darf das fragende Konto es ändern? (fehlt in alten Antworten) */
  bearbeitbar?: boolean;
  eigen?: boolean;
}

export interface Suchaufgabe {
  typ: 'suchen';
  objekt: string;
  anzahl: number;
}

export interface Thema {
  id: string;
  titel: string;
  icon: string | null;
  eltern_id: string | null;
}

async function lesen<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  return (await res.json()) as T;
}

export const ladeBilder = (signal?: AbortSignal) => lesen<Bild[]>('/api/bilder', signal);
export const ladeBild = (id: string, signal?: AbortSignal) =>
  lesen<Bild>(`/api/bilder/${encodeURIComponent(id)}`, signal);
export const ladeThemen = (signal?: AbortSignal) => lesen<Thema[]>('/api/bilder/themen', signal);

export const bildAnlegen = (neu: { titel: string; typ: BildTyp; thema?: string | null }) =>
  adminAnfrage<Bild>('/api/bilder', 'POST', neu);

export const bildAendern = (id: string, aenderung: Partial<Pick<Bild, 'titel' | 'typ' | 'thema' | 'daten'>>) =>
  adminAnfrage<Bild>(`/api/bilder/${encodeURIComponent(id)}`, 'PATCH', aenderung);

export const bildLoeschen = (id: string) => adminAnfrage<void>(`/api/bilder/${encodeURIComponent(id)}`, 'DELETE');
