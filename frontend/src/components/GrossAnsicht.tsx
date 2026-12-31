// Bild antippen → groß als Dialog (Katalog: Vorschau, Versionen, KI-Ergebnisse; docs/03 Nr. 127).
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { t } from '../i18n';
import { Dialog } from './Rueckfrage';
import { Icon } from './Symbol';

export function GrossAnsicht({
  src,
  titel,
  className = '',
  unter,
}: {
  src: string;
  titel: string;
  className?: string;
  /** optionaler Text unter dem großen Bild */
  unter?: string;
}) {
  const [offen, setOffen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`gross-ansicht ${className}`.trim()}
        aria-label={`${titel} – ${t('ansicht.vergroessern')}`}
        data-tip={t('ansicht.vergroessern')}
        onClick={() => setOffen(true)}
      >
        <img src={src} alt="" draggable={false} />
        <span className="gross-ansicht__lupe" aria-hidden="true">
          <Icon name="lupe" gross={18} />
        </span>
      </button>
      {offen &&
        createPortal(
          <Dialog titel={titel} onSchliessen={() => setOffen(false)}>
            <div className="gross-ansicht__dialog">
              <img src={src} alt={titel} />
            </div>
            {unter && <p className="hinweis-klein">{unter}</p>}
          </Dialog>,
          document.body,
        )}
    </>
  );
}
