// Karte „Vorlesen und Musik“ (WP-16, docs/03 Nr. 136): in „Unsere Familie“ und beim Personalisieren im Player.
import { Icon } from '../components/Symbol';
import { t } from '../i18n';
import type { Werte } from '../api/projekte';
import { Auswahl, Karte } from '../personalisierung/Karten';
import type { Personalisierung } from '../render';
import { useVorleseDienst, type VorleseArt } from './vorlesen';

export function Toneinstellungen({
  P,
  setze,
  vorgabe = 'knopf',
}: {
  P: Partial<Personalisierung>;
  setze: (teil: Werte) => void;
  /** gilt, solange die Familie nichts festgelegt hat (Vorgabe der Geschichte) */
  vorgabe?: VorleseArt;
}) {
  const { bereit: stimme } = useVorleseDienst();
  const art = P.vorlesen ?? vorgabe;
  const musik = P.musik !== false;
  const lautstaerke = P.lautstaerke ?? 40;
  return (
    <Karte titel={t('pers.ton.titel')}>
      <Auswahl<VorleseArt>
        zeigeLabel
        label={t('pers.ton.vorlesen')}
        wert={art}
        onWahl={(vorlesen) => setze({ vorlesen })}
        optionen={[
          {
            wert: 'auto',
            text: (
              <>
                <Icon name="vorlesen" /> {t('pers.ton.auto')}
              </>
            ),
          },
          {
            wert: 'knopf',
            text: (
              <>
                <Icon name="play" /> {t('pers.ton.knopf')}
              </>
            ),
          },
          { wert: 'aus', text: t('pers.ton.aus') },
        ]}
      />
      {!stimme && <p className="hinweis-klein">{t('player.keineStimme')}</p>}
      <Auswahl<boolean>
        zeigeLabel
        label={t('pers.ton.musik')}
        wert={musik}
        onWahl={(m) => setze({ musik: m })}
        optionen={[
          {
            wert: true,
            text: (
              <>
                <Icon name="musik" /> {t('pers.ton.an')}
              </>
            ),
          },
          { wert: false, text: t('pers.ton.aus') },
        ]}
      />
      {musik && (
        <label className="feld ton__lautstaerke">
          {t('pers.ton.lautstaerke')}
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={lautstaerke}
            onChange={(e) => setze({ lautstaerke: Number(e.target.value) })}
          />
        </label>
      )}
    </Karte>
  );
}
