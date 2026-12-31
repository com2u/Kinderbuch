import { gespeicherteRolle } from '../app/rolle';
import type { Seite, Stufe } from '../render';

export interface Kachel {
  id: string;
  titel: string;
  genre: string;
  alter: string;
  stufen: Stufe[];
  modi: string[];
  seitenzahl: number;
  titelseite: Seite;
  eigen?: boolean;
  bearbeitbar?: boolean;
}

export interface Reihe {
  genre: string;
  titel: string;
  geschichten: Kachel[];
}

export interface GeschichteSeite {
  nr: number;
  name: string;
  status: string;
  daten: Seite;
}

export interface Geschichte {
  id: string;
  titel: string;
  genre: string;
  version: number;
  steckbrief: { stufen?: Stufe[]; modi?: string[]; alter?: string; [feld: string]: unknown };
  seiten: GeschichteSeite[];
  bearbeitbar?: boolean;
}

export class NichtGefunden extends Error {}

async function holen<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (res.status === 404) throw new NichtGefunden(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

export const ladeUebersicht = (signal?: AbortSignal) =>
  holen<{ reihen: Reihe[] }>('/api/geschichten', signal).then((d) => d.reihen);

export const ladeGeschichte = (id: string, signal?: AbortSignal) =>
  holen<Geschichte>(`/api/geschichten/${encodeURIComponent(id)}`, signal);

async function admin<T>(url: string, method: string, body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Rolle': gespeicherteRolle() },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    const b = (await res.json().catch(() => ({}))) as { detail?: string; title?: string };
    throw new Error(b.detail || b.title || `HTTP ${res.status}`);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export { admin as adminAnfrage };

/** Seite in den offenen Entwurf speichern (Admin-Editor); optional mit neuem Seitennamen. */
export const speichereSeite = (id: string, nr: number, daten: Seite, name?: string) =>
  admin<{ version: number; seite: number }>(`/api/geschichten/${encodeURIComponent(id)}/seiten/${nr}`, 'PUT', {
    daten,
    ...(name ? { name } : {}),
  });

/** Neue leere Seite (oder Kopie von `kopieVon`) hinter Seite `nach` einfügen; liefert die neue Seitennummer. */
export const seiteEinfuegen = (id: string, nach: number, kopieVon?: number) =>
  admin<{ version: number; seite: number }>(`/api/geschichten/${encodeURIComponent(id)}/seiten`, 'POST', {
    nach,
    ...(kopieVon ? { kopie_von: kopieVon } : {}),
  });

export const seiteLoeschen = (id: string, nr: number) =>
  admin<void>(`/api/geschichten/${encodeURIComponent(id)}/seiten/${nr}`, 'DELETE');

export const seitenOrdnen = (id: string, seiten: number[]) =>
  admin<void>(`/api/geschichten/${encodeURIComponent(id)}/reihenfolge`, 'PUT', { seiten });

export interface GeschichteNeu {
  titel: string;
  genre: string;
  alter?: string;
  stufen?: Stufe[];
  /** WP-16: Musik der Geschichte (null = keine) und Vorgabe fürs Vorlesen */
  musik?: number | null;
  vorlesen?: 'auto' | 'knopf' | 'aus';
  /** Stimmen: Erzähler und Sprechblasen (docs/03 Nr. 137) */
  stimme?: string;
  stimme_blase?: string;
}

export const geschichteAnlegen = (neu: GeschichteNeu) => admin<Geschichte>('/api/geschichten', 'POST', neu);

export const geschichteAendern = (id: string, aenderung: Partial<GeschichteNeu>) =>
  admin<Geschichte>(`/api/geschichten/${encodeURIComponent(id)}`, 'PATCH', aenderung);

/** WP-12: Text → Seitenvorschlag (5 Credits für Eltern und Benutzer) und bestätigter Vorschlag → Geschichte. */
export interface SeitenVorschlag {
  name: string;
  szene: string;
  hintergrund: string | null;
  texte: Partial<Record<Stufe, string>>;
}
export interface StoryVorschlag {
  titel: string;
  seiten: SeitenVorschlag[];
  hinweise: string[];
  aufruf_id: number;
}
export const KOSTEN_STORY = 5;

export const storyVorschlag = (text: string, stufen: Stufe[], personalisierung: Record<string, unknown>) =>
  admin<StoryVorschlag>('/api/ki/story-vorschlag', 'POST', { text, stufen, personalisierung });

export const geschichteAusVorschlag = (v: {
  titel: string;
  genre: string;
  alter?: string;
  stufen: Stufe[];
  seiten: SeitenVorschlag[];
}) => admin<Geschichte>('/api/geschichten/aus-vorschlag', 'POST', v);

/** Geschichte löschen (sie verschwindet aus Übersicht und Player und wird archiviert). */
export const geschichteLoeschen = (id: string) => admin<void>(`/api/geschichten/${encodeURIComponent(id)}`, 'DELETE');
