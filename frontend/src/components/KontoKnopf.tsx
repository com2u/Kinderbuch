import { Link } from 'react-router-dom';
import { useRolle } from '../app/rolle';
import { t } from '../i18n';
import { Bunt } from './Bunt';

/** Kopfzeile: zu „Mein Konto“ (Name, Credits). Nicht im Kindermodus. */
export function KontoKnopf() {
  const { rolle } = useRolle();
  if (rolle === 'kind') return null;
  return (
    <Link to="/konto" className="hilfe-knopf" aria-label={t('konto.titel')} data-tip={t('konto.titel')}>
      <Bunt name="konto" gross={36} />
    </Link>
  );
}
