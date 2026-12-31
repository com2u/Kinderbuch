import { Link } from 'react-router-dom';
import { RANG, ROLLEN, useRolle, type Rolle } from '../app/rolle';
import { t } from '../i18n';
import { HilfeKnopf } from '../hilfe/HilfeKnopf';
import { KontoKnopf } from './KontoKnopf';
import { ElternTor } from './ElternTor';
import { Bunt, type BuntName } from './Bunt';
import { Icon } from './Symbol';

export interface Krume {
  text: string;
  zu?: string;
  /** Bild statt Text (der Text bleibt als Tooltip und für Screenreader) */
  bild?: BuntName;
}

/** Kopfzeile: Logo und Brotkrumen (specs/07 §2). */
export function Kopf({ krumen = [] }: { krumen?: Krume[] }) {
  return (
    <header className="kopf">
      <Link to="/" className="logo" aria-label={t('nav.start')}>
        {t('app.name')}
      </Link>
      {krumen.length > 0 && (
        <nav className="krumen" aria-label="Brotkrumen">
          {krumen.map((k, i) => (
            <span key={i} className="krume">
              <span aria-hidden="true">›</span>
              {k.zu ? (
                <Link to={k.zu} aria-label={k.bild ? k.text : undefined} data-tip={k.bild ? k.text : undefined}>
                  {k.bild ? <Bunt name={k.bild} gross={34} /> : k.text}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  aria-label={k.bild ? k.text : undefined}
                  data-tip={k.bild ? k.text : undefined}
                >
                  {k.bild ? <Bunt name={k.bild} gross={34} /> : k.text}
                </span>
              )}
            </span>
          ))}
        </nav>
      )}
      <div className="kopf__rechts">
        <HilfeKnopf />
        <KontoKnopf />
        <RollenSteuerung />
      </div>
    </header>
  );
}

/** Rollen-Umschalter – nur in der Entwicklung (specs/06 §2, specs/07 §2) */
export function RollenUmschalter({ auswahl = ROLLEN }: { auswahl?: Rolle[] }) {
  const { rolle, setRolle } = useRolle();
  return (
    <div className="rollen" role="group" aria-label={t('rolle.titel')}>
      {auswahl.map((r) => (
        <button
          key={r}
          type="button"
          className={`rollen__knopf rollen__knopf--${r}`}
          aria-pressed={rolle === r}
          aria-label={t(`rolle.${r}`)}
          data-tip={`${t(`rolle.${r}`)}: ${t(`rolle.${r}.tip`)}`}
          onClick={() => setRolle(r)}
        >
          <Icon name={r} />
        </button>
      ))}
    </div>
  );
}

/**
 * Kind: nur das Eltern-Tor. Sonst in der Entwicklung der Umschalter; im Betrieb können Eltern den Kindermodus starten.
 */
function RollenSteuerung() {
  const { rolle, setRolle, sso, echteRolle } = useRolle();
  if (rolle === 'kind') return <ElternTor klasse="elterntor--kopf" />;
  if (import.meta.env.DEV && !sso) return <RollenUmschalter />;
  if (rolle !== 'admin' || sso) {
    // Angemeldet: „Ansicht als …“ für niedrigere Rollen (Admin: Eltern, Benutzer; Eltern: Benutzer), dazu der Kindermodus
    const ansichten = ROLLEN.filter((r) => r !== 'kind' && RANG[r] <= RANG[echteRolle]);
    return (
      <>
        {sso && ansichten.length > 1 && <RollenUmschalter auswahl={ansichten} />}
        <KindModusKnopf onClick={() => setRolle('kind')} />
      </>
    );
  }
  return null;
}

function KindModusKnopf({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="rollen__knopf rollen__knopf--kind"
      aria-label={t('tor.kindmodus')}
      data-tip={t('tor.kindmodus')}
      onClick={onClick}
    >
      <Icon name="kind" />
    </button>
  );
}
