# 10 · Datenschutz, Recht und Sicherheit

> Entwicklungsbeschreibung, Kapitel 10 · Stand 26.12.2026 · Keine Rechtsberatung. Vor dem öffentlichen Betrieb (Phase 6) juristisch prüfen lassen.

## 1. Daten von Kindern (DSGVO)
| Thema | Regel |
|---|---|
| Datensparsamkeit | Nur speichern, was die Geschichte braucht: Vorname/Spitzname, Alter, Merkmale. Kein Nachname, keine Adresse. Der Wohnort ist nur eine Stadt. |
| Fotos | Nur zur Merkmalserkennung (B) bzw. für das Porträt (C) mit **ausdrücklicher Einwilligung**. Verarbeitung möglichst **lokal**; das Original wird nach der Verarbeitung **gelöscht** (Standard), außer die Eltern wählen „aufbewahren“. |
| Einwilligung | Je Zweck getrennt (Avatar aus Foto, Porträt im Buch, Porträt im Teilen-Link), protokolliert im Asset (`einwilligung`). |
| Löschen | Projekt löschen entfernt Personalisierung, Uploads, Exporte und Links. Konto löschen entfernt alles (Phase 6). |
| Cloud-KI | Keine Fotos und keine Namen an Cloud-Modelle; Prompts für Grafiken enthalten nur Merkmale. Auftragsverarbeitung mit den Anbietern klären. |
| Teilen | Hinweis vor dem Erzeugen, was öffentlich sichtbar wird; Porträt (C) standardmäßig aus; Links widerrufbar. |
| Kindermodus | keine externen Links, keine Werbung, kein Tracking; Eltern-Tor für alles außer Ansehen und Spielen. |

## 2. Inhalte und Moderation
- Eltern-Prompts laufen vor dem Modell durch eine **Moderation**; abgelehnte Wünsche bekommen eine freundliche Erklärung.
- Erzeugte SVGs durchlaufen die Stil- und Sicherheitsprüfung (03 §5); Eltern-Erzeugungen bleiben privat im Projekt.
- Geschichten-Vorlagen und Wissensboxen gibt der Admin frei (Faktenprüfung).
- **Kulturelle Darstellung:** Wahrzeichen, Natur, Tiere und Essen statt Stereotypen über Menschen; Vielfalt im Avatar-Baukasten (Hauttöne, Haare, Brille, Hörgerät, Rollstuhl, Kopftuch …).

## 3. Rechte an Inhalten und Lizenzen
| Bereich | Regel |
|---|---|
| KI-Grafiken | Nutzungsbedingungen des Anbieters zur kommerziellen Nutzung prüfen; Quelle und Modell je Version speichern. |
| Marken und Figuren | keine fremden Figuren, Logos oder Markennamen; Wahrzeichen stilisiert. Namen wie „Funke“ nicht als Marke. |
| Schriften | nur freie Lizenzen mit Einbettungsrecht (z. B. SIL OFL). |
| Musik und Stimmen | vorproduzierte Songs mit dokumentierten Rechten; TTS-Stimmen mit Lizenz für kommerzielle Nutzung; eigene Elternstimme nur im eigenen Projekt. |
| Karten | Natural Earth (gemeinfrei) als Grundlage. |
| Marke | „RainbowPopcornFactory“ beim DPMA/EUIPO prüfen bzw. anmelden. |

## 4. Technische Sicherheit
- **SVG ist aktiver Inhalt:** Jede hochgeladene oder erzeugte Grafik wird gesäubert (kein Script, kein `foreignObject` außer im Render-Kern selbst, keine externen Verweise). Ausgeliefert wird mit `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'`. In der Oberfläche werden fremde SVGs nach Möglichkeit als `<img>` eingebunden.
- **Uploads:** Typ- und Größenprüfung, EXIF-Daten (GPS) von Fotos entfernen, eigene Domain bzw. eigener Pfad für Nutzerdateien.
- **API:** Rollenprüfung serverseitig (nicht nur in der Oberfläche), Rate-Limits für KI-Aufrufe, Teilen-Tokens mit mindestens 128 Bit.
- **Geheimnisse:** API-Schlüssel nur in `.env` bzw. Secret-Store, nie im Frontend.
- **Backups:** Datenbank und Objekt-Speicher täglich, Wiederherstellung getestet (Phase 6).
