import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ladeUebersicht, type Kachel, type Reihe } from '../api/geschichten';
import { darfBearbeiten, useRolle } from '../app/rolle';
import { BuntKnopf } from '../components/Bunt';
import { Kopf } from '../components/Kopf';
import { NeueGeschichteDialog } from '../components/NeuDialoge';
import { StoryAusTextDialog } from '../components/StoryAusText';
import { SeitenBild } from '../components/SeitenBild';
import { t, type TextKey } from '../i18n';
import { DEFAULT_P, fillText } from '../render';

const MODUS: Record<string, { symbol: string; text: TextKey }> = {
  abspielen: { symbol: '▶', text: 'modus.abspielen' },
  wizard: { symbol: '✎', text: 'modus.wizard' },
  live: { symbol: '⚡', text: 'modus.live' },
};

/** „3–8 Jahre (Textstufen …)“ → „3–8“ */
const altersBadge = (alter: string) => alter.match(/\d+\s*[–-]\s*\d+|\d+\+?/)?.[0].replace(/\s/g, '') ?? '';

function GeschichtenKachel({ g }: { g: Kachel }) {
  const titel = fillText(g.titel, DEFAULT_P);
  const badge = altersBadge(g.alter);
  return (
    <Link to={`/geschichten/${g.id}`} className="g-kachel">
      <div className="g-kachel__bild">
        <SeitenBild seite={g.titelseite} P={DEFAULT_P} alt="" />
        {badge && (
          <span className="g-kachel__alter">
            {badge} {t('geschichten.jahre')}
          </span>
        )}
        <span className="g-kachel__modi">
          {g.modi
            .filter((m) => MODUS[m])
            .map((m) => (
              <span key={m} title={t(MODUS[m].text)} aria-label={t(MODUS[m].text)}>
                {MODUS[m].symbol}
              </span>
            ))}
        </span>
      </div>
      <span className="g-kachel__titel">{titel}</span>
      <span className="g-kachel__info">
        {g.seitenzahl} {t('geschichten.seiten')}
      </span>
    </Link>
  );
}

export function GeschichtenPage() {
  const [reihen, setReihen] = useState<Reihe[] | null>(null);
  const [fehler, setFehler] = useState(false);
  const { rolle } = useRolle();
  const [neu, setNeu] = useState(false);
  const [ausText, setAusText] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    ladeUebersicht(ctrl.signal)
      .then(setReihen)
      .catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === 'AbortError')) setFehler(true);
      });
    return () => ctrl.abort();
  }, []);

  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('nav.geschichten'), bild: 'geschichten' }]} />
      <main className="reihen">
        <h1 className="visually-hidden">{t('geschichten.titel')}</h1>
        {darfBearbeiten(rolle) && (
          <div className="galerie__kopf">
            <BuntKnopf
              name="neueGeschichte"
              gross={52}
              className="knopf--gross"
              titel={t('neu.geschichte')}
              onClick={() => setNeu(true)}
            />
            <BuntKnopf
              name="ausText"
              gross={52}
              className="knopf--gross"
              titel={t('story.knopf')}
              onClick={() => setAusText(true)}
            />
          </div>
        )}
        {fehler && <p className="hinweis">{t('laden.fehler')}</p>}
        {!fehler && reihen === null && <p className="hinweis">{t('laden')}</p>}
        {reihen?.length === 0 && <p className="hinweis">{t('laden.leer')}</p>}
        {reihen?.map((r) => (
          <section key={r.genre} className="reihe" aria-labelledby={`reihe-${r.genre}`}>
            <h2 id={`reihe-${r.genre}`}>{r.titel}</h2>
            <div className="reihe__band">
              {r.geschichten.map((g) => (
                <GeschichtenKachel key={g.id} g={g} />
              ))}
            </div>
          </section>
        ))}
      </main>
      {neu && <NeueGeschichteDialog onSchliessen={() => setNeu(false)} />}
      {ausText && <StoryAusTextDialog onSchliessen={() => setAusText(false)} />}
    </div>
  );
}
