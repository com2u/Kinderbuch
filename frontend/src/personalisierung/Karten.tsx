// „🧒 Personalisieren“ (specs/07 §4): Karten mit großen Knöpfen, nur mit den Feldern, die die Geschichte braucht.
// Ohne Technik: Fragen als Sätze, Bilder zur Auswahl, keine IDs oder Fachbegriffe.
import { memo, useEffect, useMemo, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { t, type TextKey } from '../i18n';
import {
  FELLFARBEN,
  TIERE,
  WOHNORTE,
  DEFAULT_P,
  figurStandard,
  symbolSvg,
  type Aussehen,
  type FigurRolle,
  type Frisur,
  type Personalisierung,
  type TierArt,
} from '../render';
import type { Werte } from '../api/projekte';
import { ladeKatalogListe, type KatalogObjektKurz } from '../api/katalog';
import { Dialog } from '../components/Rueckfrage';
import { ObjektVorschau } from '../components/ObjektVorschau';
import { hatEigeneFigur } from './eigeneFigur';
import { EigeneFigur, FigurAusFotoKnopf } from './FigurAusFoto';
import { Icon } from '../components/Symbol';
import { FarbWahl } from './FarbWahl';
import { FARB_PALETTE, HAARFARBEN, HAUTTOENE } from './farben';
import type { Feld } from './felder';

const FRISUREN: Frisur[] = ['locken', 'kurz', 'lang', 'zopf', 'zoepfe', 'dutt', 'igel', 'glatze'];
const GESCHENK_VORSCHLAEGE = ['fahrrad', 'teddy', 'dino', 'buch'] as const;
const ALTER = Array.from({ length: 11 }, (_, i) => i + 2);

const mitName = (key: TextKey, P: Personalisierung) => t(key).replace('{name}', P.name || '…');

export function Karte({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <section className="karte">
      <h3>{titel}</h3>
      {children}
    </section>
  );
}

export function Auswahl<T extends string | number | boolean>({
  label,
  wert,
  optionen,
  onWahl,
  zeigeLabel = false,
}: {
  label: string;
  wert: T;
  optionen: { wert: T; text: ReactNode; label?: string }[];
  onWahl: (v: T) => void;
  zeigeLabel?: boolean;
}) {
  return (
    <div className="wahl__gruppe">
      {zeigeLabel && <span className="wahl__label">{label}</span>}
      <div className="wahl" role="group" aria-label={label}>
        {optionen.map((o) => (
          <button
            key={String(o.wert)}
            type="button"
            className="wahl__knopf"
            aria-pressed={wert === o.wert}
            aria-label={o.label}
            onClick={() => onWahl(o.wert)}
          >
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Textfeld({
  label,
  wert,
  onWert,
  vorschlaege,
}: {
  label: string;
  wert: string;
  onWert: (v: string) => void;
  vorschlaege?: string[];
}) {
  // Eigener Entwurf beim Tippen: ein geleertes Feld springt nicht sofort auf den Standardnamen zurück
  const [entwurf, setEntwurf] = useState<string | null>(null);
  return (
    <label className="karte__feld">
      {label}
      <input
        value={entwurf ?? wert}
        maxLength={40}
        autoComplete="off"
        list={vorschlaege ? `liste-${label}` : undefined}
        onChange={(e) => {
          setEntwurf(e.target.value);
          if (e.target.value.trim()) onWert(e.target.value);
        }}
        onBlur={() => setEntwurf(null)}
      />
      {vorschlaege && (
        <datalist id={`liste-${label}`}>
          {vorschlaege.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>
      )}
    </label>
  );
}

const bildSrc = (objekt: string, p: Record<string, unknown>, P: Personalisierung, viewBox: string) =>
  'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(symbolSvg(objekt, p, P, viewBox));

/** Frisuren als Bild (Kopf der Figur in ihren Farben), docs/03 Nr. 130. */
function FrisurWahl({
  wert,
  haarfarbe,
  haut,
  onWahl,
}: {
  wert: Frisur;
  haarfarbe: string;
  haut: string;
  onWahl: (f: Frisur) => void;
}) {
  const bilder = useMemo(
    () =>
      Object.fromEntries(
        FRISUREN.map((f) => [
          f,
          bildSrc(
            'kind',
            { arms: 'down' },
            { ...DEFAULT_P, haar: f, haarfarbe, haut, brille: false },
            '-52 -190 104 84',
          ),
        ]),
      ),
    [haarfarbe, haut],
  );
  return (
    <Auswahl
      zeigeLabel
      label={t('pers.haar')}
      wert={wert}
      onWahl={onWahl}
      optionen={FRISUREN.map((f) => ({
        wert: f,
        label: t(`pers.haar.${f}`),
        text: <img src={bilder[f]} alt="" className="wahl__bild wahl__bild--kopf" data-tip={t(`pers.haar.${f}`)} />,
      }))}
    />
  );
}

/** Wunschgeschenk als Bild; weitere Wünsche aus dem Katalog (Kennzeichen „wunsch“, docs/03 Nr. 131). */
function GeschenkWahl({ P, setze }: { P: Personalisierung; setze: (teil: Werte) => void }) {
  const [wuensche, setWuensche] = useState<KatalogObjektKurz[]>([]);
  const [mehr, setMehr] = useState(false);
  useEffect(() => {
    let aktiv = true;
    ladeKatalogListe({ wunsch: true }).then(
      (l) => aktiv && setWuensche(l),
      () => {},
    );
    return () => {
      aktiv = false;
    };
  }, []);
  const vorschlag = useMemo(
    () =>
      Object.fromEntries(
        GESCHENK_VORSCHLAEGE.map((g) => [g, bildSrc('geschenkinhalt', {}, { ...P, geschenk: g }, '-22 -36 44 38')]),
      ),
    [P],
  );
  const katalogWahl = wuensche.find((w) => w.id === P.geschenk);
  const waehlen = (w: KatalogObjektKurz) => {
    setze({ geschenk: w.id, geschenkEin: w.wunsch_ein || w.name } as Werte);
    setMehr(false);
  };
  return (
    <>
      <div className="wahl" role="group" aria-label={mitName('pers.geschenk', P)}>
        {GESCHENK_VORSCHLAEGE.map((g) => (
          <button
            key={g}
            type="button"
            className="wahl__knopf"
            aria-pressed={P.geschenk === g}
            onClick={() => setze({ geschenk: g })}
          >
            <img src={vorschlag[g]} alt="" className="wahl__bild" />
            <span>{t(`pers.geschenk.${g}`)}</span>
          </button>
        ))}
        {katalogWahl && (
          <button type="button" className="wahl__knopf" aria-pressed onClick={() => setMehr(true)}>
            <ObjektVorschau objekt={katalogWahl.id} P={P} className="wahl__bild" />
            <span>{katalogWahl.name}</span>
          </button>
        )}
        <button
          type="button"
          className="wahl__knopf wahl__knopf--mehr"
          data-tip={t('pers.geschenkMehr')}
          onClick={() => setMehr(true)}
        >
          <span className="wahl__plus" aria-hidden="true">
            <Icon name="plus" gross={32} />
          </span>
          <span>{t('pers.geschenkMehr')}</span>
        </button>
      </div>
      {mehr &&
        createPortal(
          <Dialog titel={t('pers.geschenkMehrTitel')} onSchliessen={() => setMehr(false)}>
            {wuensche.length ? (
              <div className="wahl wahl--raster" role="group" aria-label={t('pers.geschenkMehrTitel')}>
                {wuensche.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className="wahl__knopf"
                    aria-pressed={P.geschenk === w.id}
                    onClick={() => waehlen(w)}
                  >
                    <ObjektVorschau objekt={w.id} P={P} className="wahl__bild wahl__bild--gross" />
                    <span>{w.name}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="hinweis">{t('pers.geschenkKeine')}</p>
            )}
          </Dialog>,
          document.body,
        )}
    </>
  );
}

const TierBild = memo(function TierBild({ art, P }: { art: TierArt; P: Personalisierung }) {
  const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(symbolSvg(art, {}, P, '-30 -40 60 44'));
  return <img src={src} alt="" className="wahl__bild" />;
});

interface Props {
  felder: Set<Feld>;
  /** weitere Figuren in der Geschichte */
  figuren?: Set<FigurRolle>;
  P: Personalisierung;
  setze: (teil: Werte) => void;
}

export function Karten({ felder, figuren = new Set(), P, setze }: Props) {
  const hat = (...f: Feld[]) => f.some((x) => felder.has(x));
  const text = (k: Feld) => (v: string) => setze({ [k]: v.trim() } as Werte);

  if (!felder.size) return <p className="hinweis">{t('pers.leer')}</p>;

  return (
    <div className="karten">
      {hat('name', 'spitz') && (
        <Karte titel={t('pers.name')}>
          <Textfeld label={t('pers.vorname')} wert={P.name} onWert={text('name')} />
          {hat('spitz') && <Textfeld label={t('pers.spitz')} wert={P.spitz} onWert={text('spitz')} />}
        </Karte>
      )}
      {hat('pron') && (
        <Karte titel={mitName('pers.pron', P)}>
          <Auswahl
            label={mitName('pers.pron', P)}
            wert={P.pron}
            onWahl={(pron) => setze({ pron })}
            optionen={(['sie', 'er', 'name'] as const).map((w) => ({ wert: w, text: t(`pers.pron.${w}`) }))}
          />
        </Karte>
      )}
      {hat('alter') && (
        <Karte titel={mitName('pers.alter', P)}>
          <Auswahl
            label={mitName('pers.alter', P)}
            wert={P.alter}
            onWahl={(alter) => setze({ alter })}
            optionen={ALTER.map((a) => ({ wert: a, text: String(a) }))}
          />
        </Karte>
      )}
      {hat('haar', 'haarfarbe', 'haut', 'brille') && (
        <Karte titel={mitName('pers.aussehen', P)}>
          {hatEigeneFigur(P, 'kind') ? (
            <EigeneFigur figur="kind" P={P} setze={setze} />
          ) : (
            <>
              <FigurAusFotoKnopf figur="kind" P={P} setze={setze} />
              {hat('haar') && (
                <FrisurWahl wert={P.haar} haarfarbe={P.haarfarbe} haut={P.haut} onWahl={(haar) => setze({ haar })} />
              )}
              {hat('haarfarbe') && (
                <FarbWahl
                  label={t('pers.haarfarbe')}
                  wert={P.haarfarbe}
                  palette={HAARFARBEN}
                  onWahl={(haarfarbe) => setze({ haarfarbe })}
                />
              )}
              {hat('haut') && (
                <FarbWahl label={t('pers.haut')} wert={P.haut} palette={HAUTTOENE} onWahl={(haut) => setze({ haut })} />
              )}
              {hat('brille') && (
                <Auswahl
                  zeigeLabel
                  label={t('pers.brille')}
                  wert={P.brille}
                  onWahl={(brille) => setze({ brille })}
                  optionen={[
                    { wert: true, text: `👓 ${t('pers.ja')}` },
                    { wert: false, text: t('pers.nein') },
                  ]}
                />
              )}
            </>
          )}
        </Karte>
      )}
      {hat('farbe') && (
        <Karte titel={t('pers.farbe')}>
          <FarbWahl
            zeigeLabel={false}
            label={t('pers.farbe')}
            wert={P.farbe}
            palette={FARB_PALETTE}
            onWahl={(farbe) => setze({ farbe })}
          />
        </Karte>
      )}
      {hat('eltern', 'geschwister', 'geschwName') && (
        <Karte titel={t('pers.familie')}>
          {hat('eltern') && (
            <Auswahl
              label={t('pers.familie')}
              wert={P.eltern}
              onWahl={(eltern) => setze({ eltern })}
              optionen={(['beide', 'mama', 'papa'] as const).map((w) => ({ wert: w, text: t(`pers.eltern.${w}`) }))}
            />
          )}
          {hat('geschwister') && (
            <Auswahl
              zeigeLabel
              label={t('pers.geschwister')}
              wert={P.geschwister}
              onWahl={(geschwister) => setze({ geschwister })}
              optionen={[0, 1].map((w) => ({ wert: w, text: t(`pers.geschwister.${w}` as TextKey) }))}
            />
          )}
          {hat('geschwName') && P.geschwister > 0 && (
            <Textfeld label={t('pers.geschwName')} wert={P.geschwName} onWert={text('geschwName')} />
          )}
        </Karte>
      )}
      {sichtbareFiguren(figuren, P).map((r) => (
        <FigurKarte key={r} rolle={r} P={P} setze={setze} />
      ))}
      {hat('tier', 'tierName') && (
        <Karte titel={t('pers.tier')}>
          {hat('tier') && (
            <Auswahl
              label={t('pers.tier')}
              wert={P.tier}
              onWahl={(tier) => setze({ tier })}
              optionen={(Object.keys(TIERE) as TierArt[]).map((a) => ({
                wert: a,
                label: TIERE[a].art,
                text: (
                  <>
                    <TierBild art={a} P={P} />
                    <span>{TIERE[a].art}</span>
                  </>
                ),
              }))}
            />
          )}
          {hat('tier') && !hatEigeneFigur(P, 'haustier') && <FigurAusFotoKnopf figur="haustier" P={P} setze={setze} />}
          {hat('tier') && <EigeneFigur figur="haustier" P={P} setze={setze} />}
          {hat('tier') && P.tier !== 'ki' && !hatEigeneFigur(P, 'haustier') && (
            <FarbWahl
              label={t('pers.fell')}
              wert={P.fell?.[P.tier] ?? FELLFARBEN[P.tier][0][0]}
              palette={FELLFARBEN[P.tier]}
              onWahl={(f) => setze({ fell: { ...P.fell, [P.tier]: f } })}
            />
          )}
          {hat('tierName') && <Textfeld label={t('pers.tierName')} wert={P.tierName} onWert={text('tierName')} />}
        </Karte>
      )}
      {hat('kuscheltier', 'kuschelName') && (
        <Karte titel={t('pers.kuscheltier')}>
          {hat('kuscheltier') && (
            <Auswahl
              label={t('pers.kuscheltier')}
              wert={P.kuscheltier}
              onWahl={(kuscheltier) => setze({ kuscheltier })}
              optionen={(['teddy', 'hase'] as const).map((w) => ({
                wert: w,
                label: t(`pers.kuscheltier.${w}`),
                text: (
                  <>
                    <ObjektVorschau objekt="kuscheltier" P={{ ...P, kuscheltier: w }} className="wahl__bild" />
                    <span>{t(`pers.kuscheltier.${w}`)}</span>
                  </>
                ),
              }))}
            />
          )}
          {hat('kuschelName') && (
            <Textfeld label={t('pers.kuschelName')} wert={P.kuschelName} onWert={text('kuschelName')} />
          )}
        </Karte>
      )}
      {hat('freund1', 'freund2') && (
        <Karte titel={t('pers.freunde')}>
          {hat('freund1') && <Textfeld label={t('pers.freund1')} wert={P.freund1} onWert={text('freund1')} />}
          {hat('freund2') && <Textfeld label={t('pers.freund2')} wert={P.freund2} onWert={text('freund2')} />}
        </Karte>
      )}
      {hat('geschenk') && (
        <Karte titel={mitName('pers.geschenk', P)}>
          <GeschenkWahl P={P} setze={setze} />
        </Karte>
      )}
      {hat('wohnort') && (
        <Karte titel={mitName('pers.wohnort', P)}>
          <Textfeld label={t('pers.stadt')} wert={P.wohnort} onWert={text('wohnort')} vorschlaege={WOHNORTE} />
          <p className="hinweis-klein">{t('pers.stadtHinweis')}</p>
        </Karte>
      )}
      {hat('reiseziel', 'verkehrsmittel', 'urlaubsort', 'postkarteAn') && (
        <Karte titel={t('pers.reise')}>
          {hat('reiseziel') && (
            <Auswahl
              zeigeLabel
              label={t('pers.reiseziel')}
              wert={P.reiseziel}
              onWahl={(reiseziel) => setze({ reiseziel })}
              optionen={(['meer', 'berge', 'stadt'] as const).map((w) => ({
                wert: w,
                text: `${{ meer: '🏖️', berge: '⛰️', stadt: '🏙️' }[w]} ${t(`pers.reiseziel.${w}`)}`,
              }))}
            />
          )}
          {hat('verkehrsmittel') && (
            <Auswahl
              zeigeLabel
              label={t('pers.verkehrsmittel')}
              wert={P.verkehrsmittel}
              onWahl={(verkehrsmittel) => setze({ verkehrsmittel })}
              optionen={(['auto', 'zug', 'flugzeug'] as const).map((w) => ({
                wert: w,
                text: `${{ auto: '🚗', zug: '🚂', flugzeug: '✈️' }[w]} ${t(`pers.verkehrsmittel.${w}`)}`,
              }))}
            />
          )}
          {hat('urlaubsort') && (
            <Textfeld label={t('pers.urlaubsort')} wert={P.urlaubsort} onWert={text('urlaubsort')} />
          )}
          {hat('postkarteAn') && (
            <Textfeld label={t('pers.postkarteAn')} wert={P.postkarteAn} onWert={text('postkarteAn')} />
          )}
        </Karte>
      )}
    </div>
  );
}

const FIGUR_NAME: Record<FigurRolle, (P: Personalisierung) => string> = {
  mama: () => t('pers.eltern.mama'),
  papa: () => t('pers.eltern.papa'),
  geschwister: (P) => P.geschwName || t('pers.geschwister'),
  freund1: (P) => P.freund1 || t('pers.freund1'),
  freund2: (P) => P.freund2 || t('pers.freund2'),
};

/** Nur Figuren, die mit der aktuellen Besetzung auch zu sehen sind. */
function sichtbareFiguren(figuren: Set<FigurRolle>, P: Personalisierung): FigurRolle[] {
  const da: Record<FigurRolle, boolean> = {
    mama: P.eltern !== 'papa',
    papa: P.eltern !== 'mama',
    geschwister: P.geschwister > 0,
    freund1: true,
    freund2: true,
  };
  return (['mama', 'papa', 'geschwister', 'freund1', 'freund2'] as FigurRolle[]).filter((r) => figuren.has(r) && da[r]);
}

function FigurKarte({ rolle, P, setze }: { rolle: FigurRolle; P: Personalisierung; setze: (teil: Werte) => void }) {
  const name = FIGUR_NAME[rolle](P);
  const a: Required<Aussehen> = { ...figurStandard(rolle, P), ...P.figuren?.[rolle] };
  const aendern = (teil: Aussehen) => setze({ figuren: { ...P.figuren, [rolle]: { ...P.figuren?.[rolle], ...teil } } });
  return (
    <details className="karte karte--figur">
      <summary>
        <h3>{t('pers.figurAussehen').replace('{name}', name)}</h3>
      </summary>
      {!hatEigeneFigur(P, rolle) && <FigurAusFotoKnopf figur={rolle} P={P} setze={setze} />}
      <EigeneFigur figur={rolle} P={P} setze={setze} />
      {!hatEigeneFigur(P, rolle) && (
        <>
          <FrisurWahl wert={a.haar} haarfarbe={a.haarfarbe} haut={a.haut} onWahl={(haar) => aendern({ haar })} />
          <FarbWahl
            label={t('pers.haarfarbe')}
            wert={a.haarfarbe}
            palette={HAARFARBEN}
            onWahl={(haarfarbe) => aendern({ haarfarbe })}
          />
          <FarbWahl label={t('pers.haut')} wert={a.haut} palette={HAUTTOENE} onWahl={(haut) => aendern({ haut })} />
          <Auswahl
            zeigeLabel
            label={t('pers.brille')}
            wert={a.brille}
            onWahl={(brille) => aendern({ brille })}
            optionen={[
              { wert: true, text: `👓 ${t('pers.ja')}` },
              { wert: false, text: t('pers.nein') },
            ]}
          />
          <FarbWahl
            label={t('pers.kleidung')}
            wert={a.kleidung}
            palette={FARB_PALETTE}
            onWahl={(kleidung) => aendern({ kleidung })}
          />
        </>
      )}
    </details>
  );
}
