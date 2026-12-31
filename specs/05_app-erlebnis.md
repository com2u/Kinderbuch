# 05 · App-Erlebnis: Startseite, Galerie, Geschichten, Live-Anpassung, Interaktion

> Wie die Bildschirme aussehen und sich an die Bildschirmgröße anpassen: [07_ui-design-und-layout.md](07_ui-design-und-layout.md).

> Stand 26.12.2026 · Quelle: Anforderungen vom 26.12.2026. Gilt für Desktop und Tablet (hoch/quer, Touch).

## 1. Leitidee

**Betrachten und Anpassen gehen fließend ineinander über.** Man kann jede Geschichte sofort ansehen. Wer etwas ändern möchte (Name, Haustier, Farbe …), tut das **direkt in der laufenden Geschichte**, ohne den Modus zu wechseln. Administratoren können an derselben Stelle zusätzlich die Vorlage selbst bearbeiten.

## 2. Startseite

Zwei große Kacheln, sprachfrei verständlich (Bild + kurzes Wort):

| Kachel | Führt zu |
|---|---|
| **Bilder** | Galerie mit vorproduzierten Wimmelbildern und Big Pictures |
| **Geschichten** | Geschichten-Übersicht in Genre-Reihen |

Darunter optional: „Weiterschauen“ (zuletzt geöffnete Geschichte) und „Meine Bücher“ (personalisierte Versionen; ab Phase 6 mit Konto).

## 3. Bilder-Galerie

- Raster aus **komplett vorproduzierten** Wimmelbildern und Big Pictures, zum Beispiel:
  - Weltkugel
  - Deutschland, alle 16 Bundesländer
  - Kontinente
  - Szenen wie Hafen oder Bauernhof
- Filter als Chips: Thema (Welt, Deutschland, Tiere, Stadt …), Typ (Wimmelbild / Big Picture), Alter.
- **Detailansicht:**
  - Zoomen und Verschieben (Pinch, Doppeltipp)
  - interaktive Aufgaben (siehe §7)
  - Download als SVG, PNG oder PDF (Poster); kostet Credits (Phase 6)
- Kleine Personalisierung möglich, aber nicht nötig: eigenen Avatar irgendwo im Bild verstecken, Wohnort markieren.

## 4. Geschichten-Übersicht („wie bei Netflix“)

- **Zeilen nach Genre**, jede Zeile horizontal wischbar mit Vorschau-Kacheln:
  - Geburtstag & Feste
  - Reisen
  - Freunde
  - Gute Nacht
  - Abenteuer
  - Alltag & Meilensteine
  - Wissen
  - …
- **Kachel:** Titelbild (Endbild der Titelseite) mit Alters-Badge und **Modus-Symbol** (siehe §5): ▶ sofort abspielen · ✎ wird vorher eingerichtet · ⚡ live anpassbar.
- Beim Antippen öffnet sich eine Vorschau: die ersten Seiten laufen als Morph-Animation, dazu „Abspielen“ und „Personalisieren“.
- Oben eine **Hero-Reihe** mit Empfehlungen, zum Beispiel saisonal (Weihnachten, Ostern) oder passend zum Geburtstag des Kindes.

## 5. Wiedergabe-Modi

Jede Geschichte legt im Steckbrief fest, welche Modi sie unterstützt (`modi: ['abspielen','wizard','live']`).

| Modus | Ablauf | Geeignet für |
|---|---|---|
| **Abspielen** | sofort starten, Standardwerte (z. B. „Mia“, Hund „Bello“) | Gute-Nacht-Geschichten, Wissensgeschichten, Ausprobieren |
| **Wizard** | vor dem Start wenige Schritte (Name → Aussehen → Mitspieler → Extras); jeder Schritt überspringbar | Geburtstagsbuch, Geschenke, Druck |
| **Live** | Geschichte läuft mit Standardwerten. Platzhalter sind antippbar und lassen sich **in der Szene** ändern (Name, Haustier, Kerzen, Farbe) | Spielen mit dem Kind, schnelles Personalisieren |

**Übergang zwischen den Modi:** Wizard-Antworten und Live-Änderungen schreiben in dieselbe Personalisierung. Man kann nach dem Wizard live weiterändern und umgekehrt.

## 6. Player (eine Geschichte ansehen)

- **Seitentypen:**
  - **Bild-Seite:** Szene mit Texten, man blättert selbst
  - **Video-Seite:** Morph-Animation mit Ton, läuft automatisch weiter
  - Eine Geschichte kann beides mischen.
- **Navigation:**
  - vor/zurück (Wischen, Pfeile, Tasten)
  - Seitenleiste mit Miniaturen
  - Sprung zu jeder Seite
  - „Startbild/Endbild“ bzw. Abspielen pro Seite
- **Steuerung:**
  - Play/Pause, Vorlesen an/aus, Untertitel an/aus, Musik an/aus
  - Vorlesen automatisch oder mit ▶ an jedem Text (Einstellung der Familie, Vorgabe der Geschichte); Musik je Geschichte oder Seite (docs/03 Nr. 135, 136)
  - Textstufe (4–5 / 6–8, bei 6–8 mit Wissensbox)
  - Vollbild
- **Live-Anpassung:**
  - Ein Stift-Knopf blendet Platzhalter-Rahmen ein: Avatar blau, Bild gelb, Farbe rosa (wie im Vorlayout).
  - Antippen eines Rahmens öffnet eine kleine Auswahl am Objekt, zum Beispiel Haustier-Galerie, Farbpalette, Namensfeld oder Alter. Die Änderung wirkt **sofort auf allen Seiten**.
  - Texte mit Platzhaltern zeigen eine dezente Unterstreichung; Antippen öffnet das passende Feld.
- **Kindermodus (Tablet):**
  - große Flächen, nur Blättern, Vorlesen und Interaktionen
  - Anpassen und Exportieren liegen hinter einem Eltern-Tor (online genügt)
- **Exportieren** aus dem Player: PDF (A4 hoch/quer), Bilder (SVG/PNG), Video (Formate und Auflösungen), Teilen-Link (öffentlich), Druckdienst. Ab Phase 6 kostet das Credits oder wird direkt bezahlt.

## 7. Interaktive Elemente

Interaktionen sind eine eigene Ebene einer Seite oder eines Wimmelbilds (`interaktionen: [...]`), sprachfrei durch Symbole:

| Typ | Beschreibung | Beispiel |
|---|---|---|
| **Suchen & Antippen** | Die Aufgabe zeigt ein Symbol und eine Anzahl. Treffer leuchten auf, ein Zähler läuft mit. | „Finde 3 Möwen“, „Wo ist Bello?“ |
| **Ziehen & Ablegen** | Ein Objekt wird an die richtige Stelle gezogen (Zielzone mit Toleranz) | Stempel in den Reisepass, Kerzen auf den Kuchen, Tier zum Kontinent |
| **Antippen & Reagieren** | Ein Objekt reagiert mit einer kleinen Animation und einem Geräusch | Kerzen auspusten, Schiff tutet, Hund bellt |
| **Quiz** (6–8) | Frage aus der Wissensbox, 2–3 Bild-Antworten | „Welcher Turm ist höher?“ |
| **Ausmalen** | Malvorlage der Seite (Stil-Guide §5) drucken oder digital ausmalen; Rück-Upload über Marker | eigene Farben im Buch |

- Erfolg gibt ein kleines Lob (Stern, Konfetti). Es gibt kein Scheitern: Nach einiger Zeit kommt ein Hinweis.
- In **Videos** pausiert eine interaktive Seite, bis die Aufgabe gelöst oder übersprungen wurde.
- **Datenformat (Vorschlag):** `{typ:'suchen', ziel:'moewe', anzahl:3, treffer:[objekt-ids]}`, `{typ:'ziehen', objekt:'stempel_dom', zielzone:{x,y,r}}`.

## 8. Admin: Live-Bearbeitung

Administratoren sehen im selben Player einen zusätzlichen **Bearbeiten-Modus**. Damit gibt es keinen getrennten Editor für Kleinigkeiten.

- **Seiten:** hinzufügen, duplizieren, löschen, umsortieren.
- **Objekte:**
  - aus dem Katalog einfügen
  - verschieben, skalieren, drehen; Ebene ändern
  - Start- und Endzustand getrennt setzen („Endbild bearbeiten“)
  - Bedingung und Platzhalter zuweisen
- **Texte:** Erzählbox, Sprechblase und Wissensbox anlegen und verschieben; Text je Textstufe bearbeiten; Platzhalter per Auswahlliste einfügen.
- **Katalog:** neues Objekt per KI-Prompt oder Upload erzeugen. Es läuft durch die automatische Stil-Prüfung und kommt zuerst als **Entwurf** in den Katalog.
- **Vorschau-Schalter:** Personalisierung durchprobieren (alle Haustiere, Pronomen, Besetzungen), Platzhalter-Prüfung („nicht ersetzte Platzhalter: 0“).
- **Versionierung:** Jede Änderung an einer Vorlage erzeugt eine neue Version. Bereits personalisierte Bücher bleiben auf ihrer Version.
- Der große **Layout-Editor** (Kataloge verwalten, Szenen Ebene für Ebene bauen) bleibt das Werkzeug für umfangreiche Arbeit. Live-Bearbeitung und Layout-Editor verwenden dasselbe Seitenformat (`specs/04_seitenformat.md`).

## 9. Rollen (Phase 6 vollständig, vorher Single-User)

| Rolle | Darf |
|---|---|
| Gast | ansehen, Live-Anpassung im Browser (nicht gespeichert) |
| Nutzer | speichern, exportieren (Credits), teilen, drucken lassen |
| Kind (Kindermodus) | ansehen, interagieren |
| Administrator | alles plus Vorlagen, Katalog und Live-Bearbeitung |
