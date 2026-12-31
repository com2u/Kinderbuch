# 06 · koerper – „Eine Reise durch den Körper“

Lerngeschichte für 4–8 Jahre (Textstufen 4–5 und 6–8), 9 Seiten, A4 quer. Vorlayout-ID `koerper`.

## Lernziele
- Das Kind lernt die wichtigsten Teile des Körpers kennen und weiß, **was sie tun**: Zähne und Zunge, Magen und Darm, Herz und Blut, Lunge, Gehirn und Nerven, Knochen und Muskeln, Haut und Sinne.
- Es versteht einfache Zusammenhänge: Essen wird zerkleinert, zerlegt und als Nährstoffe ins Blut gebracht; das Herz pumpt Blut, das Sauerstoff trägt; die Lunge tauscht Sauerstoff gegen Kohlendioxid; das Gehirn steuert alles über Nerven; Muskeln ziehen an Knochen.
- Es erfährt, was dem Körper guttut: Zähne putzen, Obst, Bewegung, Schlaf.

## Rahmenhandlung
Das Kind (`kind`, Avatar) darf mit einer winzigen Forschungs-Kapsel durch den Körper eines großen, freundlichen Kindes reisen (das Kind wird mit einem Funkeln klein wie ein Reiskorn). Die Kapsel (rundes Fahrzeug mit Bullauge, in dem das Kind sitzt, Antriebsschraube hinten, Scheinwerfer vorn) **fährt immer nach rechts**. Alles ist stilisiert, hell und freundlich: keine Wunden, kein Blut außerhalb der Blutbahn, nichts Ekliges – das Innere ist rosa, warm und bunt wie ein Spielplatz.

**Refrain:** „Klein wie ein Reiskorn, auf großer Fahrt – der Körper ist ein Wunderwerk.“

## Besetzung und Personalisierung
- `kind` (Pflicht): sitzt in der Kapsel (das Bullauge zeigt es mit Haar, Haut, Brille, Kleidung des Avatars); in Seite 1 und 9 steht es außerhalb.
- Das große Kind `grosses_kind` ist eine feste, freundliche Figur (kein Avatar, kein Name).
- Text: nur `{kind.name}`, `{kind.er_sie}`, `{kind.ihm_ihr}` usw.

## Seiten

**Richtungsregel:** Die Kapsel fährt auf jeder Seite von links nach rechts (`start.x < end.x`, nie `flip`). Blutzellen und Nährstoffe strömen mit der Kapsel nach rechts. Sauerstoff wandert in die Lungenbläschen (nach rechts unten), Kohlendioxid verlässt sie (nach links oben) – so steht es im Text. Der Blitz im Gehirn läuft entlang der Nervenbahn nach rechts.

### Seite 1 – Winzige Kapsel (`k1`, Hintergrund `bg_zimmer`)
Das große Kind (`grosses_kind`, rechts, winkt) steht im Zimmer. Links steht die leere Kapsel. Das Kind schrumpft mit Funkeln und steigt ein.
- Animation: `kind` s .40 → .12 und wandert von links nach rechts zur Kapsel (Ende: unsichtbar); die Kapsel mit Kind im Bullauge blendet ein; Sterne funkeln.
- Kernaussage: Der Körper ist ein Wunderwerk. Unser Körper besteht aus vielen Teilen, die zusammenarbeiten, und fast alles darin ist winzig klein.
- Text 4–5: „{kind.name} wird klein wie ein Reiskorn und steigt in die Kapsel. Gleich fährt die Reise durch den Körper los!“

### Seite 2 – Zähne und Mund (`k2`, `bg_mund`)
Die Kapsel gleitet über die Zunge zwischen Zahnreihen. Rechts ein großes Zahn-Schnittbild (`zahn` mit Schnitt: Zahnschmelz, Zahnbein, Nerv, Wurzel).
- Kernaussage: Mit den Zähnen beißen und kauen wir. Kinder haben zuerst 20 Milchzähne, Erwachsene 32 bleibende Zähne. Zahnschmelz ist das Härteste im Körper, braucht aber Pflege. Die Zunge schmeckt süß, sauer, salzig und bitter.
- Animation: Kapsel fährt über die Zunge von x −40 nach x 105; leichtes Funkeln an den Zähnen.

### Seite 3 – Magen und Darm (`k3`, `bg_verdauung`)
Die Kapsel rutscht durch die Speiseröhre (links), kommt im Magen an (Magensäure-Bläschen) und fährt durch den Darm, in dem Nährstoffe als bunte Punkte durch die Zotten ins Blut (kleine rote Äderchen) gehen. Kleine Bilder `magen`, `darm` unten rechts.
- Kernaussage: Der Magen ist ein kräftiger Muskelsack, er knetet das Essen und weicht es mit Magensäure auf. Im Darm gehen die Nährstoffe ins Blut.
- Animation: Kapsel links → rechts; Nährstoffpunkte steigen nach oben zu den Äderchen.

### Seite 4 – Das Herz pumpt (`k4`, `bg_herz`)
Die Kapsel schwimmt mit roten Blutzellen durch eine Herzkammer und die offene Herzklappe. Rechts unten das Herz von außen (`herz_organ`, pulsiert leicht).
- Kernaussage: Das Herz ist ein Muskel, etwa so groß wie die Faust. Es pumpt Blut durch den ganzen Körper. Rote Blutkörperchen tragen den Sauerstoff.
- Animation: Kapsel, rote Blutzellen und eine weiße Blutzelle strömen nach rechts; Herz pulsiert (SMIL, ca. 0,9 s).

### Seite 5 – Die Lunge atmet (`k5`, `bg_lunge`)
Kapsel in einem Bronchienast, am Ende Lungenbläschen wie Weintrauben. Sauerstoff (blau) geht hinein, Kohlendioxid (grau) hinaus. Lunge von außen (`lunge`, atmet) als Bild.
- Kernaussage: Wir atmen Sauerstoff ein und Kohlendioxid aus. Die Lunge hat zwei Flügel; die Bronchien verzweigen sich wie ein umgedrehter Baum.
- Animation: Kapsel nach rechts; Sauerstoff nach rechts unten (zum Bläschen), Kohlendioxid nach links oben.

### Seite 6 – Das Gehirn (`k6`, `bg_gehirn`)
Nervenzellen mit Verästelungen, helle Funken. Die Kapsel fährt zwischen ihnen; ein Blitz läuft die Nervenbahn entlang. `gehirn` als Bild.
- Kernaussage: Das Gehirn ist die Schaltzentrale. Nerven leiten Signale wie Kabel, sehr schnell. Es steuert Denken, Fühlen, Bewegen, Atmen.
- Animation: Kapsel und Nervenblitze nach rechts.

### Seite 7 – Knochen und Muskeln (`k7`, `bg_muskel`)
Kapsel im Arm: Muskelfasern, darunter ein Knochen, Sehne am Gelenk. Links das Skelett (`skelett`), rechts der Arm (`muskel_arm`): erst gestreckt, dann gebeugt (Überblendung).
- Kernaussage: Erwachsene haben 206 Knochen (Kinder mehr, einige wachsen später zusammen); sie stützen und schützen. Muskeln ziehen an den Knochen und bewegen sie an den Gelenken.
- Animation: Arm gestreckt → gebeugt, Kapsel links → rechts.

### Seite 8 – Haut und Sinne (`k8`, `bg_sinne`)
Fünf Sinneszeichen auf bunten Scheiben: Auge, Ohr, Nase, Zunge, Hand (Haut). Die Kapsel schwebt am Rand heran. Ohne Schrift.
- Kernaussage: Mit fünf Sinnen nehmen wir die Welt wahr: sehen, hören, riechen, schmecken, fühlen. Die Haut ist das größte Organ, sie schützt und fühlt.
- Animation: Kapsel fährt nach rechts, die Sinnesscheiben leuchten nacheinander auf (Deckkraft).

### Seite 9 – Aussteigen und gesund bleiben (`k9`, `bg_park`)
Kind steigt aus der Kapsel, wird wieder groß. Das große Kind spielt Ball, Apfel, Zahnbürste, Röntgenbild des Körpers (`koerper_organe`) fasst alles zusammen.
- Kernaussage: Der Körper bleibt gesund mit Bewegung, Schlaf, Obst und Gemüse, Zähneputzen.
- Animation: `kind` s .12 → .40 (wächst) und geht nach rechts; Kapsel mit Kind blendet aus.

## Grafikliste (neu; Besitzer: koerper)
| Symbol | Merkmale |
|---|---|
| `kapsel` | Rundes Fahrzeug (blaugrün, gelber Streifen), Bullauge mit dem Avatar (aus `P`), Antriebsschraube und Düse hinten (links), Scheinwerfer und Lichtkegel vorn (rechts), Flossen, Antenne; `p.leer`, `p.licht`, `p.expr` |
| `grosses_kind` | Freundliche feste Figur (Person-Baukasten) |
| `zahn` | Schnittbild: Schmelz, Zahnbein, Zahnmark, Wurzeln, Zahnfleisch; `p.typ` (`backen`/`schneide`), `p.karies`, `p.milch`, `p.aussen`, `p.rahmen` |
| `zahnbuerste` | Bürste mit Zahnpasta |
| `magen`, `darm` | Organe von außen (J-förmiger Magen mit Muskelstreifen; Dünndarm-Windungen im Dickdarm-Bogen) |
| `naehrstoff` | kleiner bunter Punkt (`p.f`) |
| `herz_organ` | Herz mit Aorta, Venen, Kranzgefäßen; pulsiert (SMIL, `p.still` schaltet ab), `p.rahmen` |
| `blutzelle` | `p.typ`: rot (Scheibe mit Delle), `weiss` (Kern), `plaettchen` |
| `lunge` | zwei Flügel (links schmaler), Luftröhre, Bronchien; atmet (SMIL), `p.rahmen`, `p.still` |
| `luftteilchen` | Sauerstoff blau (2 Kugeln) / `p.art:'kohlendioxid'` grau (3 Kugeln) |
| `gehirn`, `nervenzelle`, `nerven_blitz` | Großhirn mit Windungen, Kleinhirn, Stamm; Neuron mit Fortsätzen; gelber Funke |
| `knochen`, `muskel_arm` | Röhrenknochen (`p.schnitt`); Arm mit Knochen, Bizeps (`p.gebeugt`, `p.rahmen`) |
| `auge_gross`, `ohr_gross`, `nase_gross`, `zunge_gross`, `hand_gross` | Sinneszeichen |
| `koerper_organe` | Kinderumriss mit Organen an der richtigen Stelle |
| `funkeln` | bunte Funkelsterne |
| Hintergründe | `bg_mund`, `bg_verdauung`, `bg_herz`, `bg_lunge`, `bg_gehirn`, `bg_muskel`, `bg_sinne` |

Wiederverwendet: `kind`, `bg_zimmer`, `bg_park`, `skelett`, `apfel`, `ball`, `picknickdecke`.

Änderungen gegenüber dem ersten Entwurf: Magen und Darm teilen sich einen Hintergrund (`bg_verdauung`); statt `zahnreihe` sind die Zahnreihen in `bg_mund` gezeichnet; Seite 8 zeigt oben die fünf Sinne, unten die Haut im Schnitt (`bg_sinne`), in der die Kapsel fährt; Seite 1 zeigt zusätzlich `koerper_organe` als Plan.

## Sachprüfung (erledigt)
- 20 Milchzähne, 32 bleibende (mit Weisheitszähnen) ✓; Zahnschmelz härtestes Material im Körper ✓.
- Herz etwa faustgroß ✓; rote Blutkörperchen transportieren Sauerstoff ✓; weiße helfen bei der Abwehr.
- Lunge: zwei Flügel, links etwas kleiner (Platz fürs Herz) ✓; Atemluft: Sauerstoff rein, Kohlendioxid raus ✓.
- 206 Knochen bei Erwachsenen ✓, Kinder haben mehr (verwachsen später) ✓; mehr als 600 Muskeln ✓.
- Fünf Sinne ✓; Haut als größtes Organ ✓.
- Schlaf: Schulkinder etwa 9 bis 11 Stunden ✓.
- Zahlen sonst bewusst weich („viele Milliarden“, „etwa“).
