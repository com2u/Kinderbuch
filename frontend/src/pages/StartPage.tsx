import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ladeBilder, type Bild } from '../api/bilder';
import { ladeUebersicht, type Kachel as GeschichtenKachel } from '../api/geschichten';
import { useRolle } from '../app/rolle';
import { ApiStatus } from '../components/ApiStatus';
import { Bunt, FamilieSchema } from '../components/Bunt';
import { KatalogSzene, KiSzene, MusikSzene } from '../components/AdminSzenen';
import { Kopf } from '../components/Kopf';
import { vorschauViewBox } from '../editor/katalogMeta';
import { SeitenBild } from '../components/SeitenBild';
import { Icon, type SymbolName } from '../components/Symbol';
import { useFamilie } from '../personalisierung/familie';
import { t, type TextKey } from '../i18n';
import { DEFAULT_P, fillText, symbolSvg, type Personalisierung } from '../render';

const objektBild = (objekt: string, p: Record<string, unknown>, P: Personalisierung) =>
  'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(symbolSvg(objekt, p, P, vorschauViewBox(objekt)));

/** Familie für die Nutzerverwaltung: Mama, Kind und Papa aus dem Katalog. */
function FamilieSzene({ P }: { P: Personalisierung }) {
  const figuren: [string, Record<string, unknown>][] = [
    ['elternteil', { rolle: 'mama', arms: 'down' }],
    ['kind', { arms: 'wave' }],
    ['elternteil', { rolle: 'papa', arms: 'down' }],
  ];
  return (
    <span className="admin-kachel__familie">
      {figuren.map(([o, p], i) => (
        <img key={i} src={objektBild(o, p, P)} alt="" className={`admin-kachel__bild admin-kachel__bild--${i}`} />
      ))}
    </span>
  );
}

/** Verwaltungskachel: kleine Szene zum Thema, Symbol-Plakette in der Ecke, Titel darunter; Erklärung im Tooltip. */
function AdminKachel({
  zu,
  symbol,
  titel,
  text,
  farbe,
  szene,
}: {
  zu: string;
  symbol: SymbolName;
  titel: TextKey;
  text: TextKey;
  farbe: string;
  szene: React.ReactNode;
}) {
  return (
    <Link
      to={zu}
      className="admin-kachel"
      style={{ '--ak': farbe } as React.CSSProperties}
      aria-label={`${t(titel)}: ${t(text)}`}
      data-tip={t(text)}
    >
      <span className="admin-kachel__szene" aria-hidden="true">
        {szene}
        <span className="admin-kachel__kreis">
          <Icon name={symbol} gross={26} />
        </span>
      </span>
      <h2>{t(titel)}</h2>
    </Link>
  );
}

/** Große Einstiegskachel mit Bild: zeigt, was dahintersteckt (docs/03 Nr. 139). */
function Einstieg({
  zu,
  farbe,
  titel,
  text,
  symbol,
  children,
}: {
  zu: string;
  farbe: 'blau' | 'orange' | 'gruen';
  titel: TextKey;
  text: TextKey;
  symbol: SymbolName;
  children?: React.ReactNode;
}) {
  return (
    <Link to={zu} className={`st-kachel st-kachel--${farbe}`} aria-label={`${t(titel)}: ${t(text)}`} data-tip={t(text)}>
      <span className="st-kachel__bild" aria-hidden="true">
        {children ?? <Icon name={symbol} gross={72} />}
      </span>
      <span className="st-kachel__titel">
        <Icon name={symbol} gross={26} />
        <h2>{t(titel)}</h2>
      </span>
    </Link>
  );
}

export function StartPage() {
  const { rolle } = useRolle();
  const familie = useFamilie();
  const P = useMemo(() => ({ ...DEFAULT_P, ...familie.werte }) as Personalisierung, [familie.werte]);
  const [geschichten, setGeschichten] = useState<GeschichtenKachel[]>([]);
  const [bilder, setBilder] = useState<Bild[]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    ladeUebersicht(ctrl.signal).then(
      (r) => setGeschichten(Array.isArray(r) ? r.flatMap((x) => x.geschichten ?? []) : []),
      () => {},
    );
    ladeBilder(ctrl.signal).then(
      (b) => setBilder(Array.isArray(b) ? b : []),
      () => {},
    );
    return () => ctrl.abort();
  }, []);

  const held = geschichten.find((g) => g.id === 'geburtstagsmorgen') ?? geschichten[0];
  const faecher = geschichten.filter((g) => g !== held).slice(0, 2);
  const hatName = Boolean(familie.werte.name);

  return (
    <div className="start start--neu">
      <Kopf />
      <main className="start__inhalt">
        <section className="st-hero" aria-labelledby="st-titel">
          <div className="st-hero__text">
            <h1 id="st-titel">{hatName ? t('start.hallo').replace('{name}', P.name) : t('start.title')}</h1>
            <p className="start__lead">{hatName ? t('start.frage') : t('start.lead')}</p>
            {rolle !== 'kind' && (
              <div className="st-hero__knoepfe">
                {held && (
                  <Link to={`/geschichten/${held.id}`} className="knopf knopf--abspielen st-hero__los">
                    <Icon name="play" gross={20} />
                    {t('start.los')}
                  </Link>
                )}
                <Link to="/hilfe" className="knopf st-hero__hilfe" data-tip={t('start.hilfe.text')}>
                  <Bunt name="hilfe" gross={28} />
                  {t('start.hilfe')}
                </Link>
              </div>
            )}
          </div>
          {held && (
            <Link
              to={`/geschichten/${held.id}`}
              className="st-hero__bild"
              aria-label={fillText(held.titel, P)}
              data-tip={fillText(held.titel, P)}
            >
              <SeitenBild seite={held.titelseite} P={P} alt="" />
            </Link>
          )}
        </section>

        <div className="st-kacheln">
          <Einstieg
            zu="/geschichten"
            farbe="orange"
            titel="start.geschichten"
            text="start.geschichten.text"
            symbol="buch"
          >
            {faecher.length > 0 && (
              <span className="st-faecher">
                {faecher.map((g, i) => (
                  <span key={g.id} className={`st-faecher__blatt st-faecher__blatt--${i}`}>
                    <SeitenBild seite={g.titelseite} P={P} alt="" />
                  </span>
                ))}
              </span>
            )}
          </Einstieg>
          <Einstieg zu="/bilder" farbe="blau" titel="start.bilder" text="start.bilder.text" symbol="bild">
            {bilder[0] && (
              <span className="st-vorschau">
                <SeitenBild seite={bilder[0].daten} P={P} alt="" />
              </span>
            )}
          </Einstieg>
          <Einstieg zu="/familie" farbe="gruen" titel="familie.titel" text="familie.kachel" symbol="familie">
            <svg className="st-familie" viewBox="0 0 48 48" aria-hidden="true">
              <FamilieSchema farbig={hatName} />
            </svg>
          </Einstieg>
        </div>

        {rolle === 'admin' && (
          <nav className="kacheln kacheln--admin" aria-label={t('start.verwaltung')}>
            <AdminKachel
              zu="/admin/katalog"
              szene={<KatalogSzene />}
              farbe="#2e86de"
              symbol="katalog"
              titel="start.katalog"
              text="start.katalog.text"
            />
            <AdminKachel
              zu="/admin/ki"
              szene={<KiSzene />}
              farbe="#8e5bd6"
              symbol="roboter"
              titel="start.ki"
              text="start.ki.text"
            />
            <AdminKachel
              zu="/admin/nutzer"
              szene={<FamilieSzene P={P} />}
              farbe="#5cb85c"
              symbol="benutzer"
              titel="nutzer.titel"
              text="start.nutzer.text"
            />
            <AdminKachel
              zu="/admin/musik"
              szene={<MusikSzene />}
              farbe="#e76f51"
              symbol="musik"
              titel="musik.titel"
              text="start.musik.text"
            />
          </nav>
        )}
        <ApiStatus />
      </main>
    </div>
  );
}
