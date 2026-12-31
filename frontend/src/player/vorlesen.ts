// Vorlesen mit Stimmen vom eigenen Server (WP-16, docs/03 Nr. 137): Jeder Text wird einmal als MP3 erzeugt
// (Piper, lokal auf dem Server) und danach wiederverwendet. Unabhängig vom Browser; Namen verlassen den Server nicht.
import { useCallback, useEffect, useRef, useState } from 'react';
import { apiUrl } from '../api/basis';
import { textAktiv, textInhalt, type Personalisierung, type Seite, type SeitenText } from '../render';

export type VorleseArt = 'auto' | 'knopf' | 'aus';

export interface StimmeInfo {
  id: string;
  name: string;
  beschreibung: string;
  installiert: boolean;
}

export interface VorleseDatei {
  url: string;
  stimme: string;
  dauer: number;
  saetze: { von: number; bis: number; start: number; ende: number }[];
}

let stimmenAnfrage: Promise<{ bereit: boolean; standard: string; stimmen: StimmeInfo[] }> | null = null;

/** Stimmen des Servers (einmal je Sitzung abgefragt). */
export function ladeStimmen() {
  stimmenAnfrage ??= fetch('/api/vorlesen/stimmen', { headers: { Accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((d) => (Array.isArray(d?.stimmen) ? d : { bereit: false, standard: '', stimmen: [] }))
    .catch(() => {
      stimmenAnfrage = null; // später erneut versuchen
      return { bereit: false, standard: '', stimmen: [] };
    });
  return stimmenAnfrage;
}
/** nur für Tests */
export const _stimmenVergessen = () => {
  stimmenAnfrage = null;
  dateien.clear();
};

/** Sind Vorlese-Stimmen auf dem Server installiert? */
export function useVorleseDienst(): { bereit: boolean; stimmen: StimmeInfo[] } {
  const [stand, setStand] = useState<{ bereit: boolean; stimmen: StimmeInfo[] }>({ bereit: false, stimmen: [] });
  useEffect(() => {
    let aktiv = true;
    ladeStimmen().then((d) => aktiv && setStand({ bereit: d.bereit, stimmen: d.stimmen }));
    return () => {
      aktiv = false;
    };
  }, []);
  return stand;
}

const dateien = new Map<string, Promise<VorleseDatei>>();

/** Audiodatei zum Text holen (erzeugt sie beim ersten Mal auf dem Server); merkt sich die Anfrage. */
export function vorleseDatei(text: string, stimme?: string): Promise<VorleseDatei> {
  const key = `${stimme ?? ''}|${text}`;
  let p = dateien.get(key);
  if (!p) {
    p = fetch('/api/vorlesen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ text, ...(stimme ? { stimme } : {}) }),
    }).then(async (r) => {
      const b = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(b.detail || `HTTP ${r.status}`);
      return b as VorleseDatei;
    });
    p.catch(() => dateien.delete(key));
    dateien.set(key, p);
  }
  return p;
}

// Neue Texte erzeugt der Server mit Piper (rund 4 Sekunden je Text, rechenintensiv). Die Vorbereitung im Hintergrund läuft
// darum nacheinander; ein Tippen auf ▶ ruft `vorleseDatei` sofort auf und hat so Vorrang vor allem, was noch wartet.
const warteschlange: { text: string; stimme?: string }[] = [];
let vorbereitet = false;

async function abarbeiten() {
  if (vorbereitet) return;
  vorbereitet = true;
  try {
    for (let e = warteschlange.shift(); e; e = warteschlange.shift()) {
      if (dateien.has(`${e.stimme ?? ''}|${e.text}`)) continue; // inzwischen angefordert (z. B. per ▶)
      await vorleseDatei(e.text, e.stimme).catch(() => {});
    }
  } finally {
    vorbereitet = false;
  }
}

/** Text im Hintergrund erzeugen lassen (einer nach dem anderen). */
export function vorbereiten(text: string, stimme?: string): void {
  if (dateien.has(`${stimme ?? ''}|${text}`)) return;
  warteschlange.push({ text, stimme });
  void abarbeiten();
}

/** Wort an Zeitpunkt t: Position innerhalb des Satzes anteilig nach Zeichen (Piper liefert Satzzeiten). */
export function wortBei(text: string, d: VorleseDatei, t: number): [number, number] | null {
  const satz = d.saetze.find((s) => t >= s.start && t < s.ende);
  if (!satz) return null;
  const k = (t - satz.start) / Math.max(0.001, satz.ende - satz.start);
  const pos = Math.min(satz.bis - 1, Math.floor(satz.von + k * (satz.bis - satz.von)));
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index + m[0].length > pos) return m.index >= satz.von ? [m.index, m[0].length] : null;
  }
  return null;
}

export interface Sprechen {
  onWort?: (start: number, laenge: number) => void;
  onEnde?: () => void;
  /** die Stimme klingt jetzt (vorher: Erzeugen auf dem Server) */
  onStart?: () => void;
  /** die Stimme konnte nicht abgespielt werden (Grund steht in der Konsole) */
  onFehler?: () => void;
}

/**
 * Einen Text abspielen. Gibt eine Funktion zum Abbrechen zurück (onEnde wird dann nicht gerufen).
 * Sperrt der Browser Ton noch (vor der ersten Berührung), startet er beim ersten Antippen.
 */
export function sprich(
  text: string,
  stimme: string | undefined,
  { onWort, onEnde, onStart, onFehler }: Sprechen = {},
): () => void {
  let aktiv = true;
  let audio: HTMLAudioElement | null = null;
  let warte: (() => void) | null = null;
  const fertig = () => {
    if (!aktiv) return;
    aktiv = false;
    onEnde?.();
  };
  vorleseDatei(text, stimme).then(
    (d) => {
      if (!aktiv || typeof Audio === 'undefined') return;
      const a = new Audio(apiUrl(d.url));
      audio = a;
      let letztes = -1;
      a.ontimeupdate = () => {
        const w = wortBei(text, d, a.currentTime);
        if (w && w[0] !== letztes) {
          letztes = w[0];
          onWort?.(w[0], w[1]);
        }
      };
      a.onended = fertig;
      a.onerror = () => {
        console.warn('Vorlesen: Die Audiodatei konnte nicht geladen werden', a.error?.code, a.error?.message);
        if (aktiv) onFehler?.();
        fertig();
      };
      a.onplaying = () => onStart?.();
      const los = () =>
        a.play().catch((e: unknown) => {
          if (!aktiv) return;
          if (e instanceof DOMException && e.name === 'NotAllowedError') {
            const einmal = () => {
              window.removeEventListener('pointerdown', einmal);
              window.removeEventListener('keydown', einmal);
              warte = null;
              if (aktiv) void los();
            };
            warte = einmal;
            window.addEventListener('pointerdown', einmal);
            window.addEventListener('keydown', einmal);
          } else {
            console.warn('Vorlesen: Abspielen nicht möglich', e);
            onFehler?.();
            fertig();
          }
        });
      void los();
    },
    (e: unknown) => {
      console.warn('Vorlesen: Die Stimme konnte nicht erzeugt werden', e);
      if (aktiv) onFehler?.();
      fertig();
    },
  );
  return () => {
    aktiv = false;
    if (warte) {
      window.removeEventListener('pointerdown', warte);
      window.removeEventListener('keydown', warte);
    }
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
    }
  };
}

/** Text zum Sprechen: Zeilenumbrüche als Pausen, keine Anführungszeichen-Spielereien. */
export const sprechText = (tx: SeitenText, P: Personalisierung) =>
  textInhalt(tx, P)
    .replace(/\s*\n\s*/g, ' ')
    .trim();

/** Welche Texte gehören zum Bild (Startbild bzw. Endbild)? */
export const sichtbar = (tx: SeitenText, ende: boolean) => (ende ? tx.zeigen !== 'start' : tx.zeigen !== 'ende');

/** Texte mit ▶ (Erzähltext, Sprechblase, Wissensbox). */
export const VORLESBAR = new Set(['erzaehl', 'blase', 'wissen']);

/** Reihenfolge beim automatischen Vorlesen: erst die Texte des Startbilds, dann die, die am Ende erscheinen. */
export function vorleseListe(seite: Seite, P: Personalisierung): { index: number; ende: boolean }[] {
  const aktiv = seite.texte
    .map((tx, index) => ({ tx, index }))
    .filter(({ tx }) => textAktiv(tx, P) && sprechText(tx, P));
  return [
    ...aktiv.filter(({ tx }) => tx.zeigen !== 'ende').map(({ index }) => ({ index, ende: false })),
    ...aktiv.filter(({ tx }) => tx.zeigen === 'ende').map(({ index }) => ({ index, ende: true })),
  ];
}

export interface VorleseStand {
  /** Index des Textes, der gerade gesprochen wird */
  index: number | null;
  /** aktuelles Wort im gesprochenen Text: [Anfang, Länge] */
  wort: [number, number] | null;
  text: string;
}

export interface Eintrag {
  index: number;
  text: string;
  /** frühestens nach so vielen ms (seit dem Start der Liste) sprechen – für Texte, die erst am Ende erscheinen */
  ab?: number;
  /** Stimme (Erzähler oder Sprechblase); sonst die Standardstimme des Servers */
  stimme?: string;
}

/** Liest Texte vor: einen einzelnen (▶) oder eine Liste nacheinander (automatisch). */
export function useVorleser(bereit: boolean) {
  const [stand, setStand] = useState<VorleseStand>({ index: null, wort: null, text: '' });
  const [laedt, setLaedt] = useState(false);
  const [fehler, setFehler] = useState(false);
  const abbruch = useRef<() => void>(() => {});
  const nachEnde = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    abbruch.current();
    abbruch.current = () => {};
    setStand({ index: null, wort: null, text: '' });
    setLaedt(false);
  }, []);

  /** Liste vorlesen; `fertig` wird gerufen, wenn alles gesprochen ist (nicht beim Abbrechen). */
  const liesListe = useCallback(
    (liste: Eintrag[], fertig?: () => void) => {
      abbruch.current();
      setFehler(false);
      if (!bereit || !liste.length) {
        setStand({ index: null, wort: null, text: '' });
        fertig?.();
        return;
      }
      let aktiv = true;
      let laufend: () => void = () => {};
      let timer = 0;
      const t0 = performance.now();
      const naechster = (i: number) => {
        if (!aktiv) return;
        if (i >= liste.length) {
          setStand({ index: null, wort: null, text: '' });
          fertig?.();
          nachEnde.current?.();
          nachEnde.current = null;
          return;
        }
        const e = liste[i];
        const warten = Math.max(0, (e.ab ?? 0) - (performance.now() - t0));
        timer = window.setTimeout(() => {
          if (!aktiv) return;
          setStand({ index: e.index, wort: null, text: e.text });
          setLaedt(true);
          laufend = sprich(e.text, e.stimme, {
            onStart: () => aktiv && setLaedt(false),
            onFehler: () => {
              if (!aktiv) return;
              setLaedt(false);
              setFehler(true);
            },
            onWort: (a, l) => aktiv && setStand({ index: e.index, wort: [a, l], text: e.text }),
            onEnde: () => naechster(i + 1),
          });
        }, warten);
      };
      abbruch.current = () => {
        aktiv = false;
        window.clearTimeout(timer);
        laufend();
      };
      naechster(0);
    },
    [bereit],
  );

  const lies = useCallback(
    (index: number, text: string, stimme?: string) => {
      if (stand.index === index) stop();
      else liesListe([{ index, text, stimme }]);
    },
    [stand.index, stop, liesListe],
  );

  // beim Verlassen des Players verstummen
  useEffect(() => () => abbruch.current(), []);

  return {
    stand,
    spricht: stand.index !== null,
    /** der Text wird gerade auf dem Server erzeugt (Stimme noch nicht zu hören) */
    laedt,
    /** die Stimme konnte nicht gestartet werden */
    fehler,
    lies,
    liesListe,
    stop,
    /** einmalig nach dem Ende der laufenden Liste ausführen (z. B. weiterblättern beim Abspielen) */
    danach: (f: () => void) => {
      nachEnde.current = f;
    },
  };
}

/** Stimme für einen Text: Sprechblasen haben eine eigene Stimme (Steckbrief der Geschichte). */
export function stimmeFuer(tx: SeitenText, steckbrief: Record<string, unknown>): string | undefined {
  const erzaehler = typeof steckbrief.stimme === 'string' ? steckbrief.stimme : undefined;
  const blase = typeof steckbrief.stimmeBlase === 'string' ? steckbrief.stimmeBlase : undefined;
  return tx.typ === 'blase' ? (blase ?? erzaehler) : erzaehler;
}

/** Texte einer Seite im Hintergrund schon erzeugen lassen, damit ▶ sofort spielt. */
export function seiteVorladen(seite: Seite | undefined, P: Personalisierung, steckbrief: Record<string, unknown>) {
  if (!seite) return;
  for (const { index } of vorleseListe(seite, P)) {
    const tx = seite.texte[index];
    vorbereiten(sprechText(tx, P), stimmeFuer(tx, steckbrief));
  }
}
