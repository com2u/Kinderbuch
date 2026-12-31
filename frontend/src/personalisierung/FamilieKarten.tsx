import { DEFAULT_P, type FigurRolle, type Personalisierung } from '../render';
import { t } from '../i18n';
import { Karten } from './Karten';
import { Toneinstellungen } from '../player/Toneinstellungen';
import { GESCHICHTS_FELDER, useFamilie } from './familie';
import type { Feld } from './felder';

// Alle Felder wie in den Geschichten (docs/03 Nr. 134). Die Geschichts-Extras (Reise, Postkarte, Wunsch) sind hier
// Vorbelegungen für alle Geschichten; was in einer Geschichte gewählt wird, gilt dort vorrangig.
const ZENTRAL: Feld[] = (Object.keys(DEFAULT_P) as Feld[]).filter(
  (f) => f !== 'stufe' && !GESCHICHTS_FELDER.includes(f),
);
const VORGABEN: Feld[] = GESCHICHTS_FELDER.filter((f) => f in DEFAULT_P);
const ALLE_FIGUREN = new Set<FigurRolle>(['mama', 'papa', 'geschwister', 'freund1', 'freund2']);

/** Alle Karten für die Seite „Unsere Familie“ – dieselben Optionen wie in den Geschichten. */
export function FamilieKarten() {
  const familie = useFamilie();
  const werte = Object.fromEntries(Object.entries(familie.werte).filter(([, v]) => v !== undefined && v !== ''));
  const P = { ...DEFAULT_P, ...werte } as Personalisierung;
  return (
    <>
      <Karten felder={new Set(ZENTRAL)} figuren={ALLE_FIGUREN} P={P} setze={familie.setze} />
      <div className="karten">
        <Toneinstellungen P={P} setze={familie.setze} />
      </div>
      <h2 className="familie__vorgaben">{t('pers.vorgabenTitel')}</h2>
      <p className="hinweis-klein">{t('pers.vorgaben')}</p>
      <Karten felder={new Set(VORGABEN)} P={P} setze={familie.setze} />
    </>
  );
}
