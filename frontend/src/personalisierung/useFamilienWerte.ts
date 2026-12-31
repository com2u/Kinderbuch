// Werte für eine Geschichte = Familienprofil (zentral) + Geschichts-Extras (je Geschichte), docs/03 Nr. 98.
import { useCallback, useEffect, useMemo } from 'react';
import type { Werte } from '../api/projekte';
import { aufteilen, useFamilie } from './familie';

const ohneLeere = (w: Werte): Werte =>
  Object.fromEntries(Object.entries(w).filter(([, v]) => v !== undefined && v !== '')) as Werte;

export function useFamilienWerte(projekt: { werte: Werte; setze: (teil: Werte) => void }) {
  const familie = useFamilie();
  const [ausProjektZentral, geschichte] = useMemo(() => aufteilen(projekt.werte), [projekt.werte]);

  // Einmalige Übernahme: Was früher je Geschichte gespeichert war (Name, Aussehen …), wandert ins Familienprofil,
  // sofern das Profil den Wert noch nicht hat. So geht nichts verloren.
  useEffect(() => {
    if (!familie.bereit) return;
    const fehlend = Object.fromEntries(
      Object.entries(ausProjektZentral).filter(([k]) => (familie.werte as Record<string, unknown>)[k] === undefined),
    ) as Werte;
    if (Object.keys(fehlend).length) familie.setze(fehlend);
  }, [familie, ausProjektZentral]);

  const werte = useMemo(
    () => ({ ...ohneLeere(ausProjektZentral), ...ohneLeere(familie.werte), ...ohneLeere(geschichte) }),
    [ausProjektZentral, familie.werte, geschichte],
  );

  const setze = useCallback(
    (teil: Werte) => {
      const [zentral, nurHier] = aufteilen(teil);
      if (Object.keys(zentral).length) familie.setze(zentral);
      if (Object.keys(nurHier).length) projekt.setze(nurHier);
    },
    [familie, projekt],
  );

  return { werte, setze };
}
