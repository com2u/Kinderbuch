// „Als PDF speichern“ (WP-13, docs/03 Nr. 155): Format, Text, Beschnitt wählen → der Server macht das Buch → Download.
import { useEffect, useRef, useState } from 'react';
import { pdfAnlegen, pdfHerunterladen, pdfStatus, type PdfFormat } from '../api/export';
import { t, type TextKey } from '../i18n';
import type { Personalisierung, Stufe } from '../render';
import { Bunt } from './Bunt';
import { Dialog } from './Rueckfrage';
import { Icon } from './Symbol';
import { StufenWahl } from './StufenWahl';
import { Schritte, Zeichenstube } from './Zeichenstube';

type Phase = 'wahl' | 'laeuft' | 'fertig';

const Blatt = ({ format }: { format: PdfFormat }) => (
  <svg viewBox="0 0 80 60" className="pdf-format__bild" aria-hidden="true">
    {format === 'quer' ? (
      <>
        <rect x="6" y="8" width="68" height="44" rx="3" fill="#fff" stroke="#9d968d" strokeWidth="2" />
        <circle cx="52" cy="22" r="7" fill="#ffc300" />
        <path d="M6 44q16-14 30-4t38-6v18H6z" fill="#8fd18f" />
        <rect x="12" y="14" width="26" height="10" rx="3" fill="#fff" stroke="#2e86de" strokeWidth="1.5" />
      </>
    ) : (
      <>
        <rect x="20" y="3" width="40" height="54" rx="3" fill="#fff" stroke="#9d968d" strokeWidth="2" />
        <circle cx="46" cy="14" r="4" fill="#ffc300" />
        <path d="M20 28q10-10 18-3t22-2v-4H20z" fill="#8fd18f" />
        <path d="M26 36h28M26 42h28M26 48h18" stroke="#2e86de" strokeWidth="2" strokeLinecap="round" />
      </>
    )}
  </svg>
);

export function PdfDialog({
  geschichteId,
  bildId,
  stufen = [],
  P,
  onSchliessen,
}: {
  /** Entweder eine Geschichte (Buch) oder ein Bild aus der Galerie (eine Seite im Querformat). */
  geschichteId?: string;
  bildId?: string;
  stufen?: Stufe[];
  P: Personalisierung;
  onSchliessen: () => void;
}) {
  const istBild = Boolean(bildId);
  const [format, setFormat] = useState<PdfFormat>('quer');
  const [stufe, setStufe] = useState<Stufe>(stufen.includes(P.stufe) ? P.stufe : (stufen[0] ?? P.stufe));
  const [beschnitt, setBeschnitt] = useState(false);
  const [phase, setPhase] = useState<Phase>('wahl');
  const [id, setId] = useState('');
  const [fehler, setFehler] = useState('');
  const aktiv = useRef(true);

  useEffect(() => {
    aktiv.current = true; // der React-Entwicklungsmodus startet Effekte zweimal
    return () => void (aktiv.current = false);
  }, []);

  const start = async () => {
    setFehler('');
    setPhase('laeuft');
    try {
      const a = await pdfAnlegen({
        geschichte_id: geschichteId,
        bild_id: bildId,
        format: istBild ? 'quer' : format,
        stufe,
        beschnitt,
        personalisierung: P as unknown as Record<string, unknown>,
      });
      setId(a.id);
      for (let i = 0; i < 90 && aktiv.current; i++) {
        await new Promise((r) => setTimeout(r, 2000));
        const s = await pdfStatus(a.id);
        if (s.zustand === 'fertig') {
          if (aktiv.current) setPhase('fertig');
          return;
        }
        if (s.zustand === 'fehler') throw new Error(s.meldung || t('pdf.fehler'));
      }
      throw new Error(t('pdf.fehler'));
    } catch (e) {
      if (!aktiv.current) return;
      setFehler((e as Error).message);
      setPhase('wahl');
    }
  };

  const laden = () =>
    pdfHerunterladen(id, istBild ? 'Bild.pdf' : 'Geschichte.pdf').catch((e: Error) => {
      setFehler(e.message);
      setPhase('wahl');
    });

  return (
    <Dialog titel={t(istBild ? 'pdf.titel.bild' : 'pdf.titel')} onSchliessen={onSchliessen}>
      <Schritte aktuell={phase === 'wahl' ? 0 : phase === 'laeuft' ? 1 : 2} />
      {fehler && (
        <p className="hinweis-klein" role="alert">
          {fehler}
        </p>
      )}
      {phase === 'wahl' && (
        <div>
          {!istBild && (
            <fieldset className="feld feld--gruppe">
              <legend>{t('pdf.format')}</legend>
              <div className="pdf-format">
                {(['quer', 'hoch'] as PdfFormat[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className="pdf-format__karte"
                    aria-pressed={format === f}
                    onClick={() => setFormat(f)}
                  >
                    <Blatt format={f} />
                    <strong>{t(`pdf.${f}` as TextKey)}</strong>
                    <small>{t(`pdf.${f}.text` as TextKey)}</small>
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {!istBild && stufen.length > 1 && <StufenWahl stufen={stufen} wert={stufe} onWahl={setStufe} gross={44} />}
          <label className="feld--zeile">
            <input type="checkbox" checked={beschnitt} onChange={(e) => setBeschnitt(e.target.checked)} />
            {t('pdf.beschnitt')}
          </label>
          <div className="dialog__knoepfe">
            <button type="button" className="pdf-aktion pdf-aktion--nein" onClick={onSchliessen}>
              <Bunt name="abbrechen" gross={30} /> {t('dialog.abbrechen')}
            </button>
            <button type="button" className="pdf-aktion pdf-aktion--ja" onClick={() => void start()}>
              <span className="pdf-aktion__bild">
                <Bunt name="pdf" gross={34} />
              </span>
              {t('pdf.start')}
            </button>
          </div>
        </div>
      )}
      {phase === 'laeuft' && (
        <Zeichenstube art="schreiben">{t(istBild ? 'pdf.laeuft.bild' : 'pdf.laeuft')}</Zeichenstube>
      )}
      {phase === 'fertig' && (
        <div className="pdf-fertig">
          <p>
            <Icon name="haken" gross={22} /> {t(istBild ? 'pdf.fertig.bild' : 'pdf.fertig')}
          </p>
          <div className="dialog__knoepfe">
            <button type="button" className="pdf-aktion pdf-aktion--nein" onClick={() => setPhase('wahl')}>
              <Icon name="nochmal" gross={22} /> {t('pdf.nochmal')}
            </button>
            <button type="button" className="pdf-aktion pdf-aktion--ja" onClick={() => void laden()}>
              <span className="pdf-aktion__bild">
                <Bunt name="pdf" gross={34} />
              </span>
              {t('pdf.laden')}
            </button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
