// „Neue Geschichte aus Text“ (WP-12, docs/03 Nr. 152): Text einfügen → Vorschlag mit Seiten, Szenen und Hintergründen
// ansehen und ändern → Geschichte anlegen. Namen aus „Unsere Familie“ gehen nie an die KI, sondern als Platzhalter.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  geschichteAusVorschlag,
  KOSTEN_STORY,
  storyVorschlag,
  type SeitenVorschlag,
  type StoryVorschlag,
} from '../api/geschichten';
import { t, type TextKey } from '../i18n';
import { useFamilie } from '../personalisierung/familie';
import { DEFAULT_P, type Stufe } from '../render';
import { ObjektVorschau } from './ObjektVorschau';
import { Dialog } from './Rueckfrage';
import { Icon } from './Symbol';
import { Preis, Schritte, Zeichenstube } from './Zeichenstube';

const GENRES = ['geburtstag_feste', 'reisen', 'familie', 'freunde', 'gute_nacht', 'abenteuer', 'alltag'];
const STUFEN: Stufe[] = ['2-3', '4-5', '6-8'];
const MAX_TEXT = 4000;

export function StoryAusTextDialog({ onSchliessen }: { onSchliessen: () => void }) {
  const navigate = useNavigate();
  const familie = useFamilie();
  const [text, setText] = useState('');
  const [stufen, setStufen] = useState<Stufe[]>(['4-5', '6-8']);
  const [genre, setGenre] = useState('abenteuer');
  const [v, setV] = useState<StoryVorschlag | null>(null);
  const [laeuft, setLaeuft] = useState('');
  const [fehler, setFehler] = useState('');

  const los = async (meldung: string, f: () => Promise<void>) => {
    setFehler('');
    setLaeuft(meldung);
    try {
      await f();
    } catch (e) {
      setFehler((e as Error).message);
    } finally {
      setLaeuft('');
    }
  };

  const vorschlagen = () =>
    los(t('story.schreibt'), async () => {
      setV(await storyVorschlag(text.trim(), stufen, familie.werte as Record<string, unknown>));
    });

  const anlegen = () =>
    los(t('story.legtAn'), async () => {
      if (!v) return;
      const g = await geschichteAusVorschlag({ titel: v.titel, genre, stufen, seiten: v.seiten });
      navigate(`/editor/${g.id}/seite/1`);
    });

  const seiteAendern = (i: number, teil: Partial<SeitenVorschlag>) =>
    setV((alt) => alt && { ...alt, seiten: alt.seiten.map((s, j) => (j === i ? { ...s, ...teil } : s)) });

  return (
    <Dialog titel={t('story.titel')} onSchliessen={onSchliessen}>
      <Schritte aktuell={v ? 1 : 0} />
      {laeuft && <Zeichenstube art="schreiben">{laeuft}</Zeichenstube>}
      {fehler && (
        <p className="hinweis-klein" role="alert">
          {fehler}
        </p>
      )}
      {!laeuft && !v && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void vorschlagen();
          }}
        >
          <label className="feld">
            {t('story.textLabel')}
            <textarea
              rows={9}
              maxLength={MAX_TEXT}
              value={text}
              autoFocus
              onChange={(e) => setText(e.target.value)}
              placeholder={t('story.textHinweis')}
            />
          </label>
          <p className="hinweis-klein">
            {text.length} / {MAX_TEXT} · {t('story.namen')}
          </p>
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
          <div className="dialog__knoepfe">
            <button type="button" className="knopf" onClick={onSchliessen}>
              <Icon name="schliessen" gross={18} /> {t('dialog.abbrechen')}
            </button>
            <button
              type="submit"
              className="knopf knopf--abspielen"
              disabled={text.trim().length < 60 || !stufen.length}
            >
              <Icon name="zauberstab" gross={18} /> {t('story.vorschlagen')} <Preis n={KOSTEN_STORY} />
            </button>
          </div>
        </form>
      )}
      {!laeuft && v && (
        <div>
          <label className="feld">
            {t('editor.titelFeld')}
            <input value={v.titel} maxLength={120} onChange={(e) => setV({ ...v, titel: e.target.value })} />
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
          <p className="hinweis-klein">{t('story.pruefen')}</p>
          {v.hinweise.map((h) => (
            <p key={h} className="hinweis-klein">
              {h}
            </p>
          ))}
          <ol className="story-liste">
            {v.seiten.map((s, i) => (
              <li key={i} className="story-seite">
                {s.hintergrund ? (
                  <ObjektVorschau objekt={s.hintergrund} P={DEFAULT_P} className="story-seite__bild" />
                ) : (
                  <span className="story-seite__bild" aria-hidden="true" />
                )}
                <div>
                  <input
                    aria-label={t('story.seitenname')}
                    value={s.name}
                    maxLength={60}
                    onChange={(e) => seiteAendern(i, { name: e.target.value })}
                  />
                  {stufen.map((st) => (
                    <textarea
                      key={st}
                      rows={2}
                      aria-label={`${t('story.seitentext')} ${t(`stufe.${st}` as TextKey)}`}
                      title={t(`stufe.${st}` as TextKey)}
                      value={s.texte[st] ?? ''}
                      onChange={(e) => seiteAendern(i, { texte: { ...s.texte, [st]: e.target.value } })}
                    />
                  ))}
                  {s.szene && <small className="hinweis-klein">{s.szene}</small>}
                </div>
                <button
                  type="button"
                  className="knopf knopf--symbol"
                  aria-label={t('story.seiteWeg')}
                  title={t('story.seiteWeg')}
                  disabled={v.seiten.length <= 1}
                  onClick={() => setV({ ...v, seiten: v.seiten.filter((_, j) => j !== i) })}
                >
                  <Icon name="loeschen" gross={20} />
                </button>
              </li>
            ))}
          </ol>
          <div className="dialog__knoepfe">
            <button type="button" className="knopf" onClick={() => setV(null)}>
              <Icon name="links" gross={18} /> {t('dialog.zurueck')}
            </button>
            <button
              type="button"
              className="knopf knopf--abspielen"
              disabled={!v.titel.trim() || !v.seiten.length}
              onClick={() => void anlegen()}
            >
              <Icon name="buch" gross={18} /> {t('story.anlegen')}
            </button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
