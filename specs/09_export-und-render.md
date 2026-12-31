# 09 · Export, Render und Teilen

> Entwicklungsbeschreibung, Kapitel 9 · Stand 26.12.2026

## 1. Grundsatz
Alle Ausgaben entstehen aus **demselben Render-Kern** (01 §4). Exporte laufen als **Jobs** im Worker mit Fortschrittsanzeige. Vor dem Export sieht man eine Vorschau. Ab Phase 6 kostet ein Export Credits oder wird direkt bezahlt.

## 2. PDF-Buch
| Punkt | Festlegung |
|---|---|
| Formate | **A4 quer** und **A4 hoch** (eigenes Layout je Seite, wenn vorhanden, sonst Querseite auf Hochformat mit Textband unten) |
| Druckfertig | **3 mm Beschnitt** rundum, Hintergründe laufen in den Beschnitt; wichtige Inhalte in der Sicherheitszone (5 mm); Schriften eingebettet; Vektor erhalten |
| Farbe | sRGB-PDF; für den Druckdienst bei Bedarf eine CMYK-Konvertierung mit dem Profil der Druckerei (⏳ Anbieter klären) |
| Aufbau | Umschlag/Titel → optional Widmung (Porträt C) → Seiten → optional „Reisepass“/Sammelseite → Rückseite |
| Textstufe | wählbar; Wissensboxen nur bei 6–8 |
| Malvorlagen-PDF | alle Seiten als Konturen mit Eck-Markern |
| Technik | Chromium/Playwright „Drucken als PDF“ mit eigener Seitengröße inkl. Beschnitt |

## 3. Bilder
- **SVG:** pro Seite, Text als eigene Ebene (`<g id="text">`), optional ohne Text.
- **PNG:** 1920 px, 4K oder Druckauflösung 300 dpi (A4: 3508 × 2480 + Beschnitt); resvg bzw. Chromium, wenn Text in `foreignObject` vorkommt.
- **Wimmelbilder und Poster:** A3 bis A0 als Vektor-PDF.

## 4. Video
| Punkt | Festlegung |
|---|---|
| Formate | **16:9** (1280×720, 1920×1080, 3840×2160), **9:16** (1080×1920), 1:1 (1080×1080) |
| Codec | H.264 + AAC in MP4, 30 fps (Untertitel zusätzlich als SRT/WebVTT) |
| Ablauf je Seite | Startbild halten 0,7 s → **Morph** 2–3 s (Ease-in-out) → Endbild halten, bis der Text gesprochen ist (+0,8 s) → Übergang 0,5 s (Überblendung oder Wischen in Reiserichtung) |
| Dauer | ergibt sich aus der Sprechdauer der TTS; Bild-Seiten ohne Text mindestens 3 s |
| Ton | Erzählerstimme (Cloud-TTS), optional Stimmen für Sprechblasen; vorproduzierter Song als Bett (Ducking −12 dB unter der Stimme); Geräusche aus `ton` der Seite |
| Interaktive Seiten | im Video als normale Seite (Aufgabe ausgeblendet oder als Rätsel mit Lösung) |
| Hochformat | eigenes Seitenlayout oder ein Ausschnitt um die Sicherheitszone, Text unten |
| Technik | Frames per Render-Kern → resvg/Chromium → FFmpeg; Audio mit FFmpeg mischen |

## 5. Teilen-Link
- Öffentlicher Link mit **nicht erratbarem Token**, optional mit Ablaufdatum; jederzeit widerrufbar.
- Zeigt den **Player im Nur-Ansehen-Modus** mit der festgelegten Personalisierung.
- Standardmäßig ohne Foto-Porträt (C) und ohne Nachnamen; Hinweis an die Eltern, was öffentlich sichtbar ist (Kapitel 10).

## 6. Druckdienst (Phase 6)
Übergabe des druckfertigen PDFs an einen Online-Druckdienst (Hardcover, Softcover, Poster). Bestellung, Bezahlung und Status über `Druckauftrag`. ⏳ Anbieter und Formate (A4 quer/hoch als Buchformat) klären.

## 7. Qualitätssicherung
- **Bildvergleich-Tests** (Playwright): Referenzbilder je Seite und Format; Abweichung über dem Schwellwert lässt den Test fehlschlagen.
- **Platzhalter-Test** vor jedem Export: keine offenen `{…}`.
- **Preflight** für den Druck: Beschnitt, Schriften eingebettet, keine Rasterbilder unter 300 dpi.
