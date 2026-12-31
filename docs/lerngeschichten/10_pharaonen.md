# 10 · pharaonen – Im Land der Pharaonen

**Zielgruppe:** 4–8 Jahre (Textstufen 4–5 und 6–8) · **Format:** A4 quer (297 × 210 mm) · **Seiten:** 9 · **Besitzer gemeinsamer Symbole:** `pharao`, `nilboot`

## Lernziele
Die Kinder erfahren,
1. dass der **Nil** das Leben im alten Ägypten bestimmt: Er fließt von Süden nach Norden, überschwemmt jedes Jahr das Land und lässt **fruchtbaren schwarzen Schlamm** zurück;
2. dass die **Pyramiden** vor etwa 4500 Jahren als Gräber für Pharaonen gebaut wurden – von **Bauleuten**, die bezahlt und versorgt wurden – mit Rampen, Holzschlitten, Seilen und nassem Sand;
3. wie eine Pyramide **innen** aufgebaut ist (Gang, Grabkammer, Sarkophag, Grabbeigaben);
4. wer der **Pharao** war und woran man ihn erkennt (Krone, Krummstab und Wedel, Schmuckkragen);
5. warum **Schreiber** wichtig waren und wie **Papyrus** gemacht wird;
6. dass die Ägypter viele **Götter** verehrten (Tempel mit Säulen, heilige Katzen);
7. was eine **Mumie** ist (ruhig erklärt) und wie Wandbilder aussehen (Figuren im Seitenstil);
8. dass **Archäologen** heute mit Pinseln vorsichtig nach Spuren der Vergangenheit suchen und dass die Sphinx noch heute dort steht.

## Rahmenhandlung
{kind.name} segelt mit einem Nilboot flussaufwärts, sieht in der Ferne die Pyramiden und begleitet einen Tag lang Menschen im alten Ägypten: Bauern bei der Überschwemmung, Bauleute, den Pharao, einen Schreiber, eine Tempelkatze. Am Ende erkundet {kind.er_sie} mit einer Archäologin in der Gegenwart, was davon übrig ist. Kein Zeitreise-Zauber nötig: Die Seiten 1–8 sind eine Fantasiereise „ins alte Ägypten“, Seite 9 ist „heute“ (Text sagt es deutlich: „Heute, viele tausend Jahre später …“).

**Refrain:** „Der Nil schenkt das Leben.“ (am Anfang und am Ende; dazwischen als Echo)
**Erzählform:** Er/Sie-Form im Präsens, je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in 4–5 steckt sie im Satz). Platzhalter: `{kind.name}`, `{kind.er_sie}` … **Musik:** Flöte und Handtrommel, Wasserplätschern, Wind. **Kein Text im Bild:** keine Hieroglyphen; Papyrus bleibt leer oder zeigt nur Bildchen (Sonne, Fisch, Auge); Wandbilder sind reine Figurenbilder.

## Richtungsregeln (verbindlich)
- Alle Symbole sind nach **rechts** gezeichnet (Boot, Arbeiter, Katze, Kamel, Sphinx …).
- Seite 1: Nilboot segelt **nach rechts** (flussaufwärts, Nordwind weht vom linken Bildrand). Das Kind steht **im** Boot und fährt mit (gleiche x-Verschiebung wie das Boot), blickt nach rechts.
- Seite 3: Arbeiter ziehen den Holzschlitten **nach rechts** (Richtung Pyramide). Die Zieher stehen **vor** (rechts von) dem Schlitten, Blick und Zugrichtung nach rechts; der Wassergießer steht ganz vorn und gießt vor die Kufen. Alle ohne `flip`, Schlitten und Zieher legen die gleiche Strecke zurück, damit die Seile gespannt bleiben.
- Wasser fließt bergab; der Nil fließt in der Landkarte von Süden nach Norden – im Bild wird das nur im Text erklärt (Seitenansicht), ein Pfeil als Bildzeichen ist nicht nötig.

## Seiten

### 1 · Am Nil (`ph1`) – Hintergrund `bg_nil`
- **Szene:** breiter Fluss, Schilf und Palmen an beiden Ufern, hinten die Pyramiden im Dunst, warme Sonne. Das Nilboot segelt mit {kind.name} an Bord.
- **Objekte:** `nilboot` (start x −70 → end x 180, ohne flip, layer 1.4), `kind` im Boot (gleiche Verschiebung, layer 2), `schilf` Vordergrund links/rechts (statisch), `palme` an den Ufern.
- **Kernaussage:** Der Nil fließt von Süden nach Norden. Der Wind weht meist aus Norden: so segeln Boote flussaufwärts mit dem Wind und fahren flussabwärts mit der Strömung.
- **4–5:** „Willkommen in Ägypten! Das Boot segelt auf dem Nil. Das ist ein riesiger Fluss mitten im Wüstenland.“
- **6–8:** „Willkommen in Ägypten! {kind.name} segelt in einem Nilboot auf dem Nil. Rechts und links wachsen Schilf und Palmen, ganz hinten stehen die Pyramiden. Der Fluss ist die Lebensader des Landes: Ohne ihn wäre hier nur Wüste. Der Nil schenkt das Leben.“
- **Wissen:** „Der Nil fließt von Süden nach Norden. Der Wind weht meist aus Norden, so kommen die Segelboote flussaufwärts gut voran.“

### 2 · Die Überschwemmung (`ph2`) – `bg_nil` mit Flut
- **Szene:** Jedes Jahr im Sommer steigt der Nil. Das Wasser breitet sich über die Felder aus, die Lehmhäuser stehen auf kleinen Hügeln im Trockenen. Danach liegt schwarzer Schlamm auf dem Land, die Saat kann gesät werden.
- **Objekte:** `bg_nil`, `nilflut` (Wasserfläche, Einblenden `o` 0 → .92, wirkt „steigt“), `lehmhaus` ×2 auf Hügeln, `palme`, `flusspferd` im Wasser (blickt nach rechts, ruht), `schlammfeld` rechts (zeigt die Saat nach dem Rückgang), `kind` am Rand der Böschung. Das Wasser steigt von unten nach oben (`nilflut` fährt y −4 mm → in die Seite, sie wird von unten eingeblendet).
- **Kernaussage:** Das Wasser bringt fruchtbaren schwarzen Schlamm. Darum nannten die Ägypter ihr Land „das schwarze Land“, die Wüste „das rote Land“.
- **4–5:** „Jedes Jahr wird der Nil ganz groß. Das Wasser steigt über die Felder. Danach bleibt schwarze Erde liegen, darin wächst alles gut.“
- **6–8:** „Im Sommer regnet es weit weg in den Bergen, und der Nil schwillt an. {kind.name} sieht, wie das Wasser über die Felder läuft. Die Häuser stehen auf kleinen Hügeln und bleiben trocken. Wenn das Wasser zurückgeht, liegt fruchtbarer Schlamm auf dem Boden – perfekt für Weizen und Gemüse.“
- **Wissen:** „Der Nil überschwemmt jedes Jahr das Land und lässt schwarzen Schlamm zurück. Darin wächst das Getreide besonders gut.“ *(Sachprüfung: Der Nil-Hochwasser entsteht durch Regenfälle im Hochland von Äthiopien; die Aussage „weit weg in den Bergen“ stimmt; seit dem Assuan-Staudamm gibt es die Flut nicht mehr – das kommt nicht vor, um Kinder nicht zu überfordern.)*

### 3 · Pyramidenbau (`ph3`) – Hintergrund `bg_gizeh_sand`
- **Szene:** Eine Pyramide im Bau (Stufen, Rampe aus Lehmziegeln an der linken Seite), Gerüst-Seile, Steinblöcke. Im Vordergrund ziehen vier Bauleute einen Holzschlitten mit einem Steinblock nach rechts, ein fünfter gießt Wasser vor die Kufen (nasser Sand lässt den Schlitten leichter gleiten).
- **Objekte:** `bg_gizeh_sand`, `pyramidenbau_szene` (hinten, statisch, layer 1), `steinblock` ×3 (Stapel am Rand), `holzschlitten` (mit Block, start x 40 → end x 130, ohne flip), `arbeiter_aegypten` Zieher ×4 (vor dem Schlitten, gleiche Verschiebung, ohne flip), `arbeiter_aegypten` mit Wasserkrug (ganz vorn, gleiche Verschiebung), `kind` schaut zu (rechts, flip → blickt nach links zum Zug).
- **Kernaussage:** Die Pyramiden entstanden vor etwa 4500 Jahren. Tausende Bauleute zogen die Blöcke auf Schlitten über Sand und Rampen. Sie wurden bezahlt und mit Brot, Bier und Fleisch versorgt.
- **4–5:** „Wie baut man eine Pyramide? Viele Bauleute ziehen schwere Steine auf einem Schlitten. Vorne gießt einer Wasser auf den Sand, dann rutscht es besser.“
- **6–8:** „Vor etwa 4500 Jahren bauen Tausende Bauleute die großen Pyramiden. Jeder Steinblock ist so schwer wie ein Auto oder mehr. Mit Seilen ziehen sie ihn auf einem Holzschlitten voran. Ein Helfer gießt Wasser vor die Kufen, denn nasser Sand ist fester und der Schlitten gleitet leichter. Die Rampe führt die Blöcke Stufe für Stufe nach oben.“
- **Wissen:** „Die Bauleute waren keine Gefangenen. Sie bekamen Arbeit, Essen und ein Dach über dem Kopf.“ *(Sachprüfung: Funde im Arbeiterdorf bei Gizeh – Bäckereien, Brauereien, Gräber der Arbeiter – sprechen dafür.)*

### 4 · Die Pyramide von innen (`ph4`) – Hintergrund `bg_grabkammer`
- **Szene:** Im Inneren einer Pyramide: oben rechts ein kleiner Schnitt (`pyramide_schnitt`) zeigt Gang, Kammern, Gang zur Grabkammer. Im Raum: schwerer Steinsarkophag, Krüge (Vorräte), die Goldmaske auf einem Sockel – ruhig und feierlich, Lichtkegel von links.
- **Objekte:** `bg_grabkammer`, `pyramide_schnitt` (oben rechts, klein), `sarkophag` (Mitte), `krug` ×3 (links hinten, verschiedene Größen), `goldmaske` (auf Sockel rechts), `lichtkegel` (von links, vom Kind kommend), `kind` (mit Taschenlampe/winkt, wandert von links x 20 → 70).
- **Kernaussage:** Eine Pyramide ist ein riesiges Grab. Innen führt ein enger Gang zur Grabkammer; dort steht der Sarkophag, umgeben von Dingen, die der Pharao im Jenseits brauchen sollte.
- **4–5:** „Innen ist es still und kühl. Ein enger Gang führt zur Grabkammer. Dort steht ein großer Steinsarg. Daneben stehen Krüge und eine goldene Maske.“
- **6–8:** „Ein langer, enger Gang führt {kind.name} tief in die Pyramide, bis zur Grabkammer. Hier steht der Sarkophag, eine schwere Steinkiste. Die Ägypter glaubten, dass es nach dem Tod weitergeht. Deshalb stellten sie Krüge mit Vorräten, Schmuck und eine goldene Maske dazu.“
- **Wissen:** „Eine Pyramide ist ein Grab für einen Pharao. Die Ägypter glaubten an ein Leben nach dem Tod und gaben ihm vieles mit.“

### 5 · Der Pharao (`ph5`) – Hintergrund `bg_tempel` (Säulenhalle)
- **Szene:** Der Pharao steht feierlich in der Halle: Doppelkrone (weiß-rot), Krummstab und Wedel über der Brust gekreuzt, breiter Schmuckkragen, Schurz, kleiner Zeremonienbart. Neben ihm sitzt eine Katze. {kind.name} geht auf ihn zu und grüßt.
- **Objekte:** `bg_tempel`, `pharao` (rechts, `at` x 205 y 200 s 1.0), **`aegyptische_katze`** als Statue rechts (ruhig), `kind` geht von x −10 → 120, ohne flip (nach rechts zum Pharao).
- **Kernaussage:** Der Pharao war König und galt als Sohn der Götter. Seine **Doppelkrone** zeigt, dass er über ganz Ägypten herrscht: Die weiße Krone gehört zu Oberägypten (Süden), die rote zu Unterägypten (Norden).
- **4–5:** „Das ist der Pharao, der König von Ägypten. Er trägt eine Krone aus zwei Teilen und goldenen Schmuck.“
- **6–8:** „Der Pharao ist der mächtigste Mann im Land. Auf dem Kopf trägt er die Doppelkrone: Die weiße gehört zum Süden, die rote zum Norden. Der Krummstab und der Wedel zeigen: Er sorgt für sein Volk und achtet auf Recht und Ordnung.“
- **Wissen:** „Der Pharao war der König Ägyptens. Die Doppelkrone zeigt, dass er Oberägypten und Unterägypten vereint.“

### 6 · Der Schreiber (`ph6`) – Hintergrund `bg_nil` (Ufer)
- **Szene:** Ein Schreiber sitzt im Schneidersitz am Ufer unter einer Palme, auf dem gespannten Schurz eine Papyrusrolle, in der Hand einen Pinsel. Neben ihm Tintenkrug; rechts wächst Papyrus am Wasser. {kind.name} kniet daneben und schaut zu.
- **Objekte:** `bg_nil`, `papyrus_pflanze` ×3 (rechts am Wasser), `schreiber` (Mitte links, at), `papyrusrolle` (liegend/aufgerollt neben ihm), `krug` (Tinte), `palme`, `kind` (arms:'down', expr:'wow').
- **Papyrus bleibt leer oder zeigt nur Bildchen** (Sonne, Fisch, Auge).
- **Kernaussage:** Schreiber waren sehr wichtig: Sie hielten Ernten und Vorräte fest und schrieben Briefe und Geschichten. Das Schreibmaterial, **Papyrus**, wird aus den Stängeln der Papyruspflanze gemacht.
- **4–5:** „Hier arbeitet ein Schreiber. Sein Papier ist Papyrus. Das stammt von einer Wasserpflanze.“
- **6–8:** „Ein Schreiber hält alles fest, was im Land wichtig ist, zum Beispiel wie viel Getreide geerntet wurde. Sein Papier heißt Papyrus. Man schneidet die Stängel der Pflanze in Streifen, legt sie kreuzweise übereinander und presst sie. Wenn sie trocken sind, halten sie zusammen wie Papier.“
- **Wissen:** „Papyrus ist das Papier der alten Ägypter. Es wird aus der Papyruspflanze gemacht. Unser Wort ‚Papier‘ kommt daher.“

### 7 · Der Tempel (`ph7`) – `bg_gizeh_sand` mit `saeulen_tempel`
- **Szene:** Ein Tempel mit großen bunten Säulen (Papyrusbündel-Form), Treppe, Eingang mit Rundleiste. Links eine Katzenstatue (golden, sitzend, mit Ohrringen), eine Katze (die echte `katze`) spaziert nach rechts. {kind.name} steht an der Treppe.
- **Objekte:** `bg_gizeh_sand`, `saeulen_tempel` (Mitte), `aegyptische_katze` (links neben der Treppe, statisch, groß), `katze` geht von links x −20 → 90 (ohne flip, nach rechts), `kind` (arms:'wave').
- **Kernaussage:** Die Ägypter verehrten viele Götter. In den Tempeln brachten Priester ihnen Opfer. Manche Götter wurden mit Tierköpfen dargestellt; Katzen galten als heilig, sie schützten das Getreide vor Mäusen.
- **4–5:** „Das ist ein Tempel mit riesigen Säulen. Hier beten die Ägypter zu ihren Göttern. Katzen sind heilig, sie passen auf das Korn auf.“
- **6–8:** „Im Tempel ehren die Ägypter ihre Götter. Die Säulen sind so dick, dass man sie kaum umfassen kann, und bunt bemalt. Eine Göttin hat einen Katzenkopf, und auch echte Katzen werden verehrt. Sie fangen Mäuse und schützen so die Getreidevorräte.“
- **Wissen:** „Die Ägypter glaubten an viele Götter. Katzen waren heilige Tiere, deshalb gibt es so viele Katzenstatuen.“

### 8 · Mumie und Wandbilder (`ph8`) – Hintergrund `bg_grabkammer`
- **Szene:** In einem Grab: links ein großes Wandbild mit Figuren im ägyptischen Seitenstil (kein Text), rechts liegt eine freundliche Mumie (in Leinenbinden gewickelt, goldene Gesichtsmaske) ruhig auf einer Steinliege. Daneben Krüge, die Leinenrolle. {kind.name} betrachtet das Bild.
- **Objekte:** `bg_grabkammer`, `wandbild_aegypten` (Mitte-links, groß), `mumie` (rechts auf `sarkophag`-Podest oder Liege), `krug` ×2, `kind` (geht von links, arms:'down').
- **Kernaussage:** Ägypter wollten den Körper nach dem Tod bewahren: Er wurde getrocknet und mit Leinenbinden umwickelt. So entstand die **Mumie**. Wandbilder zeigten das Leben und halfen im Jenseits.
- **4–5:** „Eine Mumie ist ein Körper, der in Leinenbinden gewickelt wurde. So hält er sehr lange. Die Wände sind bunt bemalt.“
- **6–8:** „Die Ägypter glaubten an ein Leben nach dem Tod. Damit der Körper lange hält, wurde er getrocknet und mit vielen Leinenbinden umwickelt. So entstand die Mumie. Die Wände des Grabs sind mit Bildern bemalt: Man sieht Menschen bei der Arbeit, Tiere und Götter. Alle Figuren schauen von der Seite, nur das Auge zeigt nach vorn.“
- **Wissen:** „Eine Mumie ist ein getrockneter Körper in Leinenbinden. Er sollte sehr lange erhalten bleiben.“

### 9 · Heute: Forscher und Sphinx (`ph9`) – `bg_gizeh_sand`
- **Szene:** Heute, viele tausend Jahre später: Die Sphinx liegt vor den Pyramiden. Eine Archäologin kniet und pinselt vorsichtig einen Krug aus dem Sand. {kind.name} geht zu ihr. Hinten wandert ein Kamel.
- **Objekte:** `bg_gizeh_sand`, `pyramiden` hinten (klein, static), `sphinx` (groß, links; Blick nach rechts → ohne flip), `archaeologin` (rechts), `krug` halb im Sand, `kamel` (hinten, start x −40 → 340? nach rechts, ohne flip), `kind` geht nach rechts zur Archäologin.
- **Kernaussage:** Archäologen finden mit Pinsel und viel Geduld, wie die Menschen früher gelebt haben. Viele Funde sind heute im Museum. Die Sphinx und die Pyramiden stehen noch immer.
- **4–5:** „Heute stehen die Pyramiden und die Sphinx noch da. Eine Forscherin pinselt vorsichtig Sand von einem alten Krug.“
- **6–8:** „Viele tausend Jahre später stehen die Pyramiden und die Sphinx immer noch. Die Sphinx hat einen Löwenkörper und einen Menschenkopf. Heute suchen Archäologinnen mit Pinseln nach Spuren aus dieser Zeit. Ihre Funde kommen ins Museum, damit alle sie sehen können. Der Nil schenkt das Leben – damals wie heute.“
- **Wissen:** „Die Sphinx ist über 70 Meter lang. Archäologen arbeiten mit Pinseln, damit nichts kaputtgeht.“

## Grafikliste

### Neu (alle nach rechts, Fußpunkt unten Mitte)
| Symbol | Merkmale |
|---|---|
| `bg_nil` | Himmel mit warmem Dunstband, Sonne, hinten drei Pyramiden und Sphinx klein, grüne Uferstreifen, breiter blauer Fluss mit Lichtglitzer, vorn Sandufer, Dattelpalmen, Schilf |
| `bg_gizeh_sand` | Himmel, zarte Wolken, Dünen in 3 Sandtönen, ferne Hügel; Basis für Seiten 3, 7, 9 |
| `bg_tempel` | Innenhalle, 4 Säulenpaare in Perspektive (Papyrusbündel mit bunten Bändern), Steinboden mit Fugen, hell durch Fenster oben, farbiges Band an der Wand (nur Muster) |
| `bg_grabkammer` | Steinblockwände mit Fugen, Gewölbe aus Blöcken, Bandmuster (Zickzack, Lotusblüten), Boden aus Platten, Eingang links (Gang), warmes Fackellicht |
| `nilboot` | Rumpf spitz und schmal, an beiden Enden hochgezogen (Schilfboot-Form), mit rotem Streifenband, Deck mit Planken, Mast, **großes Rechtecksegel/Dreiecksegel** weiß-cremefarben mit farbigem Saum, Ruder am Heck (links), Platz für das Kind in der Mitte, Wasserlinie |
| `schilf` | Büschel von langen schmalen Halmen mit weichen Kolben, Gelbgrün |
| `papyrus_pflanze` | hohe dreikantige Stängel, oben ein Büschel feiner Fäden (Schirm), grün; Stängel am Fuß im Wasser |
| `nilflut` | Wasserfläche mit Glanz, Wellenlinien, hellblau, durchscheinend, wandernder Rand |
| `lehmhaus` | flaches Dach, Lehmziegel, kleine Tür, Fenster, Treppe aufs Dach, Hügel |
| `schlammfeld` | schwarzbraune Erde in Streifen, grüne Saatkeimlinge |
| `steinblock` | quaderförmiger Kalkstein, Sand- bis Cremefarbe, Fugen, Schattenseite, Struktur |
| `holzschlitten` | zwei gebogene Kufen (vorn hochgezogen, nach rechts), Querbalken, ein Block darauf, Seile vorn, Zugleine |
| `arbeiter_aegypten` | Bauleute mit Schurz, Kopftuch/Kappe, braune Haut, nackter Oberkörper (Lehmstaub), Varianten `art:'zieher'|'wasser'|'steht'`; Zieher: Seil über der Schulter, vorgebeugt nach rechts |
| `pyramidenbau_szene` | halbfertige Pyramide mit Stufen, Rampe aus Lehmziegeln, Seilgerüst, kleine Gestalten |
| `pyramide_schnitt` | aufgeschnittene Pyramide (Dreieck), aufsteigender Gang, kleine Kammern, Grabkammer, Sandfarben |
| `sarkophag` | Steinsarg: Quader mit Deckel, Kanten, dunkler Granit-Ton, goldene Zierlinien (reine Bildchen) |
| `goldmaske` | Totenmaske mit Nemes (blau-goldene Streifen), Kohl-Augen, falscher Bart, Geier- und Kobra-Zeichen, auf einem Sockel |
| `krug` | Tonkrug, bauchig, zwei Henkel, Streifen, Deckel |
| `pharao` | Standfigur, Doppelkrone (weiß + rot), Schmuckkragen (Halskragen mit Farbstreifen), Schurz, Krummstab + Wedel, Zeremonialbart |
| `schlittenzug` | Baugruppe: Schlitten mit Block, drei Zieher (Blick und Zug nach rechts), Wassergießer; wird als Ganzes nach rechts verschoben |
| `nilflut` / `lehmhaus` / `schlammfeld` | Hochwasser-Fläche, Lehmhaus auf Hügel (`haus:false` = nur Sandhügel), schwarzer Schlamm mit Keimen (Seite 2: Flut blendet aus, Schlamm ein) |
| `pyramidenbau_szene` | Stufenpyramide mit Rampe, kleinen Bauleuten, Holzgerüst |
| `aeg_figur` | gemeinsamer Baukasten für Ägypter (`rolle`) – wird von `pharao`, `schreiber`, `arbeiter_aegypten` genutzt |
| `schreiber` | Schneidersitz, Papyrusrolle auf Schurz, Pinsel, Kopfhaare wie Pagenkopf |
| `papyrusrolle` | aufgerollt, mit Bändchen, leer oder mit Bildchen |
| `saeulen_tempel` | 6 Säulen (Papyrusknospen-Kapitell), Dachbalken mit Hohlkehle, Stufen, Eingang |
| `aegyptische_katze` | Sitzende Katzenstatue, schlank, Halsband, goldener Ohrring |
| `mumie` | liegend, Leinenbinden diagonal gewickelt, goldene Gesichtsmaske mit Nemes, Arme gekreuzt, freundlich |
| `wandbild_aegypten` | Wandfläche mit Bildern: Menschen im Seitenstil (Profilkopf, Frontalauge, Schultern frontal), Sonnenscheibe, Fisch, Vogel, Lotusrand – ohne Zeichen |
| `archaeologin` | kniende Figur mit Sonnenhut, Pinsel, Tasche; Forscherin-Look |

### Wiederverwendet
`pyramiden`, `sphinx`, `kamel`, `palme`, `katze`, `lichtkegel`, `flusspferd`, `kind`.

## Offene Punkte / Sachprüfung
- „Etwa 4500 Jahre“: Cheops-Pyramide um 2560 v. Chr. gebaut → heute etwa 4600 Jahre; „etwa 4500“ als runde Zahl, in Ordnung.
- Gewicht eines Blocks: im Mittel etwa 2,5 Tonnen (Cheops). Aussage „so schwer wie ein Auto oder mehr“ ist gedeckt.
- Wasser vor dem Schlitten: Wandbild im Grab von Djehutihotep zeigt es; Versuche (Physik-Studie 2014) zeigen verringerte Reibung auf feuchtem Sand.
- Arbeiter: Funde im Arbeiterdorf bei Gizeh (Bäckereien, Brauereien, Gräber); keine Sklavenszene.
- Doppelkrone: weiß (Hedjet) = Oberägypten (Süden), rot (Deschret) = Unterägypten (Norden).
- Mumifizierung: ruhig und knapp; kein Detail zu Organen.
- Tutanchamun nicht namentlich nötig; Goldmaske nur als „berühmte Maske eines jungen Pharaos“.
- Die Sphinx ist rund 73 m lang und 20 m hoch.

## Stand der Umsetzung
Alle Symbole und die Geschichte (9 Seiten) sind im Arbeitsvorlayout umgesetzt und angesehen. Seite 7 nutzt zusätzlich die vorhandene `katze` (statisch), Seite 9 `pyramiden`, `sphinx`, `kamel` (wandert nach rechts). Bekannte Schwächen: Seil des Schlittenzugs ist hinter den Ziehern nur teilweise sichtbar; Archäologin kniet in einer etwas eckigen Pose.
