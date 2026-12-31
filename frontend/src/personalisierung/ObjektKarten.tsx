// Karten aus den personalisierbaren Eigenschaften der Katalog-Objekte (Paket D, docs/03 Nr. 138):
// Bilder statt Wörter, wo es geht – jede Auswahl zeigt das Objekt in dieser Ausprägung.
import { t } from '../i18n';
import type { Personalisierung } from '../render';
import type { Werte } from '../api/projekte';
import { ObjektVorschau } from '../components/ObjektVorschau';
import { FarbWahl } from './FarbWahl';
import { FARB_PALETTE } from './farben';
import type { ObjektKarte } from './felder';
import { Auswahl, Karte, Textfeld } from './Karten';

type Wert = string | number | boolean;

export function ObjektKarten({
  karten,
  P,
  setze,
}: {
  karten: ObjektKarte[];
  P: Personalisierung;
  setze: (teil: Werte) => void;
}) {
  const waehle = (k: ObjektKarte, wert: Wert) =>
    setze({ objekte: { ...P.objekte, [k.objekt]: { ...P.objekte?.[k.objekt], [k.achse]: wert } } });
  return (
    <>
      {karten.map((k) => (
        <ObjektKarteAnsicht key={`${k.objekt}.${k.achse}`} karte={k} P={P} onWahl={(w) => waehle(k, w)} />
      ))}
    </>
  );
}

function ObjektKarteAnsicht({
  karte: k,
  P,
  onWahl,
}: {
  karte: ObjektKarte;
  P: Personalisierung;
  onWahl: (w: Wert) => void;
}) {
  const e = k.eigenschaft;
  const wert = P.objekte?.[k.objekt]?.[k.achse];
  const mitBild = (w: Wert, text: string) => ({
    wert: w,
    label: text,
    text: (
      <>
        <ObjektVorschau objekt={k.objekt} P={P} params={{ [k.achse]: w }} className="wahl__bild" />
        <span>{text}</span>
      </>
    ),
  });
  return (
    <Karte titel={e.titel}>
      {e.typ === 'auswahl' && (
        <Auswahl<Wert>
          label={e.titel}
          wert={wert ?? ''}
          onWahl={onWahl}
          optionen={(e.werte ?? []).map((w) => mitBild(w, String(w)))}
        />
      )}
      {e.typ === 'janein' && (
        <Auswahl<Wert>
          label={e.titel}
          wert={wert ?? ''}
          onWahl={onWahl}
          optionen={[mitBild(true, t('pers.ja')), mitBild(false, t('pers.nein'))]}
        />
      )}
      {e.typ === 'farbe' && (
        <FarbWahl
          label={e.titel}
          zeigeLabel={false}
          wert={String(wert ?? P.farbe)}
          palette={FARB_PALETTE}
          onWahl={onWahl}
        />
      )}
      {e.typ === 'text' && <Textfeld label={e.titel} wert={String(wert ?? '')} onWert={onWahl} />}
    </Karte>
  );
}
