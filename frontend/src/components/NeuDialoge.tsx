// Dialoge „Neue Geschichte“ und „Neues Bild“ (nur Admin; docs/03 Nr. 92 und 94).
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bildAnlegen, ladeThemen, type BildTyp, type Thema } from '../api/bilder';
import { geschichteAnlegen } from '../api/geschichten';
import { t, type TextKey } from '../i18n';
import type { Stufe } from '../render';
import { Dialog } from './Rueckfrage';
import { Icon } from './Symbol';

const GENRES = ['geburtstag_feste', 'reisen', 'familie', 'freunde', 'gute_nacht', 'abenteuer', 'alltag'];
const STUFEN: Stufe[] = ['2-3', '4-5', '6-8'];

export function NeueGeschichteDialog({ onSchliessen }: { onSchliessen: () => void }) {
  const navigate = useNavigate();
  const [titel, setTitel] = useState('');
  const [genre, setGenre] = useState('abenteuer');
  const [alter, setAlter] = useState('4–8 Jahre');
  const [stufen, setStufen] = useState<Stufe[]>(['4-5', '6-8']);
  const [fehler, setFehler] = useState('');
  const anlegen = async () => {
    try {
      const g = await geschichteAnlegen({ titel: titel.trim(), genre, alter, stufen });
      navigate(`/editor/${g.id}/seite/1`);
    } catch (e) {
      setFehler(t('neu.fehler').replace('{grund}', (e as Error).message));
    }
  };
  return (
    <Dialog titel={t('neu.geschichteTitel')} onSchliessen={onSchliessen}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void anlegen();
        }}
      >
        <label className="feld">
          {t('editor.titelFeld')}
          <input
            value={titel}
            autoFocus
            maxLength={120}
            onChange={(e) => setTitel(e.target.value)}
            placeholder={t('neu.titelHinweis')}
          />
        </label>
        <label className="feld">
          {t('editor.genre')}
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {t(`genre.${g}` as TextKey)}
              </option>
            ))}
          </select>
        </label>
        <label className="feld">
          {t('editor.alter')}
          <input value={alter} maxLength={80} onChange={(e) => setAlter(e.target.value)} />
        </label>
        <fieldset className="feld feld--gruppe">
          <legend>{t('editor.stufen')}</legend>
          {STUFEN.map((s) => (
            <label key={s} className="feld--zeile">
              <input
                type="checkbox"
                checked={stufen.includes(s)}
                onChange={(e) => setStufen((alt) => (e.target.checked ? [...alt, s] : alt.filter((x) => x !== s)))}
              />
              {t(`stufe.${s}` as TextKey)}
            </label>
          ))}
        </fieldset>
        {fehler && (
          <p className="hinweis-klein" role="alert">
            {fehler}
          </p>
        )}
        <div className="dialog__knoepfe">
          <button type="button" className="knopf" onClick={onSchliessen}>
            <Icon name="schliessen" gross={18} /> {t('dialog.abbrechen')}
          </button>
          <button type="submit" className="knopf knopf--abspielen" disabled={!titel.trim() || !stufen.length}>
            <Icon name="plus" gross={18} /> {t('neu.anlegen')}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export function NeuesBildDialog({ onSchliessen }: { onSchliessen: () => void }) {
  const navigate = useNavigate();
  const [titel, setTitel] = useState('');
  const [typ, setTyp] = useState<BildTyp>('wimmelbild');
  const [thema, setThema] = useState('');
  const [themen, setThemen] = useState<Thema[]>([]);
  const [fehler, setFehler] = useState('');
  useEffect(() => {
    const ctrl = new AbortController();
    ladeThemen(ctrl.signal).then(setThemen, () => {});
    return () => ctrl.abort();
  }, []);
  const anlegen = async () => {
    try {
      const b = await bildAnlegen({ titel: titel.trim(), typ, thema: thema || null });
      navigate(`/bilder/${b.id}/bearbeiten`);
    } catch (e) {
      setFehler(t('neu.fehler').replace('{grund}', (e as Error).message));
    }
  };
  return (
    <Dialog titel={t('bilder.neuTitel')} onSchliessen={onSchliessen}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void anlegen();
        }}
      >
        <label className="feld">
          {t('editor.titelFeld')}
          <input value={titel} autoFocus maxLength={120} onChange={(e) => setTitel(e.target.value)} />
        </label>
        <label className="feld">
          {t('editor.bildArt')}
          <select value={typ} onChange={(e) => setTyp(e.target.value as BildTyp)}>
            <option value="wimmelbild">{t('bilder.typ.wimmelbild')}</option>
            <option value="bigpicture">{t('bilder.typ.bigpicture')}</option>
          </select>
        </label>
        <label className="feld">
          {t('editor.thema')}
          <select value={thema} onChange={(e) => setThema(e.target.value)}>
            <option value="">{t('editor.keinThema')}</option>
            {themen.map((th) => (
              <option key={th.id} value={th.id}>
                {th.eltern_id ? '  · ' : ''}
                {th.icon ? `${th.icon} ` : ''}
                {th.titel}
              </option>
            ))}
          </select>
        </label>
        {fehler && (
          <p className="hinweis-klein" role="alert">
            {fehler}
          </p>
        )}
        <div className="dialog__knoepfe">
          <button type="button" className="knopf" onClick={onSchliessen}>
            <Icon name="schliessen" gross={18} /> {t('dialog.abbrechen')}
          </button>
          <button type="submit" className="knopf knopf--abspielen" disabled={!titel.trim()}>
            <Icon name="plus" gross={18} /> {t('neu.anlegen')}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
