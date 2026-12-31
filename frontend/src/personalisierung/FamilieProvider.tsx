import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { familieMein, familieMeinAendern } from '../api/familie';
import { useRolle } from '../app/rolle';
import type { Werte } from '../api/projekte';
import { FamilieKontext } from './familie';

const SCHLUESSEL = 'rpf.familie'; // alter Zugangsschlüssel (vor den Konten); wird einmal übernommen
const SPEICHERN_NACH_MS = 500;

const gemerkt = () => {
  try {
    return localStorage.getItem(SCHLUESSEL);
  } catch {
    return null;
  }
};

/** Lädt bzw. legt das Familienprofil an und speichert Änderungen kurz danach. */
export function FamilieProvider({ children }: { children: ReactNode }) {
  const [werte, setWerte] = useState<Werte>({});
  const [bereit, setBereit] = useState(false);
  const { rolle } = useRolle();
  const bereitFuer = useRef<string | null>(null);
  const offen = useRef<Werte>({});
  const timer = useRef<number | undefined>(undefined);

  const speichern = useCallback(() => {
    const teil = offen.current;
    if (!bereitFuer.current || !Object.keys(teil).length) return;
    offen.current = {};
    familieMeinAendern(teil).catch(() => {
      offen.current = { ...teil, ...offen.current };
    });
  }, []);

  useEffect(() => {
    let aktiv = true;
    // Das Profil gehört zum Konto; beim Wechsel der Rolle (Entwicklung) wird das passende geladen
    familieMein(gemerkt())
      .then((f) => {
        if (!aktiv) return;
        bereitFuer.current = rolle;
        try {
          localStorage.removeItem(SCHLUESSEL); // übernommen: der Schlüssel wird nicht mehr gebraucht
        } catch {
          /* egal */
        }
        setWerte((alt) => ({ ...f.personalisierung, ...alt }));
        setBereit(true);
        speichern(); // vor dem Laden gemachte Änderungen nachreichen
      })
      .catch(() => aktiv && setBereit(true));
    return () => {
      aktiv = false;
      window.clearTimeout(timer.current);
      speichern();
      bereitFuer.current = null;
      setWerte({});
    };
  }, [speichern, rolle]);

  const setze = useCallback(
    (teil: Werte) => {
      setWerte((alt) => {
        const neu = { ...alt, ...teil };
        // Aussehen und Fell je Rolle bzw. Tierart zusammenführen (wie der Server)
        if (teil.figuren) neu.figuren = { ...alt.figuren, ...teil.figuren };
        if (teil.fell) neu.fell = { ...alt.fell, ...teil.fell };
        return neu;
      });
      offen.current = {
        ...offen.current,
        ...teil,
        ...(teil.figuren ? { figuren: { ...offen.current.figuren, ...teil.figuren } } : {}),
        ...(teil.fell ? { fell: { ...offen.current.fell, ...teil.fell } } : {}),
      };
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(speichern, SPEICHERN_NACH_MS);
    },
    [speichern],
  );

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      speichern();
    },
    [speichern],
  );

  return <FamilieKontext.Provider value={{ werte, bereit, setze }}>{children}</FamilieKontext.Provider>;
}
