# 08 · KI-Pipelines

> Entwicklungsbeschreibung, Kapitel 8 · Stand 26.12.2026
> Kontext und Operationen aus Nutzersicht: [06_editor-und-rollen.md](06_editor-und-rollen.md) §6

## 1. Modelle und Aufgaben

| Aufgabe | Modell | Ergebnis |
|---|---|---|
| Story-Text in Seiten aufteilen, Szenen beschreiben, Textstufen erzeugen | Cloud-LLM | JSON (Seiten, Szenen, Texte) |
| **Basisgrafiken**: neue Objekte, Hintergründe, Varianten (Pose, Ansicht, Porträt) | Cloud-Modell mit SVG-Ausgabe | SVG |
| **Prompt → Operationen** im Editor (transform, set_variant, add_instance …) | lokal **Qwen 4.0** (16 GB GPU), Cloud als Fallback | JSON nach Schema |
| Kleine SVG-Änderungen (Farbe, Teil tauschen, Halsband …) | Qwen lokal, bei Misserfolg Cloud | SVG |
| Foto → Avatar-Merkmale | Vision-Modell (lokal bevorzugt, Foto verlässt den Server nicht) | JSON-Parameter |
| Ausgemaltes Blatt zuordnen | klassische Bildverarbeitung (OpenCV), kein LLM nötig | Farbwerte je Fläche |
| Vorlesen | Cloud-TTS (hochwertige Stimmen) | Audio + Wortzeiten |
| Moderation von Eltern-Prompts | Moderationsmodell/-API vor jedem Aufruf | erlaubt / abgelehnt |

**Stand 26.12.2026:** Derzeit gibt es nur **OpenRouter** als Anbieter (docs/03 Nr. 48). Aufgaben, die oben „lokal“ vorsehen, laufen bis zur lokalen GPU über OpenRouter; Datenschutz-Folgen siehe 12 Nr. 19.

⏳ Noch zu prüfen: Welche Größe und Quantisierung von Qwen 4.0 passt in 16 GB? Gibt es eine Vision-Variante? Sonst ein separates kleines Vision-Modell.

## 2. KI-Gateway (Backend-Modul `ai/`)
- Eine Schnittstelle für alle Anbieter (OpenAI-kompatibel: OpenRouter, Ollama, vLLM). Modell je Aufgabe per Konfiguration (`AI_CLOUD_*`, `AI_LOCAL_*`, `AI_LOCAL_ENABLED`).
- **Strukturierte Ausgabe:** JSON-Schema bzw. Tool-Calls. Antworten werden validiert; bei Fehlern gibt es einen automatischen Reparatur-Versuch.
- **Prompt-Vorlagen** versioniert in `backend/app/ai/prompts/*.md` mit Platzhaltern.
- **Protokoll** in Tabelle `KiAufruf`: Prompt, Modell, Kosten, Dauer, Ergebnis.
- **Kostenschutz:** Tageslimit je Rolle; Eltern-Erzeugungen buchen Credits (Phase 6).
- **Stand WP-09:** `backend/app/ai/` (anbieter, schutz, gateway), API `/api/ki/status|protokoll|test`, Admin-Seite `/admin/ki`. Konfiguration und Ablauf: docs/03 Nr. 100–103.

## 3. Kontext-Paket (Eingabe für Operationen)
Siehe 06 §6.1. Ergänzungen für die Umsetzung:
- Objekte nur mit relevanten Feldern (keine SVG-Daten), Positionen gerundet.
- Bei mehr als 40 Objekten: nur die Auswahl, deren Nachbarn und die Hintergrund-Zusammenfassung.
- `stil` und `charakterbogen` als feste Textbausteine.

## 4. Operationen (JSON-Schema, Kurzform)

```json
{ "type": "object", "properties": {
  "erklaerung": { "type": "string", "description": "ein Satz für die Eltern-Oberfläche" },
  "operationen": { "type": "array", "items": { "oneOf": [
    { "properties": { "op": {"const": "transform"}, "id": {"type": "string"}, "bild": {"enum": ["start","ende","beide"]},
                      "x": {"type":"number"}, "y": {"type":"number"}, "s": {"type":"number"}, "r": {"type":"number"}, "o": {"type":"number"} } },
    { "properties": { "op": {"const": "set_variant"}, "id": {}, "achse": {"type":"string"}, "wert": {} } },
    { "properties": { "op": {"const": "add_instance"}, "katalog": {}, "variante": {"type":"object"}, "position": {"type":"object"}, "ebene": {"type":"number"} } },
    { "properties": { "op": {"const": "generate_object"}, "prompt": {}, "kategorie": {}, "charakterbogen": {"type":"object"}, "position": {} } },
    { "properties": { "op": {"const": "new_version"}, "objekt": {}, "prompt": {} } },
    { "properties": { "op": {"const": "derive_variant"}, "objekt": {}, "art": {"enum":["pose","ansicht","ausdruck","zustand","portraet"]}, "wert": {} } },
    { "properties": { "op": {"const": "add_text"}, "typ": {"enum":["erzaehl","blase","wissen"]}, "text": {}, "position": {}, "sprecher": {} } },
    { "properties": { "op": {"const": "set_text"}, "id": {}, "stufe": {}, "text": {} } },
    { "properties": { "op": {"const": "set_background"}, "prompt": {}, "stimmung": {} } },
    { "properties": { "op": {"enum": ["delete","copy"]}, "id": {} } },
    { "properties": { "op": {"const": "reorder"}, "id": {}, "ebene": {"type":"number"} } },
    { "properties": { "op": {"const": "new_page"}, "nach": {"type":"integer"}, "szene": {}, "text": {} } },
    { "properties": { "op": {"const": "copy_page"}, "nr": {"type":"integer"} } }
  ]}}}}
```

**Ausführung:** Die App prüft die Rechte der Rolle (06 §2, §7) und zeigt eine Vorschau („Annehmen / Verwerfen“). Danach führt sie die Operationen aus, und jede bekommt einen Eintrag im Verlauf für Rückgängig. Abgelehnte Operationen bekommen eine freundliche Begründung.

## 5. SVG-Erzeugung (Basisgrafiken, Varianten, Versionen)

**Prompt-Bausteine:**
1. Stil-Guide-Auszug (Kapitel 03 §1), Leinwand und Ursprung (Fußpunkt), erlaubte Elemente (`path`, `rect`, `circle`, `ellipse`, `polygon`, `g`)
2. Farben **nur als Paletten-Schlüssel** in `data-farbe`, damit der Render-Kern Paletten tauschen kann
3. Flächen geschlossen und mit sprechenden IDs (Malvorlage)
4. Bei Varianten und Versionen: **Charakterbogen + Referenz-SVG** und die „nie ändern“-Merkmale
5. Ausgabe: genau ein `<svg>`, nichts sonst

**Ablauf:** erzeugen → SVG-Prüfung (03 §5) → bei Fehlern einmal mit Prüfbericht nachbessern lassen → als **Entwurf** in den Katalog → Admin gibt frei.
**Vorschläge:** Auf Wunsch erzeugt die KI 2–3 Kandidaten, die Auswahl erfolgt per Antippen.

**Stand WP-11 (docs/03 Nr. 118–122):** `POST /api/ki/katalog` mit den Aufträgen `neu`, `version`, `variante`, `kopie`; höchstens 2 Versuche, danach „abgelehnt“ mit Bericht. Neben der Sicherheitsprüfung gilt für KI-Grafiken die **Stil-Prüfung** (≤ 4 Flächenfarben, Hintergründe 14; Strich 0,2–6 mm; Fußpunkt-Lage). Noch offen: Paletten-Schlüssel (Punkt 2, specs/12 Nr. 21) und mehrere Kandidaten je Auftrag (vorerst ein Vorschlag, neuer Auftrag = neuer Vorschlag, docs/03 Nr. 95).

## 6. KI-Haustier und eigene Objekte (Eltern)
Beschreibung oder Foto des Tiers → Moderation → Erzeugung im Stil mit den Standard-Posen (steht, sitzt, springt, schläft) → Prüfung → private Variante `haustier.eigen` im Projekt. Den Laut wählen die Eltern.

## 7. Foto-Pipelines
- **Avatar aus Foto (B):** Vision-Modell liest die Merkmale (Haarform und -farbe, Hautton, Brille, Sommersprossen) als JSON aus → Eltern bestätigen oder korrigieren → Baukasten erzeugt die Figur. **Das Foto wird danach gelöscht** (Kapitel 10).
- **Vektor-Porträt (C):** Freistellen (rembg) → Farbreduktion → Vektorisierung (vtracer) → Glätten, Kontur und Palette annähern. Nur für Sonderseiten und nur mit Einwilligung.
- **Malvorlage zurück:** Marker finden → Perspektive entzerren → Weißabgleich → je Fläche (bekannte IDs) Durchschnittsfarbe → als Farb-Überschreibung in das Projekt. Freie Zeichnungen: Freistellen und Vektorisieren als eigenes Objekt.

## 8. Text-Pipelines
- **Seiten aufteilen:** Story-Text → Vorschlag aus Seiten mit Szene, Erzähltext je Textstufe und Platzhaltern. Der Admin korrigiert.
- **Textstufen erzeugen:** aus einem Text die Stufen 2–3, 4–5 und 6–8 nach den Regeln in 04 §6.
- **Wissensboxen:** Vorschlag plus **Faktenprüfung durch den Admin**. Nichts wird ungeprüft veröffentlicht.
- **Platzhalter-Prüfung:** Nach jeder Textänderung läuft der Test über alle Varianten (04 §5.1).
