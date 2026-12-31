# 07 · UI-Design, Layout und Bildschirme

> Entwicklungsbeschreibung, Kapitel 7 · Stand 26.12.2026 · Prototyp: `prototypes/editor/index.html`

## 1. Grundsätze

1. **Passt sich immer an Bildschirm- und Browsergröße an.** Die Seite (das Bild) ist das Wichtigste und wird so groß wie möglich gezeigt, **ohne Scrollen, um das ganze Bild zu sehen**.
2. **Rollen bekommen unterschiedlich viel Technik.**
   - **Admin:** technisch, vollständig (Koordinaten, Ebenen, IDs, Operationen).
   - **Eltern:** **nicht technisch**, keine Zahlenfelder, IDs, JSON oder Fachbegriffe wie „Instanz“ oder „Ebene“. Stattdessen Sätze, große Knöpfe, Bilder zur Auswahl.
   - **Kind:** fast nur Bild, große Knöpfe, Sprache statt Text.
3. **Die Oberfläche tritt zurück:** ruhige, warme Papier-Oberfläche; die Illustration liefert die Farbe. Regenbogen nur als Akzent (Logo, aktive Elemente). Der Kindermodus darf bunter sein.
4. **Touch first:** alle Bedienelemente mindestens **44 × 44 px**, im Kindermodus mindestens **64 px**; keine Funktion nur per Hover oder Rechtsklick.
5. **Sofort sichtbar:** Jede Änderung (Personalisierung, Anpassen) wirkt sofort im Bild und auf allen Seiten.

## 2. Responsives Verhalten

| Breite | Admin-Editor | Eltern | Kind |
|---|---|---|---|
| **≥ 1280 px** (Desktop, Tablet quer groß) | 3 Spalten: Ebenen/Katalog · Bild · Eigenschaften/KI | 2 Spalten: Bild · Seitenleiste (Anpassen/Personalisieren) | Bild maximal, Knöpfe unten |
| **860–1279 px** (Tablet) | 2 Spalten: Bild · Eigenschaften/KI; Ebenen und Katalog wandern unter das Bild | Seitenleiste unter dem Bild ab 1000 px | wie oben |
| **< 860 px** (Handy, Tablet hoch) | 1 Spalte (Editor nur eingeschränkt sinnvoll; Hinweis „größeres Gerät empfohlen“) | 1 Spalte: Seitenleiste → Bild → Knöpfe → Karten | wie oben |

**Bildgröße:** Die Seite skaliert mit `width: 100%` und `max-height: 100dvh − Kopf − Bedienleiste`. Das Seitenverhältnis bleibt erhalten, die Seite wird zentriert. **Hochformat-Geräte** zeigen A4-hoch-Layouts, sofern die Geschichte welche hat, sonst die Querseite mit voller Breite.
**Seitenleiste mit Miniaturen:** waagerecht scrollbar, Miniaturen 96 px (Handy 76 px).
**Kopfzeile:** Logo, Brotkrumen, Rollen-Umschalter (nur in der Entwicklung). Auf dem Handy wird sie zweizeilig und der Hinweistext entfällt.

## 3. Bildschirme (Sitemap)

```
Start ─┬─ (Entwicklung) Rollenwahl: Eltern · Kind · Admin
       ├─ Bilder (Galerie) ── Bild-Ansicht (Zoom, Suchaufgaben, Export)
       └─ Geschichten (Genre-Reihen) ── Vorschau ── Player
                                                    ├─ Eltern: ✏️ Anpassen · 🧒 Personalisieren · ⬇️ Exportieren
                                                    ├─ Wizard (vor dem Start, wenn die Geschichte das vorsieht)
                                                    ├─ Kind: Kindermodus (Eltern-Tor zum Verlassen)
                                                    └─ Admin: Seiten-Editor · Story-Skript · Katalog-Verwaltung
Admin ─ Katalog (Objekte, Versionen, Varianten, Freigaben) · Geschichten verwalten · Galerie verwalten · KI-Protokoll
Phase 6 ─ Login/Konto · Meine Bücher · Credits/Bezahlen · Druckaufträge
```

## 4. Eltern-Ansicht (nicht technisch)

**Player zuerst.** Unter dem Bild: ◀ ▶ (blättern), großer grüner ▶ (abspielen), „Seite 3 / 8“, rechts drei Knöpfe: **✏️ Anpassen**, **🧒 Personalisieren**, **⬇️ Exportieren**. Daneben (oder darunter) eine Karte mit dem Seitentext und einem Tipp.

**✏️ Anpassen** (das Bild bekommt einen gestrichelten Rahmen):
- Antippen einer Figur oder eines Gegenstands öffnet eine **Karte mit Namen** („Bello (Hund)“, „Mia“, „Mama“), nicht mit der Objekt-ID.
  - Knöpfe: **➖ Kleiner · ➕ Größer · ↔️ Spiegeln**, ziehen zum Verschieben (Griffe am Rahmen)
  - Haustier: **Austauschen** mit Bildauswahl (Hund, Katze, Hase, Meerschweinchen, Wellensittich, Fantasietier)
  - Figuren: **🧍 Stehen · 👋 Winken · 🙌 Jubeln** und **😊 😮 😴**, dazu „Aussehen ändern →“
  - Zustände als Schalter mit Worten: „Kerzen brennen“, „Licht an“, „Schläft“
  - **Entfernen** nur für selbst hinzugefügte Dinge, sonst **Ausblenden**
- Antippen eines Textes: einfaches Textfeld mit „+ Name einfügen“. Platzhalter erscheinen als `[Name]` statt `{kind.name}`, dazu eine Vorschau.
- Ohne Auswahl: **„Etwas hinzufügen“** (Bildergitter: Ballon, Herz, Geschenk …) und **💬 Sprechblase**.
- **✨ Wunsch an die KI:** freies Textfeld und Beispiel-Chips („Mach es Nacht“, „Der Hund soll schlafen“). Die Antwort kommt **als Satz** („✓ Bello schläft jetzt.“), nie als JSON. Erzeugende Wünsche zeigen ihren Preis („1 Credit“).

**🧒 Personalisieren:** Karten mit großen Knöpfen, sichtbar je nach Geschichte (abgeleitet aus den Platzhaltern):
- Name und Spitzname
- „Wie soll man über Mia erzählen?“ (sie / er / nur Name)
- Alter als Zahlenknöpfe, Lieblingsfarbe als Farbpunkte, „Vorlesen für“ (Textstufe)
- Wer ist dabei? (Eltern, Geschwister), Haustier als Bilderauswahl mit Namen, Kuscheltier
- Reiseziel und Verkehrsmittel mit Symbolen, Wohnort, Wunschgeschenk, Freunde
- Aussehen (Haare, Hautton, Brille) und später „📷 Foto hochladen“
- Bilder statt Wörter, wo es geht: Frisuren als Kopfbilder, Wunschgeschenk als Bilder (dazu „Mehr aus dem Katalog“), Farben als Punkte mit „Andere Farbe aussuchen“ (Farbdialog mit Farbton, Kräftig, Helligkeit) – docs/03 Nr. 130–134
- „Unsere Familie“ zeigt alle Karten; was nur Geschichten betrifft, steht dort unter „In den Geschichten“ als Vorbelegung

**⬇️ Exportieren:** Kacheln für PDF-Buch, Bilder, Video, Link teilen und Drucken lassen, jeweils mit Ein-Satz-Erklärung und Preis (Phase 6).

## 5. Kindermodus
- Nur das Bild – nichts außerhalb des Bildrahmens (Entscheidung 27.12.2026, docs/03 Nr. 128). Die Knöpfe **Haus, ◀, ▶, ▶/⏸** liegen im Bild: 84 px, auf kleinen Bildschirmen 64 px (◀ ▶ dann in den unteren Ecken). Keine Miniaturen, keine Leiste.
- Automatisch vorlesen (an/aus durch Eltern). Interaktionen: suchen und antippen, freigegebene Figuren ziehen.
- **Eltern-Tor** zum Verlassen: Schloss 3 Sekunden gedrückt halten und eine einfache Rechenaufgabe (Einmaleins 6–9) lösen – umgesetzt, docs/03 Nr. 137. Im Kind-Modus ist der Rollen-Umschalter ausgeblendet.
- Keine Texte mit Bedienfunktion; Rückmeldungen über Klang und Animation (Sterne, Konfetti).

## 6. Admin-Editor
Wie in Kapitel 06 §5 beschrieben (Prototyp-Ansicht „Admin“): Ebenen mit hoch/runter/sperren, Katalog mit Filter, Eigenschaften mit Zahlenfeldern pro Bild (Start/Ende), Varianten-Auswahl, Versionen, KI-Prompt mit Kontext-Chips und „Kontext anzeigen“, Verlauf mit Operationen. Tastatur: Pfeiltasten verschieben (Umschalt = 10 mm), `Strg+D` kopieren, `Entf` löschen, `Strg+Z/Y` rückgängig/wiederholen.

## 7. Visuelles Design-System (Startwerte)

| Element | Wert |
|---|---|
| Hintergrund App | `#f4f1ea` (warmes Papier), Karten `#ffffff`, Radius 12–18 px, weicher Schatten |
| Text | `#222`, gedämpft `#5a5a5a` |
| Akzent Eltern | `#2e6fd8` · Admin `#7b2cbf` · Kind `#e76f51` · Erfolg/Abspielen `#5cb85c` |
| Logo | Wortmarke mit Regenbogenverlauf `#e63946 → #ffc300 → #5cb85c → #2e86de → #9b5de5` (Logo-Entwurf später) |
| UI-Schrift | System-UI bzw. eine freie, runde Sans (z. B. Nunito); Größen 14/16/18/22/30 |
| Buch-Schrift | gut lesbar und fibelnah, freie Lizenz (z. B. Andika); Druck mindestens 14 pt |
| Knöpfe | Primär gefüllt (Rollen-Akzent), Sekundär hell `#f1eee7`, Pillen für Hauptaktionen |
| Abstände | 4/6/8/12/16/24 px |
| Bewegung | 150–250 ms für Rückmeldungen; Morph 2–3 s mit Ease-in-out |

## 8. Barrierefreiheit
- Kontrast mindestens WCAG AA für UI-Texte; Texte in der Geschichte auf halbtransparenter weißer Box.
- Alles per Tastatur bedienbar (Admin) und mit Screenreader-Beschriftungen (Knöpfe mit `aria-label`).
- Vorlesen-Funktion für alle Seiten. Optional legasthenie-freundliche Schrift und größerer Text.
- Keine Information nur über Farbe (Platzhalter-Rahmen zusätzlich mit Beschriftung).
