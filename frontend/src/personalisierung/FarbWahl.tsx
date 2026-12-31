// Farbauswahl (docs/03 Nr. 133): klar verschiedene Farbpunkte und „Eigene Farbe“ mit Farbdialog
// (Farbton, Kräftigkeit, Helligkeit). Ohne Technik: keine Farbcodes in der Oberfläche.
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Dialog } from '../components/Rueckfrage';
import { Icon } from '../components/Symbol';
import { t } from '../i18n';
import { farbName, hexZuHsl, hslZuHex, type Palette } from './farben';

export function FarbWahl({
  label,
  wert,
  palette,
  onWahl,
  zeigeLabel = true,
}: {
  label: string;
  wert: string;
  palette: Palette;
  onWahl: (farbe: string) => void;
  zeigeLabel?: boolean;
}) {
  const [dialog, setDialog] = useState(false);
  const eigene = !palette.some(([f]) => f.toLowerCase() === wert?.toLowerCase());
  return (
    <div className="wahl__gruppe">
      {zeigeLabel && <span className="wahl__label">{label}</span>}
      <div className="wahl wahl--farben" role="group" aria-label={label}>
        {palette.map(([f, name]) => (
          <button
            key={f}
            type="button"
            className="wahl__knopf wahl__knopf--farbe"
            aria-pressed={wert?.toLowerCase() === f.toLowerCase()}
            aria-label={name}
            data-tip={name}
            onClick={() => onWahl(f)}
          >
            <span className="punkt" style={{ background: f }} />
          </button>
        ))}
        {eigene && wert && (
          <button
            type="button"
            className="wahl__knopf wahl__knopf--farbe"
            aria-pressed
            aria-label={`${t('pers.farbeEigene')}: ${farbName(wert, palette)}`}
            data-tip={t('pers.farbeEigene')}
            onClick={() => setDialog(true)}
          >
            <span className="punkt" style={{ background: wert }} />
          </button>
        )}
        <button
          type="button"
          className="wahl__knopf wahl__knopf--farbe wahl__knopf--eigene"
          aria-label={t('pers.farbeEigeneTip')}
          data-tip={t('pers.farbeEigeneTip')}
          onClick={() => setDialog(true)}
        >
          <span className="punkt punkt--regenbogen">
            <Icon name="plus" gross={16} />
          </span>
        </button>
      </div>
      {dialog &&
        createPortal(
          <FarbDialog
            titel={`${t('pers.farbeDialog')}: ${label}`}
            start={wert || palette[0][0]}
            onFertig={(f) => {
              setDialog(false);
              if (f) onWahl(f);
            }}
          />,
          document.body,
        )}
    </div>
  );
}

function FarbDialog({ titel, start, onFertig }: { titel: string; start: string; onFertig: (f?: string) => void }) {
  const [hsl, setHsl] = useState(() => hexZuHsl(start));
  const [h, s, l] = hsl;
  const farbe = hslZuHex(h, s, l);
  const regler = (
    name: string,
    wert: number,
    max: number,
    hintergrund: string,
    setzen: (v: number) => void,
    min = 0,
  ) => (
    <label className="farbdialog__regler">
      <span>{name}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={wert}
        aria-label={name}
        style={{ background: hintergrund }}
        onChange={(e) => setzen(Number(e.target.value))}
      />
    </label>
  );
  return (
    <Dialog titel={titel} onSchliessen={() => onFertig()}>
      <div className="farbdialog">
        <span className="farbdialog__vorschau" style={{ background: farbe }} aria-hidden="true" />
        <div className="farbdialog__regler-liste">
          {regler(t('pers.farbeTon'), h, 359, 'linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)', (v) =>
            setHsl([v, s, l]),
          )}
          {regler(
            t('pers.farbeKraeftig'),
            s,
            100,
            `linear-gradient(90deg,${hslZuHex(h, 0, l)},${hslZuHex(h, 100, l)})`,
            (v) => setHsl([h, v, l]),
          )}
          {regler(
            t('pers.farbeHell'),
            l,
            92,
            `linear-gradient(90deg,${hslZuHex(h, s, 8)},${hslZuHex(h, s, 50)},${hslZuHex(h, s, 92)})`,
            (v) => setHsl([h, s, v]),
            8,
          )}
          <label className="farbdialog__feld">
            <span>{t('pers.farbeFeld')}</span>
            <input type="color" value={farbe} onChange={(e) => setHsl(hexZuHsl(e.target.value))} />
          </label>
        </div>
      </div>
      <div className="dialog__knoepfe">
        <button type="button" className="knopf" onClick={() => onFertig()}>
          {t('dialog.abbrechen')}
        </button>
        <button type="button" className="knopf knopf--abspielen" onClick={() => onFertig(farbe)}>
          {t('pers.farbeUebernehmen')}
        </button>
      </div>
    </Dialog>
  );
}
