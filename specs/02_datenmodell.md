# 02 · Datenmodell

> Entwicklungsbeschreibung, Kapitel 2 · Stand 26.12.2026
> Das Format einer **Seite** (Objekte, Texte, Morph, Platzhalter) steht ausführlich in [04_seitenformat.md](04_seitenformat.md). Hier stehen die **Tabellen und Beziehungen**.

## 1. Übersicht

```
Nutzer (Phase 6) ──< Projekt >── VorlagenVersion ──< SeitenVersion
                       │                 │
                       │                 └─ Story (Vorlage) ── Genre, Steckbrief
                       ├─ Personalisierung (JSON)
                       ├─ Änderungen (Differenz zur Vorlage, JSON-Patch)
                       └─< ExportJob ── Datei, Teilen-Link

KatalogObjekt ──< ObjektVersion ──< Variante (SVG)
      │  Charakterbogen (Metadaten)
      └─ wird referenziert von Instanzen auf Seiten (in SeitenVersion.daten)

GalerieBild (Wimmelbild/Big Picture) ── nutzt dasselbe Seitenformat + Interaktionen
Asset (Upload: Foto, ausgemaltes Blatt, Musik, Stimme) · KiAufruf (Protokoll) · Credits/Zahlung (Phase 6)
```

## 2. Tabellen

### Story (Vorlage)
| Feld | Typ | Beschreibung |
|---|---|---|
| id | slug | z. B. `geburtstagsmorgen` |
| titel | text mit Platzhaltern | `Wir fahren in den Urlaub!` / `{eltern.wer} und ich` |
| genre | enum | Geburtstag & Feste, Reisen, Familie & Freunde, Gute Nacht, Abenteuer, Alltag … (kein Genre „Wissen“, docs/03 Nr. 166) |
| steckbrief | JSON | anlass, alter, stufen[], modi[], besetzung[], platzhalterText[], platzhalterBild[], refrain, erzaehlform, musik, format |
| status | enum | entwurf · in_arbeit · veröffentlicht · archiviert |
| aktuelle_version_id | FK | zuletzt veröffentlichte Version |

### VorlagenVersion / SeitenVersion
- Eine **VorlagenVersion** ist unveränderlich, sobald sie veröffentlicht ist (Nummer, Datum, Autor, Änderungsnotiz).
- Eine **SeitenVersion** gehört zu einer VorlagenVersion und enthält `nr`, `name`, `status` (text · skizze · layout · animiert · fertig) und `daten` (JSON im Seitenformat: `hintergrund`, `animation`, `ton`, `interaktion`, `objekte[]`, `texte[]`, optional `layouts{format → Abweichungen}`).
- **Entwurfsbearbeitung:** Der Admin arbeitet auf einer offenen Entwurfsversion. „Veröffentlichen“ friert sie ein und erzeugt die nächste.

### KatalogObjekt (Identität)
| Feld | Typ | Beschreibung |
|---|---|---|
| id | slug | `haustier.hund`, `kuchen`, `bello` |
| name | text | „Bello, der Familienhund“ |
| kategorie | enum | Figuren, Tiere, Dinge, Fahrzeuge, Gebäude, Natur, Hintergründe, Sticker |
| charakterbogen | JSON | Aussehen, Farben (Paletten-Schlüssel), Eigenschaften, Proportionen, Stil-Tags, „nie ändern“-Merkmale |
| varianten_achsen | JSON | z. B. `{arms:[down,wave,up], expr:[…], ansicht:[vorne,seite,hinten], portraet:true}` |
| platzhalter | text? | z. B. `haustier.{art}`, `kuchen.kerzen-{alter}` |
| freigabe | JSON | `kundeTauschbar`, `kindBeweglich`, `promptErlaubt` |
| abgeleitet_von | FK? | bei Kopie (Fork) |
| status | enum | entwurf · geprüft · gesperrt |

### ObjektVersion
`id, objekt_id, nr, prompt, modell, quelle (ki-cloud | ki-lokal | upload | illustrator), vorgaenger_id, pruefbericht (JSON), status, erstellt_am`

### Variante
`id, version_id, schluessel (JSON, z. B. {arms:'wave',expr:'happy'} oder {n:5}), svg_datei, breite, hoehe, ursprung (Fußpunkt), groesse_bytes`
Eine Variante ist das konkrete SVG. Die Kombination aus Version und Schlüssel ist eindeutig (geprüft über die sortierte Textform `schluessel_norm`).

### Instanz (innerhalb SeitenVersion.daten)
`{id, objekt: 'haustier', version: 'neueste' | <nr>, p: {Variantenwerte}, layer, at, start, end, flip, cond, slot, lock, kindBeweglich, neu}`

### Projekt (Eltern-Ausgabe)
| Feld | Beschreibung |
|---|---|
| id, zugang, nutzer_id (Phase 6, vorher lokal/anonym) | `zugang`: nicht erratbarer Schlüssel (≥ 128 Bit), über den der Browser sein Projekt findet (docs/03 Nr. 79) |
| vorlagen_version_id | worauf das Projekt basiert |
| personalisierung | JSON (siehe §3) |
| aenderungen | JSON-Patch-Liste gegenüber der Vorlage: verschobene, ausgetauschte, hinzugefügte Objekte, geänderte Texte |
| titelbild, zuletzt_geoeffnet, status | |

### Asset
Uploads wie Foto des Kindes, Foto eines ausgemalten Blatts, eigene Stimme, Musik (Admin). Felder: `typ, datei, besitzer, zweck, aufbewahren_bis, einwilligung (JSON)`. Fotos werden nach der Verarbeitung **standardmäßig gelöscht** (Kapitel 10).

### ExportJob
`id, projekt_id, art (pdf | png | svg | video | link | druck), optionen (Format, Auflösung, Textstufe, Stimme, Musik), status, fortschritt, datei, credits, erstellt_am`

### TeilenLink
`token (nicht erratbar), projekt_id, export_id?, ablauf?, aufrufe, aktiv`

### GalerieBild
`id, titel, typ (wimmelbild | bigpicture), thema, daten (Seitenformat), interaktionen[], formate`

### KiAufruf (Protokoll)
`id, rolle, nutzer, art (operationen | svg | variante | version | seiten_aufteilung | szene | tts), modell, prompt, kontext_hash, antwort (JSON), kosten, dauer, status, moderation`

### Thema (seit WP-02)
`id (slug, z. B. weltreise.deutschland), titel, icon, eltern_id (FK Thema), reihenfolge`. Quelle: `data/themes.yaml`. Noch ohne Verknüpfung zu Geschichten.

### Credits & Zahlung (Phase 6)
`Konto(saldo) · Buchung(betrag, grund, bezug) · Zahlung(anbieter, betrag, status) · Druckauftrag(anbieter, produkt, status)`

## 3. Personalisierung (`P`)

| Schlüssel | Beispiel | Verwendung |
|---|---|---|
| name, spitz, pron (sie/er/name) | Mia, Mimi, sie | Text-Platzhalter, Grammatik |
| alter, stufe (2-3/4-5/6-8) | 5, 4-5 | Kerzen-Variante, Textstufe |
| haut, haar (locken/kurz/lang/zopf/zoepfe/dutt/igel/glatze), haarfarbe, brille | … | Avatar-Baukasten (oder aus Foto abgeleitet) |
| farbe | #2e86de | Farb-Platzhalter |
| eltern (beide/mama/papa), geschwister, geschwName | | Bedingungen, Mehrzahl |
| tier, tierName | hund, Bello | Bild- und Text-Platzhalter |
| kuscheltier, kuschelName | teddy, Brummi | |
| wohnort | Kassel | Text, Kartenposition |
| geschenk, geschenkEin, freund1, freund2 | fahrrad oder Katalog-ID; „einen Papierflieger“ | Geburtstag (Wunsch aus dem Katalog: docs/03 Nr. 131) |
| reiseziel, verkehrsmittel, urlaubsort, postkarteAn | meer, auto, Italien | Urlaub |
| figuren.{mama, papa, geschwister, freund1, freund2}.{haut, haar, haarfarbe, brille, kleidung} | figuren.mama.haar = kurz | Aussehen weiterer Figuren (docs/03 Nr. 84) |
| fell.{hund, katze, hase, meerschweinchen, vogel} | fell.hund = #3b3b3b | Fellfarbe des Haustiers |
| vorlesen (auto/knopf/aus), musik (an/aus), lautstaerke (0–100) | knopf, true, 40 | Vorlesen und Hintergrundmusik (docs/03 Nr. 136) |

Instanz-Parameter `p.f` (eigene Farbe der Grafik) und `p.farbe` (ersetzt die Lieblingsfarbe für diese Instanz) – docs/03 Nr. 132.

Welche Schlüssel eine Geschichte braucht, wird **aus ihren Platzhaltern und Bedingungen abgeleitet**. Daraus entstehen auch die Fragen im Wizard und die Karten unter „Personalisieren“.

## 4. Regeln
- **Kuratierte Inhalte** (Themen, Paletten, Seed-Geschichten) liegen zusätzlich als Dateien in `/data`, damit sie versionierbar sind. Ein Import-Befehl lädt sie in die Datenbank.
- **Löschen:** Katalog-Objekte mit Instanzen lassen sich nur archivieren, nicht löschen.
- **IDs** in Seiten sind innerhalb der Seite eindeutig und sprechend (`kind`, `haustier`, `ballon_2`).
- **Migrationen** über Alembic. Das JSON in `daten` hat eine `schema_version`.
- **JSON-Spalten** sind in PostgreSQL vom Typ `json` (nicht `jsonb`), damit die Reihenfolge der Schlüssel erhalten bleibt.
- **Aufzählungen** werden als Text mit Prüfregel gespeichert. Werte, die oben fehlen: Genre `geburtstag_feste · reisen · familie · freunde · gute_nacht · abenteuer · alltag`; ObjektVersion.status `entwurf · geprueft · abgelehnt`; Projekt.status `aktiv · archiviert`; Asset.typ `foto · malblatt · stimme · musik`; ExportJob.status `wartend · laeuft · fertig · fehler`.

## 5. Seed-Dateien, Import und Export (seit WP-02)
- `data/stories/<id>.json` = Story mit Steckbrief und Seiten: `{schema_version, id, titel, genre, steckbrief, seiten: [{nr, name, status, daten}]}`. `daten` ist das Seitenformat aus Kapitel 04.
- Erzeugen aus dem Vorlayout: `node scripts/vorlayout_seed.mjs` (prüfen: `--check`).
- `python -m app.cli import` lädt Themen und **neue** Geschichten (Version 1 als offener Entwurf); vorhandene bleiben unberührt. `--aktualisieren` überschreibt abweichende Entwürfe mit dem Stand der Dateien; ist alles veröffentlicht, entsteht ein neuer Entwurf (docs/03 Nr. 73).
- `python -m app.cli export` schreibt den offenen Entwurf (sonst die aktuelle Version) zurück. Export → Import → Export ist zeichengleich.
