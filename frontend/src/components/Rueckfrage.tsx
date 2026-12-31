import { useEffect, useRef } from 'react';
import { Icon } from './Symbol';
import { t } from '../i18n';

/** Rückfrage vor endgültigen Aktionen (z. B. Seite löschen). */
export function Rueckfrage({
  frage,
  ja,
  onJa,
  onNein,
}: {
  frage: string;
  ja: string;
  onJa: () => void;
  onNein: () => void;
}) {
  const nein = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    nein.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onNein();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onNein]);
  return (
    <div className="dialog-hintergrund" onPointerDown={(e) => e.target === e.currentTarget && onNein()}>
      <div className="dialog" role="alertdialog" aria-modal="true" aria-label={frage}>
        <p>{frage}</p>
        <div className="dialog__knoepfe">
          <button ref={nein} type="button" className="knopf" onClick={onNein}>
            <Icon name="schliessen" gross={18} /> {t('dialog.abbrechen')}
          </button>
          <button type="button" className="knopf knopf--gefahr" onClick={onJa}>
            {ja}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Einfacher Dialog mit Inhalt (Formulare). */
export function Dialog({
  titel,
  children,
  onSchliessen,
}: {
  titel: string;
  children: React.ReactNode;
  onSchliessen: () => void;
}) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onSchliessen();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onSchliessen]);
  return (
    <div className="dialog-hintergrund" onPointerDown={(e) => e.target === e.currentTarget && onSchliessen()}>
      <div className="dialog dialog--gross" role="dialog" aria-modal="true" aria-label={titel}>
        <div className="dialog__kopf">
          <h2>{titel}</h2>
          <button
            type="button"
            className="knopf knopf--klein"
            onClick={onSchliessen}
            aria-label={t('dialog.abbrechen')}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
