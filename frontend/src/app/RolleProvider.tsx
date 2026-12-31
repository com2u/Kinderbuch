import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ladeMe } from '../api/konto';
import { RANG, ROLLE_SCHLUESSEL, RolleKontext, gespeicherteRolle, useRolle, type Rolle } from './rolle';

export function RolleProvider({ children }: { children: ReactNode }) {
  const [rolle, setzen] = useState<Rolle>(gespeicherteRolle);
  const [login, setLogin] = useState<Rolle | null>(null);
  const setRolle = useCallback((r: Rolle) => {
    setzen(r);
    try {
      localStorage.setItem(ROLLE_SCHLUESSEL, r);
    } catch {
      /* ohne Speicher gilt die Rolle nur für diesen Besuch */
    }
  }, []);
  // Angemeldet: Die Rolle bestimmt der Server; nur eine niedrigere Ansicht (Kindermodus, „Ansicht als Eltern“) ist erlaubt
  const anmelden = useCallback((r: Rolle) => {
    setLogin(r);
    setzen((alt) => (RANG[alt] < RANG[r] ? alt : r));
  }, []);
  const wert = useMemo(
    () => ({ rolle, setRolle, sso: login !== null, echteRolle: login ?? ('eltern' as Rolle), anmelden }),
    [rolle, setRolle, login, anmelden],
  );
  return <RolleKontext.Provider value={wert}>{children}</RolleKontext.Provider>;
}

/** Fragt einmal beim Start, wer angemeldet ist (nur in der App, damit Tests ohne Server laufen). */
export function AnmeldungAbgleich() {
  const { anmelden } = useRolle();
  useEffect(() => {
    let weg = false;
    ladeMe().then(
      (me) => {
        if (!weg && me && me.modus === 'header' && typeof me.rolle === 'string') anmelden(me.rolle);
      },
      () => {},
    );
    return () => {
      weg = true;
    };
  }, [anmelden]);
  return null;
}
