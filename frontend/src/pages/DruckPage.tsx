// Druckseite für den PDF-Export (WP-13, docs/03 Nr. 155): jede Seite der Geschichte in Seitengröße, ohne Oberfläche.
// Der Worker öffnet sie mit einem Auftragsschlüssel und druckt sie mit Chromium zu PDF; mit „Drucken“ geht es auch von Hand.
import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { druckAuftrag, type DruckAuftrag, type PdfFormat } from '../api/export';
import { ladeGeschichte } from '../api/geschichten';
import { useKatalog } from '../app/katalog';
import { useFamilie } from '../personalisierung/familie';
import { t } from '../i18n';
import { DEFAULT_P, renderPage, textAktiv, textInhalt, type Personalisierung, type Seite, type Stufe } from '../render';

const BESCHNITT_MM = 3;
const QUER = { w: 297, h: 210 };

/** Die Seite als SVG, das den Rahmen füllt (Hintergründe laufen in den Beschnitt). */
const fuellend = (svg: string) =>
  svg.replace(
    'viewBox="0 0 297 210"',
    'viewBox="0 0 297 210" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"',
  );

function Textband({ seite, P }: { seite: Seite; P: Personalisierung }) {
  const texte = (seite.texte ?? []).filter((tx) => textAktiv(tx, P));
  return (
    <div className="druck-band">
      {texte.map((tx, i) => {
        const inhalt = textInhalt(tx, P);
        if (!inhalt) return null;
        if (tx.typ === 'titel' || tx.typ === 'titelhell')
          return (
            <h1 key={i} className="druck-band__titel">
              {inhalt}
            </h1>
          );
        if (tx.typ === 'untertitel' || tx.typ === 'untertitelhell')
          return (
            <p key={i} className="druck-band__untertitel">
              {inhalt}
            </p>
          );
        if (tx.typ === 'blase')
          return (
            <p key={i} className="druck-band__blase">
              „{inhalt}“
            </p>
          );
        if (tx.typ === 'wissen')
          return (
            <p key={i} className="druck-band__wissen">
              <b>Wusstest du?</b> {inhalt}
            </p>
          );
        return <p key={i}>{inhalt}</p>;
      })}
    </div>
  );
}

export function DruckPage() {
  const { id } = useParams();
  const [q] = useSearchParams();
  const token = q.get('auftrag');
  const familie = useFamilie();
  const { katalog, stand } = useKatalog();
  const [auftrag, setAuftrag] = useState<DruckAuftrag | null>(null);
  const [fehler, setFehler] = useState(false);
  const [warten, setWarten] = useState(true);

  useEffect(() => {
    const ctrl = new AbortController();
    const laden = token
      ? druckAuftrag(token)
      : ladeGeschichte(id ?? '', ctrl.signal).then((g): DruckAuftrag => ({
          geschichte: {
            id: g.id,
            titel: g.titel,
            seiten: g.seiten.map((s) => ({ nr: s.nr, name: s.name, daten: s.daten })),
          },
          format: q.get('format') === 'hoch' ? 'hoch' : 'quer',
          stufe: (q.get('stufe') as Stufe) || '4-5',
          beschnitt: q.get('beschnitt') === '1',
          personalisierung: {},
        }));
    laden.then(setAuftrag, () => setFehler(true));
    return () => ctrl.abort();
  }, [id, token, q]);

  // Der Katalog lädt nach; ohne Antwort gelten nach einer Weile die Platzhaltergrafiken
  useEffect(() => {
    const z = setTimeout(() => setWarten(false), 6000);
    return () => clearTimeout(z);
  }, []);

  const P = useMemo(() => {
    const eigene = auftrag && Object.keys(auftrag.personalisierung).length ? auftrag.personalisierung : familie.werte;
    return { ...DEFAULT_P, ...eigene, stufe: auftrag?.stufe ?? DEFAULT_P.stufe } as Personalisierung;
  }, [auftrag, familie.werte]);

  const format: PdfFormat = auftrag?.format ?? 'quer';
  const b = auftrag?.beschnitt ? BESCHNITT_MM : 0;
  const seitenW = (format === 'quer' ? QUER.w : QUER.h) + 2 * b;
  const seitenH = (format === 'quer' ? QUER.h : QUER.w) + 2 * b;
  const bildH = (seitenW * QUER.h) / QUER.w;

  const seiten = useMemo(
    () =>
      auftrag
        ? auftrag.geschichte.seiten.map((s) => ({
            nr: s.nr,
            daten: s.daten,
            svg: fuellend(renderPage(s.daten, 1, P, { katalog, ohneText: format === 'hoch' })),
          }))
        : [],
    [auftrag, P, katalog, format],
  );

  // Animierte Grafiken (SMIL und CSS) für den Druck auf dem ersten Bild anhalten
  useEffect(() => {
    document.querySelectorAll<SVGSVGElement>('.druck-bild svg').forEach((svg) => {
      svg.pauseAnimations?.();
      svg.setCurrentTime?.(0);
    });
  }, [seiten]);

  if (fehler) return <p className="hinweis">{t('druck.fehler')}</p>;
  if (!auftrag || (stand === 0 && warten)) return <p className="hinweis">{t('druck.laden')}</p>;

  return (
    <div className="druck" data-fertig="1">
      <style>{`@page{size:${seitenW}mm ${seitenH}mm;margin:0}`}</style>
      {!token && (
        <div className="druck-leiste">
          <button type="button" className="knopf knopf--abspielen" onClick={() => window.print()}>
            {t('druck.drucken')}
          </button>
        </div>
      )}
      {seiten.map((s) => (
        <section
          key={s.nr}
          className={`druck-seite druck-seite--${format}`}
          style={{ width: `${seitenW}mm`, height: `${seitenH}mm` }}
        >
          <div
            className="druck-bild"
            style={
              format === 'hoch' ? { width: `${seitenW}mm`, height: `${bildH}mm` } : { width: '100%', height: '100%' }
            }
            dangerouslySetInnerHTML={{ __html: s.svg }}
          />
          {format === 'hoch' && (
            <div className="druck-band-huelle" style={{ padding: `8mm ${12 + b}mm ${12 + b}mm` }}>
              <Textband seite={s.daten} P={P} />
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
