// Hintergrundmusik (WP-16): Liste für alle, Upload/Ändern/Löschen nur Admin.
import { gespeicherteRolle } from '../app/rolle';
import { adminAnfrage } from './geschichten';

export interface Musik {
  id: number;
  titel: string;
  lizenz: string;
  quelle: string;
  urheber: string;
  url: string;
}

export async function ladeMusik(signal?: AbortSignal): Promise<Musik[]> {
  const res = await fetch('/api/musik', { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const liste: unknown = await res.json();
  return Array.isArray(liste) ? (liste as Musik[]) : [];
}

export async function musikHochladen(
  datei: File,
  felder: { titel: string; lizenz: string; quelle: string; urheber: string },
) {
  const form = new FormData();
  form.append('datei', datei);
  for (const [k, v] of Object.entries(felder)) form.append(k, v);
  const res = await fetch('/api/musik', { method: 'POST', body: form, headers: { 'X-Rolle': gespeicherteRolle() } });
  const body = (await res.json().catch(() => ({}))) as { detail?: string; title?: string };
  if (!res.ok) throw new Error(body.detail || body.title || `HTTP ${res.status}`);
  return body as unknown as Musik;
}

export const musikAendern = (id: number, aenderung: Partial<Omit<Musik, 'id' | 'url'>>) =>
  adminAnfrage<Musik>(`/api/musik/${id}`, 'PATCH', aenderung);

export const musikLoeschen = (id: number) => adminAnfrage<void>(`/api/musik/${id}`, 'DELETE');
