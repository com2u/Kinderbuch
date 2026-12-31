// Mein Konto und Benutzerverwaltung (WP-24/25, docs/03 Nr. 146).
import { adminAnfrage } from './geschichten';
import type { Rolle } from '../app/rolle';

export type NutzerRolle = 'admin' | 'eltern' | 'benutzer';

export interface Nutzer {
  id: number;
  kennung: string;
  name: string;
  email: string | null;
  rolle: NutzerRolle;
  aktiv: boolean;
  erstellt_am: string;
  letzter_login: string | null;
  credits: number;
}

export interface Me extends Nutzer {
  geltende_rolle: Rolle;
  /** „dev“ = Entwicklung mit Rollen-Umschalter, „header“ = angemeldet über Authelia */
  modus: string;
  konto_url: string;
}

export interface Buchung {
  id: number;
  betrag: number;
  art: string;
  grund: string;
  saldo_danach: number;
  erstellt_am: string;
}

export interface Credits {
  saldo: number;
  buchungen: Buchung[];
}

export const ladeMe = () => adminAnfrage<Me>('/api/me', 'GET');
export const aendereMeinenNamen = (name: string) => adminAnfrage<Me>('/api/me', 'PATCH', { name });
export const ladeMeineCredits = () => adminAnfrage<Credits>('/api/me/credits', 'GET');

export const ladeNutzer = (suche = '') =>
  adminAnfrage<Nutzer[]>(`/api/admin/nutzer${suche ? `?suche=${encodeURIComponent(suche)}` : ''}`, 'GET');
export const legeNutzerAn = (n: { kennung: string; name?: string; email?: string; rolle: NutzerRolle }) =>
  adminAnfrage<Nutzer>('/api/admin/nutzer', 'POST', n);
export const aendereNutzer = (id: number, a: Partial<Pick<Nutzer, 'name' | 'rolle' | 'aktiv'>>) =>
  adminAnfrage<Nutzer>(`/api/admin/nutzer/${id}`, 'PATCH', a);
export const ladeNutzerCredits = (id: number) => adminAnfrage<Credits>(`/api/admin/nutzer/${id}/credits`, 'GET');
export const bucheCredits = (id: number, betrag: number, grund: string) =>
  adminAnfrage<Credits>(`/api/admin/nutzer/${id}/credits`, 'POST', { betrag, grund });
