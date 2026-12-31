// KI-Prompt im Editor (specs/06 §6, WP-10): Wunsch → geprüfter Vorschlag → Vorschau → „Annehmen / Verwerfen“.
import { useState } from 'react';
import { kiOperationen, type KiVorschlag } from '../api/ki';
import { Icon } from '../components/Symbol';
import { t } from '../i18n';
import type { Personalisierung, Seite, Stufe } from '../render';
import { beschreibung, kiAnwenden } from './kiOperationen';
import type { Auswahl, Bild } from './operationen';

const BEISPIELE = ['Mach das größer', 'Noch zwei Ballons links', 'Der Hund soll schlafen', 'Mach daraus einen Park'];

interface Props {
  storyId?: string;
  seiteNr: number;
  seitenName: string;
  seite: Seite;
  auswahl: Auswahl;
  bild: Bild;
  stufe: Stufe;
  P: Personalisierung;
  /** Vorschau anzeigen (null = keine) */
  onVorschau: (seite: Seite | null) => void;
  onAnnehmen: (seite: Seite, auswahlId?: string) => void;
}

interface VerlaufEintrag {
  prompt: string;
  satz: string;
  status: 'angenommen' | 'verworfen' | 'leer' | 'fehler';
}

export function KiPrompt(props: Props) {
  const { seite, auswahl, bild, stufe } = props;
  const [prompt, setPrompt] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const [vorschlag, setVorschlag] = useState<(KiVorschlag & { prompt: string; neu: Seite; zuletzt?: string }) | null>(
    null,
  );
  const [fehler, setFehler] = useState('');
  const [verlauf, setVerlauf] = useState<VerlaufEintrag[]>([]);
  const [kontext, setKontext] = useState<Record<string, unknown> | null>(null);
  const [kontextOffen, setKontextOffen] = useState(false);

  const auswahlId = auswahl?.art === 'objekt' ? auswahl.id : auswahl?.art === 'text' ? `t${auswahl.index}` : null;
  const merke = (e: VerlaufEintrag) => setVerlauf((v) => [e, ...v].slice(0, 20));

  const senden = async (text = prompt) => {
    if (!text.trim() || laeuft) return;
    setLaeuft(true);
    setFehler('');
    try {
      const v = await kiOperationen({
        story_id: props.storyId,
        seite_nr: props.seiteNr,
        seiten_name: props.seitenName,
        daten: seite,
        auswahl: auswahlId ? [auswahlId] : [],
        bild,
        stufe,
        prompt: text.trim(),
        personalisierung: props.P as unknown as Record<string, unknown>,
      });
      setKontext(v.kontext);
      if (!v.operationen.length) {
        setVorschlag(null);
        props.onVorschau(null);
        setFehler(v.erklaerung || t('ki.nichtsZuTun'));
        merke({ prompt: text, satz: v.erklaerung, status: 'leer' });
      } else {
        const r = kiAnwenden(seite, v.operationen, bild, stufe);
        setVorschlag({ ...v, prompt: text, neu: r.seite, zuletzt: r.zuletzt });
        props.onVorschau(r.seite);
      }
    } catch (e) {
      setFehler((e as Error).message);
      merke({ prompt: text, satz: (e as Error).message, status: 'fehler' });
    }
    setLaeuft(false);
  };

  const annehmen = () => {
    if (!vorschlag) return;
    props.onAnnehmen(vorschlag.neu, vorschlag.zuletzt);
    props.onVorschau(null);
    merke({ prompt: vorschlag.prompt, satz: vorschlag.erklaerung, status: 'angenommen' });
    setVorschlag(null);
    setPrompt('');
  };
  const verwerfen = () => {
    if (!vorschlag) return;
    props.onVorschau(null);
    merke({ prompt: vorschlag.prompt, satz: vorschlag.erklaerung, status: 'verworfen' });
    setVorschlag(null);
  };

  return (
    <section className="ki-prompt" aria-label={t('ki.wunsch')}>
      <h2>✨ {t('ki.wunsch')}</h2>
      <div className="chips" aria-label={t('ki.bezug')}>
        <span className="chip chip--kontext">
          {t('player.seite')} {props.seiteNr}
        </span>
        <span className="chip chip--kontext">{bild === 'ende' ? t('editor.endbild') : t('editor.startbild')}</span>
        {auswahlId && (
          <span className="chip chip--kontext">
            {t('ki.auswahl')}: {auswahlId}
          </span>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void senden();
        }}
      >
        <label className="feld">
          <span className="visually-hidden">{t('ki.wunsch')}</span>
          <textarea
            rows={2}
            value={prompt}
            maxLength={1000}
            placeholder={t('ki.platzhalter')}
            disabled={laeuft || !!vorschlag}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void senden();
              }
            }}
          />
        </label>
        {!vorschlag && (
          <div className="chips">
            {BEISPIELE.map((b) => (
              <button key={b} type="button" className="chip" disabled={laeuft} onClick={() => setPrompt(b)}>
                {b}
              </button>
            ))}
          </div>
        )}
        {!vorschlag && (
          <button type="submit" className="knopf knopf--klein knopf--ki" disabled={laeuft || !prompt.trim()}>
            {laeuft ? t('ki.denkt') : t('ki.senden')}
          </button>
        )}
      </form>

      {fehler && (
        <p className="hinweis-klein" role="alert">
          {fehler}
        </p>
      )}

      {vorschlag && (
        <div className="ki-vorschlag" role="status">
          <p>
            <b>{vorschlag.erklaerung || t('ki.vorschlag')}</b>
          </p>
          <ul>
            {vorschlag.operationen.map((o, i) => (
              <li key={i}>{beschreibung(o)}</li>
            ))}
          </ul>
          {vorschlag.abgelehnt.length > 0 && (
            <>
              <p className="hinweis-klein">{t('ki.nichtAusgefuehrt')}</p>
              <ul className="ki-abgelehnt">
                {vorschlag.abgelehnt.map((a, i) => (
                  <li key={i}>{a.grund}</li>
                ))}
              </ul>
            </>
          )}
          <div className="dialog__knoepfe">
            <button type="button" className="knopf knopf--klein" onClick={verwerfen}>
              <Icon name="schliessen" gross={18} /> {t('ki.verwerfen')}
            </button>
            <button
              type="button"
              className="knopf knopf--klein"
              onClick={() => {
                verwerfen();
                void senden(vorschlag.prompt);
              }}
            >
              {t('ki.nochEinmal')}
            </button>
            <button type="button" className="knopf knopf--klein knopf--abspielen" onClick={annehmen}>
              <Icon name="haken" gross={18} /> {t('ki.annehmen')}
            </button>
          </div>
        </div>
      )}

      {kontext && (
        <button
          type="button"
          className="knopf knopf--klein"
          aria-expanded={kontextOffen}
          onClick={() => setKontextOffen((o) => !o)}
        >
          {t('ki.kontextZeigen')}
        </button>
      )}
      {kontextOffen && kontext && <pre className="ki-kontext">{JSON.stringify(kontext, null, 2)}</pre>}

      {verlauf.length > 0 && (
        <details className="ki-verlauf">
          <summary>
            {t('ki.verlauf')} ({verlauf.length})
          </summary>
          <ul>
            {verlauf.map((v, i) => (
              <li key={i}>
                <b>{v.prompt}</b> – {v.satz} <small>({t(`ki.st.${v.status}`)})</small>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
