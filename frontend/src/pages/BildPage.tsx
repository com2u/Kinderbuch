// Bild-Ansicht (specs/05 §3, docs/03 Nr. 94): ganzes Bild passend zum Browser, Zoomen und Verschieben
// mit Mausrad, zwei Fingern, Doppeltipp oder Knöpfen.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bildLoeschen, ladeBild, type Bild } from '../api/bilder';
import { darfBearbeiten, useRolle } from '../app/rolle';
import { Bunt, BuntKnopf } from '../components/Bunt';
import { Kopf } from '../components/Kopf';
import { PdfDialog } from '../components/PdfDialog';
import { Rueckfrage } from '../components/Rueckfrage';
import { t } from '../i18n';
import { DEFAULT_P, renderPage, starteAnimationen, symbolSvg } from '../render';
import { vorschauViewBox } from '../editor/katalogMeta';
import { useKatalog } from '../app/katalog';

const MIN = 1;
const MAX = 12;

interface Ansicht {
  z: number;
  x: number;
  y: number;
}

/** Ansicht so begrenzen, dass das Bild nicht aus dem Rahmen rutscht. */
function begrenzen(a: Ansicht, breite: number, hoehe: number): Ansicht {
  const z = Math.min(MAX, Math.max(MIN, a.z));
  const maxX = (breite * (z - 1)) / 2;
  const maxY = (hoehe * (z - 1)) / 2;
  return { z, x: Math.min(maxX, Math.max(-maxX, a.x)), y: Math.min(maxY, Math.max(-maxY, a.y)) };
}

export function BildPage() {
  const { id = '' } = useParams();
  const { rolle } = useRolle();
  const { katalog } = useKatalog();
  const inhalt = useRef<HTMLDivElement>(null);
  const [geladen, setGeladen] = useState<{ id: string; bild?: Bild; fehler?: boolean }>({ id: '' });
  const bild = geladen.id === id ? geladen.bild : undefined;
  // animierte Grafiken im Bild starten (docs/03 Nr. 160)
  useEffect(() => {
    starteAnimationen(inhalt.current);
  }, [bild, katalog]);
  const fehler = geladen.id === id && geladen.fehler;
  const [ansicht, setAnsicht] = useState<Ansicht>({ z: 1, x: 0, y: 0 });
  const navigate = useNavigate();
  const [loeschenFrage, setLoeschenFrage] = useState(false);
  const [pdfOffen, setPdfOffen] = useState(false);
  const [loeschFehler, setLoeschFehler] = useState('');
  const rahmen = useRef<HTMLDivElement>(null);
  const zeiger = useRef(new Map<number, { x: number; y: number }>());
  const letzterTipp = useRef(0);
  const druckStart = useRef({ x: 0, y: 0 });
  const [gefunden, setGefunden] = useState<Record<string, string[]>>({});
  const aufgaben = (bild?.interaktionen ?? []).filter((a) => a.typ === 'suchen');
  const html = useMemo(
    () => (bild ? renderPage(bild.daten, 1, DEFAULT_P, { katalog, ids: true }) : ''),
    [bild, katalog],
  );
  // gefundene Dinge leuchten
  useEffect(() => {
    const el = inhalt.current;
    if (!el) return;
    el.querySelectorAll('.gefunden').forEach((g) => g.classList.remove('gefunden'));
    for (const oids of Object.values(gefunden))
      for (const oid of oids) el.querySelector(`[data-oid="${oid}"]`)?.classList.add('gefunden');
  }, [gefunden, html]);
  /** Das Bild als eigenständige SVG-Datei laden (ohne Suchspiel-Markierungen, Animationen auf dem Anfangsbild). */
  const alsSvg = () => {
    if (!bild) return;
    const svg = renderPage(bild.daten, 1, DEFAULT_P, { katalog });
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const a = document.createElement('a');
    a.href = url;
    a.download =
      (
        bild.titel
          .replace(/[^\p{L}\p{N}\- ]+/gu, '')
          .trim()
          .replace(/ +/g, '_') || 'Bild'
      ).slice(0, 60) + '.svg';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };
  const symbole = useMemo(
    () =>
      Object.fromEntries(
        aufgaben.map((a) => [
          a.objekt,
          'data:image/svg+xml;charset=utf-8,' +
            encodeURIComponent(symbolSvg(a.objekt, {}, DEFAULT_P, vorschauViewBox(a.objekt))),
        ]),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bild],
  );
  // Zoomen über den Bildausschnitt des SVG: so wird bei jeder Stufe neu und scharf gezeichnet (kein vergrößertes Pixelbild)
  useLayoutEffect(() => {
    const svg = inhalt.current?.querySelector('svg');
    const g = rahmen.current?.getBoundingClientRect();
    if (!svg || !g) return;
    const f = Math.min(g.width / 297, g.height / 210) * ansicht.z;
    const b = g.width / f;
    const h = g.height / f;
    svg.setAttribute('viewBox', `${148.5 - ansicht.x / f - b / 2} ${105 - ansicht.y / f - h / 2} ${b} ${h}`);
  }, [ansicht, html]);
  useEffect(() => {
    const neu = () => setAnsicht((a) => ({ ...a }));
    window.addEventListener('resize', neu);
    return () => window.removeEventListener('resize', neu);
  }, []);
  const alleGefunden = aufgaben.length > 0 && aufgaben.every((a) => (gefunden[a.objekt]?.length ?? 0) >= a.anzahl);

  /** Tipp auf eine Stelle: gesucht wird mit etwas Spielraum um kleine Dinge herum. */
  const tippen = (px: number, py: number) => {
    const el = inhalt.current;
    if (!el) return;
    const rand = 8;
    for (const a of aufgaben) {
      const schon = gefunden[a.objekt] ?? [];
      if (schon.length >= a.anzahl) continue;
      const muster = new RegExp(`^${a.objekt}-\\d+$`);
      for (const g of Array.from(el.querySelectorAll<SVGGElement>('[data-oid]'))) {
        const oid = g.getAttribute('data-oid') ?? '';
        if (!muster.test(oid) || schon.includes(oid)) continue;
        const r = g.getBoundingClientRect();
        if (px >= r.left - rand && px <= r.right + rand && py >= r.top - rand && py <= r.bottom + rand) {
          setGefunden((f) => ({ ...f, [a.objekt]: [...(f[a.objekt] ?? []), oid] }));
          return;
        }
      }
    }
  };

  useEffect(() => {
    const ctrl = new AbortController();
    ladeBild(id, ctrl.signal).then(
      (b) => setGeladen({ id, bild: b }),
      (e: unknown) => {
        if (!(e instanceof DOMException && e.name === 'AbortError')) setGeladen({ id, fehler: true });
      },
    );
    return () => ctrl.abort();
  }, [id]);

  const groesse = () => {
    const r = rahmen.current?.getBoundingClientRect();
    return { b: r?.width ?? 1, h: r?.height ?? 1, l: r?.left ?? 0, o: r?.top ?? 0 };
  };

  /** Zoomen um einen Punkt (Bildschirmkoordinaten), der dabei an seiner Stelle bleibt. */
  const zoomen = useCallback((faktor: number, px?: number, py?: number) => {
    setAnsicht((a) => {
      const g = groesse();
      const cx = (px ?? g.l + g.b / 2) - (g.l + g.b / 2);
      const cy = (py ?? g.o + g.h / 2) - (g.o + g.h / 2);
      const z = Math.min(MAX, Math.max(MIN, a.z * faktor));
      const k = z / a.z;
      return begrenzen({ z, x: cx - (cx - a.x) * k, y: cy - (cy - a.y) * k }, g.b, g.h);
    });
  }, []);

  useEffect(() => {
    const el = rahmen.current;
    if (!el) return;
    const rad = (e: WheelEvent) => {
      e.preventDefault();
      zoomen(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY);
    };
    el.addEventListener('wheel', rad, { passive: false });
    return () => el.removeEventListener('wheel', rad);
  }, [zoomen, bild]);

  const runter = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    zeiger.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (zeiger.current.size === 1) druckStart.current = { x: e.clientX, y: e.clientY };
    const jetzt = Date.now();
    if (zeiger.current.size === 1 && jetzt - letzterTipp.current < 300) {
      if (ansicht.z > 1.01) setAnsicht({ z: 1, x: 0, y: 0 });
      else zoomen(2.5, e.clientX, e.clientY);
    }
    letzterTipp.current = jetzt;
  };
  const bewegen = (e: React.PointerEvent) => {
    const alt = zeiger.current.get(e.pointerId);
    if (!alt) return;
    const punkte = [...zeiger.current.entries()];
    if (punkte.length === 2) {
      const andere = punkte.find(([pid]) => pid !== e.pointerId)![1];
      const vorher = Math.hypot(alt.x - andere.x, alt.y - andere.y) || 1;
      const nachher = Math.hypot(e.clientX - andere.x, e.clientY - andere.y);
      zoomen(nachher / vorher, (e.clientX + andere.x) / 2, (e.clientY + andere.y) / 2);
    } else {
      const dx = e.clientX - alt.x;
      const dy = e.clientY - alt.y;
      setAnsicht((a) => {
        const g = groesse();
        return begrenzen({ ...a, x: a.x + dx, y: a.y + dy }, g.b, g.h);
      });
    }
    zeiger.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const hoch = (e: React.PointerEvent) => {
    const einzeln = zeiger.current.size === 1;
    zeiger.current.delete(e.pointerId);
    const d = druckStart.current;
    if (einzeln && e.type === 'pointerup' && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8)
      tippen(e.clientX, e.clientY);
  };

  if (fehler || !bild) {
    return (
      <div className="seite-geschichten">
        <Kopf krumen={[{ text: t('bilder.titel'), zu: '/bilder', bild: 'bilder' }]} />
        <main className="reihen">
          <p className="hinweis">{fehler ? t('bilder.nichtGefunden') : t('bilder.laden')}</p>
          {fehler && <Link to="/bilder">{t('bilder.zurueck')}</Link>}
        </main>
      </div>
    );
  }

  return (
    <div className="player bildansicht">
      <Kopf krumen={[{ text: t('bilder.titel'), zu: '/bilder', bild: 'bilder' }, { text: bild.titel }]} />
      <div className="player__buehne">
        <div
          ref={rahmen}
          className="zoom"
          data-testid="zoom"
          role="img"
          aria-label={bild.titel}
          onPointerDown={runter}
          onPointerMove={bewegen}
          onPointerUp={hoch}
          onPointerCancel={hoch}
        >
          <div ref={inhalt} className="zoom__inhalt" data-testid="buehne" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
      {aufgaben.length > 0 && (
        <div className="suchleiste" data-testid="suchleiste" role="status">
          <span className="suchleiste__titel">{alleGefunden ? t('suchen.fertig') : t('suchen.titel')}</span>
          {aufgaben.map((a) => {
            const n = Math.min(a.anzahl, gefunden[a.objekt]?.length ?? 0);
            return (
              <span key={a.objekt} className={`suchleiste__ding${n >= a.anzahl ? ' suchleiste__ding--fertig' : ''}`}>
                <img src={symbole[a.objekt]} alt="" draggable={false} />
                <b>
                  {n} / {a.anzahl}
                </b>
              </span>
            );
          })}
        </div>
      )}
      <div className="player__leiste">
        <div className="player__navi">
          <button
            type="button"
            className="knopf"
            onClick={() => zoomen(1 / 1.5)}
            disabled={ansicht.z <= MIN}
            aria-label={t('zoom.raus')}
          >
            −
          </button>
          <button
            type="button"
            className="knopf"
            onClick={() => zoomen(1.5)}
            disabled={ansicht.z >= MAX}
            aria-label={t('zoom.rein')}
          >
            +
          </button>
          <button type="button" className="knopf knopf--klein" onClick={() => setAnsicht({ z: 1, x: 0, y: 0 })}>
            {t('zoom.einpassen')}
          </button>
          <span className="player__zaehler">{Math.round(ansicht.z * 100)} %</span>
        </div>
        <div className="player__optionen">
          <span className="hinweis-klein">{t('zoom.hinweis')}</span>
          {darfBearbeiten(rolle) && <BuntKnopf name="svg" titel={t('bild.svg')} onClick={alsSvg} />}
          {darfBearbeiten(rolle) && <BuntKnopf name="pdf" titel={t('pdf.knopf')} onClick={() => setPdfOffen(true)} />}
          {(bild.bearbeitbar ?? rolle === 'admin') && (
            <>
              <Link
                className="knopf knopf--symbol knopf--bunt knopf--link"
                to={`/bilder/${bild.id}/bearbeiten`}
                aria-label={t('player.bearbeiten')}
                data-tip={t('player.bearbeiten')}
              >
                <Bunt name="stift" gross={32} />
              </Link>
              <BuntKnopf name="loeschen" titel={t('bild.loeschen')} onClick={() => setLoeschenFrage(true)} />
            </>
          )}
        </div>
      </div>
      {pdfOffen && <PdfDialog bildId={bild.id} P={DEFAULT_P} onSchliessen={() => setPdfOffen(false)} />}
      {loeschenFrage && (
        <Rueckfrage
          frage={t('bild.loeschenFrage').replace('{name}', bild.titel)}
          ja={t('bild.loeschen')}
          onNein={() => setLoeschenFrage(false)}
          onJa={() => {
            setLoeschenFrage(false);
            void bildLoeschen(bild.id).then(
              () => navigate('/bilder'),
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
    </div>
  );
}
