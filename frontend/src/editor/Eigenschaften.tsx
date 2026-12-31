import { useRef, useState } from 'react';
import { Icon } from '../components/Symbol';
import { MusikWahl } from './MusikWahl';
import { VARIANTEN, katalogMeta } from './katalogMeta';
import { farbSchluessel } from './farbe';
import { useKatalog } from '../app/katalog';
import { FarbWahl } from '../personalisierung/FarbWahl';
import { FARB_PALETTE } from '../personalisierung/farben';
import { useRolle } from '../app/rolle';
import { t, type TextKey } from '../i18n';
import {
  fillText,
  pickText,
  type Instanz,
  type Personalisierung,
  type Seite,
  type SeitenText,
  type Stufe,
} from '../render';
import {
  aendereObjekt,
  aendereText,
  animiert,
  feldSetzen,
  objekt,
  objektLoeschen,
  r1,
  setzeWert,
  varianteSetzen,
  farbeSetzen,
  textLoeschen,
  verschiebbar,
  werte,
  type Auswahl,
  type Bild,
  type Wert,
} from './operationen';

const PLATZHALTER_HILFE = [
  '{kind.name}',
  '{kind.spitzname}',
  '{kind.er_sie}',
  '{haustier.name}',
  '{eltern.wer}',
  '{wohnort}',
];
const WERTE: Wert[] = ['x', 'y', 's', 'r', 'o'];

interface Props {
  seite: Seite;
  name: string;
  status: string;
  bild: Bild;
  P: Personalisierung;
  stufen: Stufe[];
  auswahl: Auswahl;
  onAendern: (neu: Seite, gruppe?: string) => void;
  onAuswahl: (a: Auswahl) => void;
  /** Instanz kopieren (Strg+D) */
  onKopieren?: () => void;
  /** Seitennamen ändern (nur bei Geschichten) */
  onName?: (name: string) => void;
}

function Zahl({
  label,
  wert,
  onWert,
  schritt = 1,
  aus = false,
}: {
  label: string;
  wert: number;
  onWert: (v: number) => void;
  schritt?: number;
  aus?: boolean;
}) {
  return (
    <label className="feld">
      {label}
      <input
        type="number"
        step={schritt}
        value={wert}
        disabled={aus}
        onChange={(e) => {
          const v = parseFloat(e.target.value);
          if (Number.isFinite(v)) onWert(v);
        }}
      />
    </label>
  );
}

function TextEigenschaften({ seite, index, P, stufen, onAendern, onAuswahl }: Props & { index: number }) {
  const tx = seite.texte[index];
  const feld = useRef<HTMLTextAreaElement>(null);
  if (!tx) return null;
  const jeStufe = typeof tx.text !== 'string';
  const wert = jeStufe ? ((tx.text as Partial<Record<Stufe, string>>)[P.stufe] ?? '') : (tx.text as string);
  const setze = (f: (x: SeitenText) => SeitenText, gruppe?: string) => onAendern(aendereText(seite, index, f), gruppe);
  const textSetzen = (v: string) =>
    setze((x) => ({ ...x, text: typeof x.text === 'string' ? v : { ...x.text, [P.stufe]: v } }), `t${index}:text`);

  return (
    <div className="eigenschaften">
      <h3>
        {t('editor.text')} · {tx.typ}
      </h3>
      <label className="feld">
        {jeStufe ? `${t('editor.textStufe')} ${P.stufe}` : t('editor.text')}
        <textarea ref={feld} rows={4} value={wert} onChange={(e) => textSetzen(e.target.value)} />
      </label>
      <div className="chips">
        {PLATZHALTER_HILFE.map((c) => (
          <button
            key={c}
            type="button"
            className="chip"
            onClick={() => {
              const ta = feld.current;
              const a = ta?.selectionStart ?? wert.length;
              const b = ta?.selectionEnd ?? wert.length;
              textSetzen(wert.slice(0, a) + c + wert.slice(b));
            }}
          >
            {c}
          </button>
        ))}
      </div>
      {!jeStufe && stufen.length > 1 && (
        <button
          type="button"
          className="knopf knopf--klein"
          onClick={() => setze((x) => ({ ...x, text: Object.fromEntries(stufen.map((s) => [s, x.text as string])) }))}
        >
          {t('editor.jeStufe')}
        </button>
      )}
      <p className="vorschau">
        <b>{t('editor.vorschau')}:</b> {fillText(pickText(tx.text, P), P)}
      </p>
      <div className="raster">
        <Zahl label="x" wert={tx.x} onWert={(v) => setze((x) => ({ ...x, x: v }), `t${index}:x`)} />
        <Zahl label="y" wert={tx.y} onWert={(v) => setze((x) => ({ ...x, y: v }), `t${index}:y`)} />
        <Zahl label={t('editor.breite')} wert={tx.w} onWert={(v) => setze((x) => ({ ...x, w: v }), `t${index}:w`)} />
        <Zahl
          label={t('editor.hoehe')}
          wert={tx.h ?? 0}
          onWert={(v) => setze((x) => feldSetzen(x, 'h', v || undefined), `t${index}:h`)}
        />
        {tx.typ === 'blase' && (
          <>
            <Zahl
              label={`${t('editor.zeiger')} x`}
              wert={tx.tail?.[0] ?? 0}
              onWert={(v) => setze((x) => ({ ...x, tail: [v, x.tail?.[1] ?? x.y] }), `t${index}:tx`)}
            />
            <Zahl
              label={`${t('editor.zeiger')} y`}
              wert={tx.tail?.[1] ?? 0}
              onWert={(v) => setze((x) => ({ ...x, tail: [x.tail?.[0] ?? x.x, v] }), `t${index}:ty`)}
            />
          </>
        )}
      </div>
      <label className="feld">
        {t('editor.sichtbarText')}
        <select
          value={tx.zeigen ?? ''}
          onChange={(e) => setze((x) => feldSetzen(x, 'zeigen', e.target.value as SeitenText['zeigen']))}
        >
          <option value="">{t('editor.immer')}</option>
          <option value="start">{t('editor.nurStart')}</option>
          <option value="ende">{t('editor.nurEnde')}</option>
        </select>
      </label>
      {tx.typ === 'blase' && (
        <label className="feld">
          {t('editor.sprecher')}
          <input
            value={tx.sprecher ?? ''}
            onChange={(e) => setze((x) => feldSetzen(x, 'sprecher', e.target.value), `t${index}:sp`)}
          />
        </label>
      )}
      <label className="feld">
        {t('editor.bedingung')}
        <input
          value={tx.cond ?? ''}
          placeholder="z. B. mama oder reiseziel:meer"
          onChange={(e) => setze((x) => feldSetzen(x, 'cond', e.target.value.trim()), `t${index}:cond`)}
        />
      </label>
      <button
        type="button"
        className="knopf knopf--gefahr"
        onClick={() => {
          onAendern(textLoeschen(seite, index));
          onAuswahl(null);
        }}
      >
        {t('editor.loeschen')}
      </button>
    </div>
  );
}

export function Eigenschaften(props: Props) {
  const { rolle } = useRolle();
  const { seite, name, status, bild, auswahl, onAendern, onAuswahl, P } = props;

  if (auswahl?.art === 'text') return <TextEigenschaften {...props} index={auswahl.index} />;

  const o = auswahl?.art === 'objekt' ? objekt(seite, auswahl.id) : undefined;
  if (!o) {
    return (
      <div className="eigenschaften">
        {props.onName ? <SeitenName name={name} onName={props.onName} /> : <h3>{name}</h3>}
        <dl className="infos">
          <dt>{t('editor.status')}</dt>
          <dd>{status}</dd>
          {seite.hintergrund && (
            <>
              <dt>{t('editor.szene')}</dt>
              <dd>{seite.hintergrund}</dd>
            </>
          )}
          {seite.animation && (
            <>
              <dt>{t('editor.animation')}</dt>
              <dd>{seite.animation}</dd>
            </>
          )}
          {seite.ton && (
            <>
              <dt>{t('editor.ton')}</dt>
              <dd>{seite.ton}</dd>
            </>
          )}
        </dl>
        <MusikWahl
          seite
          wert={seite.musik}
          onWert={(musik) => {
            const neu = { ...seite };
            if (musik === undefined) delete neu.musik;
            else neu.musik = musik;
            onAendern(neu);
          }}
        />
        <p className="hinweis-klein">{t('editor.keineAuswahl')}</p>
      </div>
    );
  }

  const admin = rolle === 'admin';
  const v = werte(o, bild);
  const frei = verschiebbar(o);
  const setze = (k: Wert, wert: number) =>
    onAendern(
      aendereObjekt(seite, o.id, (x) => setzeWert(x, bild, k, wert)),
      `${o.id}:${bild}:${k}`,
    );

  return (
    <div className="eigenschaften">
      <h3>{o.id}</h3>
      {admin && (
        <p className="hinweis-klein">
          {t('editor.katalog')}: <b>{katalogMeta(o.objekt).name}</b> (<code>{o.objekt}</code>)
          {o.slot && (
            <>
              {' '}
              · {t('editor.platzhalter')}: {o.slot}
            </>
          )}
          {o.p && Object.keys(o.p).length > 0 && (
            <>
              {' '}
              · {t('editor.variante')}: <code>{JSON.stringify(o.p)}</code>
            </>
          )}
        </p>
      )}
      {!admin && (
        <p className="hinweis-klein">
          <b>{katalogMeta(o.objekt).name}</b>
        </p>
      )}
      {admin && (
        <a
          className="knopf knopf--klein knopf--link-karte"
          href={`/admin/katalog?objekt=${encodeURIComponent(o.objekt)}`}
          target="_blank"
          rel="noopener"
        >
          {t('editor.imKatalog')}
        </a>
      )}
      <p className="hinweis-klein">
        {t('editor.werteIm')} <b>{t(bild === 'start' ? 'editor.startbild' : 'editor.endbild')}</b>
        {animiert(o) && <> · {t('editor.animiert')}</>}
      </p>
      <Varianten o={o} onWert={(achse, w) => onAendern(varianteSetzen(seite, o.id, achse, w))} />
      <ObjektFarbe o={o} P={P} onWert={(k, w) => onAendern(farbeSetzen(seite, o.id, k, w))} />
      {!frei && <p className="hinweis-klein">{o.lock === 'alle' ? t('editor.sperre.alle') : t('editor.geo')}</p>}
      <div className="raster">
        {WERTE.map((k) => (
          <Zahl
            key={k}
            label={t(`editor.feld.${k}` as TextKey)}
            wert={k === 's' || k === 'o' ? Math.round(v[k] * 100) / 100 : r1(v[k])}
            schritt={k === 's' || k === 'o' ? 0.05 : 1}
            aus={!frei}
            onWert={(w) => setze(k, w)}
          />
        ))}
        <Zahl
          label={t('editor.ebene')}
          wert={o.layer ?? 2}
          schritt={0.1}
          onWert={(w) =>
            onAendern(
              aendereObjekt(seite, o.id, (x) => ({ ...x, layer: w })),
              `${o.id}:layer`,
            )
          }
        />
      </div>
      <label className="feld feld--zeile">
        <input
          type="checkbox"
          checked={!!o.flip}
          onChange={(e) =>
            onAendern(aendereObjekt(seite, o.id, (x) => feldSetzen(x, 'flip', e.target.checked || undefined)))
          }
        />
        {t('editor.gespiegelt')}
      </label>
      <label className="feld">
        {t('editor.bedingung')}
        <input
          value={o.cond ?? ''}
          placeholder="z. B. mama oder reiseziel:meer"
          onChange={(e) =>
            onAendern(
              aendereObjekt(seite, o.id, (x) => feldSetzen(x, 'cond', e.target.value.trim())),
              `${o.id}:cond`,
            )
          }
        />
      </label>
      {props.onKopieren && (
        <button type="button" className="knopf knopf--klein" onClick={props.onKopieren} title="Strg+D">
          <Icon name="seiteKopieren" gross={18} /> {t('editor.kopieren')}
        </button>
      )}
      <button
        type="button"
        className="knopf knopf--gefahr"
        onClick={() => {
          onAendern(objektLoeschen(seite, o.id));
          onAuswahl(null);
        }}
      >
        {t('editor.loeschen')}
      </button>
    </div>
  );
}

function SeitenName({ name, onName }: { name: string; onName: (n: string) => void }) {
  const [entwurf, setEntwurf] = useState<string | null>(null);
  return (
    <label className="feld">
      {t('editor.seitenname')}
      <input
        value={entwurf ?? name}
        maxLength={120}
        onChange={(e) => {
          setEntwurf(e.target.value);
          if (e.target.value.trim()) onName(e.target.value.trim());
        }}
        onBlur={() => setEntwurf(null)}
      />
    </label>
  );
}

/** Varianten-Auswahl (specs/06 §4): gleiche Identität, andere Pose, Ausdruck oder Zustand. */
function Varianten({ o, onWert }: { o: Instanz; onWert: (achse: string, wert: string | number | boolean) => void }) {
  const achsen = VARIANTEN[o.objekt];
  if (!achsen) return null;
  return (
    <div className="raster">
      {Object.entries(achsen).map(([achse, werte]) => {
        const aktuell = o.p?.[achse] ?? werte[0];
        return (
          <label key={achse} className="feld">
            {t('editor.variante')}: {achse}
            <select
              value={String(aktuell)}
              onChange={(e) => {
                const roh = e.target.value;
                const w = werte.find((x) => String(x) === roh) ?? roh;
                onWert(achse, w);
              }}
            >
              {werte.map((w) => (
                <option key={String(w)} value={String(w)}>
                  {String(w)}
                </option>
              ))}
            </select>
          </label>
        );
      })}
    </div>
  );
}

/** Farbe der Instanz (docs/03 Nr. 132): eigene Farbe oder wieder die Lieblingsfarbe des Kindes. */
function ObjektFarbe({
  o,
  P,
  onWert,
}: {
  o: Instanz;
  P: Personalisierung;
  onWert: (schluessel: 'f' | 'farbe', wert: string | undefined) => void;
}) {
  const { katalog } = useKatalog();
  const k = farbSchluessel(katalog, o.objekt, o.p);
  if (!k) return null;
  const roh = o.p?.[k];
  const eigene = typeof roh === 'string' && roh.startsWith('#') ? roh : undefined;
  return (
    <div className="objekt-farbe">
      <FarbWahl label={t('editor.farbe')} wert={eigene ?? ''} palette={FARB_PALETTE} onWahl={(f) => onWert(k, f)} />
      <button
        type="button"
        className="knopf knopf--klein"
        aria-pressed={!eigene}
        onClick={() => onWert(k, k === 'f' ? '$farbe' : undefined)}
      >
        <span className="punkt punkt--klein" style={{ background: P.farbe }} /> {t('editor.lieblingsfarbe')}
      </button>
    </div>
  );
}
