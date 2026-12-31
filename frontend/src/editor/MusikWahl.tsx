// Auswahl der Hintergrundmusik im Editor (WP-16): für die Geschichte oder eine einzelne Seite.
import { useEffect, useState } from 'react';
import { ladeMusik, type Musik } from '../api/musik';
import { t } from '../i18n';

export type MusikWert = number | 'aus' | undefined;

export function MusikWahl({
  wert,
  onWert,
  seite = false,
}: {
  wert: MusikWert;
  onWert: (w: MusikWert) => void;
  /** auf einer Seite gibt es zusätzlich „wie die Geschichte“ */
  seite?: boolean;
}) {
  const [stuecke, setStuecke] = useState<Musik[]>([]);
  useEffect(() => {
    const ctrl = new AbortController();
    ladeMusik(ctrl.signal).then(setStuecke, () => {});
    return () => ctrl.abort();
  }, []);
  const wertText = wert === undefined ? '' : String(wert);
  return (
    <label className="feld">
      {seite ? t('editor.musikSeite') : t('editor.musikGeschichte')}
      <select
        value={wertText}
        onChange={(e) => {
          const v = e.target.value;
          onWert(v === '' ? undefined : v === 'aus' ? 'aus' : Number(v));
        }}
      >
        <option value="">{seite ? t('editor.musikWieGeschichte') : t('editor.musikKeine')}</option>
        {seite && <option value="aus">{t('editor.musikKeine')}</option>}
        {stuecke.map((m) => (
          <option key={m.id} value={m.id}>
            {m.titel}
          </option>
        ))}
        {typeof wert === 'number' && !stuecke.some((m) => m.id === wert) && stuecke.length > 0 && (
          <option value={wert}>{t('editor.musikFehlt')}</option>
        )}
      </select>
    </label>
  );
}
