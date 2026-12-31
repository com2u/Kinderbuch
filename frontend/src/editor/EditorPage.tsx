// Admin-Editor (specs/06 §5) für Seiten einer Geschichte und für Galerie-Bilder (gleiches Seitenformat, docs/03 Nr. 94).
import { StimmenWahl } from './StimmenWahl';
import { MusikWahl } from './MusikWahl';
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bildAendern, bildLoeschen, ladeBild } from '../api/bilder';
import {
  NichtGefunden,
  geschichteAendern,
  ladeGeschichte,
  seiteEinfuegen,
  seiteLoeschen,
  seitenOrdnen,
  speichereSeite,
} from '../api/geschichten';
import { darfBearbeiten, useRolle } from '../app/rolle';
import { useKatalog } from '../app/katalog';
import { Kopf, type Krume } from '../components/Kopf';
import { Dialog, Rueckfrage } from '../components/Rueckfrage';
import { SeitenBild } from '../components/SeitenBild';
import { Bunt, BuntKnopf } from '../components/Bunt';
import { StufenWahl } from '../components/StufenWahl';
import { Icon, IconKnopf } from '../components/Symbol';
import { umsortieren, ziehenStarten } from '../components/sortieren';
import { t, type TextKey } from '../i18n';
import { DEFAULT_P, fillText, pickText, type Personalisierung, type Seite, type Stufe } from '../render';
import { Ebenen } from './Ebenen';
import { Eigenschaften } from './Eigenschaften';
import { KatalogListe } from './KatalogListe';
import { KiPrompt } from './KiPrompt';
import { useFamilie } from '../personalisierung/familie';
import { Leinwand } from './Leinwand';
import {
  instanzEinfuegen,
  instanzKopieren,
  objekt,
  objektLoeschen,
  seitenstatus,
  textHinzufuegen,
  textLoeschen,
  verschiebbar,
  verschiebe,
  werte,
  type Auswahl,
  type Bild,
} from './operationen';
import { editorReducer, leererZustand, ungespeichert } from './zustand';

const SPEICHERN_NACH_MS = 700;
const MORPH_MS = 2500;
const GENRES = ['geburtstag_feste', 'reisen', 'familie', 'freunde', 'gute_nacht', 'abenteuer', 'alltag'];

type SpeicherLage = 'ruhe' | 'speichert' | 'fehler';
export type EditorArt = 'geschichte' | 'bild';

interface InhaltSeite {
  nr: number;
  name: string;
  status: string;
  daten: Seite;
}

/** Was im Editor bearbeitet wird: eine Geschichte (viele Seiten) oder ein Bild (eine Seite). */
interface Inhalt {
  art: EditorArt;
  id: string;
  titel: string;
  genre?: string;
  alter?: string;
  stufen: Stufe[];
  seiten: InhaltSeite[];
  musik?: number;
  vorlesen?: 'auto' | 'knopf' | 'aus';
  stimme?: string;
  stimmeBlase?: string;
  bearbeitbar: boolean;
}

async function ladeInhalt(art: EditorArt, id: string, signal?: AbortSignal): Promise<Inhalt> {
  if (art === 'bild') {
    const b = await ladeBild(id, signal);
    return {
      art,
      id: b.id,
      titel: b.titel,
      stufen: [],
      seiten: [{ nr: 1, name: b.titel, status: '', daten: b.daten }],
      bearbeitbar: b.bearbeitbar ?? true,
    };
  }
  const g = await ladeGeschichte(id, signal);
  return {
    art,
    id: g.id,
    titel: g.titel,
    genre: g.genre,
    alter: typeof g.steckbrief.alter === 'string' ? g.steckbrief.alter : '',
    stufen: g.steckbrief.stufen ?? [],
    seiten: g.seiten,
    musik: typeof g.steckbrief.musik === 'number' ? g.steckbrief.musik : undefined,
    vorlesen: (g.steckbrief.vorlesen as Inhalt['vorlesen']) ?? undefined,
    stimme: typeof g.steckbrief.stimme === 'string' ? g.steckbrief.stimme : undefined,
    stimmeBlase: typeof g.steckbrief.stimmeBlase === 'string' ? g.steckbrief.stimmeBlase : undefined,
    bearbeitbar: g.bearbeitbar ?? true,
  };
}

const speichereInhalt = (art: EditorArt, id: string, nr: number, daten: Seite, name?: string) =>
  art === 'bild' ? bildAendern(id, { daten }) : speichereSeite(id, nr, daten, name);

export function EditorPage({ art = 'geschichte' }: { art?: EditorArt }) {
  const { id = '', nr } = useParams();
  const navigate = useNavigate();
  const { rolle } = useRolle();
  const { neuLaden: katalogNeuLaden } = useKatalog();
  // Zurück aus dem Katalog-Tab: geänderte Grafiken sofort übernehmen
  useEffect(() => {
    window.addEventListener('focus', katalogNeuLaden);
    return () => window.removeEventListener('focus', katalogNeuLaden);
  }, [katalogNeuLaden]);
  const [geladen, setGeladen] = useState<{ id: string; inhalt?: Inhalt; fehler?: 'fehler' | 'weg' }>({ id: '' });
  const inhalt = geladen.id === id ? (geladen.inhalt ?? null) : null;
  const fehler = geladen.id === id ? (geladen.fehler ?? null) : null;

  const [z, dispatch] = useReducer(editorReducer, leererZustand);
  const [bild, setBild] = useState<Bild>('start');
  const [vorschauT, setVorschauT] = useState<number | null>(null);
  const [spielt, setSpielt] = useState(false);
  const [auswahl, setAuswahl] = useState<Auswahl>(null);
  const [ausgeblendet, setAusgeblendet] = useState<Set<string>>(new Set());
  const [stufe, setStufe] = useState<Stufe>(DEFAULT_P.stufe);
  const [lage, setLage] = useState<SpeicherLage>('ruhe');
  const [versuch, setVersuch] = useState(0);
  const [links, setLinks] = useState<'ebenen' | 'katalog'>('ebenen');
  const [frage, setFrage] = useState<null | 'seite' | 'bild'>(null);
  const [skript, setSkript] = useState(false);
  const [meldung, setMeldung] = useState('');
  const [kiVorschau, setKiVorschau] = useState<Seite | null>(null);
  const familie = useFamilie();

  const uebernehmen = useCallback(
    (neu: Inhalt) => {
      setGeladen({ id, inhalt: neu });
      dispatch({ typ: 'laden', seiten: neu.seiten });
    },
    [id],
  );

  useEffect(() => {
    const ctrl = new AbortController();
    ladeInhalt(art, id, ctrl.signal)
      .then((i) => {
        uebernehmen(i);
        if (i.stufen.length && !i.stufen.includes(DEFAULT_P.stufe)) setStufe(i.stufen[0]);
      })
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        const weg = e instanceof NichtGefunden || (e as { status?: number }).status === 404;
        setGeladen({ id, fehler: weg ? 'weg' : 'fehler' });
      });
    return () => ctrl.abort();
  }, [art, id, uebernehmen]);

  const anzahl = inhalt?.seiten.length ?? 0;
  const seiteNr = art === 'bild' ? 1 : Math.min(Math.max(1, Number(nr) || 1), Math.max(1, anzahl));
  const verlauf = z.verlaeufe[seiteNr];
  const seite = verlauf?.aktuell;
  const P: Personalisierung = useMemo(() => ({ ...DEFAULT_P, stufe }), [stufe]);
  const offen = ungespeichert(z);

  // ------------------------------------------------------------ Speichern (automatisch, kurz nach der letzten Änderung)
  const zRef = useRef(z);
  useEffect(() => {
    zRef.current = z;
  });
  const speichern = useCallback(async () => {
    const seiten = ungespeichert(zRef.current);
    if (!seiten.length) return true;
    setLage('speichert');
    for (const n of seiten) {
      const stand = zRef.current.verlaeufe[n].aktuell;
      try {
        await speichereInhalt(art, id, n, stand);
        dispatch({ typ: 'gespeichert', nr: n, seite: stand });
      } catch {
        setLage('fehler');
        window.setTimeout(() => setVersuch((v) => v + 1), 3000);
        return false;
      }
    }
    setLage('ruhe');
    return true;
  }, [art, id]);

  useEffect(() => {
    if (!offen.length) return;
    const timer = window.setTimeout(() => void speichern(), SPEICHERN_NACH_MS);
    return () => window.clearTimeout(timer);
  }, [z, versuch, speichern, offen.length]);

  useEffect(() => {
    if (!offen.length) return;
    const warnen = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warnen);
    return () => window.removeEventListener('beforeunload', warnen);
  }, [offen.length]);

  // ------------------------------------------------------------ Änderungen
  const aendern = useCallback(
    (neu: Seite, gruppe?: string) => dispatch({ typ: 'aendern', nr: seiteNr, neu, gruppe }),
    [seiteNr],
  );
  const rueck = useCallback(() => dispatch({ typ: 'rueck', nr: seiteNr }), [seiteNr]);
  const vor = useCallback(() => dispatch({ typ: 'vor', nr: seiteNr }), [seiteNr]);

  const gehe = useCallback(
    (ziel: number) => {
      if (!inhalt || art === 'bild') return;
      setAuswahl(null);
      setVorschauT(null);
      setSpielt(false);
      navigate(`/editor/${inhalt.id}/seite/${Math.min(Math.max(1, ziel), inhalt.seiten.length)}`, { replace: true });
    },
    [inhalt, art, navigate],
  );

  const bildWaehlen = (b: Bild) => {
    setBild(b);
    setVorschauT(null);
    setSpielt(false);
  };

  const einfuegen = (katalogObjekt: string) => {
    if (!seite) return;
    const r = instanzEinfuegen(seite, katalogObjekt);
    aendern(r.seite);
    setAuswahl({ art: 'objekt', id: r.id });
  };

  const kopieren = useCallback(() => {
    if (!seite || auswahl?.art !== 'objekt') return;
    const r = instanzKopieren(seite, auswahl.id, bild);
    if (!r) return;
    aendern(r.seite);
    setAuswahl({ art: 'objekt', id: r.id });
  }, [seite, auswahl, bild, aendern]);

  // ------------------------------------------------------------ Seiten (nur Geschichten): neu, kopieren, löschen, sortieren
  const seitenAktion = async (aktion: () => Promise<number>) => {
    setMeldung('');
    if (!(await speichern())) return;
    try {
      const ziel = await aktion();
      const neu = await ladeInhalt(art, id);
      uebernehmen(neu);
      setAuswahl(null);
      navigate(`/editor/${id}/seite/${Math.min(Math.max(1, ziel), neu.seiten.length)}`, { replace: true });
    } catch (e) {
      setMeldung((e as Error).message);
    }
  };
  const neueSeite = () => seitenAktion(async () => (await seiteEinfuegen(id, seiteNr)).seite);
  const seiteKopieren = () => seitenAktion(async () => (await seiteEinfuegen(id, seiteNr, seiteNr)).seite);
  const seiteWeg = () =>
    seitenAktion(async () => {
      await seiteLoeschen(id, seiteNr);
      return Math.max(1, seiteNr - 1);
    });
  const seiteVerschieben = (richtung: -1 | 1) =>
    seitenAktion(async () => {
      const ziel = seiteNr + richtung;
      const reihe = Array.from({ length: anzahl }, (_, i) => i + 1);
      [reihe[seiteNr - 1], reihe[ziel - 1]] = [reihe[ziel - 1], reihe[seiteNr - 1]];
      await seitenOrdnen(id, reihe);
      return ziel;
    });

  // Drag & Drop der Miniaturen: Seite `von` vor bzw. nach Seite `ziel` einsortieren; danach die verschobene Seite zeigen
  const seiteAblegen = (von: string, ziel: string, nach: boolean) =>
    seitenAktion(async () => {
      const reihe = umsortieren(
        Array.from({ length: anzahl }, (_, i) => i + 1),
        Number(von),
        Number(ziel),
        nach,
      );
      await seitenOrdnen(id, reihe);
      return reihe.indexOf(Number(von)) + 1;
    });

  // Seitenname: direkt speichern (ohne Verlauf)
  const nameTimer = useRef<number | undefined>(undefined);
  const nameAendern = (name: string) => {
    if (!inhalt || !seite) return;
    setGeladen({
      id,
      inhalt: { ...inhalt, seiten: inhalt.seiten.map((s) => (s.nr === seiteNr ? { ...s, name } : s)) },
    });
    window.clearTimeout(nameTimer.current);
    const n = seiteNr;
    nameTimer.current = window.setTimeout(() => {
      void speichereSeite(id, n, zRef.current.verlaeufe[n].aktuell, name).catch((e: Error) => setMeldung(e.message));
    }, 600);
  };

  // ------------------------------------------------------------ Morph-Vorschau
  useEffect(() => {
    if (!spielt) return;
    let frame = 0;
    let start: number | null = null;
    const schritt = (jetzt: number) => {
      start ??= jetzt;
      const k = Math.min(1, (jetzt - start) / MORPH_MS);
      setVorschauT(k);
      if (k < 1) frame = requestAnimationFrame(schritt);
      else setSpielt(false);
    };
    frame = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(frame);
  }, [spielt]);

  // ------------------------------------------------------------ Tastatur (specs/07 §6)
  useEffect(() => {
    const taste = (e: KeyboardEvent) => {
      const ziel = e.target as HTMLElement;
      if (ziel.closest?.('input, textarea, select, [role="dialog"], [role="alertdialog"]')) return;
      if (!seite) return;
      const strg = e.ctrlKey || e.metaKey;
      const k = e.key.toLowerCase();
      if (strg && k === 'z') {
        e.preventDefault();
        if (e.shiftKey) vor();
        else rueck();
      } else if (strg && k === 'y') {
        e.preventDefault();
        vor();
      } else if (strg && k === 's') {
        e.preventDefault();
        void speichern();
      } else if (strg && k === 'd') {
        e.preventDefault();
        kopieren();
      } else if (e.key === 'Escape') {
        setAuswahl(null);
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && auswahl) {
        e.preventDefault();
        aendern(auswahl.art === 'objekt' ? objektLoeschen(seite, auswahl.id) : textLoeschen(seite, auswahl.index));
        setAuswahl(null);
      } else if (e.key.startsWith('Arrow') && auswahl?.art === 'objekt' && vorschauT === null) {
        const o = objekt(seite, auswahl.id);
        if (!o || !verschiebbar(o)) return;
        e.preventDefault();
        const d = e.shiftKey ? 10 : 1;
        const v = werte(o, bild);
        const dx = e.key === 'ArrowLeft' ? -d : e.key === 'ArrowRight' ? d : 0;
        const dy = e.key === 'ArrowUp' ? -d : e.key === 'ArrowDown' ? d : 0;
        aendern(verschiebe(seite, o.id, bild, v.x + dx, v.y + dy), `${o.id}:${bild}:pfeil`);
      }
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [seite, auswahl, bild, vorschauT, aendern, rueck, vor, speichern, kopieren]);

  const zurueckZiel = art === 'bild' ? '/bilder' : '/geschichten';
  const zurueckText = art === 'bild' ? t('bilder.titel') : t('nav.geschichten');

  if (!darfBearbeiten(rolle) || (inhalt && !inhalt.bearbeitbar)) {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: zurueckText, zu: zurueckZiel, bild: art === 'bild' ? 'bilder' : 'geschichten' }]} />
        <main className="reihen">
          <p className="hinweis">{t('editor.nurAdmin')}</p>
          <Link to={art === 'bild' ? `/bilder/${id}` : `/geschichten/${id}`}>{t('editor.ansehen')}</Link>
        </main>
      </div>
    );
  }

  if (fehler || !inhalt || !seite || !verlauf) {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: zurueckText, zu: zurueckZiel, bild: art === 'bild' ? 'bilder' : 'geschichten' }]} />
        <main className="reihen">
          <p className="hinweis">
            {fehler === 'weg'
              ? t(art === 'bild' ? 'bilder.nichtGefunden' : 'laden.nichtGefunden')
              : fehler
                ? t('laden.fehler')
                : t('laden')}
          </p>
          {fehler && <Link to={zurueckZiel}>{art === 'bild' ? t('bilder.zurueck') : t('laden.zurueck')}</Link>}
        </main>
      </div>
    );
  }

  const titel = fillText(inhalt.titel, P);
  const stufen = inhalt.stufen;
  const info = inhalt.seiten[seiteNr - 1];
  const ansehen = art === 'bild' ? `/bilder/${inhalt.id}` : `/geschichten/${inhalt.id}/seite/${seiteNr}`;
  const tAktuell = vorschauT ?? (bild === 'start' ? 0 : 1);
  const status =
    lage === 'fehler'
      ? t('editor.fehler')
      : offen.length
        ? t(lage === 'speichert' ? 'editor.speichert' : 'editor.ungespeichert')
        : t('editor.gespeichert');
  const krumen: Krume[] = [
    { text: zurueckText, zu: zurueckZiel, bild: art === 'bild' ? 'bilder' : 'geschichten' },
    { text: titel, zu: ansehen },
    { text: t('editor.titel'), bild: 'stift' },
  ];

  const textNeu = (typ: 'blase' | 'erzaehl' | 'wissen') => {
    const { seite: neu, index } = textHinzufuegen(seite, typ);
    aendern(neu);
    setAuswahl({ art: 'text', index });
    if (typ === 'wissen' && stufe !== '6-8' && stufen.includes('6-8')) setStufe('6-8');
  };

  return (
    <div className="editor">
      <Kopf krumen={krumen} />
      <p className="editor__klein">{t('editor.grossesGeraet')}</p>

      <nav className="editor__seiten" aria-label={t('editor.seiten')}>
        {inhalt.seiten.map((s) => (
          <button
            key={s.nr}
            type="button"
            className="miniatur"
            data-sortier={art === 'geschichte' ? String(s.nr) : undefined}
            data-tip={`${s.nr}: ${s.name}${art === 'geschichte' ? ' · ' + t('editor.seiteZiehen') : ''}`}
            aria-current={s.nr === seiteNr ? 'page' : undefined}
            aria-label={`${t('player.zuSeite')} ${s.nr}: ${s.name}`}
            onPointerDown={art === 'geschichte' ? (e) => ziehenStarten(e, String(s.nr), 'x', seiteAblegen) : undefined}
            onClick={() => gehe(s.nr)}
          >
            <SeitenBild seite={z.verlaeufe[s.nr]?.aktuell ?? s.daten} P={P} alt="" />
            <span>
              {s.nr}
              {offen.includes(s.nr) ? ' •' : ''}
            </span>
          </button>
        ))}
        {art === 'geschichte' && (
          <div className="seiten-werkzeuge">
            <IconKnopf symbol="seiteNeu" titel={t('editor.neueSeite')} onClick={neueSeite} />
            <IconKnopf symbol="seiteKopieren" titel={t('editor.seiteKopieren')} onClick={seiteKopieren} />
            <IconKnopf
              symbol="links"
              titel={t('editor.seiteNachVorne')}
              onClick={() => seiteVerschieben(-1)}
              disabled={seiteNr <= 1}
            />
            <IconKnopf
              symbol="rechts"
              titel={t('editor.seiteNachHinten')}
              onClick={() => seiteVerschieben(1)}
              disabled={seiteNr >= anzahl}
            />
            <IconKnopf
              symbol="loeschen"
              className="knopf--gefahr-leise"
              titel={t('editor.seiteLoeschen')}
              onClick={() => setFrage('seite')}
              disabled={anzahl <= 1}
            />
            <span className="werkzeug-trenner" />
            <IconKnopf
              symbol="skript"
              titel={t('editor.skriptTip')}
              aria-label={t('editor.skript')}
              onClick={() => setSkript(true)}
            />
          </div>
        )}
        {art === 'bild' && (
          <div className="seiten-werkzeuge">
            <IconKnopf
              symbol="loeschen"
              className="knopf--gefahr-leise"
              titel={t('editor.bildLoeschen')}
              onClick={() => setFrage('bild')}
            />
          </div>
        )}
      </nav>

      <aside className="editor__links">
        <div className="reiter" role="tablist">
          {(['ebenen', 'katalog'] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              className="reiter__knopf"
              aria-selected={links === r}
              aria-label={t(r === 'ebenen' ? 'editor.ebenen' : 'editor.katalog.tab')}
              data-tip={t(r === 'ebenen' ? 'editor.ebenen' : 'editor.katalog.tab')}
              onClick={() => setLinks(r)}
            >
              <Icon name={r === 'ebenen' ? 'ebenen' : 'katalog'} />
            </button>
          ))}
        </div>
        {links === 'ebenen' ? (
          <Ebenen
            seite={seite}
            P={P}
            auswahl={auswahl}
            ausgeblendet={ausgeblendet}
            onAuswahl={setAuswahl}
            onAendern={(neu) => aendern(neu)}
            onAusblenden={(oid) =>
              setAusgeblendet((alt) => {
                const n = new Set(alt);
                if (n.has(oid)) n.delete(oid);
                else n.add(oid);
                return n;
              })
            }
          />
        ) : (
          <KatalogListe P={P} onEinfuegen={einfuegen} geschichteId={art === 'geschichte' ? id : undefined} />
        )}
      </aside>

      <main className="editor__mitte">
        <div className="editor__werkzeuge">
          <div className="gruppe" role="group" aria-label={t('editor.startbild') + ' / ' + t('editor.endbild')}>
            {(['start', 'ende'] as const).map((b) => (
              <BuntKnopf
                key={b}
                name={b === 'start' ? 'startbild' : 'endbild'}
                titel={t(b === 'start' ? 'editor.startbildTip' : 'editor.endbildTip')}
                aria-label={t(b === 'start' ? 'editor.startbild' : 'editor.endbild')}
                aria-pressed={bild === b && vorschauT === null}
                onClick={() => bildWaehlen(b)}
              />
            ))}
          </div>
          <label className="regler">
            <span className="visually-hidden">{t('editor.zwischen')}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(tAktuell * 100)}
              aria-label={t('editor.zwischen')}
              onChange={(e) => {
                setSpielt(false);
                setVorschauT(Number(e.target.value) / 100);
              }}
            />
          </label>
          <IconKnopf
            symbol="morph"
            titel={t('editor.morph')}
            onClick={() => {
              setVorschauT(0);
              setSpielt(true);
            }}
          />
          <span className="gruppe">
            <IconKnopf symbol="blase" titel={t('editor.blase')} onClick={() => textNeu('blase')} />
            <IconKnopf symbol="textbox" titel={t('editor.textbox')} onClick={() => textNeu('erzaehl')} />
            <IconKnopf symbol="wissen" titel={t('editor.wissensbox')} onClick={() => textNeu('wissen')} />
          </span>
          <span className="gruppe">
            <IconKnopf
              symbol="rueck"
              titel={`${t('editor.rueck')} (Strg+Z)`}
              aria-label={t('editor.rueck')}
              onClick={rueck}
              disabled={!verlauf.zurueck.length}
            />
            <IconKnopf
              symbol="vor"
              titel={`${t('editor.vor')} (Strg+Y)`}
              aria-label={t('editor.vor')}
              onClick={vor}
              disabled={!verlauf.vor.length}
            />
          </span>
          {stufen.length > 1 && <StufenWahl stufen={stufen} wert={stufe} onWahl={setStufe} />}
          <Link
            className="knopf knopf--symbol knopf--link"
            to={ansehen}
            aria-label={t('editor.ansehen')}
            data-tip={t('editor.ansehenTip')}
          >
            <Icon name="ansehen" />
          </Link>
          <p
            className={`editor__status${!meldung && !offen.length && lage !== 'fehler' ? ' editor__status--still' : ''}`}
            role="status"
            data-testid="speicherstatus"
          >
            {!meldung && !offen.length && lage !== 'fehler' && <Bunt name="gespeichert" gross={20} />}
            {!meldung && !offen.length && lage !== 'fehler' ? (
              <span className="visually-hidden">{status}</span>
            ) : (
              meldung || status
            )}
            {offen.length > 0 && lage !== 'speichert' && (
              <button type="button" className="knopf knopf--klein" onClick={() => void speichern()}>
                {t('editor.speichern')}
              </button>
            )}
          </p>
        </div>
        {kiVorschau ? (
          <p className="hinweis-klein ki-hinweis">{t('ki.vorschauHinweis')}</p>
        ) : (
          bild === 'ende' && vorschauT === null && <p className="hinweis-klein">{t('editor.hinweisEndbild')}</p>
        )}
        <div className="editor__buehne">
          <Leinwand
            seite={kiVorschau ?? seite}
            P={P}
            t={tAktuell}
            bild={bild}
            bearbeitbar={vorschauT === null && !kiVorschau}
            auswahl={auswahl}
            ausgeblendet={ausgeblendet}
            onAuswahl={setAuswahl}
            onLive={(neu) => dispatch({ typ: 'vorschau', nr: seiteNr, neu })}
            onFertig={(vorher, nachher) => dispatch({ typ: 'aendern', nr: seiteNr, neu: nachher, vorher })}
          />
        </div>
      </main>

      <aside className="editor__rechts">
        <h2>{t('editor.eigenschaften')}</h2>
        <Eigenschaften
          seite={seite}
          name={art === 'bild' ? inhalt.titel : info.name}
          status={t(`status.${seitenstatus(seite)}` as TextKey)}
          bild={bild}
          P={P}
          stufen={stufen}
          auswahl={auswahl}
          onAendern={aendern}
          onAuswahl={setAuswahl}
          onKopieren={kopieren}
          onName={art === 'geschichte' ? nameAendern : undefined}
        />
        {rolle === 'admin' && (
          <KiPrompt
            storyId={art === 'geschichte' ? inhalt.id : undefined}
            seiteNr={seiteNr}
            seitenName={art === 'bild' ? inhalt.titel : info.name}
            seite={seite}
            auswahl={auswahl}
            bild={bild}
            stufe={stufe}
            P={{ ...P, ...(familie.werte as Partial<Personalisierung>) }}
            onVorschau={setKiVorschau}
            onAnnehmen={(neu, id) => {
              aendern(neu);
              if (id) setAuswahl({ art: 'objekt', id });
            }}
          />
        )}
      </aside>

      {frage === 'seite' && (
        <Rueckfrage
          frage={t('editor.seiteLoeschenFrage').replace('{nr}', String(seiteNr)).replace('{name}', info.name)}
          ja={t('editor.seiteLoeschen')}
          onNein={() => setFrage(null)}
          onJa={() => {
            setFrage(null);
            void seiteWeg();
          }}
        />
      )}
      {frage === 'bild' && (
        <Rueckfrage
          frage={t('editor.bildLoeschenFrage').replace('{name}', inhalt.titel)}
          ja={t('editor.bildLoeschen')}
          onNein={() => setFrage(null)}
          onJa={() => {
            setFrage(null);
            void bildLoeschen(id).then(
              () => navigate('/bilder'),
              (e: Error) => setMeldung(e.message),
            );
          }}
        />
      )}
      {skript && (
        <SkriptDialog
          inhalt={inhalt}
          P={P}
          seiten={inhalt.seiten.map((s) => ({ ...s, daten: z.verlaeufe[s.nr]?.aktuell ?? s.daten }))}
          onSchliessen={() => setSkript(false)}
          onSeite={(n) => {
            setSkript(false);
            gehe(n);
          }}
          onGeaendert={(neu) => setGeladen({ id, inhalt: { ...inhalt, ...neu } })}
        />
      )}
    </div>
  );
}

/** Story-Skript (specs/06 §3): alle Seiten mit Text und Status; dazu Titel, Genre und Alter der Geschichte. */
function SkriptDialog({
  inhalt,
  P,
  seiten,
  onSchliessen,
  onSeite,
  onGeaendert,
}: {
  inhalt: Inhalt;
  P: Personalisierung;
  seiten: InhaltSeite[];
  onSchliessen: () => void;
  onSeite: (nr: number) => void;
  onGeaendert: (neu: Partial<Inhalt>) => void;
}) {
  const [titel, setTitel] = useState(inhalt.titel);
  const [genre, setGenre] = useState(inhalt.genre ?? 'alltag');
  const [alter, setAlter] = useState(inhalt.alter ?? '');
  const [musik, setMusik] = useState<number | undefined>(inhalt.musik);
  const [vorlesen, setVorlesen] = useState<NonNullable<Inhalt['vorlesen']>>(inhalt.vorlesen ?? 'knopf');
  const [stimme, setStimme] = useState(inhalt.stimme);
  const [stimmeBlase, setStimmeBlase] = useState(inhalt.stimmeBlase);
  const [hinweis, setHinweis] = useState('');
  const sichern = async () => {
    try {
      await geschichteAendern(inhalt.id, {
        titel,
        genre,
        alter,
        musik: musik ?? null,
        vorlesen,
        ...(stimme ? { stimme } : {}),
        ...(stimmeBlase ? { stimme_blase: stimmeBlase } : {}),
      });
      onGeaendert({ titel, genre, alter, musik, vorlesen, stimme, stimmeBlase });
      setHinweis(t('editor.gespeichert'));
    } catch (e) {
      setHinweis((e as Error).message);
    }
  };
  return (
    <Dialog titel={t('editor.skriptTitel')} onSchliessen={onSchliessen}>
      <div className="raster">
        <label className="feld">
          {t('editor.titelFeld')}
          <input value={titel} onChange={(e) => setTitel(e.target.value)} />
        </label>
        <label className="feld">
          {t('editor.genre')}
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {t(`genre.${g}` as TextKey)}
              </option>
            ))}
          </select>
        </label>
        <label className="feld">
          {t('editor.alter')}
          <input value={alter} onChange={(e) => setAlter(e.target.value)} />
        </label>
        <MusikWahl wert={musik} onWert={(w) => setMusik(typeof w === 'number' ? w : undefined)} />
        <label className="feld">
          {t('editor.vorlesenVorgabe')}
          <select value={vorlesen} onChange={(e) => setVorlesen(e.target.value as NonNullable<Inhalt['vorlesen']>)}>
            {(['knopf', 'auto', 'aus'] as const).map((v) => (
              <option key={v} value={v}>
                {t(`pers.ton.${v}`)}
              </option>
            ))}
          </select>
        </label>
        <StimmenWahl
          label={t('editor.stimmeErzaehler')}
          wert={stimme}
          onWert={setStimme}
          leer={t('editor.stimmeStandard')}
          probe={t('editor.probeErzaehler')}
        />
        <StimmenWahl
          label={t('editor.stimmeBlase')}
          wert={stimmeBlase}
          onWert={setStimmeBlase}
          leer={t('editor.stimmeWieErzaehler')}
          probe={t('editor.probeBlase')}
        />
      </div>
      <p className="editor__status">
        <button type="button" className="knopf knopf--klein" onClick={() => void sichern()} disabled={!titel.trim()}>
          {t('editor.geschichteSpeichern')}
        </button>
        {hinweis}
      </p>
      <ol className="skript">
        {seiten.map((s) => {
          const erzaehl = s.daten.texte.find((x) => x.typ === 'erzaehl' || x.typ === 'titel');
          return (
            <li key={s.nr}>
              <button type="button" className="skript__seite" onClick={() => onSeite(s.nr)}>
                <span className="skript__nr">{s.nr}</span>
                <span className="skript__text">
                  <b>{s.name}</b>
                  <span>{erzaehl ? fillText(pickText(erzaehl.text, P), P) : '–'}</span>
                </span>
                <span className={`status-chip status-chip--${seitenstatus(s.daten)}`}>
                  {t(`status.${seitenstatus(s.daten)}` as TextKey)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="hinweis-klein">{t('editor.seitenHinweis')}</p>
    </Dialog>
  );
}
