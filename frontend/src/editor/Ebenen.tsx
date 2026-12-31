import { ObjektVorschau } from '../components/ObjektVorschau';
import { Icon, IconKnopf, type SymbolName } from '../components/Symbol';
import { ziehenStarten } from '../components/sortieren';
import { t, type TextKey } from '../i18n';
import { cond, fillText, pickText, type Personalisierung, type Seite } from '../render';
import { ebeneEinordnen, ebeneVerschieben, sperreUmschalten, vonVorneNachHinten, type Auswahl } from './operationen';

interface Props {
  seite: Seite;
  P: Personalisierung;
  auswahl: Auswahl;
  ausgeblendet: Set<string>;
  onAuswahl: (a: Auswahl) => void;
  onAendern: (neu: Seite) => void;
  onAusblenden: (id: string) => void;
}

const SPERRE: Record<string, SymbolName> = { frei: 'schlossOffen', kunde: 'schloss', alle: 'sperre' };
const TEXT_SYMBOL: Record<string, SymbolName> = { blase: 'blase', wissen: 'wissen' };

/** Ebenen-Liste (specs/06 §5): Texte oben, dann Objekte von vorne nach hinten; Reihenfolge per Drag & Drop. */
export function Ebenen({ seite, P, auswahl, ausgeblendet, onAuswahl, onAendern, onAusblenden }: Props) {
  const objekte = vonVorneNachHinten(seite);
  return (
    <>
      <p className="hinweis-klein">{t('editor.ebenenHinweis')}</p>
      <ul className="ebenen" aria-label={t('editor.ebenen')}>
        {seite.texte.map((tx, i) => (
          <li
            key={`t${i}`}
            className="ebene"
            aria-current={auswahl?.art === 'text' && auswahl.index === i ? 'true' : undefined}
          >
            <button
              type="button"
              className="ebene__name"
              data-tip={t(`editor.texttyp.${tx.typ}` as TextKey)}
              onClick={() => onAuswahl({ art: 'text', index: i })}
            >
              <span className="ebene__typ">
                <Icon name={TEXT_SYMBOL[tx.typ] ?? 'textbox'} gross={18} />
              </span>
              {fillText(pickText(tx.text, P), P).slice(0, 32)}
            </button>
          </li>
        ))}
        {objekte.map((o) => {
          const aus = ausgeblendet.has(o.id);
          const sperre = o.lock ?? 'frei';
          const ablegen = (von: string, ziel: string, nach: boolean) =>
            onAendern(ebeneEinordnen(seite, von, ziel, nach));
          return (
            <li
              key={o.id}
              data-sortier={o.id}
              className={`ebene${cond(o.cond, P) ? '' : ' ebene--inaktiv'}`}
              aria-current={auswahl?.art === 'objekt' && auswahl.id === o.id ? 'true' : undefined}
            >
              <span
                className="ebene__griff"
                data-tip={t('editor.ziehen')}
                onPointerDown={(e) => ziehenStarten(e, o.id, 'y', ablegen)}
              >
                <Icon name="griff" gross={18} />
              </span>
              <button
                type="button"
                className="ebene__name"
                data-tip={`${o.objekt} · ${t('editor.ebene')} ${o.layer ?? 2}`}
                data-objekt={o.objekt}
                aria-label={o.id}
                onPointerDown={(e) => ziehenStarten(e, o.id, 'y', ablegen)}
                onClick={() => onAuswahl({ art: 'objekt', id: o.id })}
              >
                <ObjektVorschau objekt={o.objekt} P={P} params={o.p} className="ebene__bild" />
                <span className="ebene__text">
                  <span className="ebene__titel">
                    {o.slot && (
                      <span className="ebene__typ">
                        <Icon name="stern" gross={14} />
                      </span>
                    )}
                    {o.id}
                  </span>
                  {o.objekt !== o.id && <small>{o.objekt}</small>}
                </span>
              </button>
              <IconKnopf
                symbol="hoch"
                className="ebene__knopf ebene__knopf--reihe"
                titel={t('editor.nachVorne')}
                aria-label={`${o.id} ${t('editor.nachVorne')}`}
                onClick={() => onAendern(ebeneVerschieben(seite, o.id, 1))}
              />
              <IconKnopf
                symbol="runter"
                className="ebene__knopf ebene__knopf--reihe"
                titel={t('editor.nachHinten')}
                aria-label={`${o.id} ${t('editor.nachHinten')}`}
                onClick={() => onAendern(ebeneVerschieben(seite, o.id, -1))}
              />
              <IconKnopf
                symbol={SPERRE[sperre]}
                className="ebene__knopf"
                titel={`${t('editor.sperre')}: ${t(`editor.sperre.${sperre}`)}`}
                aria-label={`${o.id} ${t('editor.sperre')}`}
                onClick={() => onAendern(sperreUmschalten(seite, o.id))}
              />
              <IconKnopf
                symbol={aus ? 'augeZu' : 'auge'}
                className="ebene__knopf"
                titel={t('editor.sichtbar')}
                aria-label={`${o.id} ${t('editor.sichtbar')}`}
                aria-pressed={!aus}
                onClick={() => onAusblenden(o.id)}
              />
            </li>
          );
        })}
      </ul>
    </>
  );
}
