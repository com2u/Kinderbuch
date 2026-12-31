# Wimmelbild „Im Korallenriff“ (`wimmelriff`)

Ein tropisches Korallenriff von der Wasseroberfläche bis zum Sandboden. A4 quer (297 × 210 mm), 139 Objekte, 53 verschiedene Symbole (43 neu mit Präfix `ri_`, dazu der Hintergrund `bg_ri_riff`). Menschen kommen nicht vor; es gibt nur Tiere, Pflanzen und ein paar Dinge. Bilder enthalten keinen Text.
Dateien: `wimmelriff.bild.json` (Format wie `data/bilder/wimmelwelt.json`), `wimmelriff.js` (neue Symbole), `wimmelriff.meta.json` (Anzeigenamen).

## Bildaufbau (Zonen)
1. **Oberfläche (oben, y 0–45):** Wellenlinie, helles Band, zwei Boote von unten gesehen, Lichtstrahlen. Darunter ein Silberfisch-Schwarm und ein Barrakuda-Schwarm (schwimmt nach links).
2. **Offenes Wasser (y 45–140):** Mantarochen (Mitte), Walhai klein im Hintergrund, Riffhai (freundlich), Delphin mit Jungem, Quallen, Papageienfisch mit Putzerfischen, Kofferfisch, Drückerfisch, Kugelfisch, Schwarm kleiner blauer Fische, Doktorfische, Schmetterlingsfische, Kaiserfische.
3. **Riffwand links und rechts (y 140–185):** Röhren-, Hirn-, Geweih- und Fächerkorallen in drei Reihen hintereinander (hinten klein, vorn groß), orange Fahnenbarsche-Schwärmchen über den Korallen, Seeanemone mit Clownfischen.
4. **Höhlen und Felsbogen:** Felsblock mit Höhle und Muräne (links), großer Felsbogen (rechts) mit Seepferdchen darunter.
5. **Schiffswrack (Mitte unten)** mit Schatztruhe, Anker, Taucherhelm und Tonkrug mit Krake.
6. **Sandboden (y 185–210):** Seesterne, Seeigel, Krebs, Einsiedlerkrebs, Tritonshorn, Muscheln, Languste, Seegurke, Nacktschnecken, Flaschenpost.
7. **Seegraswiese (rechts unten)** mit Seetang, Seepferdchen, Seenadel, Perlmuschel mit Perle.

Tiefe: Objekte weiter oben im Bild (Boden hinten) sind kleiner, die Zeichenreihenfolge folgt `layer = 1 + y/300`. Alle Tiere schwimmen nach rechts gezeichnet; Gegenrichtung über `flip: true` (Barrakudas, Riffhai, Papageienfisch u. a. schwimmen nach links).

## Symbole
**Neu (43 + Hintergrund), viewBox aus bbox2:**

| Name | Anzeigename | viewBox |
|---|---|---|
| `ri_clownfisch` | Clownfisch | `-34 -23 58 44` |
| `ri_doktorfisch` | Paletten-Doktorfisch | `-32 -25 63 47` |
| `ri_kaiserfisch` | Kaiserfisch | `-33 -32 63 60` |
| `ri_schmetterlingsfisch` | Schmetterlingsfisch | `-25 -26 59 50` |
| `ri_kofferfisch` | Kofferfisch | `-29 -21 58 42` |
| `ri_kugelfisch` | Kugelfisch | `-28 -21 53 40` |
| `ri_papageifisch` | Papageienfisch | `-39 -25 74 48` |
| `ri_druecker` | Drückerfisch | `-33 -28 65 51` |
| `ri_putzerfisch` | Putzerfisch | `-27 -14 50 28` |
| `ri_barrakuda` | Barrakuda | `-52 -20 110 39` |
| `ri_muraene` | Muräne | `-53 -48 99 59` |
| `ri_riffhai` | Riffhai | `-66 -41 122 75` |
| `ri_manta` | Mantarochen | `-74 -45 126 91` |
| `ri_walhai` | Walhai | `-73 -44 138 74` |
| `ri_seepferdchen` | Seepferdchen | `-20 -29 50 58` |
| `ri_seenadel` | Seenadel | `-49 -14 103 29` |
| `ri_krebs` | Krebs | `-48 -55 95 66` |
| `ri_einsiedler` | Einsiedlerkrebs | `-38 -51 88 61` |
| `ri_garnele` | Putzergarnele | `-28 -33 79 43` |
| `ri_languste` | Languste | `-72 -53 135 69` |
| `ri_seeigel` | Seeigel | `-28 -36 57 43` |
| `ri_seegurke` | Seegurke | `-29 -23 63 31` |
| `ri_nacktschnecke` | Meeresnacktschnecke | `-24 -24 52 31` |
| `ri_perlmuschel` | Perlmuschel | `-25 -44 50 52` |
| `ri_tritonshorn` | Tritonshorn | `-44 -29 83 43` |
| `ri_anemone` | Seeanemone | `-25 -37 50 45` |
| `ri_hirnkoralle` | Hirnkoralle | `-33 -35 67 44` |
| `ri_geweihkoralle` | Geweihkoralle | `-41 -42 80 52` |
| `ri_faecherkoralle` | Fächerkoralle | `-36 -52 72 61` |
| `ri_roehrenkoralle` | Röhrenkoralle | `-28 -42 56 51` |
| `ri_seetang` | Seetang | `-24 -59 48 69` |
| `ri_schlangenstern` | Schlangenstern | `-23 -16 46 28` |
| `ri_silberfisch` | Kleiner Silberfisch | `-15 -9 26 17` |
| `ri_silberschwarm` | Silberfisch-Schwarm | `-45 -35 95 68` |
| `ri_anker` | Anker | `-44 -68 78 78` |
| `ri_flaschenpost` | Flaschenpost | `-28 -31 63 44` |
| `ri_taucherhelm` | Alter Taucherhelm | `-28 -48 57 57` |
| `ri_truhe` | Schatztruhe | `-34 -55 69 65` |
| `ri_felsbogen` | Felsbogen | `-65 -95 130 110` |
| `ri_tonkrug` | Tonkrug | `-31 -46 63 57` |
| `ri_bootsrumpf` | Boot von unten | `-61 -10 123 46` |
| `ri_wrack` | Schiffswrack | `-84 -122 164 144` |
| `ri_kammmuschel` | Kammmuschel | `-25 -33 50 41` |
| `bg_ri_riff` | Hintergrund: Korallenriff | `0 0 297 210` |

Parameter: `ri_kugelfisch` (`auf:1` = aufgeblasen), `ri_seepferdchen` (`papa:1` = Papa mit Bauchbeutel, `f` Farbe), `ri_perlmuschel` (`zu:1` = geschlossen), `ri_anemone`/`ri_geweihkoralle`/`ri_faecherkoralle`/`ri_roehrenkoralle`/`ri_seeigel`/`ri_schlangenstern`/`ri_kammmuschel` (`f` Farbe), `ri_nacktschnecke` (`f`, `k`), `ri_krebs` (`f`), `ri_einsiedler` (`schale`, `streif`), `ri_clownfisch` (`f`).
**Vorhanden und wiederverwendet:** `fisch` (kleine Schwärmchen), `qualle`, `krake`, `schildkroete`, `delphin`, `seestern`, `koralle`, `seegras`, `blasen`, `felsen`.

## Mini-Geschichten (Zu erzählen)
1. **Putzerfisch bei der Arbeit:** Drei kleine Putzerfische säubern den großen Papageienfisch an Kopf und Bauch; er hält still und lässt sich putzen.
2. **Putzer beim Mantarochen:** Zwei Putzerfische folgen dem Mantarochen zur „Putzstation“.
3. **Der Einsiedlerkrebs zieht um:** Sein Haus ist zu klein geworden; er schaut zum großen, leeren Tritonshorn daneben.
4. **Der Clownfisch versteckt sich:** Der Kaiserfisch schwimmt auf die Anemone zu, ein Clownfisch ist zwischen den Fangarmen verschwunden, der zweite guckt vorsichtig heraus.
5. **Seepferdchen-Papa:** Der Papa mit dem runden Bauchbeutel schwimmt neben der Mama unter dem Felsbogen; bei Seepferdchen trägt der Papa die Babys.
6. **Die Krake versteckt sich im Tonkrug:** Nur Kopf und Augen gucken über den Rand, die Arme halten sich am Krug fest.
7. **Die Schildkröte schwimmt zur Seegraswiese:** Sie zieht von links über den Boden auf das Seegras zu, wo sie fressen will.
8. **Der Kugelfisch bläht sich auf:** Die Muräne reißt das Maul auf; der Kugelfisch schaut sie mit großen Augen an und ist zur Stachelkugel geworden. Ein zweiter, normaler Kugelfisch schwimmt ruhig weiter oben.
9. **Der Krebs und die Muschel:** Der Krebs streckt die Schere nach der kleinen Kammmuschel aus.
10. **Putzergarnele am Felsen:** Die Garnele wartet auf Kundschaft, ein Putzerfisch kommt vorbei.
11. **Delphin und sein Kind:** Das kleine Delphinkind schwimmt hinter der Mama her.
12. **Der Schatz des Wracks:** Die Truhe steht offen vor dem Wrack, Münzen sind herausgerollt; Anker und Taucherhelm liegen daneben. Wer hat das Schiff versenkt?
13. **Die Flaschenpost:** Eine Flasche mit Papierrolle ist im Sand gelandet. Wer hat sie geschrieben?
14. **Die Nacktschnecke und die Seegurke:** Die bunte Schnecke kriecht an der braunen Seegurke vorbei.
15. **Schwärme:** Silberfische schwimmen nach rechts, die Barrakudas nach links; im Schwarm sind kleine Fische sicherer.
16. **Die Muräne im Felsloch:** Nur Kopf und Vorderkörper schauen heraus; den Rest versteckt die Höhle.

## Das kann man hier lernen
- **Clownfisch:** wohnt zwischen den Fangarmen der Seeanemone, die Anemone brennt für andere Fische, ihn schützt sie.
- **Putzerfisch:** frisst Hautschmarotzer von größeren Fischen, die dafür stillhalten.
- **Seepferdchen:** Der Papa trägt die Eier in einer Bauchtasche und bringt die Jungen zur Welt.
- **Kugelfisch:** Wenn er sich bedroht fühlt, schluckt er Wasser und bläht sich auf.
- **Einsiedlerkrebs:** hat keinen eigenen Panzer am Hinterleib und zieht in leere Schneckenhäuser; wird er größer, sucht er ein neues.
- **Krake (Oktopus):** kann sich in engen Verstecken verbergen und hat acht Arme.
- **Walhai:** der größte Fisch der Welt, frisst winziges Plankton und ist harmlos.
- **Mantarochen:** gleitet mit großen „Flügeln“ durch das Wasser und frisst Plankton.
- **Muräne:** lebt in Felsspalten und öffnet das Maul, um zu atmen.
- **Papageienfisch:** knabbert mit seinem schnabelförmigen Maul Algen von den Korallen.
- **Korallen:** Sie bestehen aus winzigen Tieren (Polypen) und bauen das Riff; Hirn-, Geweih-, Fächer- und Röhrenkorallen sehen sehr verschieden aus.
- **Seegurke:** liegt am Boden und frisst Teilchen aus dem Sand.
- **Seeigel:** hat bewegliche Stacheln zum Schutz.
- **Seegras und Seetang:** Meerespflanzen bieten Verstecke und Futter, zum Beispiel für Schildkröten.
- **Perlmuschel:** Eine Perle entsteht, wenn ein Fremdkörper in der Muschel mit Perlmutt überzogen wird.
- **Schwarm:** Viele Fische zusammen sind für Räuber schwerer zu fangen.
- **Lichtstrahlen:** Nahe der Oberfläche ist das Wasser hell; je tiefer, desto dunkler und blauer.
- **Wrack:** Gesunkene Schiffe werden von Algen, Muscheln und Fischen als Lebensraum genutzt.

## Offene Mängel / Hinweise
- Das Boot von unten (`ri_bootsrumpf`) ist bewusst einfach gehalten; nur Wellenlinie und Rumpf als Hinweis auf die Oberfläche.
- Kein Hummer und kein Mondfisch (Mondfisch nur bei Bedarf, Hummer lebt eher in kälteren Meeren; die Languste ist als tropische Variante enthalten).
- Der Clownfisch hinter der Anemone ist absichtlich teilweise verdeckt (Versteck-Geschichte), das zweite Tier ist gut sichtbar.
- Bei einigen Kleinteilen (Schlangenstern, Flaschenpost, Kammmuscheln) ist die Linienstärke bei A4-Druck sehr fein.
- Die Seegraswiese ist nur im rechten unteren Viertel; links bildet der Riffboden den Gegenpol.
- Kein Schriftzug, keine Personen; Animationen gibt es nicht.
