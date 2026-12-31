import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRolle } from '../app/rolle';
import { Dialog } from '../components/Rueckfrage';
import { Bunt } from '../components/Bunt';
import { t } from '../i18n';
import { HilfeThema } from './HilfeThema';
import { themaFuerPfad } from './inhalt';

/** (?)-Knopf in der Kopfzeile: Hilfe zu dieser Seite. Im Kindermodus gibt es keinen (docs/03 Nr. 145). */
export function HilfeKnopf() {
  const { rolle } = useRolle();
  const { pathname } = useLocation();
  // geöffnet für genau diesen Pfad: beim Seitenwechsel schließt sich die Hilfe von selbst
  const [offenBei, setOffenBei] = useState<string | null>(null);
  const offen = offenBei === pathname;
  const setOffen = (o: boolean) => setOffenBei(o ? pathname : null);
  if (rolle === 'kind') return null;
  const thema = themaFuerPfad(pathname, rolle);
  return (
    <>
      <button
        type="button"
        className="hilfe-knopf"
        aria-label={t('hilfe.knopf')}
        data-tip={t('hilfe.knopf')}
        aria-haspopup="dialog"
        onClick={() => setOffen(true)}
      >
        <Bunt name="hilfe" gross={36} />
      </button>
      {offen && (
        <Dialog titel={t('hilfe.zurSeite')} onSchliessen={() => setOffen(false)}>
          {thema && <HilfeThema thema={thema} rolle={rolle} onNavigiert={() => setOffen(false)} />}
          <div className="dialog__knoepfe hilfe-fuss">
            <Link to="/hilfe" className="knopf" onClick={() => setOffen(false)}>
              {t('hilfe.schnellstart')}
            </Link>
            <Link to="/hilfe/handbuch" className="knopf knopf--abspielen" onClick={() => setOffen(false)}>
              {t('hilfe.alles')}
            </Link>
          </div>
        </Dialog>
      )}
    </>
  );
}
