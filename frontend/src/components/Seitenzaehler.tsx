// „Seite 3 von 8“ als Bild: Blatt 3 / Blatt 8. Für Screenreader steht der volle Satz im Label.
import { t } from '../i18n';
import { Bunt } from './Bunt';

export function Seitenzaehler({
  nr,
  anzahl,
  className = 'player__zaehler',
}: {
  nr: number;
  anzahl: number;
  className?: string;
}) {
  return (
    <span
      className={`${className} seitenzaehler`}
      role="img"
      aria-label={`${t('player.seite')} ${nr} ${t('player.von')} ${anzahl}`}
    >
      <Bunt name="seite" gross={26} />
      <b>{nr}</b>
      <span className="seitenzaehler__strich" aria-hidden="true">
        /
      </span>
      <Bunt name="seite" gross={26} />
      <b>{anzahl}</b>
    </span>
  );
}
