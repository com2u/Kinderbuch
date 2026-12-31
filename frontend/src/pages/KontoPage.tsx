// Mein Konto (WP-24/25, docs/03 Nr. 146): Name ändern, Guthaben und Buchungen ansehen; Passwort bei Authelia.
import { useEffect, useState } from 'react';
import { aendereMeinenNamen, ladeMe, ladeMeineCredits, type Credits, type Me } from '../api/konto';
import { Kopf } from '../components/Kopf';
import { Icon } from '../components/Symbol';
import { t, type TextKey } from '../i18n';
import { datumKurz } from './datum';

export function KontoPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [fehler, setFehler] = useState(false);
  const [name, setName] = useState('');
  const [hinweis, setHinweis] = useState('');

  useEffect(() => {
    Promise.all([ladeMe(), ladeMeineCredits()]).then(
      ([m, c]) => {
        setMe(m);
        setName(m.name);
        setCredits(c);
      },
      () => setFehler(true),
    );
  }, []);

  const speichern = async () => {
    setHinweis('');
    try {
      setMe(await aendereMeinenNamen(name));
      setHinweis(t('konto.gespeichert'));
    } catch (e) {
      setHinweis((e as Error).message);
    }
  };

  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('konto.titel'), bild: 'konto' }]} />
      <main className="konto">
        <h1>{t('konto.titel')}</h1>
        {fehler && <p className="hinweis">{t('konto.fehler')}</p>}
        {!fehler && !me && <p className="hinweis">{t('konto.laden')}</p>}
        {me && credits && (
          <>
            <section className="konto__karte konto__guthaben" aria-label={t('konto.guthaben')}>
              <span className="konto__zahl" aria-live="polite">
                {credits.saldo}
              </span>
              <div>
                <h2>{t('konto.guthaben')}</h2>
                <p>{t('konto.guthabenText')}</p>
              </div>
            </section>

            <section className="konto__karte">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void speichern();
                }}
              >
                <label className="feld">
                  {t('konto.name')}
                  <input value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />
                </label>
                <dl className="konto__daten">
                  <dt>{t('konto.anmeldename')}</dt>
                  <dd>{me.kennung}</dd>
                  {me.email && (
                    <>
                      <dt>{t('konto.email')}</dt>
                      <dd>{me.email}</dd>
                    </>
                  )}
                  <dt>{t('konto.rolle')}</dt>
                  <dd>{t(`rolle.${me.rolle}` as TextKey)}</dd>
                </dl>
                <button type="submit" className="knopf knopf--abspielen" disabled={!name.trim() || name === me.name}>
                  <Icon name="speichern" gross={18} /> {t('konto.speichern')}
                </button>
                {hinweis && (
                  <span className="hinweis-klein" role="status">
                    {' '}
                    {hinweis}
                  </span>
                )}
              </form>
              {me.modus === 'header' && me.konto_url ? (
                <p className="konto__sicher">
                  <Icon name="schloss" gross={20} /> {t('konto.sicherheitText')}{' '}
                  <a className="hilfe-chip" href={me.konto_url} target="_blank" rel="noopener noreferrer">
                    {t('konto.sicherheit')}
                  </a>
                </p>
              ) : (
                me.modus !== 'header' && <p className="hinweis-klein">{t('konto.dev')}</p>
              )}
            </section>

            <section className="konto__karte">
              <h2>{t('konto.verlauf')}</h2>
              {credits.buchungen.length === 0 ? (
                <p className="hinweis-klein">{t('konto.keineBuchung')}</p>
              ) : (
                <ul className="buchungen">
                  {credits.buchungen.map((b) => (
                    <li key={b.id}>
                      <span className="buchungen__datum">{datumKurz(b.erstellt_am)}</span>
                      <span className="buchungen__grund">{b.grund}</span>
                      <b className={b.betrag > 0 ? 'buchungen__plus' : 'buchungen__minus'}>
                        {b.betrag > 0 ? `+${b.betrag}` : b.betrag}
                      </b>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
