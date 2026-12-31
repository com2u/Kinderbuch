# 00 · Überblick: RainbowPopcornFactory

> Entwicklungsbeschreibung, Kapitel 0 · Stand 26.12.2026 · Status: Konzept abgeschlossen für Phase 1, Umsetzung ab Phase 2
> Domain: RainbowPopcornFactory.com

## 1. Was wir bauen

Eine Web-App, in der **personalisierte Kindergeschichten und Bilder** entstehen, angesehen, angepasst und exportiert werden: als Bilderbuch (PDF), Einzelbilder (SVG/PNG), Video mit Stimme und Musik, Poster oder Teilen-Link. Das Kind (und auf Wunsch Familie, Freunde, Haustier) ist Teil der Geschichte.

Alle Grafiken sind **SVG im einheitlichen Stil „Klare Linien“**. Sie werden **mit KI erzeugt** und Ebene für Ebene zu Seiten zusammengesetzt. Bilder enthalten **keinen Text**. Text liegt immer in einer eigenen Ebene, damit Übersetzungen später leicht sind.

## 2. Für wen

| Rolle | Ziel | Oberfläche |
|---|---|---|
| **Eltern** (Kunde) | ein persönliches Buch oder Video für ihr Kind, einfach und schnell | Player mit „Anpassen“ und „Personalisieren“, **ohne Technik** |
| **Kind** | ansehen, zuhören, mitspielen | Kindermodus: großes Bild, große Knöpfe, wenige erlaubte Aktionen |
| **Admin** (wir) | Geschichten, Seiten, Katalog und Bilder erstellen und pflegen | Seiten-Editor mit allen Werkzeugen und KI-Prompt |

## 3. Produktbausteine

| Baustein | Kurzbeschreibung | Kapitel |
|---|---|---|
| Startseite | Rolle wählen (Entwicklung), dann **Bilder** oder **Geschichten** | 05, 07 |
| Bilder-Galerie | vorproduzierte Wimmelbilder und Big Pictures, Zoom, Suchaufgaben | 05 |
| Geschichten | Genre-Reihen wie bei Netflix; Modi: Abspielen, Wizard, Live-Anpassung | 05 |
| Player | Seiten blättern, Morph-Animation, Vorlesen, Interaktionen | 05, 04 |
| Personalisierung | Name, Pronomen, Alter, Aussehen/Foto, Familie, Haustier, Lieblingsfarbe, Wohnort, Reiseziel … | 04, 06 |
| Seiten-Editor | Basis-Canvas, Objekte in Ebenen, Sprechblasen, Start-/Endbild, KI-Prompt | 06 |
| Objektkatalog | Identität mit Charakterbogen → Versionen → Varianten → Instanzen | 03, 06 |
| KI | Cloud-Modell für Basisgrafiken, lokales Qwen für Anpassungen, Operationen statt freier Antworten | 08 |
| Export | PDF A4 hoch/quer druckfertig, Bilder, Video, Teilen-Link, Druckdienst | 09 |
| Bezahlung | Pay-as-you-go: Credits oder Direktzahlung beim Export (Phase 6) | 09, 11 |

## 4. Entscheidungen (Kurzfassung)

Das vollständige Protokoll steht in [../docs/03_Offene_Fragen.md](../docs/03_Offene_Fragen.md), alle Ideen mit Status in [../docs/06_Ideensammlung.md](../docs/06_Ideensammlung.md).

- **Technik:** Docker, Python-Backend (FastAPI), React-Frontend (TypeScript)
- **Stil:** Klare Linien v0.2 (farbige Kontur, Stärke mittel und abgestuft, Kopf ⅓, Punkt + Glanz, Schlagschatten, Palette kräftig, Schraffur auf großen Flächen)
- **Figuren:** Avatar aus Foto-Merkmalen (B) als Standard, A ohne Foto, Vektor-Porträt (C) nur für Sonderseiten
- **KI:** Basis-SVGs mit Cloud-Modellen; Anpassungen lokal mit Qwen 4.0 auf einer 16-GB-GPU
- **Animation:** Startbild und Endbild je Seite, das Video morpht dazwischen
- **Sprache:** Deutsch; weitere Sprachen ab Phase 6
- **Druck:** A4 hoch oder quer, immer druckfertig
- **Stimme:** hochwertige Cloud-Stimme, vorproduzierte Songs
- **Teilen:** öffentlicher Link
- **Geschäft:** Pay-as-you-go und Druckdienst
- **Kein festes Maskottchen**, Begleiter höchstens pro Geschichte
- **Malvorlagen** mit Markern für den Rück-Upload
- **Oberfläche:** passt sich **immer** an Bildschirm- und Browsergröße an. Die Admin-Ansicht darf technisch sein, die **Eltern-Ansicht nicht**.

## 5. Phasen

| Phase | Inhalt | Status |
|---|---|---|
| 1 Konzept | dieses Dokumentenpaket, Prototypen, 16 Geschichten im Vorlayout | ✅ |
| 2 Basis | Gerüst, Datenmodell, Katalog, Seiten-Editor (Admin), Render im Browser, eine Geschichte durchgängig | nächster Schritt |
| 3 Inhalte | KI-Pipelines, Galerie, Malvorlagen, PDF-Export, weitere Geschichten | |
| 4 Optimierung | Video mit Stimme und Musik, Interaktionen, Qualität, Performance | |
| 5 Kunde | Eltern-Ansicht, Wizard, Kindermodus, Teilen | |
| 6 Betrieb | Konten, Login, Credits und Bezahlung, Druckdienst, Mehrsprachigkeit | |

Arbeitspakete mit Abnahmekriterien stehen in [11_roadmap.md](11_roadmap.md).

## 6. Glossar

| Begriff | Bedeutung |
|---|---|
| **Vorlage / Story** | eine Geschichte, wie der Admin sie anlegt (Steckbrief + Seiten) |
| **Projekt** | die personalisierte Ausgabe einer Vorlage für eine Familie |
| **Seite** | Bild mit Ebenen, Objekten und Texten; Startbild und Endbild |
| **Basis-Canvas** | Hintergrund einer Seite (SVG, in Ebenen) |
| **Katalog-Objekt** | Identität einer Grafik mit Charakterbogen, Versionen und Varianten |
| **Instanz** | ein Katalog-Objekt auf einer Seite mit Position je Bild |
| **Platzhalter** | Text-, Bild-, Avatar- oder Farbstelle, die bei der Personalisierung gefüllt wird |
| **Personalisierung** | die Werte einer Familie (`P`) |
| **Morph** | Animation von Startbild zu Endbild durch Interpolation |
| **Textstufe** | Textfassung nach Alter: 2–3, 4–5, 6–8 |
| **Operation** | strukturierte Änderung, die die KI vorschlägt (z. B. `transform`, `set_variant`) |

## 7. Lesereihenfolge für die Umsetzung
1. dieses Kapitel → 2. [01_architektur](01_architektur.md) → 3. [02_datenmodell](02_datenmodell.md) → 4. [04_seitenformat](04_seitenformat.md) → 5. [03_stil-und-katalog](03_stil-und-katalog.md) → 6. [06_editor-und-rollen](06_editor-und-rollen.md) → 7. [07_ui-design-und-layout](07_ui-design-und-layout.md) → 8. [11_roadmap](11_roadmap.md). Die übrigen Kapitel liest man beim jeweiligen Arbeitspaket.
