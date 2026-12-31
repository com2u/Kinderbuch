import { useCallback, useEffect, useRef, useState } from 'react';
import { useRolle } from '../app/rolle';
import { t } from '../i18n';
import { Dialog } from './Rueckfrage';
import { Icon } from './Symbol';
import { HALTEN_MS, istRichtig, neueAufgabe, type Aufgabe } from './elterntor';

/**
 * Eltern-Tor im Kind-Modus: Schloss 3 Sekunden gedrückt halten, dann eine Rechenaufgabe lösen.
 * Erst danach wechselt die Ansicht zu „Eltern“. Ein Kind erreicht den Dialog nicht durch Antippen.
 */
export function ElternTor({ klasse = '' }: { klasse?: string }) {
  const { setRolle, echteRolle } = useRolle();
  const [fortschritt, setFortschritt] = useState(0);
  const [aufgabe, setAufgabe] = useState<Aufgabe | null>(null);
  const start = useRef<number | null>(null);
  const takt = useRef<number | null>(null);

  const abbrechen = useCallback(() => {
    if (takt.current !== null) clearInterval(takt.current);
    takt.current = null;
    start.current = null;
    setFortschritt(0);
  }, []);

  const beginnen = useCallback(() => {
    if (start.current !== null) return;
    const t0 = performance.now();
    start.current = t0;
    takt.current = window.setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / HALTEN_MS);
      setFortschritt(p);
      if (p >= 1) {
        abbrechen();
        setAufgabe(neueAufgabe());
      }
    }, 50);
  }, [abbrechen]);

  useEffect(() => abbrechen, [abbrechen]);

  return (
    <>
      <button
        type="button"
        className={`elterntor ${klasse}`.trim()}
        data-testid="elterntor"
        aria-label={t('tor.knopf')}
        data-tip={t('tor.knopf')}
        style={{ ['--halten' as string]: `${Math.round(fortschritt * 360)}deg` }}
        onPointerDown={beginnen}
        onPointerUp={abbrechen}
        onPointerCancel={abbrechen}
        onPointerLeave={abbrechen}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && !e.repeat && beginnen()}
        onKeyUp={abbrechen}
        onBlur={abbrechen}
        onContextMenu={(e) => e.preventDefault()}
      >
        <Icon name="schloss" gross={22} />
      </button>
      {aufgabe && (
        <ToreAufgabe
          aufgabe={aufgabe}
          onNeu={() => setAufgabe((a) => neueAufgabe(Math.random, a ?? undefined))}
          onSchliessen={() => setAufgabe(null)}
          onGeloest={() => {
            setAufgabe(null);
            setRolle(echteRolle);
          }}
        />
      )}
    </>
  );
}

function ToreAufgabe({
  aufgabe,
  onNeu,
  onSchliessen,
  onGeloest,
}: {
  aufgabe: Aufgabe;
  onNeu: () => void;
  onSchliessen: () => void;
  onGeloest: () => void;
}) {
  const [eingabe, setEingabe] = useState('');
  const [falsch, setFalsch] = useState(false);
  const feld = useRef<HTMLInputElement>(null);
  useEffect(() => feld.current?.focus(), [aufgabe]);

  const pruefen = () => {
    if (istRichtig(aufgabe, eingabe)) return onGeloest();
    setFalsch(true);
    setEingabe('');
    onNeu();
  };

  return (
    <Dialog titel={t('tor.titel')} onSchliessen={onSchliessen}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          pruefen();
        }}
      >
        <p>{t('tor.frage')}</p>
        <p className="elterntor__aufgabe" data-testid="tor-aufgabe">
          {aufgabe.a} × {aufgabe.b} =
        </p>
        <input
          ref={feld}
          className="elterntor__eingabe"
          data-testid="tor-eingabe"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          maxLength={3}
          value={eingabe}
          aria-label={t('tor.antwort')}
          onChange={(e) => {
            setFalsch(false);
            setEingabe(e.target.value.replace(/\D/g, ''));
          }}
        />
        {falsch && (
          <p role="alert" className="elterntor__falsch">
            {t('tor.falsch')}
          </p>
        )}
        <div className="dialog__knoepfe">
          <button type="button" className="knopf" onClick={onSchliessen}>
            <Icon name="schliessen" gross={18} /> {t('dialog.abbrechen')}
          </button>
          <button type="submit" className="knopf knopf--abspielen" disabled={eingabe === ''}>
            <Icon name="schlossOffen" gross={18} /> {t('tor.oeffnen')}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
