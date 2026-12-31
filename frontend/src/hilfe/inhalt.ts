// Inhalte der Popcorn-Hilfe (docs/03 Nr. 145): freundlich, einfach, „du“. Eltern-Themen ohne Fachbegriffe.
import type { SymbolName } from '../components/Symbol';

export type HilfeRolle = 'eltern' | 'admin';

export interface Schritt {
  text: string;
  symbol?: SymbolName;
}

export interface Thema {
  id: string;
  titel: string;
  symbol: SymbolName;
  /** Katalog-Objekt, das als kleine Illustration gezeigt wird */
  bild: string;
  /** Eltern-Themen sehen alle (außer Kinder); Admin-Themen nur Admins */
  fuer: HilfeRolle;
  /** Muster (regulärer Ausdruck) der Pfade, bei denen dieses Thema als Seitenhilfe erscheint */
  pfade: string[];
  kurz: string;
  schritte: Schritt[];
  tipps: string[];
  /** verwandte Themen */
  weiter?: string[];
}

export interface Schnellschritt {
  titel: string;
  text: string;
  symbol: SymbolName;
  bild: string;
  thema: string;
}

export const SCHNELLSTART: Schnellschritt[] = [
  {
    titel: 'Erzähl uns von euch',
    text: 'Unter „Unsere Familie“ trägst du einmal Namen, Aussehen und Haustier ein. Das gilt dann für alle Geschichten.',
    symbol: 'familie',
    bild: 'kind',
    thema: 'familie',
  },
  {
    titel: 'Such eine Geschichte aus',
    text: 'Auf der Startseite oder unter „Geschichten“ tippst du auf ein Bild. Schon geht das Buch auf.',
    symbol: 'buch',
    bild: 'buch',
    thema: 'geschichten',
  },
  {
    titel: 'Mach sie zu eurer Geschichte',
    text: 'Mit dem Zauberstab änderst du Namen, Farben, Ziele und Wünsche. Du siehst sofort, wie es aussieht.',
    symbol: 'zauberstab',
    bild: 'geschenk',
    thema: 'personalisieren',
  },
  {
    titel: 'Lass dir vorlesen',
    text: 'Die Stimme liest jeden Text vor und hebt die Wörter hervor. Leise Musik passt dazu.',
    symbol: 'vorlesen',
    bild: 'kuscheltier',
    thema: 'vorlesen',
  },
  {
    titel: 'Jetzt darf dein Kind',
    text: 'Im Kindermodus gibt es nur das Bild und große Knöpfe. Zurück kommen nur Erwachsene.',
    symbol: 'kind',
    bild: 'kuchen',
    thema: 'kindermodus',
  },
];

export const THEMEN: Thema[] = [
  {
    id: 'start',
    titel: 'Die Startseite',
    symbol: 'haus',
    bild: 'kuchen',
    fuer: 'eltern',
    pfade: ['^/$'],
    kurz: 'Hier fängt alles an: eine Geschichte lesen oder Bilder, Familie und Hilfe öffnen.',
    schritte: [
      { text: 'Tippe auf „Geschichte lesen“, um gleich loszulegen.', symbol: 'play' },
      {
        text: 'Die drei großen Kacheln führen zu allen Geschichten, zu den Bildern und zu „Unsere Familie“.',
        symbol: 'buch',
      },
      { text: 'Steht dein Familienname im Profil, begrüßt dich die Startseite damit.', symbol: 'familie' },
    ],
    tipps: ['Tipp: Trag zuerst „Unsere Familie“ ein. Dann sind alle Geschichten gleich persönlich.'],
    weiter: ['familie', 'geschichten'],
  },
  {
    id: 'geschichten',
    titel: 'Geschichten aussuchen',
    symbol: 'buch',
    bild: 'buch',
    fuer: 'eltern',
    pfade: ['^/geschichten/?$'],
    kurz: 'Alle Geschichten stehen nach Themen sortiert in Reihen. Wische zur Seite, um mehr zu sehen.',
    schritte: [
      { text: 'Schau dir die Titelbilder an und tippe auf eines.', symbol: 'buch' },
      { text: 'Die Zahl am Bild zeigt, wie viele Seiten die Geschichte hat.', symbol: 'seiteNeu' },
      { text: 'Die Geschichte öffnet sich auf Seite 1. Mit den Pfeilen blätterst du weiter.', symbol: 'rechts' },
      {
        text: 'Mit „Neue Geschichte“ schreibst du eine eigene. Wenn du eine Geschichte geöffnet hast, änderst du mit dem Stift oben Texte und Bilder.',
        symbol: 'stift',
      },
      {
        text: 'Mit „Geschichte aus Text“ fügst du einen eigenen Text ein. Die KI teilt ihn in Seiten auf (5 Credits). Du änderst den Vorschlag und legst die Geschichte an.',
        symbol: 'zauberstab',
      },
    ],
    tipps: [
      'Namen aus „Unsere Familie“ schickst du nie an die KI, sie werden durch Platzhalter ersetzt. Namen fremder Kinder lässt du besser weg.',
      'Jede Geschichte merkt sich deine Einstellungen. Du kannst sie später weiterlesen.',
      'Mit dem roten Mülleimer in der geöffneten Geschichte löschst du sie (nach einer Rückfrage).',
      'Manche Grafiken bewegen sich von allein. Das siehst du, wenn die Seite fertig aufgebaut ist.',
      'Eigene Geschichten und Bilder sieht nur dein Konto. Die Standard-Geschichten kannst du lesen, aber nicht ändern.',
    ],
    weiter: ['lesen', 'personalisieren'],
  },
  {
    id: 'pdf',
    titel: 'Die Geschichte als Buch speichern',
    symbol: 'speichern',
    bild: 'buch',
    fuer: 'eltern',
    pfade: [],
    kurz: 'Aus jeder Geschichte machst du eine PDF-Datei zum Ansehen, Ausdrucken oder für die Druckerei.',
    schritte: [
      { text: 'Öffne die Geschichte und tippe auf „Als PDF speichern“. Das geht auch bei jedem Bild in der Bilder-Galerie: Dann bekommst du das ganze Bild auf einer Seite. Dort gibt es außerdem „Als SVG-Datei speichern“ für ein scharfes Bild, das du beliebig groß drucken kannst.', symbol: 'speichern' },
      { text: 'Wähle Querformat (ganze Bilder) oder Hochformat (Bild oben, Text darunter).', symbol: 'buch' },
      { text: 'Wähle den Text für das Alter deines Kindes.', symbol: 'textbox' },
      {
        text: 'Für eine Druckerei: „Rand zum Abschneiden“ ankreuzen. Dann tippe auf „PDF erstellen“ und lade die Datei herunter.',
        symbol: 'haken',
      },
    ],
    tipps: [
      'Die Namen und Figuren deiner Familie sind schon im Buch.',
      'Das Erstellen dauert einen Moment. Im Kindermodus gibt es diesen Knopf nicht.',
    ],
    weiter: ['lesen', 'personalisieren'],
  },
  {
    id: 'lesen',
    titel: 'Eine Geschichte lesen',
    symbol: 'play',
    bild: 'buch',
    fuer: 'eltern',
    pfade: ['^/geschichten/[^/]+'],
    kurz: 'Das Bild ist groß und füllt den Bildschirm. Unten und oben findest du alle Knöpfe.',
    schritte: [
      { text: 'Mit den Pfeilen links und rechts blätterst du. Auf dem Tablet wischst du einfach.', symbol: 'rechts' },
      {
        text: 'Der Abspiel-Knopf lässt die Seite lebendig werden. Mit „nochmal“ spielt sie noch einmal.',
        symbol: 'play',
      },
      {
        text: 'Bei „Vorlesen für“ wählst du, wie viel Text gezeigt wird: für die Kleinsten kurz, für Größere ausführlicher.',
        symbol: 'textbox',
      },
      { text: 'Der Zauberstab öffnet das Personalisieren, der Lautsprecher das Vorlesen.', symbol: 'zauberstab' },
      {
        text: 'Mit „Alle Seiten“ springst du zu jeder Seite. Das Vollbild macht das Bild noch größer.',
        symbol: 'vollbild',
      },
    ],
    tipps: [
      'Du siehst immer die ganze Seite, ohne zu scrollen. Auf dem Handy hilft es, das Gerät zu drehen.',
      'Der Kindermodus (Kind-Symbol oben rechts) zeigt nur das Bild und große Knöpfe.',
    ],
    weiter: ['personalisieren', 'vorlesen', 'kindermodus'],
  },
  {
    id: 'personalisieren',
    titel: 'Die Geschichte persönlich machen',
    symbol: 'zauberstab',
    bild: 'geschenk',
    fuer: 'eltern',
    pfade: [],
    kurz: 'Name, Aussehen, Lieblingsfarbe, Haustier, Reiseziel, Wunschgeschenk: alles, was in der Geschichte vorkommt, kannst du ändern.',
    schritte: [
      {
        text: 'Tippe in der Geschichte auf den Zauberstab. Rechts oder unten öffnen sich Karten.',
        symbol: 'zauberstab',
      },
      {
        text: 'Jede Karte gehört zu etwas aus der Geschichte, zum Beispiel „Das Geburtstagskind“ oder „Das Haustier“.',
        symbol: 'kind',
      },
      {
        text: 'Tippe auf ein Bild oder eine Farbe. Die Geschichte ändert sich sofort auf allen Seiten.',
        symbol: 'farbe',
      },
      {
        text: 'Namen tippst du einfach ein. Das Programm sagt es richtig („Nimm Emmas Kuscheltier“).',
        symbol: 'stift',
      },
    ],
    tipps: [
      'Es erscheinen nur Karten für das, was in dieser Geschichte wirklich vorkommt. Gibt es kein Auto, fragt sie auch nicht nach der Autofarbe.',
      'Familiendinge wie dein Name gelten für alle Geschichten. Sie ändern sich unter „Unsere Familie“.',
      'Deine Änderungen bleiben gespeichert, auch wenn du die Seite schließt.',
    ],
    weiter: ['familie', 'vorlesen'],
  },
  {
    id: 'vorlesen',
    titel: 'Vorlesen und Musik',
    symbol: 'vorlesen',
    bild: 'kuscheltier',
    fuer: 'eltern',
    pfade: [],
    kurz: 'Die Geschichte kann sich selbst vorlesen. Die Wörter leuchten beim Lesen auf, so lernt dein Kind mit.',
    schritte: [
      {
        text: 'Tippe auf den Lautsprecher, um das Vorlesen zu starten. Nochmal tippen beendet es.',
        symbol: 'vorlesen',
      },
      {
        text: 'Bei „Vorlesen und Musik“ stellst du ein: automatisch auf jeder Seite, nur per Knopf am Text oder aus.',
        symbol: 'stift',
      },
      {
        text: 'Das Notensymbol schaltet leise Hintergrundmusik ein. Die Lautstärke regelst du darunter.',
        symbol: 'musik',
      },
    ],
    tipps: [
      'Klingt keine Stimme? Dann richtet dein Gerät sie vielleicht noch ein. Versuche es in ein paar Minuten noch einmal.',
      'Die Musik wird beim Vorlesen automatisch leiser.',
    ],
    weiter: ['lesen', 'kindermodus'],
  },
  {
    id: 'familie',
    titel: 'Unsere Familie',
    symbol: 'familie',
    bild: 'kind',
    fuer: 'eltern',
    pfade: ['^/familie'],
    kurz: 'Hier erzählst du einmal von euch. Danach kommen Name, Aussehen und Haustier in jeder Geschichte vor.',
    schritte: [
      { text: 'Trag den Namen deines Kindes und seine Lieblingsfarbe ein.', symbol: 'kind' },
      {
        text: 'Stell Haare, Haut und Kleidung so ein, dass es dem Kind ähnlich sieht. Noch ähnlicher wird es mit „Aus einem Foto zeichnen“: Die App schaut sich das Foto an, schreibt auf, was sie sieht, und zeichnet eine eigene Figur. Du kannst den Text vorher ändern und, wenn es nicht passt, neu zeichnen lassen. Das geht auch für Mama, Papa, Freunde und das Haustier.',
        symbol: 'farbe',
      },
      { text: 'Füge Mama, Papa, Geschwister oder das Haustier hinzu.', symbol: 'familie' },
      { text: 'Alles wird sofort gespeichert. Du musst nichts bestätigen.', symbol: 'speichern' },
    ],
    tipps: [
      'Was nur zu einer Geschichte gehört (zum Beispiel das Reiseziel), stellst du in dieser Geschichte ein.',
      'Das Foto wird nur zum Zeichnen verschickt und nirgends gespeichert. Nimm bitte nur Fotos von Menschen, die einverstanden sind. Eine neue Zeichnung kostet 3 Credits, eine weitere Haltung (Winken, Stehen, Jubeln) 1 Credit.',
    ],
    weiter: ['personalisieren'],
  },
  {
    id: 'bilder',
    titel: 'Bilder entdecken',
    symbol: 'bild',
    bild: 'sonne',
    fuer: 'eltern',
    pfade: ['^/bilder(/[^/]+)?/?$'],
    kurz: 'Große Wimmelbilder voller kleiner Szenen zum Schauen, Zoomen und Suchen.',
    schritte: [
      { text: 'Tippe auf ein Bild, um es groß zu öffnen.', symbol: 'bild' },
      {
        text: 'Mit zwei Fingern vergrößerst du, am Computer mit dem Mausrad oder den Plus- und Minus-Knöpfen.',
        symbol: 'lupe',
      },
      { text: 'Zieh das Bild mit dem Finger, um etwas anderes anzusehen.', symbol: 'vollbild' },
      {
        text: 'Manche Bilder sind ein Suchspiel: Unten steht, was du finden sollst. Tippe aufs Bild, wenn du es entdeckt hast – dann leuchtet es.',
        symbol: 'lupe',
      },
      { text: 'Mit dem roten Mülleimer löschst du ein eigenes Bild (nach einer Rückfrage).', symbol: 'loeschen' },
      {
        text: 'Mit „Bild aus Text“ beschreibst du, was zu sehen sein soll. Die KI stellt das Bild aus Figuren und Dingen des Katalogs zusammen (3 Credits).',
        symbol: 'zauberstab',
      },
    ],
    tipps: ['Suche gemeinsam: „Wo ist die Katze?“ Es gibt immer etwas Neues zu finden.'],
  },
  {
    id: 'kindermodus',
    titel: 'Der Kindermodus',
    symbol: 'kind',
    bild: 'kind',
    fuer: 'eltern',
    pfade: [],
    kurz: 'Ein ruhiger Bereich nur für Kinder: das Bild, große Knöpfe und sonst nichts, was etwas verstellen kann.',
    schritte: [
      { text: 'Tippe oben rechts auf das Kind-Symbol, um den Kindermodus zu starten.', symbol: 'kind' },
      { text: 'Dein Kind blättert, lässt sich vorlesen und schaut sich Seiten an.', symbol: 'rechts' },
      {
        text: 'Zum Verlassen hältst du den Schloss-Knopf drei Sekunden gedrückt und löst eine kleine Rechenaufgabe.',
        symbol: 'schloss',
      },
    ],
    tipps: [
      'Der Kindermodus ist absichtlich ohne Hilfe und Einstellungen. Kinder finden alles ohne Erklärung.',
      'Stell vor dem Start alles ein: Personalisieren, Vorlesen und Musik.',
    ],
    weiter: ['vorlesen'],
  },
  {
    id: 'konto',
    titel: 'Mein Konto',
    symbol: 'benutzer',
    bild: 'herz',
    fuer: 'eltern',
    pfade: ['^/konto'],
    kurz: 'Hier siehst du, wer angemeldet ist, und wie viel Guthaben du noch hast.',
    schritte: [
      { text: 'Oben rechts öffnet das Personen-Symbol dein Konto.', symbol: 'benutzer' },
      { text: 'Du kannst deinen Namen ändern. Er erscheint zum Beispiel in der Begrüßung.', symbol: 'stift' },
      {
        text: 'Die große Zahl ist dein Guthaben. Damit bezahlst du KI-Aufträge, zum Beispiel neue Bilder.',
        symbol: 'ki',
      },
      { text: 'Darunter siehst du, wann Guthaben dazugekommen oder verbraucht worden ist.', symbol: 'ebenen' },
    ],
    tipps: [
      'Passwort und Anmeldung änderst du über den Link „Passwort und Sicherheit verwalten“. Das geschieht an einer eigenen, sicheren Stelle.',
      'Neue Konten starten mit 25 freien Aufträgen.',
    ],
  },
  // ------------------------------------------------------------------ nur für Admins
  {
    id: 'nutzer',
    titel: 'Benutzer und Credits',
    symbol: 'benutzer',
    bild: 'schloss',
    fuer: 'admin',
    pfade: ['^/admin/nutzer'],
    kurz: 'Alle Konten verwalten: Rollen vergeben, Konten sperren und Credits buchen.',
    schritte: [
      { text: 'Die Liste zeigt jedes Konto mit Name, Anmeldename und letztem Besuch. Oben suchst du.', symbol: 'lupe' },
      {
        text: 'Bei „Rolle“ stellst du Admin, Eltern oder Benutzer ein. Die Admin-Gruppe in Authelia gilt immer.',
        symbol: 'admin',
      },
      {
        text: 'Ein Klick auf „Credits“ öffnet die Buchung: Betrag, Grund, buchen. Ein Minus zieht ab, das Guthaben bleibt nie unter 0.',
        symbol: 'plus',
      },
      { text: '„Sperren“ schließt ein Konto aus, ohne es zu löschen.', symbol: 'schloss' },
      { text: '„Neuer Benutzer“ legt ein Konto vorab an, mit Rolle und Startguthaben.', symbol: 'seiteNeu' },
    ],
    tipps: [
      'Du kannst dir selbst weder die Admin-Rechte nehmen noch dich sperren.',
      'Neue Benutzer legt Authelia beim ersten Besuch automatisch an. Einrichtung: docs/05_Betrieb_Anmeldung.md.',
    ],
    weiter: ['konto'],
  },
  {
    id: 'editor',
    titel: 'Der Editor',
    symbol: 'stift',
    bild: 'tisch',
    fuer: 'admin',
    pfade: ['^/editor', '^/bilder/[^/]+/bearbeiten'],
    kurz: 'Seiten gestalten: Objekte setzen, verschieben, animieren und Texte schreiben. Alles wird automatisch gespeichert.',
    schritte: [
      {
        text: 'Oben wählst du die Seite. Die Knöpfe daneben legen Seiten neu an, kopieren, löschen und sortieren sie.',
        symbol: 'seiteNeu',
      },
      {
        text: 'Links zeigt „Ebenen“ alle Objekte der Seite mit Bild, Reihenfolge, Sperre und Auge. Ziehen ändert die Reihenfolge.',
        symbol: 'ebenen',
      },
      {
        text: 'Der Reiter „Katalog“ fügt Objekte ein. „Neues Objekt“ legt eines an, das zunächst nur in dieser Geschichte gilt.',
        symbol: 'katalog',
      },
      {
        text: 'Rechts stehen Werte des gewählten Objekts: Lage, Größe, Drehung, Deckkraft, Farbe und Varianten. „Im Katalog bearbeiten“ öffnet das Objekt in der Verwaltung.',
        symbol: 'stift',
      },
      {
        text: 'Start- und Endbild bestimmen die Bewegung. Das Regler-Symbol blendet dazwischen ein.',
        symbol: 'startbild',
      },
      {
        text: 'Der Zauberstab-Prompt (KI) setzt Wünsche in Änderungen um. Du siehst zuerst eine Vorschau und nimmst sie an.',
        symbol: 'ki',
      },
    ],
    tipps: [
      'Rückgängig und Wiederholen gehen über 50 Schritte.',
      'Gesperrte Objekte können Eltern später nicht verschieben.',
    ],
    weiter: ['katalog', 'ki'],
  },
  {
    id: 'katalog',
    titel: 'Der Katalog',
    symbol: 'katalog',
    bild: 'baum',
    fuer: 'admin',
    pfade: ['^/admin/katalog'],
    kurz: 'Alle Figuren und Dinge der App. Hier legst du neue an, lädst Grafiken hoch oder lässt sie von der KI zeichnen.',
    schritte: [
      {
        text: 'Links suchst du ein Objekt, rechts bearbeitest du es: Name, Kategorie, Eigenschaften und Versionen.',
        symbol: 'lupe',
      },
      {
        text: '„Eigenschaften“ werden beim Personalisieren zu Karten, zum Beispiel die Farbe des Autos.',
        symbol: 'farbe',
      },
      {
        text: 'Eine neue Grafik wird als Version hochgeladen und geprüft. Erst nach der Freigabe zeichnet die App sie.',
        symbol: 'speichern',
      },
      {
        text: 'Objekte aus dem Editor gelten nur in ihrer Geschichte. „Für alle freigeben“ macht sie allgemein.',
        symbol: 'plus',
      },
    ],
    tipps: ['Unsichere Dateien (zum Beispiel mit Skripten) werden abgelehnt und nie gespeichert.'],
    weiter: ['ki', 'editor'],
  },
  {
    id: 'ki',
    titel: 'Das KI-Protokoll',
    symbol: 'ki',
    bild: 'eule',
    fuer: 'admin',
    pfade: ['^/admin/ki'],
    kurz: 'Jeder Aufruf der KI steht hier: wer, wofür, mit welchem Modell und was es gekostet hat.',
    schritte: [
      { text: 'Die Liste zeigt die neuesten Aufrufe zuerst.', symbol: 'ebenen' },
      { text: 'Ein Klick öffnet Anfrage, Antwort und Kosten.', symbol: 'lupe' },
    ],
    tipps: ['Namen und Fotos von Kindern gehen nie an Cloud-KI. Das Protokoll zeigt, was gesendet wurde.'],
  },
  {
    id: 'musik',
    titel: 'Musik verwalten',
    symbol: 'musik',
    bild: 'sterne',
    fuer: 'admin',
    pfade: ['^/admin/musik'],
    kurz: 'Hintergrundmusik hochladen und mit Lizenz und Quelle speichern.',
    schritte: [
      { text: 'Wähle eine Datei (MP3 oder OGG, höchstens 15 MB) und trag Titel und Lizenz ein.', symbol: 'plus' },
      { text: 'Mit „Anhören“ prüfst du den Klang.', symbol: 'play' },
      {
        text: 'Zugeordnet wird die Musik im Editor, für die ganze Geschichte oder für einzelne Seiten.',
        symbol: 'stift',
      },
    ],
    tipps: ['Lade nur Musik hoch, die du verwenden darfst, zum Beispiel mit CC0-Lizenz.'],
    weiter: ['editor'],
  },
];

/** Wörter, die in Eltern-Themen nicht vorkommen sollen (specs/07 §1) */
export const FACHBEGRIFFE = [
  'json',
  'koordinate',
  'instanz',
  'katalog-objekt',
  'api',
  'svg',
  ' id ',
  'prompt',
  'ebene',
];

const sichtbar = (t: Thema, admin: boolean) => admin || t.fuer === 'eltern';

export function themenFuer(rolle: string): Thema[] {
  return THEMEN.filter((t) => sichtbar(t, rolle === 'admin'));
}

export function themaById(id: string | undefined, rolle: string): Thema | undefined {
  return themenFuer(rolle).find((t) => t.id === id);
}

/** Seitenhilfe: das erste sichtbare Thema, dessen Pfad-Muster passt; sonst die Startseite. */
export function themaFuerPfad(pfad: string, rolle: string): Thema | undefined {
  return themenFuer(rolle).find((t) => t.pfade.some((p) => new RegExp(p).test(pfad))) ?? themaById('start', rolle);
}
