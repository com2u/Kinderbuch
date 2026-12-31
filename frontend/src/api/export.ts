// PDF-Export (WP-13): Auftrag anlegen, Stand abfragen, Datei laden (docs/03 Nr. 155).
import type { Seite, Stufe } from '../render';

export type PdfFormat = 'quer' | 'hoch';

export interface ExportStatus {
  id: string;
  zustand: 'wartet' | 'laeuft' | 'fertig' | 'fehler';
  meldung: string;
  seiten: number;
}

async function antwort<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const p = (await res.json().catch(() => ({}))) as { detail?: string };
    throw new Error(p.detail ?? `HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export const pdfAnlegen = (auftrag: {
  geschichte_id?: string;
  bild_id?: string;
  format: PdfFormat;
  stufe: Stufe;
  beschnitt: boolean;
  personalisierung: Record<string, unknown>;
}) =>
  fetch('/api/export/pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(auftrag),
  }).then(antwort<ExportStatus>);

export const pdfStatus = (id: string) => fetch(`/api/export/${id}`).then(antwort<ExportStatus>);

/** Die fertige Datei laden (mit der Rolle des Kontos) und als Download anbieten. */
export async function pdfHerunterladen(id: string, name: string) {
  const res = await fetch(`/api/export/${id}/datei`);
  if (!res.ok) throw new Error('Die Datei ist nicht mehr da. Bitte erstelle sie neu.');
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Inhalt eines Auftrags für die Druckseite (Worker). */
export interface DruckAuftrag {
  geschichte: { id: string; titel: string; seiten: { nr: number; name: string; daten: Seite }[] };
  format: PdfFormat;
  stufe: Stufe;
  beschnitt: boolean;
  personalisierung: Record<string, unknown>;
}

export const druckAuftrag = (token: string) => fetch(`/api/export/auftrag/${token}`).then(antwort<DruckAuftrag>);
