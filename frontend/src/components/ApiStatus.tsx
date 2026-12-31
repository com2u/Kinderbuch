import { useEffect, useState } from 'react';
import { fetchHealth } from '../api/health';
import { t, type TextKey } from '../i18n';

type Lage = 'pruefen' | 'ok' | 'eingeschraenkt' | 'fehler';

const TEXT: Record<Lage, TextKey> = {
  pruefen: 'status.pruefen',
  ok: 'status.ok',
  eingeschraenkt: 'status.eingeschraenkt',
  fehler: 'status.fehler',
};

/** Zeigt als Satz, ob der Dienst bereit ist – ohne technische Details (07 §4). */
export function ApiStatus() {
  const [lage, setLage] = useState<Lage>('pruefen');

  useEffect(() => {
    const ctrl = new AbortController();
    fetchHealth(ctrl.signal)
      .then((h) => setLage(h.status === 'ok' ? 'ok' : 'eingeschraenkt'))
      .catch((err: unknown) => {
        if (!(err instanceof DOMException && err.name === 'AbortError')) setLage('fehler');
      });
    return () => ctrl.abort();
  }, []);

  return (
    <p className={`api-status api-status--${lage}`} role="status" aria-live="polite">
      <span className="api-status__dot" aria-hidden="true" />
      {t(TEXT[lage])}
    </p>
  );
}
