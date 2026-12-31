// Katalog-Verwaltung (Admin, specs/07 §3; docs/03 Nr. 109–111, 115): Objekte, personalisierbare Eigenschaften,
// Versionen mit SVG-Upload, Freigabe. Platzhalter-Objekte werden vom Code gezeichnet, bis eine SVG-Version freigegeben ist.
import { Icon } from '../components/Symbol';
import { apiUrl } from '../api/basis';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  katalogObjektAendern,
  katalogObjektLoeschen,
  katalogObjektAnlegen,
  ladeKatalogListe,
  ladeKatalogObjekt,
  neueKatalogVersion,
  varianteHochladen,
  versionAblehnen,
  versionFreigeben,
  type Eigenschaft,
  type KatalogObjekt,
  type KatalogObjektKurz,
} from '../api/katalog';
import { useKatalog } from '../app/katalog';
import { useRolle } from '../app/rolle';
import { Kopf } from '../components/Kopf';
import { ObjektVorschau } from '../components/ObjektVorschau';
import { useVorschauSrc } from '../components/vorschau';
import { GrossAnsicht } from '../components/GrossAnsicht';
import { Dialog, Rueckfrage } from '../components/Rueckfrage';
import { kiKatalog, type KiKatalogErgebnis } from '../api/ki';
import { KatalogKi, KiErgebnis } from './KatalogKi';
import { Bunt, BuntKnopf } from '../components/Bunt';
import { KategorieWahl } from '../components/KategorieWahl';
import { t } from '../i18n';
import { DEFAULT_P } from '../render';

const KATEGORIEN: [string, string][] = [
  ['figuren', 'Figuren'],
  ['tiere', 'Tiere'],
  ['dinge', 'Dinge'],
  ['fahrzeuge', 'Fahrzeuge'],
  ['gebaeude', 'Gebäude'],
  ['natur', 'Natur'],
  ['hintergruende', 'Hintergründe'],
  ['sticker', 'Sticker'],
];

const kennung = (name: string) =>
  name
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 60);

export function KatalogPage() {
  const { rolle } = useRolle();
  const { neuLaden } = useKatalog();
  const [liste, setListe] = useState<KatalogObjektKurz[]>([]);
  const [suche, setSuche] = useState('');
  const [kat, setKat] = useState('');
  const [gewaehlt, setGewaehlt] = useState<KatalogObjekt | null>(null);
  const [meldung, setMeldung] = useState('');
  const [neu, setNeu] = useState(false);
  const [suchParams] = useSearchParams();
  const vorgabe = suchParams.get('objekt');

  const laden = useCallback(
    () => ladeKatalogListe({ alle: true }).then(setListe, (e: Error) => setMeldung(e.message)),
    [],
  );
  useEffect(() => {
    if (rolle === 'admin') void laden();
  }, [rolle, laden]);

  const oeffnen = (id: string) => ladeKatalogObjekt(id).then(setGewaehlt, (e: Error) => setMeldung(e.message));
  // Direktlink aus dem Editor: ?objekt=<kennung> öffnet das Objekt gleich
  useEffect(() => {
    if (rolle === 'admin' && vorgabe)
      void ladeKatalogObjekt(vorgabe).then(setGewaehlt, (e: Error) => setMeldung(e.message));
  }, [rolle, vorgabe]);
  const aktualisieren = async (id: string) => {
    await oeffnen(id);
    await laden();
    neuLaden(); // Render-Kern bekommt neue SVG-Versionen
  };

  const gefiltert = useMemo(
    () =>
      liste.filter(
        (o) =>
          (!kat || o.kategorie === kat) &&
          (!suche || o.id.includes(suche.toLowerCase()) || o.name.toLowerCase().includes(suche.toLowerCase())),
      ),
    [liste, kat, suche],
  );

  if (rolle !== 'admin') {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: t('katalog.titel'), bild: 'katalog' }]} />
        <main className="reihen">
          <p className="hinweis">{t('katalog.nurAdmin')}</p>
        </main>
      </div>
    );
  }

  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('katalog.titel'), bild: 'katalog' }]} />
      <main className="reihen katalog-seite">
        <div className="galerie__kopf">
          <h1>{t('katalog.titel')}</h1>
          <label className="suche-feld">
            <Bunt name="lupe" gross={26} />
            <input
              className="suche"
              value={suche}
              aria-label={t('katalog.suche')}
              data-tip={t('katalog.suche')}
              onChange={(e) => setSuche(e.target.value)}
            />
          </label>
          <KategorieWahl
            kategorien={KATEGORIEN}
            wert={kat}
            onWahl={setKat}
            alleText={t('editor.katalog.alle')}
            label={t('katalog.kategorie')}
          />
          <BuntKnopf
            name="objektNeu"
            gross={44}
            className="knopf--gross"
            titel={t('katalog.neu').replace('+ ', '')}
            onClick={() => setNeu(true)}
          />
        </div>
        {meldung && (
          <p className="hinweis-klein" role="alert">
            {meldung}
          </p>
        )}
        <div className="katalog-seite__inhalt">
          <ul className="katalog-seite__liste" aria-label={t('katalog.titel')}>
            {gefiltert.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  className="katalog-seite__eintrag"
                  aria-current={gewaehlt?.id === o.id ? 'true' : undefined}
                  onClick={() => void oeffnen(o.id)}
                >
                  <ObjektVorschau objekt={o.id} P={DEFAULT_P} />
                  <span>
                    <b>{o.name}</b>
                    <small>
                      {o.id}
                      {o.status === 'gesperrt' ? ' · gesperrt' : ''}
                      {o.geschichte_id ? ` · ${t('katalog.nurGeschichte')}` : ''}
                    </small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <section className="katalog-seite__detail">
            {gewaehlt ? (
              <ObjektDetail
                key={gewaehlt.id}
                objekt={gewaehlt}
                onGeaendert={() => void aktualisieren(gewaehlt.id)}
                onOeffnen={(id) => void aktualisieren(id)}
                onGeloescht={() => {
                  setGewaehlt(null);
                  setMeldung(t('katalog.geloescht'));
                  void laden();
                  neuLaden();
                }}
              />
            ) : (
              <p className="hinweis">{t('katalog.waehlen')}</p>
            )}
          </section>
        </div>
      </main>
      {neu && (
        <NeuesObjektDialog
          onSchliessen={() => setNeu(false)}
          onAngelegt={(id) => {
            setNeu(false);
            void aktualisieren(id);
          }}
        />
      )}
    </div>
  );
}

function ObjektDetail({
  objekt,
  onGeaendert,
  onOeffnen,
  onGeloescht,
}: {
  objekt: KatalogObjekt;
  onGeaendert: () => void;
  onOeffnen: (id: string) => void;
  onGeloescht: () => void;
}) {
  const [loeschenFrage, setLoeschenFrage] = useState(false);
  const [name, setName] = useState(objekt.name);
  const [kategorie, setKategorie] = useState(objekt.kategorie);
  const [info, setInfo] = useState(String(objekt.charakterbogen.info ?? ''));
  const [wunsch, setWunsch] = useState(objekt.charakterbogen.wunsch === true);
  const [wunschEin, setWunschEin] = useState(String(objekt.charakterbogen.ein ?? ''));
  const [eigenschaften, setEigenschaften] = useState<Eigenschaft[]>(objekt.eigenschaften);
  const [hinweis, setHinweis] = useState('');
  const [datei, setDatei] = useState<File | null>(null);
  const [schluessel, setSchluessel] = useState('{}');
  const platzhalter = objekt.charakterbogen.quelle === 'platzhalter';
  const vorschau = useVorschauSrc(objekt.id, DEFAULT_P);
  const entwurf = objekt.versionen.filter((v) => v.status === 'entwurf').at(-1);

  const machen = async (f: () => Promise<unknown>, ok: string) => {
    setHinweis('');
    try {
      await f();
      setHinweis(ok);
      onGeaendert();
    } catch (e) {
      setHinweis((e as Error).message);
    }
  };

  const speichern = () =>
    machen(
      () =>
        katalogObjektAendern(objekt.id, {
          name,
          kategorie,
          charakterbogen: { ...objekt.charakterbogen, info, wunsch, ein: wunschEin.trim() || undefined },
          eigenschaften,
        }),
      t('editor.gespeichert'),
    );

  const hochladen = () =>
    machen(async () => {
      if (!datei) return;
      const v = entwurf ?? (await neueKatalogVersion(objekt.id, t('katalog.upload')));
      await varianteHochladen(v.id, datei, JSON.parse(schluessel || '{}'));
    }, t('katalog.hochgeladen'));

  const eig = (i: number, teil: Partial<Eigenschaft>) =>
    setEigenschaften((alt) => alt.map((e, j) => (j === i ? { ...e, ...teil } : e)));

  return (
    <div className="eigenschaften">
      {loeschenFrage && (
        <Rueckfrage
          frage={t('katalog.loeschenFrage').replace('{name}', objekt.name)}
          ja={t('katalog.loeschen')}
          onNein={() => setLoeschenFrage(false)}
          onJa={() => {
            setLoeschenFrage(false);
            void katalogObjektLoeschen(objekt.id).then(onGeloescht, (e: Error) => setHinweis(e.message));
          }}
        />
      )}
      <div className="katalog-seite__kopf">
        <GrossAnsicht src={vorschau} titel={objekt.name} className="katalog-seite__gross" />
        <div>
          <h2>
            {objekt.name}{' '}
            <BuntKnopf
              name="loeschen"
              gross={28}
              titel={t('katalog.loeschen')}
              onClick={() => setLoeschenFrage(true)}
            />
          </h2>
          {objekt.geschichte_id && (
            <p className="hinweis-klein">
              {t('katalog.nurGeschichteText')}{' '}
              <button
                type="button"
                className="knopf knopf--klein"
                onClick={() =>
                  machen(() => katalogObjektAendern(objekt.id, { geschichte_id: null }), t('katalog.freigegebenAlle'))
                }
              >
                {t('katalog.freigebenAlle')}
              </button>
            </p>
          )}
          <p className="hinweis-klein">
            <code>{objekt.id}</code> ·{' '}
            {platzhalter && !objekt.versionen.some((v) => v.status === 'geprueft')
              ? t('katalog.ausCode')
              : t('katalog.ausSvg')}
          </p>
        </div>
      </div>

      <div className="raster">
        <label className="feld">
          {t('katalog.name')}
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="feld">
          {t('katalog.kategorie')}
          <select value={kategorie} onChange={(e) => setKategorie(e.target.value)}>
            {KATEGORIEN.map(([k, n]) => (
              <option key={k} value={k}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="feld">
        {t('katalog.info')}
        <textarea rows={2} value={info} onChange={(e) => setInfo(e.target.value)} />
      </label>
      <div className="raster">
        <label className="feld feld--zeile">
          <input type="checkbox" checked={wunsch} onChange={(e) => setWunsch(e.target.checked)} />
          {t('katalog.wunsch')}
        </label>
        {wunsch && (
          <label className="feld">
            {t('katalog.wunschEin')}
            <input
              value={wunschEin}
              placeholder={t('katalog.wunschEinBeispiel')}
              onChange={(e) => setWunschEin(e.target.value)}
            />
          </label>
        )}
      </div>
      {wunsch && <p className="hinweis-klein">{t('katalog.wunschHinweis')}</p>}
      {Object.keys(objekt.varianten_achsen).length > 0 && (
        <p className="hinweis-klein">
          {t('katalog.varianten')}:{' '}
          {Object.entries(objekt.varianten_achsen)
            .map(([a, w]) => `${a} (${(w as unknown[]).join(', ')})`)
            .join(' · ')}
        </p>
      )}

      <h3>{t('katalog.eigenschaften')}</h3>
      <p className="hinweis-klein">{t('katalog.eigenschaftenHinweis')}</p>
      <table className="tabelle tabelle--eingabe">
        <thead>
          <tr>
            <th>{t('katalog.e.titel')}</th>
            <th>{t('katalog.e.typ')}</th>
            <th>{t('katalog.e.werte')}</th>
            <th>{t('katalog.e.ziel')}</th>
            <th>{t('katalog.e.bindung')}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {eigenschaften.map((e, i) => (
            <tr key={i}>
              <td>
                <input
                  aria-label={t('katalog.e.titel')}
                  value={e.titel}
                  onChange={(ev) =>
                    eig(i, {
                      titel: ev.target.value,
                      schluessel: e.schluessel || kennung(ev.target.value) || 'eigenschaft',
                    })
                  }
                />
              </td>
              <td>
                <select
                  aria-label={t('katalog.e.typ')}
                  value={e.typ}
                  onChange={(ev) => eig(i, { typ: ev.target.value as Eigenschaft['typ'] })}
                >
                  <option value="auswahl">{t('katalog.typ.auswahl')}</option>
                  <option value="farbe">{t('katalog.typ.farbe')}</option>
                  <option value="text">{t('katalog.typ.text')}</option>
                  <option value="janein">{t('katalog.typ.janein')}</option>
                </select>
              </td>
              <td>
                <input
                  aria-label={t('katalog.e.werte')}
                  value={(e.werte ?? []).join(', ')}
                  disabled={e.typ !== 'auswahl'}
                  onChange={(ev) =>
                    eig(i, {
                      werte: ev.target.value
                        .split(',')
                        .map((x) => x.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </td>
              <td>
                <select
                  aria-label={t('katalog.e.ziel')}
                  value={e.ziel}
                  onChange={(ev) => eig(i, { ziel: ev.target.value as Eigenschaft['ziel'] })}
                >
                  <option value="familie">{t('katalog.ziel.familie')}</option>
                  <option value="geschichte">{t('katalog.ziel.geschichte')}</option>
                </select>
              </td>
              <td>
                <input
                  aria-label={t('katalog.e.bindung')}
                  value={e.feld ?? (e.achse ? `achse:${e.achse}` : '')}
                  placeholder="z. B. haar oder achse:flammen"
                  onChange={(ev) => {
                    const v = ev.target.value.trim();
                    eig(
                      i,
                      v.startsWith('achse:') ? { achse: v.slice(6), feld: null } : { feld: v || null, achse: null },
                    );
                  }}
                />
              </td>
              <td>
                <button
                  type="button"
                  className="ebene__knopf"
                  aria-label={t('editor.loeschen')}
                  onClick={() => setEigenschaften((alt) => alt.filter((_, j) => j !== i))}
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="editor__status">
        <button
          type="button"
          className="knopf knopf--klein"
          onClick={() =>
            setEigenschaften((alt) => [
              ...alt,
              { schluessel: `eigenschaft${alt.length + 1}`, titel: '', typ: 'auswahl', werte: [], ziel: 'geschichte' },
            ])
          }
        >
          {t('katalog.eigenschaftNeu')}
        </button>
        <button type="button" className="knopf knopf--klein knopf--abspielen" onClick={() => void speichern()}>
          {t('editor.geschichteSpeichern')}
        </button>
        <span role="status">{hinweis}</span>
      </p>

      <h3>{t('katalog.versionen')}</h3>
      {objekt.versionen.length === 0 && (
        <p className="hinweis-klein">
          {platzhalter ? t('katalog.keineVersionPlatzhalter') : t('katalog.keineVersion')}
        </p>
      )}
      <ul className="katalog-seite__versionen">
        {objekt.versionen.map((v) => (
          <li key={v.id} className={`version version--${v.status}`}>
            <b>v{v.nr}</b> · {t(`katalog.status.${v.status}`)} · {v.quelle}
            {v.prompt ? ` · „${v.prompt}“` : ''}
            <div className="version__bilder">
              {v.varianten.map((va) => (
                <figure key={va.id}>
                  <GrossAnsicht
                    src={apiUrl(va.url)}
                    titel={`${objekt.name} · v${v.nr}`}
                    unter={Object.keys(va.schluessel).length ? JSON.stringify(va.schluessel) : undefined}
                  />
                  <figcaption>
                    {Object.keys(va.schluessel).length ? JSON.stringify(va.schluessel) : t('katalog.standard')}
                  </figcaption>
                </figure>
              ))}
            </div>
            {Object.values(v.pruefbericht)
              .flatMap((b) => b.hinweise ?? [])
              .filter((h, i, a) => a.indexOf(h) === i)
              .map((h) => (
                <p key={h} className="hinweis-klein">
                  ℹ️ {h}
                </p>
              ))}
            {v.status === 'entwurf' && (
              <span className="gruppe">
                <button
                  type="button"
                  className="knopf knopf--klein knopf--abspielen"
                  disabled={!v.varianten.length}
                  onClick={() => void machen(() => versionFreigeben(v.id), t('katalog.freigegeben'))}
                >
                  {t('katalog.freigeben')}
                </button>
                <button
                  type="button"
                  className="knopf knopf--klein"
                  onClick={() => void machen(() => versionAblehnen(v.id), t('katalog.abgelehnt'))}
                >
                  {t('katalog.ablehnen')}
                </button>
              </span>
            )}
          </li>
        ))}
      </ul>

      <h3>{t('katalog.svgHochladen')}</h3>
      <p className="hinweis-klein">{t('katalog.svgHinweis')}</p>
      <div className="raster">
        <label className="feld">
          {t('katalog.datei')}
          <input type="file" accept=".svg,image/svg+xml" onChange={(e) => setDatei(e.target.files?.[0] ?? null)} />
        </label>
        <label className="feld">
          {t('katalog.variantenSchluessel')}
          <input
            value={schluessel}
            onChange={(e) => setSchluessel(e.target.value)}
            placeholder='z. B. {"arms": "up"}'
          />
        </label>
      </div>
      <button type="button" className="knopf knopf--klein" disabled={!datei} onClick={() => void hochladen()}>
        {entwurf ? t('katalog.zuEntwurf').replace('{nr}', String(entwurf.nr)) : t('katalog.alsNeueVersion')}
      </button>

      <KatalogKi
        objekt={objekt.id}
        name={objekt.name}
        onFertig={(id) => (id === objekt.id ? onGeaendert() : onOeffnen(id))}
      />
    </div>
  );
}

/** Neues Objekt anlegen; mit `geschichteId` gilt es zunächst nur in dieser Geschichte (docs/03 Nr. 143). */
export function NeuesObjektDialog({
  onSchliessen,
  onAngelegt,
  geschichteId,
}: {
  onSchliessen: () => void;
  onAngelegt: (id: string) => void;
  geschichteId?: string;
}) {
  const [name, setName] = useState('');
  const [kategorie, setKategorie] = useState('dinge');
  const [datei, setDatei] = useState<File | null>(null);
  const [mitKi, setMitKi] = useState(false);
  const [beschreibung, setBeschreibung] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const [ergebnis, setErgebnis] = useState<KiKatalogErgebnis | null>(null);
  const [fehler, setFehler] = useState('');

  const anlegen = async () => {
    setFehler('');
    setErgebnis(null);
    setLaeuft(true);
    try {
      if (mitKi) {
        // Die KI legt das Objekt selbst als Entwurf an (auch wenn die Grafik abgelehnt wird, mit Bericht).
        const e = await kiKatalog({
          art: 'neu',
          name: name.trim(),
          kategorie,
          beschreibung: beschreibung.trim(),
          geschichte_id: geschichteId,
        });
        // In der Geschichte gleich benutzbar machen; der Admin prüft das Ergebnis dort selbst
        if (e.ok && geschichteId) await versionFreigeben(e.version_id);
        if (e.ok) onAngelegt(e.objekt_id);
        else setErgebnis(e);
        return;
      }
      const o = await katalogObjektAnlegen({
        id: kennung(name),
        name: name.trim(),
        kategorie,
        charakterbogen: { quelle: 'upload' },
        geschichte_id: geschichteId,
      });
      if (datei) {
        const v = await neueKatalogVersion(o.id, t('katalog.upload'));
        await varianteHochladen(v.id, datei);
        if (geschichteId) await versionFreigeben(v.id);
      }
      onAngelegt(o.id);
    } catch (e) {
      setFehler((e as Error).message);
    } finally {
      setLaeuft(false);
    }
  };

  return (
    <Dialog titel={t('katalog.neuTitel')} onSchliessen={onSchliessen}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void anlegen();
        }}
      >
        <label className="feld">
          {t('katalog.name')}
          <input value={name} autoFocus onChange={(e) => setName(e.target.value)} />
        </label>
        <p className="hinweis-klein">
          {t('katalog.kennung')}: <code>{kennung(name) || '…'}</code>
        </p>
        <label className="feld">
          {t('katalog.kategorie')}
          <select value={kategorie} onChange={(e) => setKategorie(e.target.value)}>
            {KATEGORIEN.map(([k, n]) => (
              <option key={k} value={k}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="feld feld--zeile">
          <input type="checkbox" checked={mitKi} onChange={(e) => setMitKi(e.target.checked)} />✨ {t('kikat.neuMitKi')}
        </label>
        {mitKi ? (
          <label className="feld">
            {t('kikat.neuBeschreibung')}
            <textarea
              rows={3}
              value={beschreibung}
              placeholder={t('kikat.neuPlatzhalter')}
              onChange={(e) => setBeschreibung(e.target.value)}
            />
          </label>
        ) : (
          <label className="feld">
            {t('katalog.datei')}
            <input type="file" accept=".svg,image/svg+xml" onChange={(e) => setDatei(e.target.files?.[0] ?? null)} />
          </label>
        )}
        <p className="hinweis-klein">{mitKi ? t('kikat.kosten') : t('katalog.neuHinweis')}</p>
        {laeuft && mitKi && <p role="status">{t('kikat.zeichnet')}</p>}
        {ergebnis && !ergebnis.ok && <KiErgebnis e={ergebnis} />}
        {fehler && (
          <p className="hinweis-klein" role="alert">
            {fehler}
          </p>
        )}
        <div className="dialog__knoepfe">
          <button type="button" className="knopf" onClick={onSchliessen}>
            <Icon name="schliessen" gross={18} /> {t('dialog.abbrechen')}
          </button>
          {ergebnis && !ergebnis.ok ? (
            <button type="button" className="knopf knopf--abspielen" onClick={() => onAngelegt(ergebnis.objekt_id)}>
              {t('kikat.oeffnen')}
            </button>
          ) : (
            <button
              type="submit"
              className="knopf knopf--abspielen"
              disabled={!kennung(name) || laeuft || (mitKi && beschreibung.trim().length < 3)}
            >
              <Icon name="plus" gross={18} /> {t('neu.anlegen')}
            </button>
          )}
        </div>
      </form>
    </Dialog>
  );
}
