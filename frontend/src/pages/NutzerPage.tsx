// Benutzerverwaltung (Admin, WP-24/25, docs/03 Nr. 146): Rollen, Sperren, Credits, neue Benutzer.
import { useCallback, useEffect, useState } from 'react';
import {
  aendereNutzer,
  bucheCredits,
  ladeNutzer,
  ladeNutzerCredits,
  legeNutzerAn,
  type Credits,
  type Nutzer,
  type NutzerRolle,
} from '../api/konto';
import { useRolle } from '../app/rolle';
import { Kopf } from '../components/Kopf';
import { Dialog } from '../components/Rueckfrage';
import { Icon } from '../components/Symbol';
import { t, type TextKey } from '../i18n';
import { datumKurz } from './datum';

const ROLLEN: NutzerRolle[] = ['admin', 'eltern', 'benutzer'];

export function NutzerPage() {
  const { rolle } = useRolle();
  const [liste, setListe] = useState<Nutzer[]>([]);
  const [suche, setSuche] = useState('');
  const [meldung, setMeldung] = useState('');
  const [neu, setNeu] = useState(false);
  const [offen, setOffen] = useState<number | null>(null);

  const laden = useCallback(
    () => ladeNutzer(suche.trim()).then(setListe, (e: Error) => setMeldung(e.message)),
    [suche],
  );
  useEffect(() => {
    if (rolle === 'admin') void laden();
  }, [rolle, laden]);

  if (rolle !== 'admin') {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: t('nutzer.titel'), bild: 'nutzer' }]} />
        <main className="reihen">
          <p className="hinweis">{t('nutzer.nurAdmin')}</p>
        </main>
      </div>
    );
  }

  const aendern = async (id: number, a: Parameters<typeof aendereNutzer>[1]) => {
    setMeldung('');
    try {
      await aendereNutzer(id, a);
      await laden();
    } catch (e) {
      setMeldung((e as Error).message);
    }
  };

  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('nutzer.titel'), bild: 'nutzer' }]} />
      <main className="reihen nutzer">
        <div className="galerie__kopf">
          <h1>{t('nutzer.titel')}</h1>
          <input
            className="suche"
            value={suche}
            placeholder={t('nutzer.suche')}
            aria-label={t('nutzer.suche')}
            onChange={(e) => setSuche(e.target.value)}
          />
          <button type="button" className="knopf knopf--abspielen knopf--neu" onClick={() => setNeu(true)}>
            <Icon name="plus" gross={20} /> {t('nutzer.neu')}
          </button>
        </div>
        {meldung && (
          <p className="hinweis-klein" role="alert">
            {meldung}
          </p>
        )}
        {liste.length === 0 && <p className="hinweis">{t('nutzer.leer')}</p>}
        <ul className="nutzerliste">
          {liste.map((n) => (
            <li key={n.id} className={`nutzerkarte${n.aktiv ? '' : ' nutzerkarte--gesperrt'}`}>
              <div className="nutzerkarte__kopf">
                <div>
                  <Icon
                    name={n.rolle === 'admin' ? 'admin' : n.rolle === 'eltern' ? 'eltern' : 'benutzer'}
                    gross={20}
                  />{' '}
                  <b>{n.name}</b> <small>{n.kennung}</small>
                  {!n.aktiv && <small className="nutzerkarte__marke"> · {t('nutzer.gesperrt')}</small>}
                  <div className="hinweis-klein">
                    {n.email ?? ''} {n.email ? '· ' : ''}
                    {t('nutzer.zuletzt')}: {n.letzter_login ? datumKurz(n.letzter_login) : t('nutzer.nie')}
                  </div>
                </div>
                <label className="feld nutzerkarte__rolle">
                  <span className="visually-hidden">{t('nutzer.rolle')}</span>
                  <select
                    value={n.rolle}
                    aria-label={`${t('nutzer.rolle')}: ${n.kennung}`}
                    onChange={(e) => void aendern(n.id, { rolle: e.target.value as NutzerRolle })}
                  >
                    {ROLLEN.map((r) => (
                      <option key={r} value={r}>
                        {t(`rolle.${r}` as TextKey)}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="knopf knopf--klein"
                  aria-expanded={offen === n.id}
                  aria-label={`${t('nutzer.credits')}: ${n.credits}`}
                  title={t('nutzer.credits')}
                  onClick={() => setOffen(offen === n.id ? null : n.id)}
                >
                  <Icon name="credit" gross={18} /> {n.credits}
                </button>
                <button
                  type="button"
                  className="knopf knopf--klein"
                  onClick={() => void aendern(n.id, { aktiv: !n.aktiv })}
                >
                  <Icon name={n.aktiv ? 'sperre' : 'schlossOffen'} gross={18} />{' '}
                  {n.aktiv ? t('nutzer.sperren') : t('nutzer.entsperren')}
                </button>
              </div>
              {offen === n.id && (
                <CreditsFeld
                  nutzer={n}
                  onGebucht={() => {
                    void laden();
                  }}
                />
              )}
            </li>
          ))}
        </ul>
      </main>
      {neu && (
        <NeuerNutzer
          onSchliessen={() => setNeu(false)}
          onAngelegt={() => {
            setNeu(false);
            void laden();
          }}
        />
      )}
    </div>
  );
}

function CreditsFeld({ nutzer, onGebucht }: { nutzer: Nutzer; onGebucht: () => void }) {
  const [credits, setCredits] = useState<Credits | null>(null);
  const [betrag, setBetrag] = useState('10');
  const [grund, setGrund] = useState('');
  const [hinweis, setHinweis] = useState('');
  useEffect(() => {
    void ladeNutzerCredits(nutzer.id).then(setCredits, () => {});
  }, [nutzer.id]);
  const buchen = async () => {
    setHinweis('');
    try {
      setCredits(await bucheCredits(nutzer.id, Number(betrag), grund.trim()));
      setHinweis(t('nutzer.gebucht'));
      setGrund('');
      onGebucht();
    } catch (e) {
      setHinweis((e as Error).message);
    }
  };
  return (
    <div className="nutzerkarte__credits">
      <form
        className="nutzerkarte__buchen"
        onSubmit={(e) => {
          e.preventDefault();
          void buchen();
        }}
      >
        <label className="feld">
          {t('nutzer.betrag')}
          <input type="number" value={betrag} step={1} onChange={(e) => setBetrag(e.target.value)} />
        </label>
        <label className="feld">
          {t('nutzer.grund')}
          <input value={grund} maxLength={200} onChange={(e) => setGrund(e.target.value)} />
        </label>
        <button
          type="submit"
          className="knopf knopf--abspielen"
          disabled={!grund.trim() || !Number(betrag) || !Number.isInteger(Number(betrag))}
        >
          <Icon name="credit" gross={18} /> {t('nutzer.buchen')}
        </button>
        {hinweis && <span role="status">{hinweis}</span>}
      </form>
      {credits && (
        <ul className="buchungen">
          {credits.buchungen.slice(0, 8).map((b) => (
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
    </div>
  );
}

function NeuerNutzer({ onSchliessen, onAngelegt }: { onSchliessen: () => void; onAngelegt: () => void }) {
  const [kennung, setKennung] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rolle, setRolle] = useState<NutzerRolle>('eltern');
  const [fehler, setFehler] = useState('');
  const anlegen = async () => {
    setFehler('');
    try {
      await legeNutzerAn({ kennung: kennung.trim(), name: name.trim(), email: email.trim() || undefined, rolle });
      onAngelegt();
    } catch (e) {
      setFehler((e as Error).message);
    }
  };
  return (
    <Dialog titel={t('nutzer.neuTitel')} onSchliessen={onSchliessen}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void anlegen();
        }}
      >
        <label className="feld">
          {t('nutzer.anmeldename')}
          <input value={kennung} autoFocus onChange={(e) => setKennung(e.target.value)} />
        </label>
        <label className="feld">
          {t('nutzer.name')}
          <input value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="feld">
          {t('nutzer.email')}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="feld">
          {t('nutzer.rolle')}
          <select value={rolle} onChange={(e) => setRolle(e.target.value as NutzerRolle)}>
            {ROLLEN.map((r) => (
              <option key={r} value={r}>
                {t(`rolle.${r}` as TextKey)}
              </option>
            ))}
          </select>
        </label>
        <p className="hinweis-klein">{t('nutzer.neuHinweis')}</p>
        {fehler && (
          <p className="hinweis-klein" role="alert">
            {fehler}
          </p>
        )}
        <div className="dialog__knoepfe">
          <button type="button" className="knopf" onClick={onSchliessen}>
            <Icon name="schliessen" gross={18} /> {t('dialog.abbrechen')}
          </button>
          <button type="submit" className="knopf knopf--abspielen" disabled={!kennung.trim()}>
            <Icon name="plus" gross={18} /> {t('nutzer.anlegen')}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
