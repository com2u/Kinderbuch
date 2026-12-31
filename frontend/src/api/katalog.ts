import { gespeicherteRolle } from '../app/rolle';
import { adminAnfrage } from './geschichten';

export type EigenschaftTyp = 'auswahl' | 'farbe' | 'text' | 'janein';

export interface Eigenschaft {
  schluessel: string;
  titel: string;
  typ: EigenschaftTyp;
  werte?: (string | number | boolean)[];
  ziel: 'familie' | 'geschichte';
  feld?: string | null;
  achse?: string | null;
}

export interface KatalogVariante {
  id: number;
  schluessel: Record<string, unknown>;
  breite: number | null;
  hoehe: number | null;
  url: string;
}

export interface KatalogVersion {
  id: number;
  nr: number;
  prompt: string;
  modell: string;
  quelle: string;
  status: 'entwurf' | 'geprueft' | 'abgelehnt';
  pruefbericht: Record<string, { hinweise?: string[]; entfernt?: string[] }>;
  varianten: KatalogVariante[];
}

export interface KatalogObjektKurz {
  id: string;
  name: string;
  kategorie: string;
  status: string;
  /** beim Personalisieren als Wunsch wählbar (docs/03 Nr. 131) */
  wunsch?: boolean;
  wunsch_ein?: string | null;
  /** nur in dieser Geschichte verfügbar (docs/03 Nr. 143); leer = allgemeiner Katalog */
  geschichte_id?: string | null;
}

export interface KatalogObjekt extends KatalogObjektKurz {
  charakterbogen: Record<string, unknown>;
  varianten_achsen: Record<string, unknown[]>;
  eigenschaften: Eigenschaft[];
  versionen: KatalogVersion[];
}

const basis = '/api/katalog';

export interface ObjektEigenschaften {
  objekt: string;
  name: string;
  eigenschaften: Eigenschaft[];
}

/** Eigenschaften aller Katalog-Objekte (ohne Anmeldung; für die Karten beim Personalisieren). */
export async function ladeEigenschaften(signal?: AbortSignal): Promise<ObjektEigenschaften[]> {
  const res = await fetch(`${basis}/eigenschaften`, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) return [];
  const liste: unknown = await res.json();
  return Array.isArray(liste) ? (liste as ObjektEigenschaften[]) : [];
}

export const ladeKatalogListe = (filter: { wunsch?: boolean; geschichte?: string; alle?: boolean } = {}) => {
  const q = new URLSearchParams();
  if (filter.wunsch) q.set('wunsch', 'true');
  if (filter.geschichte) q.set('geschichte', filter.geschichte);
  if (filter.alle) q.set('alle', 'true');
  const text = q.toString();
  return adminAnfrage<KatalogObjektKurz[]>(`${basis}/objekte${text ? `?${text}` : ''}`, 'GET');
};
export const ladeKatalogObjekt = (id: string) =>
  adminAnfrage<KatalogObjekt>(`${basis}/objekte/${encodeURIComponent(id)}`, 'GET');
export const katalogObjektAnlegen = (o: {
  id: string;
  name: string;
  kategorie: string;
  charakterbogen?: Record<string, unknown>;
  geschichte_id?: string;
}) => adminAnfrage<KatalogObjekt>(`${basis}/objekte`, 'POST', o);
export const katalogObjektAendern = (id: string, aenderung: Partial<Omit<KatalogObjekt, 'id' | 'versionen'>>) =>
  adminAnfrage<KatalogObjekt>(`${basis}/objekte/${encodeURIComponent(id)}`, 'PATCH', aenderung);
export const katalogObjektLoeschen = (id: string) =>
  adminAnfrage<void>(`${basis}/objekte/${encodeURIComponent(id)}`, 'DELETE');
export const neueKatalogVersion = (id: string, prompt = '', quelle = 'upload') =>
  adminAnfrage<KatalogVersion>(`${basis}/objekte/${encodeURIComponent(id)}/versionen`, 'POST', { prompt, quelle });
export const versionFreigeben = (vid: number) =>
  adminAnfrage<KatalogVersion>(`${basis}/versionen/${vid}/freigabe`, 'POST');
export const versionAblehnen = (vid: number) =>
  adminAnfrage<KatalogVersion>(`${basis}/versionen/${vid}/ablehnung`, 'POST');

/** SVG hochladen (wird auf dem Server geprüft und gesäubert, specs/03 §5). */
export async function varianteHochladen(vid: number, datei: File, schluessel: Record<string, unknown> = {}) {
  const form = new FormData();
  form.append('datei', datei);
  form.append('schluessel', JSON.stringify(schluessel));
  const res = await fetch(`${basis}/versionen/${vid}/varianten`, {
    method: 'POST',
    body: form,
    headers: { 'X-Rolle': gespeicherteRolle() },
  });
  const body = (await res.json().catch(() => ({}))) as { detail?: string; title?: string };
  if (!res.ok) throw new Error(body.detail || body.title || `HTTP ${res.status}`);
  return body as unknown as KatalogVariante;
}
