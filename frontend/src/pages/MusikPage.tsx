// Musik-Verwaltung (Admin, WP-16, docs/03 Nr. 125, 135): lizenzfreie Stücke hochladen, anhören, löschen.
// Zugeordnet werden sie im Editor (Geschichte: „Story-Skript“, Seite: Eigenschaften der Seite).
import { useCallback, useEffect, useState } from 'react';
import { apiUrl } from '../api/basis';
import { ladeMusik, musikHochladen, musikLoeschen, type Musik } from '../api/musik';
import { useRolle } from '../app/rolle';
import { Kopf } from '../components/Kopf';
import { Rueckfrage } from '../components/Rueckfrage';
import { Icon, IconKnopf } from '../components/Symbol';
import { t } from '../i18n';

const LIZENZEN = ['CC0', 'CC BY 4.0', 'Pixabay-Lizenz', 'Eigene Aufnahme'];

export function MusikPage() {
  const { rolle } = useRolle();
  const [stuecke, setStuecke] = useState<Musik[]>([]);
  const [meldung, setMeldung] = useState('');
  const [datei, setDatei] = useState<File | null>(null);
  const [titel, setTitel] = useState('');
  const [lizenz, setLizenz] = useState('CC0');
  const [quelle, setQuelle] = useState('');
  const [urheber, setUrheber] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const [weg, setWeg] = useState<Musik | null>(null);

  const laden = useCallback(() => {
    ladeMusik().then(setStuecke, (e: Error) => setMeldung(e.message));
  }, []);
  useEffect(() => {
    if (rolle === 'admin') laden();
  }, [rolle, laden]);

  if (rolle !== 'admin') {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: t('musik.titel'), bild: 'musik' }]} />
        <main className="reihen">
          <p className="hinweis">{t('musik.nurAdmin')}</p>
        </main>
      </div>
    );
  }

  const hochladen = async () => {
    if (!datei) return;
    setLaeuft(true);
    setMeldung('');
    try {
      await musikHochladen(datei, {
        titel: titel.trim() || datei.name.replace(/\.[^.]+$/, ''),
        lizenz,
        quelle,
        urheber,
      });
      setMeldung(t('musik.hochgeladen'));
      setDatei(null);
      setTitel('');
      setQuelle('');
      setUrheber('');
      laden();
    } catch (e) {
      setMeldung((e as Error).message);
    }
    setLaeuft(false);
  };

  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('musik.titel'), bild: 'musik' }]} />
      <main className="reihen musik">
        <h1>{t('musik.titel')}</h1>
        <p className="hinweis-klein">{t('musik.hinweis')}</p>

        <section className="karte">
          <h2>{t('musik.neu')}</h2>
          <div className="raster">
            <label className="feld">
              {t('musik.datei')}
              <input
                type="file"
                accept="audio/mpeg,audio/ogg,.mp3,.ogg"
                onChange={(e) => setDatei(e.target.files?.[0] ?? null)}
              />
            </label>
            <label className="feld">
              {t('musik.name')}
              <input value={titel} placeholder={datei?.name} onChange={(e) => setTitel(e.target.value)} />
            </label>
            <label className="feld">
              {t('musik.lizenz')}
              <input list="musik-lizenzen" value={lizenz} onChange={(e) => setLizenz(e.target.value)} />
              <datalist id="musik-lizenzen">
                {LIZENZEN.map((l) => (
                  <option key={l} value={l} />
                ))}
              </datalist>
            </label>
            <label className="feld">
              {t('musik.quelle')}
              <input value={quelle} placeholder="z. B. freesound.org/…" onChange={(e) => setQuelle(e.target.value)} />
            </label>
            <label className="feld">
              {t('musik.urheber')}
              <input value={urheber} onChange={(e) => setUrheber(e.target.value)} />
            </label>
          </div>
          <p className="editor__status">
            <button
              type="button"
              className="knopf knopf--abspielen"
              disabled={!datei || !lizenz.trim() || laeuft}
              onClick={() => void hochladen()}
            >
              <Icon name="musik" /> {t('musik.hochladen')}
            </button>
            <span aria-live="polite">{meldung}</span>
          </p>
        </section>

        {stuecke.length ? (
          <ul className="musik__liste">
            {stuecke.map((m) => (
              <li key={m.id} className="karte musik__stueck">
                <Icon name="musik" gross={32} />
                <div className="musik__text">
                  <b>{m.titel}</b>
                  <span className="hinweis-klein">{[m.lizenz, m.urheber, m.quelle].filter(Boolean).join(' · ')}</span>
                </div>
                <audio controls preload="none" src={apiUrl(m.url)} aria-label={`${t('musik.anhoeren')}: ${m.titel}`} />
                <IconKnopf
                  symbol="loeschen"
                  titel={t('musik.loeschen')}
                  className="knopf--gefahr"
                  onClick={() => setWeg(m)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="hinweis">{t('musik.leer')}</p>
        )}
      </main>
      {weg && (
        <Rueckfrage
          frage={t('musik.loeschenFrage').replace('{titel}', weg.titel)}
          ja={t('musik.loeschen')}
          onNein={() => setWeg(null)}
          onJa={() => {
            const m = weg;
            setWeg(null);
            musikLoeschen(m.id).then(laden, (e: Error) => setMeldung(e.message));
          }}
        />
      )}
    </div>
  );
}
