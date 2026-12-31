import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useRolle } from '../app/rolle';
import { Kopf } from '../components/Kopf';
import { ObjektVorschau } from '../components/ObjektVorschau';
import { Icon } from '../components/Symbol';
import { t } from '../i18n';
import { DEFAULT_P } from '../render';
import { HilfeThema } from './HilfeThema';
import { SCHNELLSTART, themaById, themenFuer } from './inhalt';

/** Gesamthilfe „Popcorn-Hilfe“: Schnellstart und Handbuch (docs/03 Nr. 145). */
export function HilfePage({ ansicht }: { ansicht: 'schnellstart' | 'handbuch' }) {
  const { rolle } = useRolle();
  const { thema: themaId } = useParams();
  const [suche, setSuche] = useState('');
  if (rolle === 'kind') return <Navigate to="/" replace />;

  const alle = themenFuer(rolle);
  const q = suche.trim().toLowerCase();
  const treffer = q
    ? alle.filter((x) =>
        [x.titel, x.kurz, ...x.schritte.map((s) => s.text), ...x.tipps].join(' ').toLowerCase().includes(q),
      )
    : alle;
  const gewaehlt = themaById(themaId, rolle);
  const krumen = [
    { text: t('hilfe.titel'), zu: ansicht === 'handbuch' ? '/hilfe' : undefined },
    ...(ansicht === 'handbuch' ? [{ text: t('hilfe.handbuch') }] : []),
  ];

  return (
    <div className="seite-geschichten">
      <Kopf krumen={krumen} />
      <main className="hilfe">
        <h1 className="hilfe__titel">{t('hilfe.titel')}</h1>
        <div className="hilfe__reiter" role="tablist" aria-label={t('hilfe.titel')}>
          <Link to="/hilfe" role="tab" aria-selected={ansicht === 'schnellstart'} className="hilfe__reiter-knopf">
            <Icon name="play" gross={20} />
            {t('hilfe.schnellstart')}
          </Link>
          <Link to="/hilfe/handbuch" role="tab" aria-selected={ansicht === 'handbuch'} className="hilfe__reiter-knopf">
            <Icon name="buch" gross={20} />
            {t('hilfe.handbuch')}
          </Link>
        </div>

        {ansicht === 'schnellstart' ? (
          <section aria-labelledby="schnell">
            <h2 id="schnell" className="hilfe__lead">
              {t('hilfe.schnellTitel')}
            </h2>
            <p className="hilfe__text">{t('hilfe.schnellText')}</p>
            <ol className="hilfe-karten">
              {SCHNELLSTART.map((s, i) => (
                <li key={s.titel} className="hilfe-karte">
                  <span className="hilfe-karte__zahl" aria-hidden="true">
                    {i + 1}
                  </span>
                  <ObjektVorschau objekt={s.bild} P={DEFAULT_P} className="hilfe-karte__bild" />
                  <h3>
                    <Icon name={s.symbol} gross={20} /> {s.titel}
                  </h3>
                  <p>{s.text}</p>
                  <Link to={`/hilfe/handbuch/${s.thema}`} className="hilfe-chip">
                    {t('hilfe.mehr')}
                  </Link>
                </li>
              ))}
            </ol>
            {rolle === 'admin' && (
              <p className="hilfe__text hilfe__admin">
                {t('hilfe.adminHinweis')}{' '}
                <Link to="/hilfe/handbuch/editor" className="hilfe-chip">
                  <Icon name="stift" gross={18} />
                  {themaById('editor', rolle)?.titel}
                </Link>
              </p>
            )}
          </section>
        ) : (
          <div className={`hilfe-handbuch${gewaehlt ? ' hilfe-handbuch--thema' : ''}`}>
            <nav className="hilfe-inhalt" aria-label={t('hilfe.handbuch')}>
              <input
                type="search"
                className="suche"
                value={suche}
                placeholder={t('hilfe.suche')}
                aria-label={t('hilfe.suche')}
                onChange={(e) => setSuche(e.target.value)}
              />
              <ul>
                {treffer.map((x) => (
                  <li key={x.id}>
                    <Link
                      to={`/hilfe/handbuch/${x.id}`}
                      className="hilfe-inhalt__eintrag"
                      aria-current={gewaehlt?.id === x.id ? 'page' : undefined}
                    >
                      <Icon name={x.symbol} gross={20} />
                      <span>{x.titel}</span>
                      {x.fuer === 'admin' && <small>{t('hilfe.admin')}</small>}
                    </Link>
                  </li>
                ))}
                {treffer.length === 0 && <li className="hinweis-klein">{t('hilfe.keine')}</li>}
              </ul>
            </nav>
            <section className="hilfe-handbuch__inhalt">
              {gewaehlt ? (
                <HilfeThema thema={gewaehlt} rolle={rolle} />
              ) : (
                <>
                  <h2 className="hilfe__lead">{t('hilfe.handbuchTitel')}</h2>
                  <p className="hilfe__text">{t('hilfe.handbuchText')}</p>
                  <div className="hilfe-raster">
                    {treffer.map((x) => (
                      <Link key={x.id} to={`/hilfe/handbuch/${x.id}`} className="hilfe-karte hilfe-karte--link">
                        <ObjektVorschau objekt={x.bild} P={DEFAULT_P} className="hilfe-karte__bild" />
                        <h3>
                          <Icon name={x.symbol} gross={20} /> {x.titel}
                        </h3>
                        <p>{x.kurz}</p>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
