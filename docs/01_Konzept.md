# RainbowPopcornFactory – Konzept (Schritt 1, historisch)

> ⚠️ **Historischer Stand vom Beginn der Konzeptphase.** Maßgeblich ist die Entwicklungsbeschreibung in [`specs/`](../specs/README.md). Abweichungen (z. B. React statt Svelte, kein festes Maskottchen) sind dort entschieden.

> Projekt- und Markenname: **RainbowPopcornFactory** (Domain vorhanden). Stand: 26.12.2026 · Status: Entwurf zur Abstimmung

## 1. Vision in einem Satz

Eine Web-App (Touch-first, Tablet hoch & quer), mit der Eltern – und im Kindermodus auch Kinder – aus kuratierten Themen, personalisierten Figuren und eigenen (ausgemalten) Bildern kurze Bildergeschichten, Wimmelbilder und Videos erstellen und als SVG, PNG, PDF oder MP4 herunterladen.

## 2. Leitprinzipien

| Prinzip | Bedeutung für die Umsetzung |
|---|---|
| **Stil: Klare Linien** | Flächige Farben mit dunkler Kontur (entschieden 26.12.2026). Malvorlagen entstehen automatisch; andere Looks nur als Render-Filter. Details: [04_Stilguide.md](04_Stilguide.md) |
| **Alles ist SVG** | Hintergründe, Figuren, Sticker, Karten liegen als Vektor vor → beliebig skalierbar bis Poster. Raster nur beim Export. |
| **Bilder ohne Text** | Grafiken sind sprachunabhängig. Text (Geschichte, Untertitel, Ton) liegt immer in einer eigenen Ebene/Spur. |
| **Kuratieren vor Generieren** | Eine geprüfte Bibliothek (Szenen, Sticker, Geschichten-Vorlagen) ist die Basis. KI erzeugt Varianten und Personalisierung, nicht alles von Null. |
| **Ebenen statt Bilder** | Jede Szene besteht aus Tiefenebenen (Himmel, Fern, Mitte, Vorne, Figuren, Vordergrund) → Parallaxe, Animation, Einblenden einzelner Teile. |
| **Reproduzierbar** | Jede Zusammenstellung ist ein JSON-Dokument + Seed. Gleiche Eingabe → gleiches Ergebnis. „Zufällig“ = zufälliger Seed. |
| **Überspringbar** | Jeder Wizard-Schritt hat Standard- oder Zufallswerte. Nach 3 Klicks muss ein fertiges Buch möglich sein. |
| **Kinderdaten lokal** | Fotos von Kindern möglichst lokal verarbeiten (eigenes Qwen-Modell), nur Parameter speichern, Original löschbar. |

## 3. Kernidee für Figuren: parametrisch statt frei generiert

KI-Modelle (auch große) erzeugen frei geschriebenes SVG nur in schwankender Qualität – und vor allem **nicht konsistent**: dieselbe Figur sieht auf Seite 3 anders aus als auf Seite 7. Für ein Buch ist Konsistenz aber das Wichtigste.

**Vorschlag: Figuren-Baukasten („Character Rig“)**

1. Beschreibung („Mia, 5 Jahre, lockige rote Haare, Brille, liebt Dinos, gelbe Regenjacke“) → **LLM extrahiert Parameter als JSON** (Hautton, Haarform, Haarfarbe, Brille, Kleidung, Accessoire, Lieblingstier …). Das kann ein kleines, günstiges Modell zuverlässig.
2. Ein **deterministischer SVG-Generator** setzt die Figur aus vorbereiteten Teilen (Kopf, Haare, Augen, Körper, Kleidung) zusammen.
3. Jede Figur existiert in festen **Ansichten** (vorne, ¾, Seite, hinten) und **Posen** (stehen, gehen, winken, sitzen, springen, staunen, schlafen) und **Gesichtsausdrücken** (fröhlich, staunend, traurig, mutig, müde).
4. Szenen haben **Slots** (Ankerpunkt, Größe, gewünschte Pose/Blickrichtung) → Figuren werden **automatisch platziert**.

**Entschieden (26.12.2026):** Standard ist der Avatar mit Merkmalen aus dem Foto (lokal per Vision-Modell ausgelesen). Ohne Foto entsteht er aus der Beschreibung. Ein Vektor-Porträt aus dem Foto gibt es zusätzlich, aber nur für Sonderseiten (Widmung, Reisepass, Poster). Details: [04_Stilguide.md §4a](04_Stilguide.md).

KI bleibt wertvoll für: Parameter-Extraktion, neue Baukasten-Teile (mit menschlicher Prüfung), Sticker-Varianten, Geschichten-Varianten, Analyse von Zeichnungen.

## 4. Software-Module

### 4.1 Übersicht

```
┌──────────────────────────── Frontend (Web, Touch, PWA) ────────────────────────────┐
│  A1 Admin-/Kuratier-Studio   A2 Eltern-Wizard   A3 Kinder-Tablet-Modus   A4 Viewer/Share │
└────────────────────────────────────────┬───────────────────────────────────────────┘
                                         │ REST/JSON
┌────────────────────────────────────────┴───────────────────────────────────────────┐
│ Backend-API                                                                          │
│  B1 Katalog & Assets   B2 Story-Engine   B3 Figuren-Generator   B4 Szenen-Komposer     │
│  B5 Upload & Bildanalyse   B6 KI-Gateway   B7 Render- & Export-Jobs   B8 Projekte      │
└───────┬──────────────────────┬───────────────────────┬──────────────────────────────┘
        │                      │                       │
   Datenbank             Datei-/Asset-Speicher     Worker (Queue)
   (SQLite → Postgres)   (Disk → S3)               resvg · FFmpeg · TTS · OpenCV · vtracer
                                                     │
                                       KI-Modelle: lokal (Qwen via Ollama/vLLM) / Cloud
```

### 4.2 Module im Detail

| # | Modul | Aufgabe | Bausteine / Technik-Vorschlag | Phase |
|---|---|---|---|---|
| **B1** | **Katalog & Asset-Bibliothek** | Themen, Szenen, Ebenen, Sticker, Paletten verwalten; Tags, Ankerpunkte, Lizenz/Herkunft je Asset | DB + SVG-Dateien, SVGO zum Optimieren, Vorschaubilder | 2 |
| **B2** | **Story-Engine** | Geschichten-Vorlagen mit Platzhaltern (Name, Spitzname, Pronomen, Begleiter), Altersvarianten, Seitenfolge | Vorlagen in YAML/JSON, Template-Sprache mit **deutscher Grammatik** (er/sie/Name, Kasus) | 2 |
| **B3** | **Figuren-Generator** | Beschreibung → Parameter → SVG in Ansichten/Posen/Ausdrücken | Baukasten aus SVG-Teilen, Skelett-Ankerpunkte, LLM für Parameter | 2–3 |
| **B4** | **Szenen-Komposer / Layout** | Hintergrundebenen + Figuren + Sticker zusammensetzen; Auto-Platzierung ohne Überlappung; Wimmelbild-Verteilung | Slot-System, Kollisionsprüfung (Bounding Boxes / Poisson-Disk), Karten-Projektion für Weltkarte | 2–3 |
| **B5** | **Upload & Bildanalyse** | Foto vom Papier entzerren, Hintergrund entfernen, Farben reduzieren, vektorisieren, in Ebenen zerlegen | OpenCV (Perspektive, Weißabgleich), rembg, Farbquantisierung, **vtracer** (farbig) / potrace (Linien), optional Qwen-VL zur Inhaltserkennung | 3 |
| **B6** | **KI-Gateway** | Ein Zugang für alle Modelle; austauschbar lokal/Cloud; Prompt-Vorlagen versioniert; Kosten-/Log-Protokoll; Sicherheitsfilter | OpenAI-kompatible API (Ollama, vLLM, LM Studio, Cloud), JSON-Schema-Ausgaben | 2 |
| **B7** | **Render- & Export-Pipeline** | SVG→PNG, SVG→PDF (Buch, Poster mit Beschnitt), Video (Ebenen-Animation + Ton) | **resvg** (Raster), Chromium/Playwright oder CairoSVG (PDF), **FFmpeg** (Video), Job-Queue | 3–4 |
| **B7a** | **Animation / Timeline** | Kamerafahrten, Parallaxe, Ein-/Ausblenden, Skalieren, Ken-Burns, Übergänge | Timeline-JSON pro Seite; Vorschau im Browser (Web Animations/GSAP), gleiche Daten für Server-Render | 3–4 |
| **B7b** | **Ton / Sprecher** | Geschichte vorlesen, Hintergrundmusik, Geräusche | TTS lokal: **Piper** (deutsche Stimmen, schnell); Cloud optional; **eigene Stimme aufnehmen** | 3–4 |
| **B8** | **Projekte** | Zusammenstellung eines Nutzers (Thema, Figuren, Uploads, Seed, Exporte), Versionen | JSON-Dokument je Projekt | 2 |
| **A1** | **Admin-Studio** | Assets hochladen/prüfen, Szenen mit Ebenen & Slots bauen, Vorlagen schreiben, Testrender, KI-Ergebnisse freigeben | Web-UI mit Ebenen-Editor, Slot-Editor per Drag & Drop | 2 |
| **A2** | **Eltern-Wizard** | Geführte Erstellung, jeder Schritt überspringbar | Schrittfolge s. Abschnitt 6 | 5 |
| **A3** | **Kinder-Tablet-Modus** | Große Flächen, kaum Text, Symbole + Sprachansagen, Elternsperre | Vollbild/PWA, Eltern-Tor (z. B. 3 s gedrückt halten) | 5 |
| **A4** | **Viewer & Teilen** | Buch blättern (Wischen), Vorlesen mit Wort-Hervorhebung, Wimmelbild zoomen, Teilen-Link | Pan/Zoom auf SVG, Share-Link mit Ablaufdatum | 4–5 |
| **C1** | **Konten & Bezahlung** | Login, mehrere Nutzer, Bezahlschranke vor Download | später: Auth (z. B. Lucia/Auth.js/Keycloak), Stripe o. ä. | 6 |

### 4.3 Technik-Stack (Vorschlag, noch abzustimmen)

| Bereich | Vorschlag | Begründung |
|---|---|---|
| Frontend | ✅ **React** + TypeScript (z. B. Vite) | Touch, PWA, SVG direkt im DOM manipulierbar |
| Backend | **Python + FastAPI** | Bildverarbeitung (OpenCV, vtracer), KI-Anbindung, FFmpeg – alles in Python am besten verfügbar |
| Datenbank | **SQLite** (Single-User) → später **PostgreSQL** | Kein Server-Aufwand am Anfang; mit ORM (SQLModel/SQLAlchemy) später austauschbar |
| Dateien | lokaler Ordner → später S3-kompatibel (MinIO) | |
| Jobs | einfache Queue (z. B. `arq`/RQ mit Redis oder DB-basiert) | Video-Render dauert Sekunden bis Minuten |
| Raster | **resvg** | schnell, korrektes SVG-Rendering |
| Video | **FFmpeg** (+ Frames aus resvg) | Standard, alle Auflösungen/Formate |
| TTS | **Piper** lokal | kostenlos, offline, gute deutsche Stimmen |
| KI | ✅ **Zwei Stufen:** Basis-SVGs mit modernen Cloud-Modellen; Anpassungen an fertigen Vorlagen lokal mit **Qwen 4.0 auf einer 16-GB-GPU** (über Ollama/vLLM) | OpenAI-kompatible Schnittstelle → Modell austauschbar. Das lokale Modell ändert Parameter, Farben und Teile, zeichnet aber nicht neu. |
| Deployment | **Docker Compose** | ein Befehl für Entwicklung und späteres Hosting |

Alternative für Video: **Remotion** (React-Videos) ist sehr komfortabel, braucht aber ab einer gewissen Firmengröße eine kostenpflichtige Lizenz – vor einer kommerziellen Nutzung prüfen.

## 5. Datenmodell (vereinfacht)

```
Theme ──< StoryTemplate ──< PageTemplate ──> SceneTemplate ──< Layer
  │                            │                  │
  │                            │                  └──< Slot (Ankerpunkt, Größe, Pose, Tiefe)
  │                            └── Text je Altersstufe & Sprache, Animation, Ton-Hinweise
  └──< BigPicture (Wimmelbild/Karte) ──< StickerPlacement ──> Sticker (Asset)

Asset: id, typ (background|layer|sticker|character-part|prop), svg, tags, region, palette, lizenz, quelle, status (entwurf|geprüft)
Character: name, spitzname, pronomen, parameter(JSON), rolle (held|begleiter|freund|haustier)
Project: theme, story, characters[], uploads[], seed, altersstufe, sprache, outputs[]
RenderJob: project, format (svg|png|pdf|mp4), auflösung, status, datei
```

Ein konkretes Beispiel liegt in [`prototypes/alt/weltreise_deutschland_zug.yaml`](../prototypes/alt/weltreise_deutschland_zug.yaml) (altes Format, nicht mehr importiert).

## 6. Bedienkonzept

### 6.1 Eltern-Wizard (Kundenoberfläche, Phase 5)

1. **Für wen?** Alter (2–3 / 4–5 / 6–8) → steuert Textlänge, Seitenzahl, Suchaufgaben
2. **Thema** – große Kacheln (Weltreise, Freunde, Abenteuer, Alltag, Feste, Gute Nacht …) · „Überrasch mich“
3. **Geschichte** – 2–4 Vorlagen zum Thema, mit Vorschaubild
4. **Held(in)** – Name, Spitzname, Pronomen; Aussehen per Baukasten **oder** Beschreibung **oder** Foto → Avatar
5. **Mitspieler** (optional) – Geschwister, Freund, Haustier, Kuscheltier, Großeltern
6. **Eigene Bilder** (optional) – Foto, ausgemaltes Bild, Zeichnung
7. **Ausgabe** – Bildergeschichte · Wimmelbild/Poster · Video · Malvorlagen
8. **Vorschau** → Feinschliff (Seite tauschen, Figur verschieben) → **Export**

### 6.2 Kinder-Tablet-Modus

- Bedienung ohne Lesen: Symbole, Farben, Sprachansagen („Tippe auf das Tier, das mitreisen soll“)
- Große Touchflächen (≥ 64 px), keine Menüs, keine Löschen-Knöpfe
- Aktionen für Kinder: Figur anziehen (Baukasten), Sticker ins Wimmelbild ziehen, Buch blättern, Vorlesen starten, Suchspiel
- **Eltern-Tor** zum Verlassen/Exportieren (z. B. lange drücken + Rechenaufgabe)
- Hoch- und Querformat: Doppelseite quer, Einzelseite hoch

### 6.3 Admin-Studio (Phase 2)

- Asset-Bibliothek mit Filter (Thema, Region, Ebene, Status), Upload, SVG-Bereinigung, Vorschau
- **Szenen-Editor:** Ebenen stapeln, Tiefe festlegen, Slots per Drag & Drop setzen, Parallaxe-Vorschau
- **Story-Editor:** Seiten, Text je Altersstufe, Platzhalter-Vorschau mit Testfiguren (Junge/Mädchen/neutral)
- **KI-Werkbank:** Prompt → Kandidaten → prüfen → freigeben (nichts geht ungeprüft in die Bibliothek)
- **Testrender:** jede Vorlage mit Zufallsfiguren rendern, um Platzierungsfehler zu finden
- **Paletten/Stil-Guide:** Farbpaletten pro Thema/Tageszeit (Tag, Abend, Nacht, Winter)

## 7. Eingebaute Bilder: Malvorlage mit Markern (eigene Idee)

Statt freie Fotos mühsam zu analysieren:

1. App erzeugt aus jeder Szene eine **Malvorlage** (nur Konturen) als PDF – mit kleinen **Eck-Markern** (ArUco/QR) und Szenen-ID.
2. Kind malt aus, Eltern fotografieren das Blatt.
3. Die Marker erlauben **exakte Entzerrung** und Zuordnung zur Szene → die ausgemalten Farben werden **den bekannten SVG-Flächen** zugeordnet.
4. Ergebnis: Das eigene Kunstwerk erscheint sauber als Vektor im Buch/Video – Flächen können **nacheinander eingeblendet** werden („das Bild malt sich selbst“).

Freie Zeichnungen bleiben möglich (Vektorisierung + Freistellen), sind aber naturgemäß ungenauer.

## 8. Ausgaben

| Ausgabe | Inhalt | Technik | Hinweise |
|---|---|---|---|
| Bildergeschichte (Web) | Seiten mit Text, Vorlesen | SVG im Browser | Wort-Hervorhebung beim Vorlesen |
| PDF-Buch | A4/A5/quadratisch, Doppelseiten | Vektor-PDF | Schriften einbetten, 3 mm Beschnitt für Druckereien |
| Poster / Wimmelbild | Weltkarte, Kontinent, Deutschland, Bundesland, Szene | Vektor-PDF, SVG, PNG | Größen A3–A0; CMYK-Frage für Druckerei |
| Einzelbilder | SVG oder PNG | resvg | Auflösung wählbar |
| Video | Seiten als Sequenz, Parallaxe, Animation, Vorlese-Ton, Musik | Frames → FFmpeg (H.264 MP4) | 720p/1080p/4K, 16:9 und optional 9:16; Untertitel als eigene Spur (SRT) |
| Malvorlagen | Konturen der Szenen | PDF | mit Markern für den Rück-Upload |

## 9. Weitere Ideen zur Erweiterung

- **Reisepass mit Stempeln** (Weltreise): Jedes besuchte Land gibt einen Stempel-Sticker – Sammelalbum über mehrere Bücher.
- **Wimmelbild-Suchspiel** (sprachfrei): Oben erscheinen Symbole „finde 3 Pinguine“ – tippen, finden, Stern bekommen.
- **Eigene Stimme**: Eltern/Großeltern lesen die Geschichte selbst ein (statt TTS) → emotionaler Mehrwert, auch als Bezahlfunktion denkbar.
- **Gute-Nacht-Modus**: dunkle Farben, langsamere Animation, ruhige Stimme, Abschalt-Timer.
- **Reisebegleiter-Maskottchen**: feste Begleitfigur (z. B. ein Fuchs oder eine Brieftaube), die in allen Themen wiederkehrt → Wiedererkennung/Marke.
- **Serien**: Ein Held erlebt mehrere Bücher; Figuren und Sammel-Sticker bleiben erhalten.
- **Widmungsseite** und „Dieses Buch gehört …“-Seite mit Foto/Avatar.
- **Lernebenen**: Tiere, Kontinente, Flaggen (sprachfrei), Zählen im Wimmelbild.
- **Jahreszeiten-/Tageszeit-Varianten** derselben Szene über Paletten statt neuer Grafiken.
- **Druck-Service** (später): Hardcover-Buch / Poster direkt bestellen.
- **Mehrsprachigkeit** fast gratis, da Bilder textfrei sind – nur Texte und Stimmen übersetzen.

## 10. Risiken & rechtliche Punkte

| Thema | Risiko | Maßnahme |
|---|---|---|
| KI-SVG-Qualität | inkonsistente, unsaubere Grafiken | Baukasten + kuratierte Bibliothek; KI nur mit Freigabe |
| Kinderfotos / DSGVO | sensible Daten Minderjähriger | lokale Verarbeitung, nur Parameter speichern, Löschfunktion, Einwilligung |
| Lizenzen | Assets/Fonts/Modelle mit unklaren Rechten | Lizenzfeld je Asset Pflicht; Modell-Lizenzen (Qwen, TTS-Stimmen) vor kommerzieller Nutzung prüfen |
| Inhalte | unpassende KI-Texte | Vorlagen statt freie Generierung; Wortfilter; Freigabe im Admin |
| Kulturelle Darstellung | Klischees bei Ländern/Menschen | Stil-Guide: Wahrzeichen, Natur, Tiere, Essen statt Stereotype über Menschen |
| Render-Dauer | Video braucht Rechenzeit | Job-Queue, Fortschrittsanzeige, Vorschau im Browser in Echtzeit |
| Bekannte Figuren / Marken | Urheber- und Markenrecht | keine Fremdfiguren, keine Logos, Wahrzeichen stilisiert |

## 11. Roadmap

| Schritt | Inhalt | Ergebnis („fertig, wenn …“) |
|---|---|---|
| **1 Konzept** | dieses Dokument, Themenkatalog, offene Fragen | Fragen beantwortet, Stil & Stack entschieden |
| **2 Basis** | Projektgerüst, Datenmodell, Admin-Studio v1, Asset-Bibliothek, Figuren-Baukasten v1, Story-Engine v1, **1 Geschichte komplett** (Vorschlag: „Reise durch Deutschland“) | eine Geschichte mit eigener Figur im Browser blätterbar, PNG/SVG-Export |
| **3 Inhalte** | weitere Themen, Wimmelbilder/Karten, Upload & Vektorisierung, Malvorlagen mit Markern, PDF | 5 Geschichten, 3 Wimmelbilder, PDF-Buch |
| **4 Optimierung** | Video mit Parallaxe & TTS, Animation-Timeline, Qualität, Performance | MP4 in 3 Auflösungen |
| **5 Kunde** | Wizard, Kinder-Tablet-Modus, Viewer, Teilen | Test mit echten Familien |
| **6 Multi-User** | Konten, Login, Bezahlschranke, Hosting, Datenschutz-Prozesse | öffentlicher Betrieb |

**Empfehlung:** In Schritt 2 erst **einen vertikalen Durchstich** (eine Geschichte von Vorlage bis Export) bauen, bevor die Breite (viele Themen) kommt. So zeigen sich Probleme in Datenmodell und Rendering früh.
