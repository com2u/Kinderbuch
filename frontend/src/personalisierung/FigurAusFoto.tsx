// „Aus einem Foto zeichnen“ (docs/03 Nr. 150): Eine individuelle Figur statt der Baukasten-Figur. Ablauf: Foto →
// Beschreibung (änderbar) → Zeichnung → Übernehmen. Das Foto bleibt nur im Browser, solange der Dialog offen ist.
import { useState } from 'react';
import {
  figurBeschreibung,
  figurZeichnen,
  fotoVerkleinern,
  KOSTEN_HALTUNG,
  KOSTEN_ZEICHNUNG,
  svgAlsBild,
} from '../api/figur';
import { Dialog } from '../components/Rueckfrage';
import { Preis, Schritte, Zeichenstube } from '../components/Zeichenstube';
import { Icon } from '../components/Symbol';
import { t } from '../i18n';
import type { IndividuellRolle, Personalisierung, Pose } from '../render';
import { hatEigeneFigur } from './eigeneFigur';

type Werte = Partial<Personalisierung>;
const POSEN: Pose[] = ['wave', 'down', 'up'];

function Assistent({
  figur,
  P,
  setze,
  onZu,
}: {
  figur: IndividuellRolle;
  P: Personalisierung;
  setze: (teil: Werte) => void;
  onZu: () => void;
}) {
  const [schritt, setSchritt] = useState<'foto' | 'text' | 'bild'>('foto');
  const [datei, setDatei] = useState<File | null>(null);
  const [foto, setFoto] = useState<Blob | null>(null);
  const [ok, setOk] = useState(false);
  const [text, setText] = useState(P.individuell?.[figur]?.beschreibung ?? '');
  const [svg, setSvg] = useState('');
  const [laeuft, setLaeuft] = useState('');
  const [fehler, setFehler] = useState('');
  const tier = figur === 'haustier';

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

  const auswerten = () =>
    los(t('figur.liestFoto'), async () => {
      if (!datei) return;
      const klein = await fotoVerkleinern(datei);
      setFoto(klein);
      setText(await figurBeschreibung(klein, figur));
      setSchritt('text');
    });

  const zeichnen = () =>
    los(t('figur.zeichnetGerade'), async () => {
      setSvg(await figurZeichnen({ figur, beschreibung: text, foto }));
      setSchritt('bild');
    });

  const uebernehmen = () => {
    setze({ individuell: { ...P.individuell, [figur]: { posen: { wave: svg }, beschreibung: text } } });
    onZu();
  };

  return (
    <Dialog titel={t(tier ? 'figur.titelTier' : 'figur.titel')} onSchliessen={onZu}>
      <Schritte aktuell={schritt === 'foto' ? 0 : schritt === 'text' ? 1 : 2} />
      {laeuft && <Zeichenstube art={schritt === 'foto' ? 'foto' : 'zeichnen'}>{laeuft}</Zeichenstube>}
      {fehler && (
        <p className="hinweis-klein" role="alert">
          {fehler}
        </p>
      )}
      {!laeuft && schritt === 'foto' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void auswerten();
          }}
        >
          <p className="foto-recht" role="note">
            <Icon name="schloss" gross={20} /> {t(tier ? 'figur.rechtTier' : 'figur.recht')}
          </p>
          <label className="feld">
            {t(tier ? 'figur.dateiTier' : 'figur.datei')}
            <input type="file" accept="image/jpeg,image/png" onChange={(e) => setDatei(e.target.files?.[0] ?? null)} />
          </label>
          <label className="feld feld--zeile">
            <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
            {t('foto.einwilligung')}
          </label>
          <div className="dialog__knoepfe">
            <button type="button" className="knopf" onClick={() => setSchritt('text')}>
              {t('figur.nurText')}
            </button>
            <button type="submit" className="knopf knopf--abspielen" disabled={!datei || !ok || !!laeuft}>
              <Icon name="lupe" gross={18} /> {t('foto.auswerten')}
            </button>
          </div>
        </form>
      )}
      {!laeuft && schritt === 'text' && (
        <div>
          <label className="feld">
            {t('figur.textLabel')}
            <textarea rows={6} maxLength={800} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <p className="hinweis-klein">{t(foto ? 'figur.textHinweisFoto' : 'figur.textHinweis')}</p>
          <div className="dialog__knoepfe">
            <button type="button" className="knopf" onClick={() => setSchritt('foto')} disabled={!!laeuft}>
              {t('dialog.zurueck')}
            </button>
            <button
              type="button"
              className="knopf knopf--abspielen"
              disabled={text.trim().length < 10 || !!laeuft}
              onClick={() => void zeichnen()}
            >
              {t('figur.zeichnen')} <Preis n={KOSTEN_ZEICHNUNG} />
            </button>
          </div>
        </div>
      )}
      {!laeuft && schritt === 'bild' && (
        <div>
          <div className="figur-vorschau">
            <img src={svgAlsBild(svg)} alt={t('figur.bildAlt')} draggable={false} />
          </div>
          <p className="hinweis-klein">{t('figur.passtNicht')}</p>
          <div className="dialog__knoepfe">
            <button type="button" className="knopf" onClick={() => setSchritt('text')} disabled={!!laeuft}>
              {t('figur.textAendern')}
            </button>
            <button type="button" className="knopf" onClick={() => void zeichnen()} disabled={!!laeuft}>
              {t('figur.neuZeichnen')} <Preis n={KOSTEN_ZEICHNUNG} />
            </button>
            <button type="button" className="knopf knopf--abspielen" onClick={uebernehmen} disabled={!!laeuft}>
              <Icon name="haken" gross={18} /> {t('foto.uebernehmen')}
            </button>
          </div>
        </div>
      )}
    </Dialog>
  );
}

/** Knopf zum Zeichnen; hat die Figur schon eine eigene Zeichnung, zeigt `EigeneFigur` sie stattdessen. */
export function FigurAusFotoKnopf({
  figur,
  P,
  setze,
}: {
  figur: IndividuellRolle;
  P: Personalisierung;
  setze: (teil: Werte) => void;
}) {
  const [offen, setOffen] = useState(false);
  return (
    <>
      <button type="button" className="knopf knopf--klein foto-knopf" onClick={() => setOffen(true)}>
        <Icon name="bild" gross={18} /> {t(hatEigeneFigur(P, figur) ? 'figur.neuAusFoto' : 'figur.ausFoto')}
      </button>
      {offen && <Assistent figur={figur} P={P} setze={setze} onZu={() => setOffen(false)} />}
    </>
  );
}

/** Die eigene Zeichnung mit ihren Haltungen; ersetzt die Einstellungen für Haare, Haut und Kleidung. */
export function EigeneFigur({
  figur,
  P,
  setze,
}: {
  figur: IndividuellRolle;
  P: Personalisierung;
  setze: (teil: Werte) => void;
}) {
  const [laeuft, setLaeuft] = useState<Pose | null>(null);
  const [fehler, setFehler] = useState('');
  const eigene = P.individuell?.[figur];
  if (!eigene || !hatEigeneFigur(P, figur)) return null;

  const weitere = async (pose: Pose) => {
    const basis = eigene.posen.wave ?? Object.values(eigene.posen).find(Boolean);
    if (!basis) return;
    setFehler('');
    setLaeuft(pose);
    try {
      const svg = await figurZeichnen({ figur, beschreibung: eigene.beschreibung ?? '', pose, referenzSvg: basis });
      setze({ individuell: { ...P.individuell, [figur]: { ...eigene, posen: { ...eigene.posen, [pose]: svg } } } });
    } catch (e) {
      setFehler((e as Error).message);
    } finally {
      setLaeuft(null);
    }
  };

  return (
    <div className="eigene-figur">
      <p className="hinweis-klein">{t('figur.eigene')}</p>
      <ul className="eigene-figur__posen">
        {POSEN.map((pose) => (
          <li key={pose}>
            {eigene.posen[pose] ? (
              <img src={svgAlsBild(eigene.posen[pose])} alt={t(`figur.pose.${pose}`)} draggable={false} />
            ) : (
              <button
                type="button"
                className="eigene-figur__leer"
                disabled={laeuft !== null}
                onClick={() => void weitere(pose)}
                aria-label={`${t(`figur.pose.${pose}`)} ${t('figur.zeichnen')}`}
                title={t('figur.preis').replace('{n}', String(KOSTEN_HALTUNG))}
              >
                {laeuft === pose ? <Icon name="bild" gross={28} /> : <Icon name="plus" gross={28} />}
                <small>{t(`figur.pose.${pose}`)}</small>
                <Preis n={KOSTEN_HALTUNG} />
              </button>
            )}
          </li>
        ))}
      </ul>
      {fehler && (
        <p className="hinweis-klein" role="alert">
          {fehler}
        </p>
      )}
      <div className="eigene-figur__knoepfe">
        <FigurAusFotoKnopf figur={figur} P={P} setze={setze} />
        <button
          type="button"
          className="knopf knopf--klein"
          onClick={() => setze({ individuell: { ...P.individuell, [figur]: { posen: {} } } })}
        >
          <Icon name="loeschen" gross={18} /> {t('figur.zurueck')}
        </button>
      </div>
    </div>
  );
}
