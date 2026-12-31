// Rolle: im Betrieb aus dem Login (Authelia, WP-24), in der Entwicklung aus dem Umschalter (specs/06 §2).
import { createContext, useContext } from 'react';

export type Rolle = 'admin' | 'eltern' | 'benutzer' | 'kind';
export const ROLLEN: Rolle[] = ['admin', 'eltern', 'benutzer', 'kind'];
/** Rangfolge: eine Ansicht darf nur niedriger sein als die echte Rolle */
export const RANG: Record<Rolle, number> = { kind: 0, benutzer: 1, eltern: 2, admin: 3 };
export const ROLLE_SCHLUESSEL = 'rpf.rolle';

export function gespeicherteRolle(): Rolle {
  try {
    const r = localStorage.getItem(ROLLE_SCHLUESSEL);
    return ROLLEN.includes(r as Rolle) ? (r as Rolle) : 'admin';
  } catch {
    return 'admin';
  }
}

/** Wer eigene Inhalte anlegen und bearbeiten darf (nicht der Kindermodus). */
export const darfBearbeiten = (r: Rolle) => r === 'admin' || r === 'eltern' || r === 'benutzer';

export interface RolleWert {
  rolle: Rolle;
  setRolle: (r: Rolle) => void;
  /** angemeldet über Authelia: die Rolle kommt vom Server, kein Umschalter */
  sso: boolean;
  /** die Rolle des Logins (Rückkehr aus dem Kindermodus) */
  echteRolle: Rolle;
  /** wird vom Abgleich mit /api/me aufgerufen */
  anmelden: (rolle: Rolle) => void;
}

export const RolleKontext = createContext<RolleWert>({
  rolle: 'admin',
  setRolle: () => {},
  sso: false,
  echteRolle: 'eltern',
  anmelden: () => {},
});

export const useRolle = () => useContext(RolleKontext);
