import { Link } from 'react-router-dom';
import { ObjektVorschau } from '../components/ObjektVorschau';
import { Icon } from '../components/Symbol';
import { t } from '../i18n';
import { DEFAULT_P } from '../render';
import { themaById, type Thema } from './inhalt';

/** Ein Hilfe-Thema: Bild, Kurztext, Schritte mit Symbolen, Tipps und Links zu verwandten Themen. */
export function HilfeThema({
  thema,
  rolle,
  ueberschrift = 'h2',
  onNavigiert,
}: {
  thema: Thema;
  rolle: string;
  ueberschrift?: 'h1' | 'h2';
  onNavigiert?: () => void;
}) {
  const Kopfzeile = ueberschrift;
  const weiter = (thema.weiter ?? []).map((id) => themaById(id, rolle)).filter((x): x is Thema => !!x);
  return (
    <article className="hilfe-thema">
      <header className="hilfe-thema__kopf">
        <ObjektVorschau objekt={thema.bild} P={DEFAULT_P} className="hilfe__bild" />
        <div>
          <Kopfzeile>
            <span className="hilfe__symbol" aria-hidden="true">
              <Icon name={thema.symbol} gross={22} />
            </span>
            {thema.titel}
          </Kopfzeile>
          <p className="hilfe-thema__kurz">{thema.kurz}</p>
        </div>
      </header>
      <ol className="hilfe-schritte">
        {thema.schritte.map((s, i) => (
          <li key={i}>
            <span className="hilfe-schritte__zahl" aria-hidden="true">
              {i + 1}
            </span>
            <span className="hilfe-schritte__text">{s.text}</span>
            {s.symbol && (
              <span className="hilfe-schritte__symbol" aria-hidden="true">
                <Icon name={s.symbol} gross={26} />
              </span>
            )}
          </li>
        ))}
      </ol>
      {thema.tipps.length > 0 && (
        <aside className="hilfe-tipps" aria-label={t('hilfe.tipp')}>
          <h3>{t('hilfe.tipp')}</h3>
          <ul>
            {thema.tipps.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </aside>
      )}
      {weiter.length > 0 && (
        <nav className="hilfe-weiter" aria-label={t('hilfe.weiterlesen')}>
          <span>{t('hilfe.weiterlesen')}</span>
          {weiter.map((w) => (
            <Link key={w.id} to={`/hilfe/handbuch/${w.id}`} className="hilfe-chip" onClick={onNavigiert}>
              <Icon name={w.symbol} gross={18} />
              {w.titel}
            </Link>
          ))}
        </nav>
      )}
    </article>
  );
}
