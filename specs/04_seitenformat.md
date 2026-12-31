# 04 · Seitenformat, Morph-Animation und Platzhalter

> Stand 26.12.2026 · Referenz-Implementierung: `prototypes/vorlayout/index.html` (Script `engine`).
> Diese Spec beschreibt, **wie eine Seite einer Geschichte aufgebaut ist**. Editor, Viewer, PDF- und Video-Export verwenden alle dasselbe Format.

## 1. Begriffe

| Begriff | Bedeutung |
|---|---|
| **Geschichte (Story)** | Vorlage mit Steckbrief, Besetzung, Platzhaltern und einer festen Folge von Seiten |
| **Seite (Page)** | ein Bild mit Ebenen, Objekten und Texten; hat ein **Startbild** und ein **Endbild** |
| **Objekt** | eine Instanz eines **Katalog-Elements** (SVG) mit Position, Größe, Drehung und Deckkraft |
| **Katalog-Element** | wiederverwendbare SVG-Grafik, z. B. `kuchen`, `bg_kueche` oder `haustier`; kann **Varianten** haben |
| **Platzhalter** | Stelle, die bei der Personalisierung gefüllt wird: Text, Bild (Variante), Avatar oder Farbe |
| **Personalisierung** | die Werte eines Nutzers, z. B. Name, Alter oder Haustier (siehe `DEFAULT_P`) |

## 2. Seite

- **Koordinatensystem:** mm auf **A4 quer (297 × 210)**, Ursprung oben links. Für A4 hoch gibt es eigene Seitenvarianten (Layout pro Format, siehe §7).
- **Objekt-Ursprung:** der **Fußpunkt** (Mitte unten). Hintergründe beginnen oben links und füllen die ganze Seite.
- **Ebene (`layer`):** eine Zahl, aufsteigend gezeichnet. 0 = Hintergrund, 1 = fern/mittel, 2 = Figuren, 3 = Vordergrund, 3,5 = Filter (z. B. Nacht), 4 = Einblendungen (Stempel, Reisepass). Kommazahlen sind erlaubt, um Objekte fein einzuordnen.
- **Strichstärke** folgt der Ebene (Stil-Guide §0): Hintergrund ohne Kontur, fern 0,5, mittel 0,8, vorne 1,15 × Grundwert 1,3 mm. Beim Skalieren bleibt die sichtbare Strichstärke gleich.

### Datenformat (vereinfacht)

Das Feld `objekt` verweist auf das Katalog-Element (im Prototyp heißt es noch `sym`, docs/03 Nr. 49). Jede Seite trägt `schema_version`.

```js
{
  id: 'g4', name: 'Überraschung!',
  hintergrund: 'Küche …',            // Beschreibung für Grafik-Erstellung
  animation: 'Kind kommt von links …', // Beschreibung der Bewegung
  ton: '„Überraschung!“, Musik setzt ein',
  objekte: [
    { id:'kuchen', objekt:'kuchen', p:{n:'$alter'}, layer:3, at:{x:150,y:154},
      slot:'Bild · kuchen.kerzen-{alter}' },
    { id:'kind', objekt:'kind', p:{arms:'down',expr:'wow'}, layer:3,
      start:{x:-25,y:202,s:.42}, end:{x:62,y:202,s:.42}, slot:'Avatar · kind' },
    { id:'mama', objekt:'elternteil', p:{rolle:'mama'}, cond:'mama', layer:1.5, at:{…} },
  ],
  texte: [
    { typ:'erzaehl', x:12, y:14, w:122, text:{'4-5':'…', '6-8':'…'} },
    { typ:'blase', x:196, y:62, w:96, h:24, tail:[240,108], zeigen:'ende', sprecher:'eltern', text:'…' },
    { typ:'wissen', x:12, y:98, w:96, text:'…' },
  ]
}
```

## 3. Animation: Startbild → Endbild (Morph)

Jede Seite hat zwei Zustände. **Das Video entsteht durch Interpolation** zwischen beiden, wie beim Morph-Übergang zwischen PowerPoint-Folien.

| Feld | Bedeutung |
|---|---|
| `at` | gemeinsame Werte für Start und Ende (unbewegtes Objekt) |
| `start` / `end` | Überschreibungen für den jeweiligen Zustand |
| `x, y, s, r, o` | Position (mm), Skalierung, Drehung (°), Deckkraft 0–1 |
| `geo` | Position aus Geokoordinaten (Karten), z. B. `{geo:'$wohnort'}` |
| `flip` | Objekt gespiegelt (z. B. Zug fährt nach links) |

Regeln:
- **Bewegen, skalieren, drehen:** lineare Interpolation mit Ease-in-out.
- **Erscheinen / Verschwinden:** Deckkraft 0 → 1 bzw. 1 → 0.
- **Zustand wechseln** (Kerzen an → aus, Kind müde → wach): zwei Objekte an derselben Stelle, eines blendet aus, das andere ein (*Überblendung*).
- **Texte:** `zeigen: 'start' | 'ende'` blendet sie mit aus oder ein; ohne Angabe sind sie immer sichtbar.
- **Video-Ablauf pro Seite** (Vorschlag): Startbild halten (0,7 s) → Morph (2–3 s) → Endbild halten, während der Text vorgelesen wird → Übergang zur nächsten Seite.
- **Parallaxe mit zwei Zuständen** (Beispiel `urlaub` Seite 4): Das Fahrzeug bleibt stehen. Ferne Objekte verschieben sich wenig, mittlere mehr, nahe sehr stark zwischen Start und Ende. Das wirkt wie Bewegung durch die Landschaft.
- **Erweiterung (später):** mehr als zwei Zustände je Seite (Keyframes, z. B. Lichter gehen nacheinander aus), Kamerafahrt als eigenes Objekt.

## 4. Texte

| Typ | Verwendung | Darstellung |
|---|---|---|
| `titel`, `untertitel` | Titelseite | groß, zentriert, ohne Box |
| `erzaehl` | Erzähltext | weiße, halbtransparente Box mit runden Ecken |
| `blase` | direkte Rede | weiße Sprechblase mit Rand und Zeiger (`tail`) auf den Sprecher |
| `wissen` | Wissensbox „Wusstest du?“ | gelbe Box; **nur bei Textstufe 6–8** |

- Text pro **Textstufe** (`'2-3'`, `'4-5'`, `'6-8'`); ein einfacher String gilt für alle Stufen. Fehlt die gewählte Stufe, nimmt die App die nächstliegende. Jede Geschichte nennt ihre Stufen im Steckbrief (`stufen`).
- Texte liegen **immer als eigene Ebene** über dem Bild, nie in der Grafik (Bilder sind sprachfrei, Stil-Guide §1).
- Position und Größe gelten für das jeweilige Seitenformat und sind im Editor frei verschiebbar.
- **Im Video:** Erzähltext wird gesprochen (Cloud-Stimme) und optional als Untertitel gezeigt. Sprechblasen können eine eigene Stimme bekommen.

## 5. Platzhalter

### 5.1 Text-Platzhalter

| Syntax | Beispiel | Ergebnis |
|---|---|---|
| `{rolle.feld}` | `{kind.name}` | Mia |
| `{Rolle.Feld}` mit großem Anfangsbuchstaben | `{kind.Er_sie}` | Sie (groß geschrieben) |
| `{feld}` | `{wohnort}` | Kassel |
| `{rolle?mehrzahl\|einzahl}` | `{eltern?strahlen\|strahlt}` | strahlen / strahlt |

- **Pronomen-Felder:** `er_sie`, `ihn_sie`, `ihm_ihr`, `sein_ihr`, `seine_ihre`, `seinen_ihren`. Bei Pronomen „nur Name“ wird der Name bzw. der Genitiv eingesetzt.
- **Genitiv:** `name_gen` ergibt „Mias“, bei Namen auf s/x/z/ß aber „Max’“.
- **Satzanfänge** werden nach dem Einsetzen automatisch großgeschrieben.
- **Prüfung:** Ein Test füllt jede Seite mit allen Pronomen-, Eltern- und Haustier-Varianten und meldet nicht ersetzte `{…}`.
- Bekannte Schwäche: Bei „nur Name“ entstehen Sätze wie „Max pustet Max’ Kuchen“. Solche Stellen bekommen im Editor eine Warnung und bei Bedarf eine eigene Textvariante.

### 5.2 Bild-Platzhalter (Katalog-Varianten)

| Platzhalter | Varianten | Regel |
|---|---|---|
| `kuchen.kerzen-{alter}` | **eine Grafik je Alter 2–12** | Alter kleiner als 2 → 2, größer als 12 → 12 |
| `haustier.{art}` | Hund (**Standard**), Katze, Hase, Meerschweinchen, Wellensittich | zusätzlich: **eigene KI-Grafik** („Fantasietier“, siehe 5.4) |
| `geschenk.{wunsch}` | Fahrrad, Teddy, Dino, Buch (erweiterbar) | |
| `stempel.{ort}` | Leuchtturm, Schiff, Dom, Schloss … | Sammelobjekte für den Reisepass |
| `avatar.{rolle}` | kind, mama, papa, geschwister, freund … | Baukasten (Stil-Guide §4a), mit Pose und Ausdruck |

Ein Objekt verweist nur auf den Platzhalter. Die App wählt die passende Variante aus dem Katalog.

### 5.3 Farb-Platzhalter

`$farbe` = Lieblingsfarbe. Sie wird verwendet für Kleidung des Avatars, Ballons, Girlanden, Geschenkpapier, Bettdecke, Rucksack und Haus-Markierung.

### 5.4 KI-Haustier (eigene Grafik)

1. Der Nutzer beschreibt sein Tier („grauer Kater mit weißen Pfoten“) oder lädt ein Foto hoch.
2. Das KI-Modell erzeugt ein SVG **im Stil-Guide** mit den Standard-Ansichten (stehen, sitzen, springen, schlafen).
3. Die automatische Prüfung läuft (Stil-Guide §7), dann wird das SVG als Variante `haustier.eigen` gespeichert.
4. Der Laut wird vom Nutzer gewählt (`{haustier.laut}`).

### 5.5 Bedingungen

`cond` blendet **Objekte und Texte** ein oder aus:

| Syntax | Bedeutung | Beispiel |
|---|---|---|
| `mama`, `papa`, `geschwister` | Besetzung (bei „beide“ sind Mama und Papa sichtbar) | Elternfiguren |
| `feld:wert` | Personalisierungsfeld ist gleich | `reiseziel:meer` → Strand-Hintergrund, Sandburg |
| `feld!wert` | Personalisierungsfeld ist ungleich | `verkehrsmittel!flugzeug` → Landschaft mit Windrädern |

So entstehen **ganze Szenen-Varianten** auf einer Seite: Hintergrund, Objekte, Positionen (Auto auf der Straße, Flugzeug am Himmel), Sprechblasen und Wissensboxen je Variante. Satzteile, die von einer Wahl abhängen, kommen als Text-Platzhalter (z. B. `{urlaub.ziel}` = „ans Meer“ / „in die Berge“) oder als ganzer Satz (`{urlaub.ankunft}`). Texte, die von der Besetzung abhängen, nutzen die Mehrzahl-Syntax oder eigene Textvarianten.

Hintergründe können ebenfalls parametrisiert sein, z. B. `bg_land` mit `weg: gleis | strasse | keins | $verkehr`.

## 6. Erzählform (Richtlinie)

Die Erzählform wird **pro Geschichte** im Steckbrief festgelegt (`erzaehlform`). Richtwerte:

| Alter | Form | Umfang pro Seite | Mittel |
|---|---|---|---|
| 2–3 | Er/Sie-Form, Präsens | 1 kurzer Satz | Lautmalerei, Wiederholung |
| 4–5 | Er/Sie-Form, Präsens | 2–3 Sätze | Refrain, Sprechblasen |
| 6–8 | Er/Sie-Form, Präsens oder Präteritum | 4–6 Sätze | mehr Dialog, Wissensbox |
| Sonderfall | **Du-Form** | wie Altersstufe | nur für Traumreisen, Gute-Nacht- und Mutmach-Geschichten |

## 7. Formate

- **Druck/PDF:** A4 quer oder hoch, immer druckfertig: 3 mm Beschnitt, Schriften eingebettet, Vektor. Das CMYK-Profil stimmen wir mit der Druckerei ab.
- **Video:** 16:9, 9:16 oder quadratisch in mehreren Auflösungen. Jedes Format hat eine eigene Text- und Objekt-Anordnung oder einen „sicheren Bereich“, in dem das Wichtige liegt.
- Seiten können **pro Format** abweichende Positionen haben (`layouts: { a4quer: {...}, a4hoch: {...}, video169: {...} }`). Das ist für die Umsetzung vorgesehen und im Vorlayout noch nicht enthalten.
