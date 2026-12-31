// „Unsere Familie“ (docs/03 Nr. 98): das zentrale Profil für alle Geschichten.

import { Link } from 'react-router-dom';
import { Kopf } from '../components/Kopf';
import { t } from '../i18n';
import { FamilieKarten } from '../personalisierung/FamilieKarten';

export function FamiliePage() {
  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('familie.titel'), bild: 'familie' }]} />
      <main className="reihen familie">
        <h1>{t('familie.titel')}</h1>
        <p className="start__lead">{t('familie.lead')}</p>
        <FamilieKarten />
        <p className="familie__weiter">
          <Link className="knopf knopf--abspielen knopf--link" to="/geschichten">
            📖 {t('familie.zuGeschichten')}
          </Link>
        </p>
      </main>
    </div>
  );
}
