// Bilder-Galerie (specs/05 §3): Raster mit Vorschau; Admin legt neue Bilder an.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ladeBilder, type Bild } from '../api/bilder';
import { darfBearbeiten, useRolle } from '../app/rolle';
import { BildAusTextDialog } from '../components/BildAusText';
import { BuntKnopf } from '../components/Bunt';
import { Kopf } from '../components/Kopf';
import { NeuesBildDialog } from '../components/NeuDialoge';
import { SeitenBild } from '../components/SeitenBild';
import { t } from '../i18n';
import { DEFAULT_P } from '../render';

export function BilderPage() {
  const { rolle } = useRolle();
  const [bilder, setBilder] = useState<Bild[] | null>(null);
  const [fehler, setFehler] = useState(false);
  const [typ, setTyp] = useState<'' | Bild['typ']>('');
  const [neu, setNeu] = useState(false);
  const [ausText, setAusText] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    ladeBilder(ctrl.signal).then(setBilder, (e: unknown) => {
      if (!(e instanceof DOMException && e.name === 'AbortError')) setFehler(true);
    });
    return () => ctrl.abort();
  }, []);

  const liste = (bilder ?? []).filter((b) => !typ || b.typ === typ);
  return (
    <div className="seite-geschichten">
      <Kopf krumen={[{ text: t('bilder.titel'), bild: 'bilder' }]} />
      <main className="reihen">
        <div className="galerie__kopf">
          <h1>{t('bilder.titel')}</h1>
          <div className="wahl" role="group" aria-label={t('editor.bildArt')}>
            {(['', 'wimmelbild', 'bigpicture'] as const).map((w) => (
              <button key={w} type="button" className="wahl__knopf" aria-pressed={typ === w} onClick={() => setTyp(w)}>
                {w ? t(`bilder.typ.${w}`) : t('editor.katalog.alle')}
              </button>
            ))}
          </div>
          {darfBearbeiten(rolle) && (
            <>
              <BuntKnopf
                name="neuesBild"
                gross={52}
                className="knopf--gross"
                titel={t('bilder.neu')}
                onClick={() => setNeu(true)}
              />
              <BuntKnopf
                name="bildAusText"
                gross={52}
                className="knopf--gross"
                titel={t('bildtext.knopf')}
                onClick={() => setAusText(true)}
              />
            </>
          )}
        </div>
        {fehler && <p className="hinweis">{t('laden.fehler')}</p>}
        {!fehler && bilder === null && <p className="hinweis">{t('bilder.laden')}</p>}
        {bilder?.length === 0 && <p className="hinweis">{t('bilder.leer')}</p>}
        <div className="galerie">
          {liste.map((b) => (
            <Link key={b.id} to={`/bilder/${b.id}`} className="g-kachel">
              <div className="g-kachel__bild">
                <SeitenBild seite={b.daten} P={DEFAULT_P} alt="" />
                <span className="g-kachel__alter">{t(`bilder.typ.${b.typ}`)}</span>
              </div>
              <span className="g-kachel__titel">{b.titel}</span>
              {b.thema_titel && <span className="g-kachel__info">{b.thema_titel}</span>}
            </Link>
          ))}
        </div>
      </main>
      {neu && <NeuesBildDialog onSchliessen={() => setNeu(false)} />}
      {ausText && <BildAusTextDialog onSchliessen={() => setAusText(false)} />}
    </div>
  );
}
