// Typen für das Seitenformat (specs/04) und die Seed-Dateien data/stories/*.json (specs/02 §5).

/** Frisuren (docs/03 Nr. 130) */
export type Frisur = 'locken' | 'kurz' | 'lang' | 'zopf' | 'zoepfe' | 'dutt' | 'igel' | 'glatze';

export type Stufe = '2-3' | '4-5' | '6-8';
export type Pronomen = 'er' | 'sie' | 'name';
export type Eltern = 'beide' | 'mama' | 'papa';
export type TierArt = 'hund' | 'katze' | 'hase' | 'meerschweinchen' | 'vogel' | 'ki';
export type Geschenk = 'fahrrad' | 'teddy' | 'dino' | 'buch';
export type Reiseziel = 'meer' | 'berge' | 'stadt';
export type Verkehrsmittel = 'auto' | 'zug' | 'flugzeug';
export type Kuscheltier = 'teddy' | 'hase';

/** Weitere Figuren mit eigenem Aussehen (docs/03 Nr. 84). */
/** Rollen, die aus einem Foto individuell gezeichnet werden können (docs/03 Nr. 150) */
export type IndividuellRolle =
  'kind' | 'mama' | 'papa' | 'geschwister' | 'freund1' | 'freund2' | 'oma' | 'opa' | 'haustier';
export type Pose = 'wave' | 'down' | 'up';
export interface IndividuelleFigur {
  posen: Partial<Record<Pose, string>>;
  beschreibung?: string;
}

export type FigurRolle = 'mama' | 'papa' | 'geschwister' | 'freund1' | 'freund2';

/** Aussehen einer Figur; fehlende Werte = Standard der Figur. */
export interface Aussehen {
  haut?: string;
  haar?: Frisur;
  haarfarbe?: string;
  brille?: boolean;
  kleidung?: string;
}

/** Personalisierung `P` (specs/02 §3). */
export interface Personalisierung {
  name: string;
  spitz: string;
  pron: Pronomen;
  alter: number;
  stufe: Stufe;
  haut: string;
  haar: Frisur;
  haarfarbe: string;
  brille: boolean;
  farbe: string;
  eltern: Eltern;
  geschwister: number;
  geschwName: string;
  tier: TierArt;
  tierName: string;
  /** Geschenk-Vorschlag oder Kennung eines Katalog-Objekts mit Kennzeichen „wunsch“ */
  geschenk: Geschenk | (string & {});
  /** Text für Katalog-Wünsche, z. B. „ein Drachen“ */
  geschenkEin?: string;
  wohnort: string;
  freund1: string;
  freund2: string;
  kuscheltier: Kuscheltier;
  kuschelName: string;
  reiseziel: Reiseziel;
  verkehrsmittel: Verkehrsmittel;
  urlaubsort: string;
  postkarteAn: string;
  /** Aussehen der weiteren Figuren (optional) */
  figuren?: Partial<Record<FigurRolle, Aussehen>>;
  /** Aus Fotos gezeichnete Figuren; ersetzen die Baukasten-Figur (docs/03 Nr. 150) */
  individuell?: Partial<Record<IndividuellRolle, IndividuelleFigur>>;
  /** Fellfarbe je Tierart (optional) */
  fell?: Partial<Record<Exclude<TierArt, 'ki'>, string>>;
  /** Eigenschaften einzelner Katalog-Objekte je Geschichte: {objekt: {achse: wert}} (Paket D, docs/03 Nr. 138) */
  objekte?: Record<string, Record<string, string | number | boolean>>;
  /** Vorlesen: automatisch, ▶ an jedem Text oder aus (WP-16; Standard aus der Geschichte, sonst ▶) */
  vorlesen?: 'auto' | 'knopf' | 'aus';
  /** Hintergrundmusik an (Standard) oder aus */
  musik?: boolean;
  /** Lautstärke der Musik 0–100 (Standard 40) */
  lautstaerke?: number;
}

/** Position eines Objekts in einem Zustand (mm auf A4 quer; Ursprung = Fußpunkt). */
export interface Zustand {
  x?: number;
  y?: number;
  s?: number;
  r?: number;
  o?: number;
  /** Position aus Geokoordinaten, z. B. 'hamburg' oder '$wohnort' */
  geo?: string;
  dx?: number;
  dy?: number;
}

/** Variantenwerte eines Objekts, z. B. {arms:'wave'} oder {n:'$alter'}. */
export type Parameter = Record<string, unknown>;

/** Instanz eines Katalog-Objekts auf einer Seite (specs/02 §2 „Instanz“). */
export interface Instanz {
  id: string;
  objekt: string;
  p?: Parameter;
  layer?: number;
  at?: Zustand;
  start?: Zustand;
  end?: Zustand;
  flip?: boolean;
  cond?: string;
  slot?: string;
  /** Faktor für die Strichstärke */
  lw?: number;
  version?: 'neueste' | number;
  /** wer das Objekt nicht verschieben darf (specs/06 §7) */
  lock?: 'alle' | 'kunde';
  kindBeweglich?: boolean;
  neu?: boolean;
}

export type TextTyp = 'titel' | 'untertitel' | 'titelhell' | 'untertitelhell' | 'erzaehl' | 'blase' | 'wissen';

export interface SeitenText {
  typ: TextTyp;
  x: number;
  y: number;
  w: number;
  h?: number;
  /** ein Text für alle Stufen oder je Textstufe */
  text: string | Partial<Record<Stufe, string>>;
  tail?: [number, number];
  zeigen?: 'start' | 'ende';
  sprecher?: string;
  cond?: string;
}

export interface Seite {
  schema_version: 1;
  id: string;
  hintergrund?: string;
  animation?: string;
  ton?: string;
  /** Hintergrundmusik dieser Seite (Musik-ID) oder „aus“; sonst die Musik der Geschichte (WP-16) */
  musik?: number | 'aus';
  interaktion?: string;
  objekte: Instanz[];
  texte: SeitenText[];
}

export interface SeiteDatei {
  nr: number;
  name: string;
  status: 'text' | 'skizze' | 'layout' | 'animiert' | 'fertig';
  daten: Seite;
}

export interface StoryDatei {
  schema_version: 1;
  id: string;
  titel: string;
  genre: string;
  steckbrief: {
    stufen?: Stufe[];
    modi?: string[];
    [feld: string]: unknown;
  };
  seiten: SeiteDatei[];
}
