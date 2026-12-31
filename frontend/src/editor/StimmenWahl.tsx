// Stimme für Erzähler bzw. Sprechblasen wählen, mit Hörprobe (docs/03 Nr. 137).
import { useEffect, useRef, useState } from 'react';
import { IconKnopf } from '../components/Symbol';
import { t } from '../i18n';
import { sprich, useVorleseDienst } from '../player/vorlesen';

export function StimmenWahl({
  label,
  wert,
  onWert,
  leer,
  probe,
}: {
  label: string;
  wert: string | undefined;
  onWert: (w: string | undefined) => void;
  /** Text der leeren Auswahl (z. B. „Wie der Erzähler“) */
  leer: string;
  probe: string;
}) {
  const { stimmen } = useVorleseDienst();
  const [spielt, setSpielt] = useState(false);
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);
  const vorhanden = stimmen.filter((s) => s.installiert);
  return (
    <div className="stimmen-wahl">
      <label className="feld">
        {label}
        <select value={wert ?? ''} onChange={(e) => onWert(e.target.value || undefined)}>
          <option value="">{leer}</option>
          {vorhanden.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} – {s.beschreibung}
            </option>
          ))}
        </select>
      </label>
      <IconKnopf
        symbol={spielt ? 'stop' : 'play'}
        titel={spielt ? t('player.vorlesenStop') : t('editor.hoerprobe')}
        disabled={!vorhanden.length}
        onClick={() => {
          stop.current();
          if (spielt) {
            setSpielt(false);
            return;
          }
          setSpielt(true);
          stop.current = sprich(probe, wert, { onEnde: () => setSpielt(false) });
        }}
      />
    </div>
  );
}
