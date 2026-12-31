// „Bild aus Text“ (Galerie, docs/03 Nr. 157): beschreiben → die KI stellt das Bild aus Katalog-Grafiken zusammen.
// Das Bild wird zuerst leer angelegt, der Vorschlag darauf angewendet und gespeichert; bei Fehlern wird es wieder entfernt.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bildAendern, bildAnlegen, bildLoeschen, type Bild } from '../api/bilder';
import { KOSTEN_BILD, kiBildVorschlag } from '../api/ki';
import { kiAnwenden } from '../editor/kiOperationen';
import { t } from '../i18n';
import { Bunt } from './Bunt';
import { Dialog } from './Rueckfrage';
import { Preis, Zeichenstube } from './Zeichenstube';

type BildTyp = Bild['typ'];

export function BildAusTextDialog({ onSchliessen }: { onSchliessen: () => void }) {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [typ, setTyp] = useState<BildTyp>('wimmelbild');
  const [laeuft, setLaeuft] = useState(false);
  const [fehler, setFehler] = useState('');

  const los = async () => {
    setFehler('');
    setLaeuft(true);
    const titel = text.trim().replace(/\s+/g, ' ').slice(0, 60);
    let angelegt: Bild | null = null;
    try {
      angelegt = await bildAnlegen({ titel, typ });
      const v = await kiBildVorschlag(angelegt.id, text.trim());
      const { seite } = kiAnwenden(angelegt.daten, v.operationen, 'start', '4-5');
      await bildAendern(angelegt.id, { daten: seite });
      navigate(`/bilder/${angelegt.id}`);
    } catch (e) {
      if (angelegt) await bildLoeschen(angelegt.id).catch(() => {});
      setFehler((e as Error).message);
      setLaeuft(false);
    }
  };

  return (
    <Dialog titel={t('bildtext.titel')} onSchliessen={onSchliessen}>
      {fehler && (
        <p className="hinweis-klein" role="alert">
          {fehler}
        </p>
      )}
      {laeuft ? (
        <Zeichenstube art="zeichnen">{t('bildtext.laeuft')}</Zeichenstube>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void los();
          }}
        >
          <label className="feld">
            {t('bildtext.label')}
            <textarea
              rows={5}
              maxLength={1000}
              value={text}
              autoFocus
              onChange={(e) => setText(e.target.value)}
              placeholder={t('bildtext.hinweis')}
            />
          </label>
          <p className="hinweis-klein">{t('bildtext.namen')}</p>
          <fieldset className="feld feld--gruppe">
            <legend>{t('editor.bildArt')}</legend>
            <div className="pdf-format">
              {(['wimmelbild', 'bigpicture'] as BildTyp[]).map((w) => (
                <button
                  key={w}
                  type="button"
                  className="pdf-format__karte"
                  aria-pressed={typ === w}
                  onClick={() => setTyp(w)}
                >
                  <Bunt name="bilder" gross={44} />
                  <strong>{t(`bilder.typ.${w}`)}</strong>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="dialog__knoepfe">
            <button type="button" className="pdf-aktion pdf-aktion--nein" onClick={onSchliessen}>
              <Bunt name="abbrechen" gross={30} /> {t('dialog.abbrechen')}
            </button>
            <button type="submit" className="pdf-aktion pdf-aktion--ja" disabled={text.trim().length < 5}>
              <span className="pdf-aktion__bild">
                <Bunt name="bildAusText" gross={34} />
              </span>
              {t('bildtext.start')} <Preis n={KOSTEN_BILD} />
            </button>
          </div>
        </form>
      )}
    </Dialog>
  );
}
