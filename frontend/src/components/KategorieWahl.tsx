// Katalog-Kategorien als Bilder: Antippen filtert, „alle“ zeigt alles. Der Name steht als Tooltip und für Screenreader.
import { Bunt, type BuntName } from './Bunt';

const BILD: Record<string, BuntName> = {
  figuren: 'figuren',
  tiere: 'tiere',
  dinge: 'dinge',
  fahrzeuge: 'fahrzeuge',
  gebaeude: 'gebaeude',
  natur: 'natur',
  hintergruende: 'hintergruende',
  sticker: 'sticker',
};

/** Ein Name wie „Gebäude“ oder die Kennung „gebaeude“ → Bildname. */
const schluessel = (k: string) => k.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');

export function KategorieWahl({
  kategorien,
  wert,
  onWahl,
  alleText,
  label,
}: {
  /** [Wert, Anzeigename] */
  kategorien: [string, string][];
  wert: string;
  onWahl: (wert: string) => void;
  alleText: string;
  label: string;
}) {
  return (
    <div className="kategorie-wahl" role="group" aria-label={label}>
      <button
        type="button"
        className="knopf knopf--symbol knopf--bunt"
        aria-pressed={wert === ''}
        aria-label={alleText}
        data-tip={alleText}
        onClick={() => onWahl('')}
      >
        <Bunt name="alle" gross={32} />
      </button>
      {kategorien.map(([k, name]) => (
        <button
          key={k}
          type="button"
          className="knopf knopf--symbol knopf--bunt"
          aria-pressed={wert === k}
          aria-label={name}
          data-tip={name}
          onClick={() => onWahl(wert === k ? '' : k)}
        >
          <Bunt name={BILD[schluessel(k)] ?? 'dinge'} gross={32} />
        </button>
      ))}
    </div>
  );
}
