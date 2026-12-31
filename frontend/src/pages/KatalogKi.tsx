// „✨ Mit KI“ im Katalog (WP-11, docs/03 Nr. 111): neue Version, neue Variante oder Kopie eines Objekts.
import { useState } from 'react';
import { apiUrl } from '../api/basis';
import { kiKatalog, type KiKatalogErgebnis } from '../api/ki';
import { useKatalog } from '../app/katalog';
import { GrossAnsicht } from '../components/GrossAnsicht';
import { vorschauViewBox } from '../editor/katalogMeta';
import { t } from '../i18n';
import { DEFAULT_P, symbolSvg } from '../render';

type Art = 'version' | 'variante' | 'kopie';

/** Aktuelle Grafik als Referenz: freigegebenes SVG oder die Platzhaltergrafik. */
async function referenz(objekt: string, svgUrl?: string): Promise<string | undefined> {
  if (svgUrl) return (await fetch(svgUrl)).text();
  try {
    return symbolSvg(objekt, {}, DEFAULT_P, vorschauViewBox(objekt));
  } catch {
    return undefined;
  }
}

export function KiErgebnis({ e }: { e: KiKatalogErgebnis }) {
  const maengel = [...(e.bericht.abgelehnt?.fehler ?? []), ...(e.bericht.abgelehnt?.stil ?? [])];
  return (
    <div className={`ki-vorschlag${e.ok ? '' : ' ki-vorschlag--abgelehnt'}`} role="status">
      {e.ok ? (
        <>
          <p>
            <b>{t('kikat.ok')}</b>
            {e.versuche > 1 ? ` ${t('kikat.nachgebessert')}` : ''}
          </p>
          {e.variante_url && (
            <GrossAnsicht src={apiUrl(e.variante_url)} titel={t('kikat.ergebnis')} className="katalog-seite__gross" />
          )}
          {(e.bericht.hinweise ?? []).length > 0 && (
            <p className="hinweis-klein">{(e.bericht.hinweise ?? []).join(' · ')}</p>
          )}
        </>
      ) : (
        <>
          <p>
            <b>{t('kikat.abgelehnt')}</b>
          </p>
          <ul className="ki-abgelehnt">
            {maengel.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export function KatalogKi({
  objekt,
  name,
  onFertig,
}: {
  objekt: string;
  name: string;
  onFertig: (objektId: string) => void;
}) {
  const { svgUrl } = useKatalog();
  const [art, setArt] = useState<Art>('version');
  const [beschreibung, setBeschreibung] = useState('');
  const [achse, setAchse] = useState('');
  const [wert, setWert] = useState('');
  const [neuerName, setNeuerName] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  const [ergebnis, setErgebnis] = useState<KiKatalogErgebnis | null>(null);
  const [fehler, setFehler] = useState('');

  const los = async () => {
    setLaeuft(true);
    setFehler('');
    setErgebnis(null);
    try {
      const e = await kiKatalog({
        art,
        objekt_id: objekt,
        beschreibung: beschreibung.trim(),
        referenz_svg: await referenz(objekt, svgUrl[objekt]),
        ...(art === 'variante' ? { achse: achse.trim(), wert: wert.trim() } : {}),
        ...(art === 'kopie' && neuerName.trim() ? { name: neuerName.trim() } : {}),
      });
      setErgebnis(e);
      onFertig(e.objekt_id);
    } catch (err) {
      setFehler((err as Error).message);
    }
    setLaeuft(false);
  };

  const bereit =
    beschreibung.trim().length >= 3 && (art !== 'variante' || (/^[a-z][a-z0-9_]*$/.test(achse.trim()) && wert.trim()));
  return (
    <section className="ki-prompt" aria-label={t('kikat.titel')}>
      <h2>✨ {t('kikat.titel')}</h2>
      <div className="wahl" role="group" aria-label={t('kikat.art')}>
        {(['version', 'variante', 'kopie'] as const).map((a) => (
          <button key={a} type="button" className="wahl__knopf" aria-pressed={art === a} onClick={() => setArt(a)}>
            {t(`kikat.art.${a}`)}
          </button>
        ))}
      </div>
      <p className="hinweis-klein">{t(`kikat.hinweis.${art}`).replace('{name}', name)}</p>
      {art === 'variante' && (
        <div className="raster">
          <label className="feld">
            {t('kikat.achse')}
            <input
              value={achse}
              placeholder="z. B. halsband"
              onChange={(e) => setAchse(e.target.value.toLowerCase())}
            />
          </label>
          <label className="feld">
            {t('kikat.wert')}
            <input value={wert} placeholder="z. B. rot" onChange={(e) => setWert(e.target.value)} />
          </label>
        </div>
      )}
      {art === 'kopie' && (
        <label className="feld">
          {t('kikat.neuerName')}
          <input value={neuerName} placeholder={`${name} (Kopie)`} onChange={(e) => setNeuerName(e.target.value)} />
        </label>
      )}
      <label className="feld">
        {t('kikat.beschreibung')}
        <textarea
          rows={2}
          value={beschreibung}
          maxLength={1000}
          placeholder={t('kikat.platzhalter')}
          onChange={(e) => setBeschreibung(e.target.value)}
        />
      </label>
      <button
        type="button"
        className="knopf knopf--klein knopf--ki"
        disabled={laeuft || !bereit}
        onClick={() => void los()}
      >
        {laeuft ? t('kikat.zeichnet') : t('kikat.los')}
      </button>
      <p className="hinweis-klein">{t('kikat.kosten')}</p>
      {fehler && (
        <p className="hinweis-klein" role="alert">
          {fehler}
        </p>
      )}
      {ergebnis && <KiErgebnis e={ergebnis} />}
    </section>
  );
}
