# 06 · Rollen, Seiten-Editor, Objektkatalog und KI-Prompt

> Stand 26.12.2026 · Prototyp: `prototypes/editor/index.html` (KI-Antworten dort **simuliert**)
> Ergänzt `05_app-erlebnis.md` (Player, Modi) und `04_seitenformat.md` (Datenformat einer Seite).

## 1. Grundidee

Eine Geschichte existiert **zuerst nur als Text**. Seite für Seite und Objekt für Objekt wird sie dann zu einem fertigen Buch ausgebaut. Dafür gibt es **ein Werkzeug für alle**: denselben Seiten-Editor, der je nach **Rolle** mehr oder weniger erlaubt. Jede Grafik ist ein **SVG, das per KI-Prompt** entsteht oder geändert wird. Die KI kennt dabei immer den **ganzen Kontext**: die Story, die Seite, alle Objekte und die aktuelle Auswahl.

## 2. Rollen

Während der Entwicklung gibt es oben rechts einen **Rollenwechsel**, mit dem man jederzeit umschalten kann. Ab Phase 6 hängt die Rolle am Login.

| Fähigkeit | Admin | Eltern (Kunde) | Kind |
|---|---|---|---|
| Geschichten ansehen, blättern, Morph abspielen | ✓ | ✓ | ✓ (große Knöpfe) |
| Personalisierung (Name, Haustier, Farbe …) | ✓ | ✓ | – |
| Objekte verschieben | ✓ alle | ✓ außer Hintergrund und gesperrten Objekten | nur freigegebene (Avatar, Haustier, Sticker) |
| Skalieren, Drehen | ✓ | ✓ | – |
| Ebenen ändern, sperren | ✓ | – | – |
| Sprechblasen und Textboxen anlegen, Text ändern | ✓ | ✓ (eigene Ausgabe) | – |
| Objekt aus dem Katalog einfügen | ✓ | ✓ (freigegebene Kategorien) | Sticker-Auswahl |
| KI-Prompt | ✓ alle Operationen | ✓ begrenzt (keine Story-Objekte löschen, kostet Credits) | – (später: Sprach-Wünsche mit Eltern-Freigabe) |
| Seite kopieren, neue Seite, Seiten sortieren | ✓ | – | – |
| Katalog pflegen: Versionen, Freigabe, Metadaten | ✓ | – | – |
| Vorlage veröffentlichen | ✓ | – | – |

**Wichtig:** Was Eltern ändern, landet in **ihrer** Ausgabe des Buchs (Projekt). Die Vorlage ändert nur der Admin.

**Gleiche Funktionen, andere Oberfläche (Entscheidung vom 26.12.2026):** Der Admin sieht den technischen Editor (Koordinaten, Ebenen, IDs, Operationen). **Eltern sehen keine Technik.** Sie bekommen einen Player mit „✏️ Anpassen“: Namen statt IDs, Knöpfe wie Kleiner/Größer/Austauschen, Rückmeldungen als Sätze. Details in [07_ui-design-und-layout.md](07_ui-design-und-layout.md) §4. Alle Oberflächen passen sich an die Bildschirmgröße an (07 §2).

### Startseite
1. **Rolle wählen** (Kachel: Admin · Eltern · Kind). Im Betrieb entfällt das, weil die Rolle aus dem Login kommt.
2. **Bilder oder Geschichten** (siehe `05_app-erlebnis.md` §2–4). Geschichten erscheinen in Genre-Reihen.
3. Admin hat zusätzlich **„+ Neue Geschichte aus Text“**.

## 3. Arbeitsablauf: vom Text zur fertigen Seite

| Schritt | Ergebnis | Seiten-Status |
|---|---|---|
| 1. **Story-Text** schreiben oder einfügen | Fließtext der ganzen Geschichte | `text` |
| 2. **Seiten aufteilen**: die KI schlägt Seitenumbrüche vor, der Admin korrigiert | Seiten mit Erzähltext je Textstufe | `text` |
| 3. **Szenenbeschreibung** je Seite (KI-Vorschlag aus dem Text) | „Küche am Morgen, Kuchen auf dem Tisch …“ | `skizze` |
| 4. **Basis-Canvas**: Hintergrund per Prompt erzeugen oder aus dem Katalog wählen | SVG-Hintergrund in Ebenen | `skizze` |
| 5. **Objekte** per Prompt erzeugen oder aus dem Katalog einfügen; Avatar-Platzhalter setzen | Instanzen auf der Seite | `layout` |
| 6. **Positionieren**: verschieben, skalieren, drehen, Ebene; Sprechblasen und Textboxen | fertiges Startbild | `layout` |
| 7. **Endbild** bearbeiten: Änderungen im Endbild erzeugen die Morph-Animation | Start + Ende | `animiert` |
| 8. **Prüfen**: Platzhalter-Test, Stil-Prüfung, Vorschau aller Varianten | | `fertig` |

Jede Seite zeigt ihren Status. Die Story-Übersicht („Story-Skript“) listet alle Seiten mit Text und Status. Daran sieht man, wie weit das Buch ist.

**Seite kopieren** übernimmt alle Objekte, Texte und Animationen. Das ist der schnellste Weg zur nächsten ähnlichen Szene. **Neue Seite** startet mit einem Basis-Canvas aus einer Beschreibung.

## 4. Objektkatalog: Identität, Version, Variante, Instanz

```
Katalog-Objekt (Identität)      z. B. „Bello, der Familienhund“
 ├─ Metadaten (Charakterbogen)  Name, Art, Aussehen, Farben, Eigenschaften, Stil-Tags, Rolle in Geschichten
 ├─ Version 1, 2, 3 …           jeweils SVG + Prompt + Quelle (KI-Cloud/lokal/Upload) + Prüfstatus + Vorgänger
 └─ Varianten                   Pose, Ansicht, Ausdruck, Zustand, Porträt
       (gleiche Identität, gleiche Metadaten, eigene SVGs)
Instanz auf einer Seite         verweist auf Objekt + Variante (+ feste Version oder „neueste freigegebene“)
                                + Position/Größe/Drehung/Deckkraft für Start und Ende + Ebene + Sperren
```

| Aktion | Was passiert | Metadaten |
|---|---|---|
| **Instanz kopieren** | gleiche Grafik noch einmal auf der Seite (z. B. zweite Ente) | identisch, gleiche Identität |
| **Objekt kopieren** (Fork) | neues Katalog-Objekt, Startwerte = Original | alles übernommen, z. B. Name „Bello (Kopie)“; danach eigenständig änderbar |
| **Neue Version** | Prompt-Änderung am Objekt („Halsband rot statt blau“) | bleibt; alle Seiten können auf die neue Version umgestellt werden |
| **Variante ableiten** | gleiche Figur in anderer Pose, Ansicht oder Ausdruck, oder **nur das Porträt** | bleibt identisch, deshalb bleibt die Geschichte konsistent |

**Konsistenz-Regel:** Wenn die KI eine Variante oder Version erzeugt, bekommt sie immer den **Charakterbogen** (Metadaten), das **Referenz-SVG** der Identität und den Stil-Guide mit. So sieht Bello auf jeder Seite aus wie Bello.

**Varianten-Achsen** (Beispiele, im Prototyp als Auswahl):

| Objekt | Achsen |
|---|---|
| Figuren (Kind, Eltern, Freunde) | Pose (Arme unten, winken, hoch), Ausdruck (fröhlich, staunend, müde, pusten), Ansicht (vorne, Seite, hinten), Porträt |
| Tiere | steht, sitzt, springt, schläft |
| Gegenstände | Zustand (Kerzen an/aus, Tür offen/zu, Licht an/aus) |

## 5. Seiten-Editor

**Aufbau:** Seitenleiste oben (Miniaturen, + Seite, Seite kopieren) · links **Ebenen** und **Katalog** · Mitte **Canvas** · rechts **Eigenschaften** und **KI-Prompt**.

- **Auswahl:** Objekt oder Text antippen. Es erscheint ein Rahmen mit Griffen zum **Skalieren** (Ecke) und **Drehen** (Kreis oben). Ziehen verschiebt das Objekt.
- **Start/Ende-Schalter:** Bearbeitet wird das gewählte Bild. Im **Endbild** erzeugt jede Änderung automatisch eine Animation (Morph). Ein Schieberegler zeigt die Zwischenzustände.
- **Ebenen:** Liste aller Objekte nach Tiefe, mit Knöpfen hoch/runter, Sperren (Schloss) und Sichtbarkeit.
- **Eigenschaften:** Katalog-Objekt, Variante (Auswahlfelder), Position, Größe, Drehung, Deckkraft je Bild, Bedingung (`cond`), Platzhalter, Metadaten.
- **Texte:** „+ Sprechblase“, „+ Textbox“, „+ Wissensbox“. Frei verschiebbar; der Zeiger der Sprechblase hängt am Sprecher. Text je Textstufe mit Platzhalter-Einfügehilfe.
- **Touch:** alle Griffe mindestens 44 px; Zwei-Finger-Zoom auf dem Canvas; langes Drücken öffnet das Kontextmenü (Kopieren, Variante, Löschen).
- **Stand Paket E (docs/03 Nr. 129):** Im Rahmen des ausgewählten Objekts wird immer dieses gezogen, auch wenn es verdeckt ist; erneutes Antippen wählt das Objekt dahinter. Ebenen und Seiten per Drag & Drop; Werkzeuge als Symbole mit Tooltip.
- **Stand WP-06:** `frontend/src/editor/` unter `/editor/{story}/seite/{nr}` (Knopf „✎ Bearbeiten“ im Player). Auswahl, Ziehen, Skalieren, Drehen, Ebenen, Sperre, Start/Ende mit Schieberegler und Morph, Texte, Löschen, automatisches Speichern, Rückgängig/Wiederholen; Zwei-Finger-Zoom und Kontextmenü folgen (docs/03 Nr. 72–77).

## 6. KI-Prompt mit Gesamtverständnis

### 6.1 Was die KI bei jedem Prompt bekommt (Kontext-Paket)

```json
{
  "rolle": "admin",
  "stil": "Klare Linien v0.2 (farbige Kontur, Kopf 1/3, Punkt+Glanz, Schlagschatten, kräftig, Schraffur)",
  "story": { "id": "geburtstagsmorgen", "titel": "…", "refrain": "…", "erzaehlform": "…",
             "besetzung": ["kind", "eltern", "haustier"], "charaktere": [{ "id": "haustier", "metadaten": "…" }] },
  "seite": { "nr": 4, "name": "Überraschung!", "szene": "Küche …", "text": "…", "bild": "ende" },
  "objekte": [{ "id": "kuchen", "katalog": "kuchen", "variante": { "n": "$alter" }, "ebene": 3,
                "start": { "x": 150, "y": 154, "s": 1 }, "ende": { "x": 150, "y": 154, "s": 1 }, "platzhalter": "kuchen.kerzen-{alter}" }],
  "texte": [{ "id": "t1", "typ": "blase", "sprecher": "eltern", "text": "…" }],
  "auswahl": ["kuchen"],
  "personalisierung": { "name": "Mia", "alter": 5, "tier": "hund" }
}
```

- **Auswahl = Bezug:** „Mach **das** größer“ bezieht sich auf das ausgewählte Objekt. Ohne Auswahl bezieht sich der Prompt auf die Seite.
- **Kontext ist sichtbar:** Unter dem Prompt-Feld steht als Chips, worauf sich der Prompt bezieht (Seite, Auswahl, Bild Start/Ende). „Kontext anzeigen“ zeigt das ganze Paket.

### 6.2 Was die KI zurückgibt: Operationen statt freier Antwort

Die KI antwortet mit einer **Liste von Operationen** (Tool-Calls oder JSON-Schema). Die App führt sie aus und zeigt sie zur Bestätigung an. Jede Operation lässt sich rückgängig machen.

| Operation | Beispiel-Prompt |
|---|---|
| `transform {id, x?, y?, s?, r?, o?, bild}` | „Schieb den Hund nach rechts“, „größer“ |
| `set_variant {id, achse, wert}` | „Der Hund soll schlafen“ |
| `add_instance {katalog, variante, position}` | „Noch zwei Ballons links“ |
| `generate_object {prompt, metadaten, ebene}` → neues Katalog-Objekt (Entwurf) | „Ein Papierflieger in Lieblingsfarbe“ |
| `new_version {objekt, prompt}` | „Gib dem Hund ein rotes Halsband“ |
| `derive_variant {objekt, art: pose/ansicht/porträt}` | „Ich brauche Bello von hinten“, „nur das Gesicht von Mia“ |
| `set_text {id, stufe, text}` / `add_text {typ, …}` | „Lass Papa ‚Überraschung!‘ rufen“ |
| `set_background {prompt}` | „Mach daraus eine Abendstimmung“ |
| `delete {id}` · `copy {id}` · `reorder {id, ebene}` | |
| `new_page {nach, szene, text}` · `copy_page {nr}` | „Mach eine neue Seite, wo sie in den Garten gehen“ |

**Rollenfilter:** Die App prüft jede Operation gegen die Rechte der Rolle. Eltern dürfen zum Beispiel kein `delete` auf Story-Objekte ausführen.
**Kosten:** `generate_object`, `new_version` und `derive_variant` erzeugen SVGs. Bei Eltern kostet das Credits (Phase 6), beim Admin wird es nur protokolliert.

### 6.3 Welches Modell wofür
- **Cloud-Modell (stark):** neue Objekte, Hintergründe, neue Seiten aus Text, Seitenaufteilung.
- **Lokales Qwen (16 GB):** Operationen aus Prompts ableiten (Transform, Variante, Text), kleine SVG-Änderungen wie Farben oder Teile tauschen.
- Danach immer: **automatische SVG-Prüfung** (Stil-Guide §7), neue Objekte kommen als Entwurf in den Katalog.

## 7. Sperren und Freigaben pro Objekt

| Feld | Bedeutung |
|---|---|
| `lock: 'alle' \| 'kunde' \| null` | wer das Objekt nicht verschieben darf |
| `kindBeweglich: true` | Kind darf es ziehen (Sticker, Avatar, Haustier) |
| `tauschbar: ['haustier.*']` | was Eltern stattdessen einsetzen dürfen |
| `promptErlaubt: true` | ob Eltern das Objekt per Prompt ändern dürfen |

## 8. Daten und Versionierung
- **Vorlage** (Story + Seiten + Instanzen) ist versioniert. Veröffentlichen erzeugt eine unveränderliche Version.
- **Projekt** (Eltern-Ausgabe) = Verweis auf Vorlagen-Version + Personalisierung + eigene Änderungen (als Differenz gespeichert). Ein Update der Vorlage kann angeboten werden.
- **Katalog-Objekte** sind versioniert. Instanzen verweisen auf „neueste freigegebene“ oder auf eine feste Version.
- **Verlauf** je Seite mit Rückgängig/Wiederholen; KI-Operationen werden mit Prompt protokolliert.

## 9. Offene Punkte
- ⏳ Darf das Kind per Sprache Wünsche äußern („Mach den Hund lila“), die Eltern freigeben?
- ⏳ Wie viel dürfen Eltern per Prompt erzeugen, bevor Credits fällig werden?
- ⏳ Sollen Eltern eigene Objekte im Katalog behalten (privat) und in anderen Büchern wiederverwenden?
