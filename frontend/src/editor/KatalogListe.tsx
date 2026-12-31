import { useCallback, useEffect, useState } from 'react';
import { ladeKatalogListe, type KatalogObjektKurz } from '../api/katalog';
import { useKatalog } from '../app/katalog';
import { useRolle } from '../app/rolle';
import { ObjektVorschau } from '../components/ObjektVorschau';
import { NeuesObjektDialog } from '../pages/KatalogPage';
import { t } from '../i18n';
import type { Personalisierung } from '../render';
import { Bunt } from '../components/Bunt';
import { KategorieWahl } from '../components/KategorieWahl';
import { EINFUEGBAR, KATEGORIEN, katalogMeta } from './katalogMeta';

/** Katalog im Editor (specs/06 §5): nach Kategorie filtern, antippen fügt ein. */
export function KatalogListe({
  P,
  onEinfuegen,
  geschichteId,
}: {
  P: Personalisierung;
  onEinfuegen: (objekt: string) => void;
  /** Geschichte, in der gearbeitet wird: deren eigene Objekte erscheinen mit, neue Objekte gelten nur dort */
  geschichteId?: string;
}) {
  const [kat, setKat] = useState('');
  const { svgUrl, neuLaden } = useKatalog();
  const [ausDb, setAusDb] = useState<KatalogObjektKurz[]>([]);
  const [neu, setNeu] = useState(false);
  const laden = useCallback(
    () =>
      ladeKatalogListe({ geschichte: geschichteId }).then(
        (l) => setAusDb(Array.isArray(l) ? l : []),
        () => {},
      ),
    [geschichteId],
  );
  useEffect(() => {
    void laden();
  }, [laden]);
  const KAT_NAME: Record<string, string> = {
    figuren: 'Figuren',
    tiere: 'Tiere',
    dinge: 'Dinge',
    fahrzeuge: 'Fahrzeuge',
    gebaeude: 'Gebäude',
    natur: 'Natur',
    hintergruende: 'Hintergründe',
    sticker: 'Sticker',
  };
  // Neue Objekte (ohne Platzhaltergrafik) sind einfügbar, sobald eine SVG-Version freigegeben ist
  const neue = ausDb.filter((o) => !EINFUEGBAR.includes(o.id) && svgUrl[o.id] && o.status !== 'gesperrt');
  const eintraege = [
    ...EINFUEGBAR.map((o) => ({
      id: o,
      name: katalogMeta(o).name,
      kat: katalogMeta(o).kat,
      info: katalogMeta(o).info,
    })),
    ...neue.map((o) => ({
      id: o.id,
      name: o.name,
      kat: KAT_NAME[o.kategorie] ?? 'Dinge',
      info: o.geschichte_id ? t('editor.nurHier') : '',
    })),
  ];
  const { rolle } = useRolle();
  const liste = eintraege.filter((o) => !kat || o.kat === kat);
  return (
    <div className="katalog">
      <KategorieWahl
        kategorien={KATEGORIEN.map((k): [string, string] => [k, k])}
        wert={kat}
        onWahl={setKat}
        alleText={t('editor.katalog.alle')}
        label={t('editor.katalog.tab')}
      />
      <p className="hinweis-klein">{t('editor.katalog.einfuegen')}</p>
      <div className="katalog__raster">
        {geschichteId && rolle === 'admin' && (
          <button
            type="button"
            className="katalog__eintrag katalog__eintrag--neu"
            title={t('editor.neuesObjekt')}
            onClick={() => setNeu(true)}
          >
            <Bunt name="objektNeu" gross={48} />
            <span className="visually-hidden">{t('editor.neuesObjekt')}</span>
          </button>
        )}
        {liste.map((o) => (
          <button
            key={o.id}
            type="button"
            className="katalog__eintrag"
            title={o.info}
            onClick={() => onEinfuegen(o.id)}
          >
            <ObjektVorschau objekt={o.id} P={P} />
            <small>{o.name}</small>
          </button>
        ))}
      </div>
      {neu && geschichteId && (
        <NeuesObjektDialog
          geschichteId={geschichteId}
          onSchliessen={() => setNeu(false)}
          onAngelegt={(id) => {
            setNeu(false);
            neuLaden();
            void laden().then(() => onEinfuegen(id));
          }}
        />
      )}
    </div>
  );
}
