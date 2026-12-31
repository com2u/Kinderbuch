import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { NichtGefunden, geschichteLoeschen, ladeGeschichte, type Geschichte } from '../api/geschichten';
import { Kopf } from '../components/Kopf';
import { SeitenBild } from '../components/SeitenBild';
import { t } from '../i18n';
import { darfBearbeiten, useRolle } from '../app/rolle';
import { PdfDialog } from '../components/PdfDialog';
import { Rueckfrage } from '../components/Rueckfrage';
import { Bunt, BuntKnopf } from '../components/Bunt';
import { Seitenzaehler } from '../components/Seitenzaehler';
import { StufenWahl } from '../components/StufenWahl';
import { Icon, IconKnopf } from '../components/Symbol';
import { ElternTor } from '../components/ElternTor';
import { Karten } from '../personalisierung/Karten';
import { felderDerGeschichte, figurenDerGeschichte, objektKarten } from '../personalisierung/felder';
import { ObjektKarten } from '../personalisierung/ObjektKarten';
import { ladeEigenschaften, type ObjektEigenschaften } from '../api/katalog';
import { useProjekt } from '../personalisierung/useProjekt';
import { useFamilienWerte } from '../personalisierung/useFamilienWerte';
import { DEFAULT_P, fillText, textAktiv, type Personalisierung, type Stufe } from '../render';
import { Buehne } from './Buehne';
import { SEITE_FERTIG_MS } from './ablauf';
import { musikDerSeite, useHintergrundMusik } from './musik';
import { Toneinstellungen } from './Toneinstellungen';
import {
  VORLESBAR,
  seiteVorladen,
  sichtbar,
  sprechText,
  stimmeFuer,
  useVorleseDienst,
  useVorleser,
  vorleseListe,
  type VorleseArt,
} from './vorlesen';

const reduzierteBewegung = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

type Ansicht = 'morph' | 'start' | 'ende';

export function PlayerPage() {
  const { id = '', nr } = useParams();
  const navigate = useNavigate();
  const fpsAnzeigen = useSearchParams()[0].has('fps');
  // Geladenes zusammen mit seiner ID merken: Wechselt die ID, gilt es sofort als „lädt noch“
  const [geladen, setGeladen] = useState<{ id: string; g?: Geschichte; fehler?: 'fehler' | 'weg' }>({ id: '' });
  const geschichte = geladen.id === id ? (geladen.g ?? null) : null;
  const fehler = geladen.id === id ? (geladen.fehler ?? null) : null;
  const { rolle } = useRolle();
  const projekt = useProjekt(id);
  const pers = useFamilienWerte(projekt);
  const [offenPers, setOffenPers] = useState(false);
  const [pdfOffen, setPdfOffen] = useState(false);
  const [loeschenFrage, setLoeschenFrage] = useState(false);
  const [loeschFehler, setLoeschFehler] = useState('');
  // Filmstreifen unten: Standard aus; wer ihn einschaltet, behält ihn bis zum Schließen des Browser-Tabs
  const [film, setFilm] = useState(() => {
    try {
      return sessionStorage.getItem('rpf.film') === 'an';
    } catch {
      return false;
    }
  });
  const filmUmschalten = () =>
    setFilm((f) => {
      try {
        sessionStorage.setItem('rpf.film', f ? 'aus' : 'an');
      } catch {
        /* ohne Speicher gilt es nur bis zum Neuladen */
      }
      return !f;
    });
  const [abspielen, setAbspielen] = useState(false);
  const [ansicht, setAnsicht] = useState<Ansicht>('morph');
  const [lauf, setLauf] = useState(0);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    ladeGeschichte(id, ctrl.signal)
      .then((g) => {
        setGeladen({ id, g });
      })
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setGeladen({ id, fehler: e instanceof NichtGefunden ? 'weg' : 'fehler' });
      });
    return () => ctrl.abort();
  }, [id]);

  const anzahl = geschichte?.seiten.length ?? 0;
  const seiteNr = Math.min(Math.max(1, Number(nr) || 1), Math.max(1, anzahl));
  const seite = geschichte?.seiten[seiteNr - 1];
  // Standardwerte + gespeicherte Personalisierung; die Textstufe passt sich den Stufen der Geschichte an
  const stufenDerGeschichte = geschichte?.steckbrief.stufen;
  const P: Personalisierung = useMemo(() => {
    const p = { ...DEFAULT_P, ...pers.werte } as Personalisierung;
    if (stufenDerGeschichte?.length && !stufenDerGeschichte.includes(p.stufe)) p.stufe = stufenDerGeschichte[0];
    return p;
  }, [pers.werte, stufenDerGeschichte]);
  const stufe = P.stufe;
  const setStufe = (s: Stufe) => pers.setze({ stufe: s });
  const felder = useMemo(() => (geschichte ? felderDerGeschichte(geschichte) : new Set<never>()), [geschichte]);
  const figuren = useMemo(() => (geschichte ? figurenDerGeschichte(geschichte) : new Set<never>()), [geschichte]);
  const darfPersonalisieren = rolle !== 'kind';

  // Eigenschaften aus dem Katalog (Paket D): zusätzliche Karten für Objekte dieser Geschichte
  const [katalogEig, setKatalogEig] = useState<ObjektEigenschaften[]>([]);
  useEffect(() => {
    if (!darfPersonalisieren) return;
    const ctrl = new AbortController();
    ladeEigenschaften(ctrl.signal).then(setKatalogEig, () => {});
    return () => ctrl.abort();
  }, [darfPersonalisieren]);
  const extraKarten = useMemo(
    () => (geschichte ? objektKarten(geschichte, katalogEig, P) : []),
    [geschichte, katalogEig, P],
  );

  // Vorlesen und Musik (WP-16): Einstellung der Familie, sonst Vorgabe der Geschichte
  const vorleseArt: VorleseArt = P.vorlesen ?? (geschichte?.steckbrief.vorlesen as VorleseArt | undefined) ?? 'knopf';
  const { bereit: stimme } = useVorleseDienst();
  const vorleser = useVorleser(stimme);
  const steckbrief = useMemo(() => geschichte?.steckbrief ?? {}, [geschichte]);
  const musikId = geschichte ? musikDerSeite(seite?.daten, geschichte.steckbrief) : null;
  const musikAn = P.musik !== false;
  useHintergrundMusik(musikId, musikAn, P.lautstaerke ?? 40, vorleser.spricht);
  const PRef = useRef(P);
  useEffect(() => {
    PRef.current = P;
  }, [P]);

  // Hat das Bild das Endbild erreicht? (für Texte, die erst am Ende erscheinen)
  const laufKey = `${lauf}-${seiteNr}`;
  const [morphFertig, setMorphFertig] = useState('');
  useEffect(() => {
    if (ansicht !== 'morph') return;
    const id = window.setTimeout(() => setMorphFertig(laufKey), SEITE_FERTIG_MS);
    return () => window.clearTimeout(id);
  }, [ansicht, laufKey]);
  const endeErreicht = ansicht === 'ende' || (ansicht === 'morph' && (morphFertig === laufKey || reduzierteBewegung()));

  // Automatisch vorlesen: bei jeder neuen Seite bzw. jedem neuen Durchlauf
  const { liesListe, stop: vorlesenStop } = vorleser;
  const seitenDaten = seite?.daten;
  useEffect(() => {
    if (!seitenDaten) return;
    if (vorleseArt !== 'auto' || !stimme) {
      vorlesenStop();
      return;
    }
    const P0 = PRef.current;
    const ende = ansicht === 'ende' || (ansicht === 'morph' && reduzierteBewegung());
    const liste = vorleseListe(seitenDaten, P0)
      .filter((e) => ansicht === 'morph' || sichtbar(seitenDaten.texte[e.index], ende))
      .map((e) => ({
        index: e.index,
        text: sprechText(seitenDaten.texte[e.index], P0),
        stimme: stimmeFuer(seitenDaten.texte[e.index], steckbrief),
        ab: e.ende && ansicht === 'morph' && !reduzierteBewegung() ? SEITE_FERTIG_MS : 0,
      }));
    liesListe(liste);
    return () => vorlesenStop();
  }, [seitenDaten, lauf, ansicht, vorleseArt, stimme, steckbrief, liesListe, vorlesenStop]);

  // Texte dieser und der nächsten Seite schon erzeugen lassen, damit ▶ ohne Wartezeit spielt
  const naechsteDaten = geschichte?.seiten[seiteNr]?.daten;
  useEffect(() => {
    if (!stimme || vorleseArt === 'aus') return;
    seiteVorladen(seitenDaten, PRef.current, steckbrief);
    const id = window.setTimeout(() => seiteVorladen(naechsteDaten, PRef.current, steckbrief), 1500);
    return () => window.clearTimeout(id);
  }, [seitenDaten, naechsteDaten, stimme, vorleseArt, steckbrief]);

  const gehe = useCallback(
    (ziel: number) => {
      if (!geschichte) return;
      const n = Math.min(Math.max(1, ziel), geschichte.seiten.length);
      setAnsicht('morph');
      setLauf((l) => l + 1);
      navigate(`/geschichten/${geschichte.id}/seite/${n}${fpsAnzeigen ? '?fps=1' : ''}`, { replace: true });
    },
    [geschichte, navigate, fpsAnzeigen],
  );

  const seiteWeiter = useCallback(() => {
    if (seiteNr < anzahl) gehe(seiteNr + 1);
    else setAbspielen(false);
  }, [seiteNr, anzahl, gehe]);
  // Beim Abspielen wartet das Blättern, bis zu Ende vorgelesen ist
  const { spricht, danach } = vorleser;
  const seiteFertig = useCallback(() => {
    if (spricht) danach(seiteWeiter);
    else seiteWeiter();
  }, [spricht, danach, seiteWeiter]);

  const umschalten = useCallback(() => {
    setAbspielen((a) => {
      if (!a) {
        setAnsicht('morph');
        setLauf((l) => l + 1);
      }
      return !a;
    });
  }, []);

  const vollbild = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void playerRef.current?.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const taste = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const aktion: Record<string, () => void> = {
        ArrowRight: () => gehe(seiteNr + 1),
        PageDown: () => gehe(seiteNr + 1),
        ArrowLeft: () => gehe(seiteNr - 1),
        PageUp: () => gehe(seiteNr - 1),
        Home: () => gehe(1),
        End: () => gehe(anzahl),
        ' ': umschalten,
        f: vollbild,
      };
      const f = aktion[e.key];
      if (f) {
        e.preventDefault();
        f();
      }
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [gehe, seiteNr, anzahl, umschalten, vollbild]);

  if (fehler || !geschichte || !seite) {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: t('nav.geschichten'), zu: '/geschichten', bild: 'geschichten' }]} />
        <main className="reihen">
          <p className="hinweis">
            {fehler === 'weg' ? t('laden.nichtGefunden') : fehler ? t('laden.fehler') : t('laden')}
          </p>
          {fehler && <Link to="/geschichten">{t('laden.zurueck')}</Link>}
        </main>
      </div>
    );
  }

  const titel = fillText(geschichte.titel, P);
  const stufen = geschichte.steckbrief.stufen ?? [];
  const festT = ansicht === 'start' ? 0 : ansicht === 'ende' ? 1 : null;
  const kind = rolle === 'kind';
  const { stand } = vorleser;
  const knoepfe =
    vorleseArt !== 'aus' && stimme
      ? seite.daten.texte.flatMap((tx, i) =>
          VORLESBAR.has(tx.typ) && textAktiv(tx, P) && sichtbar(tx, endeErreicht) && sprechText(tx, P)
            ? [
                <button
                  key={i}
                  type="button"
                  className={`vorlese-knopf${kind ? ' vorlese-knopf--kind' : ''}`}
                  style={{ left: `${((tx.x + tx.w) / 297) * 100}%`, top: `${(tx.y / 210) * 100}%` }}
                  aria-label={stand.index === i ? t('player.vorlesenStop') : t('player.textVorlesen')}
                  data-tip={stand.index === i ? t('player.vorlesenStop') : t('player.textVorlesen')}
                  aria-pressed={stand.index === i}
                  aria-busy={stand.index === i && vorleser.laedt}
                  onClick={() => vorleser.lies(i, sprechText(tx, P), stimmeFuer(tx, steckbrief))}
                >
                  <Icon
                    name={stand.index === i ? (vorleser.laedt ? 'nochmal' : 'stop') : 'play'}
                    gross={kind ? 30 : 18}
                  />
                </button>,
              ]
            : [],
        )
      : [];
  const gelesen = stand.index !== null ? seite.daten.texte[stand.index] : undefined;
  const untertitel =
    !kind && gelesen && stand.text ? (
      <p
        className={`vorlese-zeile${gelesen.y + (gelesen.h ?? 20) / 2 > 105 ? ' vorlese-zeile--oben' : ''}`}
        aria-hidden="true"
        data-testid="vorlese-zeile"
      >
        {stand.wort ? (
          <>
            {stand.text.slice(0, stand.wort[0])}
            <mark>{stand.text.slice(stand.wort[0], stand.wort[0] + stand.wort[1])}</mark>
            {stand.text.slice(stand.wort[0] + stand.wort[1])}
          </>
        ) : (
          stand.text
        )}
      </p>
    ) : null;
  const buehne = (
    <Buehne
      seite={seite.daten}
      P={P}
      lauf={lauf}
      festT={festT}
      abspielen={abspielen}
      onSeiteFertig={seiteFertig}
      onWischen={(r) => gehe(seiteNr + r)}
      label={`${titel}, ${t('player.seite')} ${seiteNr}: ${seite.name}`}
      fpsAnzeigen={fpsAnzeigen}
      liest={stand.index}
      ebene={
        knoepfe.length || untertitel ? (
          <>
            {knoepfe}
            {untertitel}
          </>
        ) : undefined
      }
    />
  );

  // Kind-Modus (docs/03 Nr. 128): nur das Bild; große Knöpfe liegen im Bild, keine Miniaturen, keine Leiste.
  if (rolle === 'kind') {
    return (
      <div className="player player--kind" ref={playerRef}>
        <div className="player__buehne">
          <div className="kind-rahmen">
            {buehne}
            <Link className="kind-knopf kind-knopf--heim" to="/geschichten" aria-label={t('player.zuAllen')}>
              <Icon name="haus" gross={34} />
            </Link>
            <button
              type="button"
              className="kind-knopf kind-knopf--zurueck"
              onClick={() => gehe(seiteNr - 1)}
              disabled={seiteNr <= 1}
              aria-label={t('player.zurueck')}
            >
              <Icon name="links" gross={40} />
            </button>
            <button
              type="button"
              className="kind-knopf kind-knopf--weiter"
              onClick={() => gehe(seiteNr + 1)}
              disabled={seiteNr >= anzahl}
              aria-label={t('player.weiter')}
            >
              <Icon name="rechts" gross={40} />
            </button>
            <button
              type="button"
              className="kind-knopf kind-knopf--abspielen"
              onClick={umschalten}
              aria-label={abspielen ? t('player.pause') : t('player.abspielen')}
              aria-pressed={abspielen}
            >
              <Icon name={abspielen ? 'pause' : 'play'} gross={40} />
            </button>
            <span className="visually-hidden" aria-live="polite">
              {t('player.seite')} {seiteNr} {t('player.von')} {anzahl}
            </span>
          </div>
        </div>
        <div className="kind-rollen">
          <ElternTor />
        </div>
      </div>
    );
  }

  return (
    <div className={`player${offenPers && darfPersonalisieren ? ' player--pers' : ''}`} ref={playerRef}>
      <Kopf krumen={[{ text: t('nav.geschichten'), zu: '/geschichten', bild: 'geschichten' }, { text: titel }]} />

      <div className="player__buehne">{buehne}</div>

      <div className="player__leiste">
        <div className="player__navi">
          <IconKnopf
            symbol="links"
            titel={t('player.zurueck')}
            onClick={() => gehe(seiteNr - 1)}
            disabled={seiteNr <= 1}
          />
          <IconKnopf
            symbol={abspielen ? 'pause' : 'play'}
            className="knopf--abspielen"
            titel={abspielen ? t('player.pause') : t('player.abspielen')}
            onClick={umschalten}
            aria-pressed={abspielen}
          />
          <IconKnopf
            symbol="rechts"
            titel={t('player.weiter')}
            onClick={() => gehe(seiteNr + 1)}
            disabled={seiteNr >= anzahl}
          />
          <Seitenzaehler nr={seiteNr} anzahl={anzahl} />
        </div>

        <div className="player__optionen">
          <div className="gruppe" role="group">
            {(['start', 'ende'] as const).map((a) => (
              <BuntKnopf
                key={a}
                name={a === 'start' ? 'startbild' : 'endbild'}
                titel={t(a === 'start' ? 'player.startbild' : 'player.endbild')}
                aria-pressed={ansicht === a}
                onClick={() => {
                  setAbspielen(false);
                  setAnsicht(ansicht === a ? 'morph' : a);
                  setLauf((l) => l + 1);
                }}
              />
            ))}
            <IconKnopf
              symbol="nochmal"
              titel={t('player.nochmal')}
              onClick={() => {
                setAnsicht('morph');
                setLauf((l) => l + 1);
              }}
            />
          </div>
          {stufen.length > 1 && <StufenWahl stufen={stufen} wert={stufe} onWahl={setStufe} />}
          {darfPersonalisieren && (
            <button
              type="button"
              className="knopf knopf--symbol knopf--bunt knopf--pers"
              aria-pressed={offenPers}
              aria-expanded={offenPers}
              aria-controls="personalisieren"
              onClick={() => setOffenPers((o) => !o)}
              aria-label={t('pers.knopf')}
              data-tip={t('pers.knopfTip')}
            >
              <Bunt name="personalisieren" gross={32} />
            </button>
          )}
          {darfBearbeiten(rolle) && <BuntKnopf name="pdf" titel={t('pdf.knopf')} onClick={() => setPdfOffen(true)} />}
          {(geschichte.bearbeitbar ?? rolle === 'admin') && (
            <Link
              className="knopf knopf--symbol knopf--bunt knopf--link"
              to={`/editor/${geschichte.id}/seite/${seiteNr}`}
              aria-label={t('player.bearbeiten')}
              data-tip={t('player.bearbeiten')}
            >
              <Bunt name="stift" gross={32} />
            </Link>
          )}
          {(geschichte.bearbeitbar ?? rolle === 'admin') && (
            <BuntKnopf
              name="loeschen"
              titel={t('geschichte.loeschen')}
              onClick={() => {
                setLoeschFehler('');
                setLoeschenFrage(true);
              }}
            />
          )}
          <div className="gruppe" role="group" aria-label={t('pers.ton.titel')}>
            <IconKnopf
              symbol={vorleser.spricht ? 'stop' : 'vorlesen'}
              titel={
                !stimme ? t('player.keineStimme') : vorleser.spricht ? t('player.vorlesenStop') : t('player.vorlesen')
              }
              disabled={!stimme}
              aria-pressed={vorleser.spricht}
              onClick={() =>
                vorleser.spricht
                  ? vorleser.stop()
                  : vorleser.liesListe(
                      vorleseListe(seite.daten, P)
                        .filter((e) => sichtbar(seite.daten.texte[e.index], endeErreicht))
                        .map((e) => ({
                          index: e.index,
                          text: sprechText(seite.daten.texte[e.index], P),
                          stimme: stimmeFuer(seite.daten.texte[e.index], steckbrief),
                        })),
                    )
              }
            />
            {musikId !== null && (
              <IconKnopf
                symbol="musik"
                className={musikAn ? '' : 'knopf--aus'}
                titel={musikAn ? t('player.musikAus') : t('player.musikAn')}
                aria-pressed={musikAn}
                onClick={() => pers.setze({ musik: !musikAn })}
              />
            )}
          </div>
          <BuntKnopf
            name="filmstreifen"
            className={film ? '' : 'knopf--aus'}
            titel={film ? t('player.filmAus') : t('player.filmAn')}
            aria-pressed={film}
            onClick={filmUmschalten}
          />
          <IconKnopf
            symbol="vollbild"
            titel={`${t('player.vollbild')} (F)`}
            aria-label={t('player.vollbild')}
            onClick={vollbild}
          />
        </div>
      </div>

      {film && (
        <nav className="miniaturen" aria-label={t('player.miniaturen')}>
          {geschichte.seiten.map((s) => (
            <button
              key={s.nr}
              type="button"
              className="miniatur"
              aria-current={s.nr === seiteNr ? 'page' : undefined}
              aria-label={`${t('player.zuSeite')} ${s.nr}: ${s.name}`}
              onClick={() => gehe(s.nr)}
            >
              <SeitenBild seite={s.daten} P={P} alt="" />
              <span>{s.nr}</span>
            </button>
          ))}
        </nav>
      )}

      {offenPers && darfPersonalisieren && (
        <aside id="personalisieren" className="pers" aria-label={t('pers.titel')}>
          <div className="pers__kopf">
            <h2>{t('pers.titel')}</h2>
            <button type="button" className="knopf knopf--klein" onClick={() => setOffenPers(false)}>
              {t('pers.schliessen')}
            </button>
          </div>
          <p className="hinweis-klein">
            {t('pers.hinweis')} {t('pers.hinweisZentral')}
          </p>
          {(felder.size > 0 || extraKarten.length === 0) && (
            <Karten felder={felder} figuren={figuren} P={P} setze={pers.setze} />
          )}
          {extraKarten.length > 0 && (
            <div className="karten">
              <ObjektKarten karten={extraKarten} P={P} setze={pers.setze} />
            </div>
          )}
          <Toneinstellungen P={P} setze={pers.setze} vorgabe={vorleseArt} />
        </aside>
      )}
      {(vorleser.laedt || vorleser.fehler) && (
        <p className="stimme-status" role="status" aria-live="polite">
          {vorleser.fehler ? t('player.stimmeFehler') : t('player.stimmeLaedt')}
        </p>
      )}
      {loeschenFrage && (
        <Rueckfrage
          frage={t('geschichte.loeschenFrage').replace('{name}', titel)}
          ja={t('geschichte.loeschen')}
          onNein={() => setLoeschenFrage(false)}
          onJa={() => {
            setLoeschenFrage(false);
            void geschichteLoeschen(geschichte.id).then(
              () => navigate('/geschichten'),
              (e: Error) => setLoeschFehler(e.message),
            );
          }}
        />
      )}
      {loeschFehler && (
        <p className="hinweis-klein" role="alert">
          {loeschFehler}
        </p>
      )}
      {pdfOffen && (
        <PdfDialog
          geschichteId={geschichte.id}
          stufen={(geschichte.steckbrief.stufen ?? []) as Stufe[]}
          P={P}
          onSchliessen={() => setPdfOffen(false)}
        />
      )}
    </div>
  );
}
