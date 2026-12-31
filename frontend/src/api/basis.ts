// Adresse der API: leer = gleiche Adresse (Entwicklung, Worker-Druckseite); sonst aus /config.js (Betrieb: Webseite und
// Backend liegen auf verschiedenen Adressen, siehe docs/05_Betrieb_Anmeldung.md).
declare global {
  interface Window {
    RPF_API?: string;
  }
}

export const apiBasis = (): string => (typeof window === 'undefined' ? '' : (window.RPF_API ?? '')).replace(/\/+$/, '');

/** Aus „/api/…“ die volle Adresse machen; alles andere bleibt unverändert. */
export const apiUrl = (pfad: string): string => (pfad.startsWith('/api/') ? apiBasis() + pfad : pfad);
