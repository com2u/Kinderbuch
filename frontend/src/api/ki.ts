import { adminAnfrage } from './geschichten';

export interface KiStatus {
  cloud_eingerichtet: boolean;
  cloud_adresse: string;
  lokal_an: boolean;
  lokal_adresse: string;
  aufgaben: { aufgabe: string; anbieter: string; modell: string }[];
  tageslimit: number;
  heute_kosten: number;
}

export interface KiAufruf {
  id: number;
  erstellt_am: string;
  rolle: string;
  art: string;
  modell: string;
  status: string;
  kosten: number | null;
  dauer: number | null;
  prompt: string;
  antwort: unknown;
  moderation: Record<string, unknown>;
}

export const ladeKiStatus = () => adminAnfrage<KiStatus>('/api/ki/status', 'GET');
export const ladeKiProtokoll = (anzahl = 50) => adminAnfrage<KiAufruf[]>(`/api/ki/protokoll?anzahl=${anzahl}`, 'GET');
export const kiTesten = (aufgabe = 'operationen') =>
  adminAnfrage<{ antwort: string; modell: string; dauer: number; kosten: number | null }>('/api/ki/test', 'POST', {
    aufgabe,
  });

export interface KiVorschlag {
  erklaerung: string;
  operationen: { op: string; [feld: string]: unknown }[];
  abgelehnt: { operation: unknown; grund: string }[];
  aufruf_id: number;
  kontext: Record<string, unknown>;
}

export const kiOperationen = (anfrage: {
  story_id?: string;
  seite_nr: number;
  seiten_name: string;
  daten: unknown;
  auswahl: string[];
  bild: 'start' | 'ende';
  stufe: string;
  prompt: string;
  personalisierung: Record<string, unknown>;
}) => adminAnfrage<KiVorschlag>('/api/ki/operationen', 'POST', anfrage);

export interface KiKatalogErgebnis {
  ok: boolean;
  objekt_id: string;
  version_id: number;
  variante_url: string | null;
  bericht: {
    fehler?: string[];
    stil?: string[];
    hinweise?: string[];
    abgelehnt?: { fehler?: string[]; stil?: string[] };
  };
  versuche: number;
}

/** KI im Katalog (WP-11): neues Objekt, neue Version, neue Variante oder Kopie. */
export const kiKatalog = (auftrag: {
  art: 'neu' | 'version' | 'variante' | 'kopie';
  beschreibung: string;
  objekt_id?: string;
  name?: string;
  kategorie?: string;
  referenz_svg?: string;
  achse?: string;
  wert?: string;
  geschichte_id?: string;
}) => adminAnfrage<KiKatalogErgebnis>('/api/ki/katalog', 'POST', auftrag);

/** Bild aus Text (Galerie): Beschreibung → Operationen für ein leeres Bild; 3 Credits für Eltern und Benutzer. */
export const KOSTEN_BILD = 3;
export const kiBildVorschlag = (bild_id: string, text: string) =>
  adminAnfrage<KiVorschlag>('/api/ki/bild-vorschlag', 'POST', { bild_id, text });
