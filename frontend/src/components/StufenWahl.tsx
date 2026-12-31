// Altersstufe als Bilder statt Text: ein Kind im passenden Alter je Stufe (2–3, 4–5, 6–8); Text nur als Tooltip.
import { t, type TextKey } from '../i18n';
import type { Stufe } from '../render';
import { Bunt, type BuntName } from './Bunt';

const BILD: Record<Stufe, BuntName> = { '2-3': 'alter23', '4-5': 'alter45', '6-8': 'alter68' };

export function StufenWahl({
  stufen,
  wert,
  onWahl,
  gross = 34,
}: {
  stufen: Stufe[];
  wert: Stufe;
  onWahl: (s: Stufe) => void;
  gross?: number;
}) {
  return (
    <div className="gruppe stufenwahl" role="group" aria-label={t('player.textstufe')}>
      {stufen.map((s) => (
        <button
          key={s}
          type="button"
          className="knopf knopf--symbol knopf--bunt"
          aria-pressed={wert === s}
          aria-label={t(`stufe.${s}` as TextKey)}
          data-tip={t(`stufe.${s}` as TextKey)}
          onClick={() => onWahl(s)}
        >
          <Bunt name={BILD[s]} gross={gross} />
        </button>
      ))}
    </div>
  );
}
