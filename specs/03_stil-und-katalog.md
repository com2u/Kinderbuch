# 03 · Stil und Katalog

> Entwicklungsbeschreibung, Kapitel 3 · Stand 26.12.2026
> Ausführlicher Stil-Guide: [../docs/04_Stilguide.md](../docs/04_Stilguide.md) · Themen und Sticker: [../docs/02_Themenkatalog.md](../docs/02_Themenkatalog.md) · Stilproben: `prototypes/stilproben/`

## 1. Stil „Klare Linien“ v0.2 (verbindlich)

| Parameter | Festlegung |
|---|---|
| Kontur | **farbig**: Flächenfarbe 55 % dunkler; Malvorlage immer `#1d1d1d` |
| Strichstärke | **mittel**, **abgestuft** nach Ebene: fern 0,5 · mitte 0,8 · vorne 1,15 × Grundwert (A4: 1,3 mm; Szenen-Leinwand 2400 breit: 13) |
| Figuren | Kopf ⅓ der Körperhöhe, Augen Punkt + Glanz, Hände rund, keine Finger |
| Licht | nur Schlagschatten (Ellipse 18 %, Gebäudeseite 12 %); ab v0.3 (docs/03 Nr. 162) zusätzlich flache Glanzlichter und Schattenflächen in Hell/Dunkel, keine Verläufe |
| Farben | Palette **kräftig** über benannte Schlüssel (`sky`, `hill`, …), daraus Tag, Nacht und Jahreszeiten |
| Textur | **Schraffur** 45° nur auf großen Flächen (Meer, Wiese, Sand), nicht auf Figuren und Stickern |
| Verboten | Text, Zahlen, Logos, Rastergrafiken, Schriften im SVG |

## 2. Leinwände und Formate
- **Szenen-Leinwand:** 2400 × 1500 (16:10) mit Sicherheitszone. Daraus werden A4 quer, A4 hoch (eigenes Layout), 16:9 und 9:16 abgeleitet (Kapitel 04 §7, Kapitel 09).
- **Prototyp-Koordinaten:** mm auf A4 quer (297 × 210). Die Umrechnung erfolgt im Render-Kern.
- **Sticker und Objekte:** eigene `viewBox`, Ursprung **Fußpunkt** (Mitte unten), Strichstärke 10 bei 512er Leinwand.

## 3. Katalog-Struktur

| Kategorie | Beispiele | Varianten-Achsen |
|---|---|---|
| Figuren | Kind, Mama, Papa, Geschwister, Freunde, Bäcker | Pose · Ausdruck · Ansicht · Porträt |
| Tiere | Hund (Standard-Haustier), Katze, Hase, Meerschweinchen, Wellensittich, Ente, Eule, Kuh | steht · sitzt · springt · schläft |
| Dinge | Kuchen (Kerzen 2–12), Geschenk, Ballon, Koffer, Eis, Postkarte, Stempel | Zustand (an/aus, offen/zu), Motiv |
| Fahrzeuge | Auto (Lieblingsfarbe), Zug, Flugzeug, Bus, Schiff | Richtung |
| Gebäude | Leuchtturm, Dom, Schloss, Haus, Bäckerei, Hütte | Licht an/aus |
| Natur | Baum, Wolke, Sonne, Mond, Sterne | Tag/Nacht |
| Hintergründe | Zimmer, Küche, Flur, Wohnzimmer, Park, Küste, Hafen, Stadt, Platz, Alpen, Land, Himmel, Karte | Palette, `weg`, Nacht |
| Sticker | Wimmelbild- und Kartensticker (Bundesländer, Kontinente) | Region (Geo-Koordinate) |

**Benennung:** `kategorie.name[.variante]`, Kleinbuchstaben, keine Umlaute in IDs (`baeckerei`, `huette`).

## 4. Katalog-Varianten als Bild-Platzhalter
- `kuchen.kerzen-{alter}`: **eigene Grafik je Alter 2–12**
- `haustier.{art}`: **Hund als Standard**, dazu Katze, Hase, Meerschweinchen, Wellensittich und **eigene KI-Grafik** (Kapitel 08 §6)
- `geschenk.{wunsch}`, `zielsache.{reiseziel}`, `postkarte.{reiseziel}`, `fahrzeug.{verkehrsmittel}`, `kuscheltier.{art}`, `stempel.{ort}`
- `avatar.{rolle}` mit Pose und Ausdruck (Baukasten, Stil-Guide §4a)

## 5. Automatische SVG-Prüfung (vor jeder Freigabe)
1. Gültiges XML (defusedxml), `viewBox` vorhanden, Größe unter dem Grenzwert (Szene < 300 KB, Objekt < 30 KB)
2. **Sicherheit:** kein `<script>`, `<foreignObject>`, `<image>`, keine `on*`-Attribute, keine externen Verweise (`href` nur `#…`); Sanitizing vor dem Speichern. **Animationen sind erlaubt** (docs/03 Nr. 160): SMIL (`animate`, `animateTransform`, `animateMotion`, `set`) nur mit Zeitangaben (`begin` nie durch Ereignisse wie `click`), nur für diese Eigenschaften: `transform`, `opacity`, `fill`, `stroke`, Größen/Positionen, `d`, `points`, Strich-Eigenschaften (nie `href`), höchstens 300 Animationen; `<style>` nur mit Klassen-/ID-Regeln und `@keyframes` (nur Animations-, Transform-, Füll- und Strich-Eigenschaften, kein `url()`, kein `@import`), höchstens 20 000 Zeichen
3. **Stil:** kein `<text>`; Farben aus der Palette (Toleranz einstellbar); höchstens 4 Farben je Objekt; Strichstärken im erlaubten Bereich
4. **Malvorlagen-Test:** geschlossene Flächen, Mindestgröße (ca. 8 mm auf A4)
5. **Sichtprüfung:** Testrender Tag, Nacht und Malvorlage nebeneinander; der Admin gibt frei

**Umsetzung (WP-04):** `backend/app/services/svg_pruefung.py`. Punkte 1–2 und „kein `<text>`“ führen zur Ablehnung; Unbekanntes wird entfernt (Whitelist) und im Prüfbericht genannt. Punkt 3 liefert vorerst nur Hinweise, 4–5 folgen mit WP-11 (docs/03 Nr. 60–62).

### Katalog-API (WP-04)
| Methode | Pfad | Zweck |
|---|---|---|
| GET | `/api/katalog/objekte?kategorie=&status=&suche=` | Liste |
| POST · GET · PATCH · DELETE | `/api/katalog/objekte[/{id}]` | Objekt anlegen, lesen, ändern, löschen (nur ohne Verwendung) |
| POST | `/api/katalog/objekte/{id}/versionen` | neue Version (Prompt, Modell, Quelle) |
| POST | `/api/katalog/versionen/{id}/varianten` | SVG hochladen (Formular: `datei`, `schluessel` als JSON); Prüfung, Säubern, Speichern |
| POST | `/api/katalog/versionen/{id}/freigabe` · `/ablehnung` | Version freigeben bzw. ablehnen |
| POST | `/api/katalog/pruefung` | SVG nur prüfen, nicht speichern |
| GET | `/api/katalog/varianten/{id}.svg` · `/api/katalog/objekte/{id}/svg?version=neueste&schluessel=` | Auslieferung mit `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'` |

## 6. Malvorlagen
Jede Seite hat automatisch eine Malvorlage: alle Flächen weiß, Kontur `#1d1d1d`, plus **Eck-Marker** (ArUco/QR) mit Seiten-ID. Beim Rück-Upload eines Fotos wird es entzerrt, und die Farben werden den bekannten Flächen zugeordnet (Kapitel 08 §7).
