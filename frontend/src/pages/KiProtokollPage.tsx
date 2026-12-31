// KI-Protokoll (Admin, specs/07 §3): Einstellungen je Aufgabe, Kosten heute, alle Aufrufe, Verbindungstest.
import { useCallback, useEffect, useState } from 'react';
import { ladeKiProtokoll, ladeKiStatus, kiTesten, type KiAufruf, type KiStatus } from '../api/ki';
import { useRolle } from '../app/rolle';
import { Kopf } from '../components/Kopf';
import { t } from '../i18n';

const geld = (v: number | null) => (v == null ? '–' : `${v.toFixed(4)} $`);

export function KiProtokollPage() {
  const { rolle } = useRolle();
  const [status, setStatus] = useState<KiStatus | null>(null);
  const [aufrufe, setAufrufe] = useState<KiAufruf[]>([]);
  const [meldung, setMeldung] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const [offen, setOffen] = useState<number | null>(null);

  const laden = useCallback(() => {
    ladeKiStatus().then(setStatus, (e: Error) => setMeldung(e.message));
    ladeKiProtokoll().then(setAufrufe, () => {});
  }, []);
  useEffect(() => {
    if (rolle === 'admin') laden();
  }, [rolle, laden]);

  if (rolle !== 'admin') {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: t('ki.titel'), bild: 'ki' }]} />
        <main className="reihen">
          <p className="hinweis">{t('ki.nurAdmin')}</p>
        </main>
      </div>
    );
  }

  const testen = async () => {
    setLaeuft(true);
    setMeldung('');
    try {
      const r = await kiTesten();
      setMeldung(t('ki.testOk').replace('{modell}', r.modell).replace('{dauer}', r.dauer.toFixed(1)));
    } catch (e) {
      setMeldung((e as Error).message);
    }
    setLaeuft(false);
    laden();
  };

  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('ki.titel'), bild: 'ki' }]} />
      <main className="reihen ki">
        <h1>{t('ki.titel')}</h1>
        {status && (
          <section className="karte">
            <h2>{t('ki.einstellungen')}</h2>
            <p>
              {status.cloud_eingerichtet ? '✅' : '⚠️'} {t('ki.cloud')}: <code>{status.cloud_adresse}</code> –{' '}
              {status.cloud_eingerichtet ? t('ki.eingerichtet') : t('ki.schluesselFehlt')}
            </p>
            <p>
              {status.lokal_an ? '✅' : '⏸'} {t('ki.lokal')}: <code>{status.lokal_adresse}</code> –{' '}
              {status.lokal_an ? t('ki.an') : t('ki.aus')}
            </p>
            <table className="tabelle">
              <thead>
                <tr>
                  <th>{t('ki.aufgabe')}</th>
                  <th>{t('ki.anbieter')}</th>
                  <th>{t('ki.modell')}</th>
                </tr>
              </thead>
              <tbody>
                {status.aufgaben.map((a) => (
                  <tr key={a.aufgabe}>
                    <td>{a.aufgabe}</td>
                    <td>{a.anbieter}</td>
                    <td>
                      <code>{a.modell}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              {t('ki.kostenHeute')}: <b>{geld(status.heute_kosten)}</b> · {t('ki.limit')}:{' '}
              {status.tageslimit ? geld(status.tageslimit) : t('ki.keinLimit')}
            </p>
            <p className="editor__status">
              <button type="button" className="knopf knopf--klein" onClick={() => void testen()} disabled={laeuft}>
                {laeuft ? t('ki.testLaeuft') : t('ki.testen')}
              </button>
              <span role="status">{meldung}</span>
            </p>
            <p className="hinweis-klein">{t('ki.testHinweis')}</p>
          </section>
        )}
        <section>
          <h2>{t('ki.aufrufe')}</h2>
          {aufrufe.length === 0 ? (
            <p className="hinweis">{t('ki.keineAufrufe')}</p>
          ) : (
            <table className="tabelle" data-testid="ki-protokoll">
              <thead>
                <tr>
                  <th>{t('ki.zeit')}</th>
                  <th>{t('ki.aufgabe')}</th>
                  <th>{t('ki.modell')}</th>
                  <th>{t('ki.status')}</th>
                  <th>{t('ki.kosten')}</th>
                  <th>{t('ki.dauer')}</th>
                </tr>
              </thead>
              <tbody>
                {aufrufe.map((a) => (
                  <tr
                    key={a.id}
                    className={`ki-status--${a.status}`}
                    onClick={() => setOffen(offen === a.id ? null : a.id)}
                  >
                    <td>{new Date(a.erstellt_am).toLocaleString('de-DE')}</td>
                    <td>{a.art}</td>
                    <td>
                      <code>{a.modell}</code>
                    </td>
                    <td>{a.status}</td>
                    <td>{geld(a.kosten)}</td>
                    <td>{a.dauer == null ? '–' : `${a.dauer.toFixed(2)} s`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {offen !== null &&
            (() => {
              const a = aufrufe.find((x) => x.id === offen)!;
              return (
                <div className="karte ki__details">
                  <h3>
                    {t('ki.details')} #{a.id}
                  </h3>
                  <p>
                    <b>Prompt</b>
                  </p>
                  <pre>{a.prompt}</pre>
                  <p>
                    <b>{t('ki.antwort')}</b>
                  </p>
                  <pre>{JSON.stringify(a.antwort, null, 2)}</pre>
                  {Object.keys(a.moderation).length > 0 && <pre>{JSON.stringify(a.moderation)}</pre>}
                </div>
              );
            })()}
        </section>
      </main>
    </div>
  );
}
