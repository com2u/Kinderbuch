# 07 · bienen – Das Geheimnis der Bienen

Lerngeschichte, 9 Seiten, A4 quer, Textstufen 4–5 und 6–8, Entdecker:in ist das Kind (`kind`). Regeln: `00_Uebersicht.md`.

## Lernziele
Nach der Geschichte weiß das Kind:
1. Die Honigbiene ist ein Insekt (3 Körperteile, 6 Beine, 2 Fühler, 4 Flügel).
2. Ein Bienenvolk lebt im Stock: eine Königin, viele Arbeiterinnen, im Sommer wenige Drohnen. Die Königin legt die Eier (Ei → Larve → Puppe → Biene).
3. Arbeiterinnen sind Weibchen; sie wechseln ihre Aufgaben (putzen, füttern, bauen, bewachen, sammeln).
4. Bienen sammeln Nektar (Saugrüssel, Honigblase) und Pollen (Pollenhöschen).
5. Beim Blütenbesuch bestäuben sie; daraus werden Früchte (Apfel).
6. Der Schwänzeltanz verrät Richtung (Winkel zur Sonne) und Entfernung (Länge des Tanzlaufs).
7. Aus Nektar wird Honig (Fächeln, Wasser verdunstet, Wachsdeckel).
8. Imker pflegen die Bienen (Schleier, Smoker, Schleuder) und lassen genug Honig übrig.
9. Im Winter sitzen die Bienen in der Wintertraube und wärmen die Königin; Drohnen gibt es dann nicht mehr; im Frühling geht es wieder los.

## Rahmenhandlung
Ein Sommermorgen: {kind.name} entdeckt am Wiesenrand einen Bienenstock und folgt dem Summen. Durch das Glasfenster eines Beobachtungsstocks („Schaukasten“) schaut {kind.er_sie} ins Volk (Seiten 2, 3, 6, 7, Innenansichten), folgt einer Sammelbiene zur Blüte, sieht den Apfel wachsen, trifft den Imker (bekommt einen Hut mit Schleier) und besucht den Stock im Winter. Er/Sie-Form, Präsens.

**Refrain** (in den Texten sparsam, Metadatum): „Summ, summ – gemeinsam schaffen wir’s!“

## Gemeinsame Grafikregeln für diese Geschichte
- Fliegende Bienen (Seitenansicht `biene`): Kopf vorn rechts; Bewegung nach rechts ohne `flip`, nach links mit `flip:true`. Steigen/Sinken über `r` (nach rechts steigend `r:-18`, nach links steigend mit flip `r:+18`; nach rechts sinkend `r:+18`, nach links sinkend mit flip `r:-18`).
- Bienen auf der Wabe (Draufsicht `biene_oben`, `koenigin_biene`, `drohne`; Ursprung = Körpermitte; Kopf zeigt nach +x). Die Blickrichtung wird nur über `r` gesetzt (= Winkel der Laufrichtung, `atan2(dy,dx)`), nie über `flip`. Laufen sie von start nach end, ist `r` die Richtung start→end. Zuschauerinnen drehen sich zur Tänzerin.
- Innenansichten teilen `bg_stock_innen` (Parameter `m`: `brut`, `honig`, `tanz`), Kind steht außen auf der Fensterbank (Holzleiste unten).
- Kind-Hut: Der Imkerhut (`imkerhut`) liegt als eigenes Objekt über dem Kopf des Kindes (Ursprung = Kopfmitte); Kopfmitte des Kindes: y = Fußpunkt − 141,7·s.
- Keine Schrift. Pfeile, Sonne, Winkelbogen sind Bildzeichen.

## Seiten

### Seite 1 · `b1` Ein Sommermorgen am Bienenstock
- **Hintergrund:** `bg_sommerwiese` (Sommer, Hügel, Blumen).
- **Objekte:** `bienenstock` rechts (x≈236, s≈1.1, unbewegt); `biene` groß (s≈2.2) in der Mitte schwebend (start y 112 → end y 104, nur leichtes Schweben; Kopf rechts, ohne flip), fliegt nicht weiter; zwei kleine Bienen fliegen aus dem Flugloch nach rechts (ohne flip, `r:-14`) und zwei kommen von rechts zurück nach links (flip, Anflug von rechts oben zum Flugloch, `r:+14`, sinkend → mit flip `r:-14`; Details beim Bild); `blume`/`bi_margerite` im Vordergrund; `kind` links (x≈52, s .4, `arms:'wave'`, `expr:'wow'`) mit `lupe` in der erhobenen Hand.
- **Kernaussage:** Die Honigbiene ist ein Insekt: drei Körperteile, sechs Beine, zwei Fühler, vier Flügel.
- **Text 4–5:** Summ, summ! Am Rand der Wiese steht ein Bienenstock. Die Bienen fliegen aus. {kind.name} schaut ganz genau hin: Die Biene hat sechs Beine und vier Flügel.
- **Text 6–8:** Es ist Sommer, die Sonne scheint, und am Rand der Wiese steht ein Bienenstock. Es summt und brummt! Die ersten Bienen fliegen aus. {kind.name} nimmt die Lupe und schaut eine Biene ganz genau an: Sie hat einen Kopf, eine Brust und einen Hinterleib, sechs Beine und vier durchsichtige Flügel.

### Seite 2 · `b2` Im Stock: die Königin
- **Hintergrund:** `bg_stock_innen` `m:'brut'` (Brutwabe: Mitte verdeckelt, Rand Pollen und Honig).
- **Objekte:** `koenigin_biene` (s 2.0) läuft langsam nach rechts (start x 110 → end x 150, `r:0`); vier `biene_oben` im Hofstaat drehen sich zu ihr (Köpfe zeigen zu ihr); zwei offene Brutzellen mit Ei/Larve sind Teil der Wabe (`bg_stock_innen`); `kind` auf der Fensterbank links mit `lupe`.
- **Kernaussage:** In jedem Bienenvolk lebt nur eine Königin. Sie legt alle Eier; aus dem Ei wird Larve, Puppe, Biene.
- **Text 4–5:** Im Stock ist es warm und dunkel. Hier wohnt ein ganzes Bienenvolk. In der Mitte läuft die Königin. Sie legt kleine Eier in die Waben.
- **Text 6–8:** Durch ein Glasfenster schaut {kind.name} in den Stock. Hier leben Zehntausende Bienen wie eine riesige Familie. In der Mitte läuft die Königin; ihr Hinterleib ist länger als bei den anderen. Ihre Bienen putzen und füttern sie. In jede Zelle der Wabe legt sie ein winziges Ei, an einem Tag sogar mehr als tausend.

### Seite 3 · `b3` Die Arbeiterinnen
- **Hintergrund:** `bg_stock_innen` `m:'brut'`.
- **Objekte:** `biene_oben` putzt eine Zelle (Kopf in der Zelle), eine füttert eine Larve, zwei hängen als Baukette und formen Wachs; eine Sammlerin mit `biene_oben` läuft zum Ausgang (nach rechts); `drohne` (dick, große Augen) sitzt am Rand und tut nichts; `kind` am Fenster.
- **Kernaussage:** Arbeiterinnen sind Weibchen; sie putzen, füttern, bauen, bewachen und sammeln – mit dem Alter wechseln die Aufgaben.
- **Text 4–5:** Fast alle Bienen sind Arbeiterinnen. Sie putzen, füttern die Kleinen und bauen die Waben aus Wachs. Alle helfen mit!
- **Text 6–8:** Fast alle Bienen im Stock sind Arbeiterinnen. Junge Bienen putzen die Zellen und füttern die Larven. Dann bauen sie neue Waben aus Wachs und bewachen den Eingang. Erst die älteren Bienen fliegen hinaus und sammeln. Die wenigen dicken Drohnen sind Männchen; im Sommer arbeiten sie nicht mit.

### Seite 4 · `b4` Nektar sammeln
- **Hintergrund:** `bg_sommerwiese`.
- **Objekte:** Große `bi_margerite` (s 2.2, x 190) und `blume`n; eine `biene` fliegt von links (start x 30, y 100 → end x 150, y 134, nach rechts, absinkend `r:+14`, ohne flip) und eine zweite sitzt auf der Margerite (Pose `sitzt`, Saugrüssel in der Blüte, Pollenhöschen). Eine dritte fliegt nach links mit flip zurück. `kind` mit Lupe links.
- **Kernaussage:** Nektar ist der süße Saft der Blüten, Pollen der gelbe Blütenstaub. Beides ist Nahrung für das Volk.
- **Text 4–5:** Jetzt fliegt eine Sammelbiene los! Sie landet auf einer Blüte und saugt süßen Nektar. An ihren Beinen klebt gelber Blütenstaub.
- **Text 6–8:** Eine Sammelbiene fliegt von Blume zu Blume. Mit ihrem langen Saugrüssel trinkt sie den süßen Nektar und trägt ihn in der Honigblase. Dabei bleibt gelber Blütenstaub, der Pollen, an ihrem Pelz hängen. Sie bürstet ihn ab und packt ihn in die Pollenhöschen an den Hinterbeinen.

### Seite 5 · `b5` Bestäubung: aus Blüte wird Apfel
- **Hintergrund:** `bg_sommerwiese` (Obstwiese).
- **Objekte:** `bluetenbaum` (`frucht:0`, o 1→0) und `bluetenbaum` (`frucht:1`, o 0→1) übereinander (Überblendung Blüte → Apfel); große `apfelbluete` (s 2.6) im Vordergrund links mit Pollen; zwei `biene` fliegen von links nach rechts zum Baum (ohne flip), `r:-8`; am Ende liegen zwei `apfel` bei dem Kind (o 0→1). `kind` rechts vom Baum mit „wow“.
- **Kernaussage:** Bienen bestäuben Blüten; nur aus bestäubten Blüten werden Früchte.
- **Text 4–5:** Die Biene fliegt von Blüte zu Blüte. Dabei trägt sie Blütenstaub weiter. So wird aus der Blüte später ein Apfel!
- **Text 6–8:** Auf dem Apfelbaum blühen viele weiße Blüten. Die Biene krabbelt hinein, und Pollen bleibt an ihrem Pelz kleben. Bei der nächsten Blüte streift sie ihn wieder ab. Das nennt man Bestäuben. Erst aus einer bestäubten Blüte wächst ein Apfel. Im Herbst hängt der Baum voller Früchte.

### Seite 6 · `b6` Der Schwänzeltanz
- **Hintergrund:** `bg_stock_innen` `m:'tanz'`.
- **Objekte:** `schwaenzeltanz` (große Acht auf der Wabe, Pfeil entlang des Schwänzellaufs ca. 40° rechts der Senkrechten; Tänzerin bewegt sich animiert die Acht entlang, Kopf immer in Laufrichtung); vier `biene_oben` als Zuschauerinnen, Köpfe zur Tänzerin; `flugkarte` rechts (rundes Fenster: Stock, Sonne oben, Blumenwiese im selben Winkel, Pfeil); `kind` am Fenster.
- **Kernaussage:** Der Winkel des Tanzlaufs zur Senkrechten zeigt den Winkel zur Sonne, die Länge des Laufs die Entfernung.
- **Text 4–5:** Die Sammlerin hat eine tolle Wiese gefunden! Im Stock tanzt sie. Ihr Tanz zeigt den anderen den Weg zu den Blumen.
- **Text 6–8:** Zurück im Stock tanzt die Sammlerin auf der Wabe: einen Kreis, dann geradeaus, dabei wackelt sie mit dem Hinterleib. Das ist der Schwänzeltanz. Die anderen Bienen laufen hinterher und spüren, wohin sie tanzt. Der Winkel verrät die Richtung zur Sonne, die Länge des Wackellaufs die Entfernung.

### Seite 7 · `b7` Honig machen
- **Hintergrund:** `bg_stock_innen` `m:'honig'`.
- **Objekte:** zwei `biene_oben` Kopf an Kopf (Nektar weitergeben: eine `r:0`, eine `r:180`); drei fächelnde `biene_oben` (`flatter:1`, Flügel schwirren; sie sitzen mit dem Hinterleib zum Eingang); `wabe` (Honig, teils verdeckelt, groß, s 1.3) als Nahaufnahme rechts; `kind` am Fenster, `honigglas` auf der Fensterbank.
- **Kernaussage:** Aus Nektar wird Honig: Wasser verdunstet, die Zelle wird mit Wachs verschlossen; Honig ist der Wintervorrat.
- **Text 4–5:** Im Stock gibt jede Biene den Nektar weiter. Mit den Flügeln fächeln sie warme Luft darüber. So wird der Nektar zu dickem, süßem Honig.
- **Text 6–8:** Die Sammlerin gibt den Nektar an Stockbienen weiter. Sie tragen ihn im Mund hin und her und verteilen ihn in die Zellen. Viele Bienen fächeln mit den Flügeln warme Luft darüber, bis das Wasser verdunstet. Der Nektar wird dick und süß. Zum Schluss verschließen die Bienen die Zelle mit einem Deckel aus Wachs.

### Seite 8 · `b8` Der Imker
- **Hintergrund:** `bg_sommerwiese`.
- **Objekte:** `bienenstock` links (x≈66); `imker` (hält eine `wabe`, schaut nach links zum Stock: `flip:true`, steht bei x≈150); `smoker` auf einer Kiste neben dem Stock mit aufsteigendem `rauch` (zwei `rauch`-Wolken steigen auf, o 1→0, y sinkt = nach oben); `honigschleuder` rechts (x≈262) mit `honigglas` davor; `kind` mit `imkerhut` (x≈212, flip:true, schaut zum Imker). Wenige `biene` umkreisen den Stock (nach rechts/links mit passender Flip-Zuordnung).
- **Kernaussage:** Imker pflegen die Bienenvölker, ernten nur einen Teil des Honigs und lassen genug zurück.
- **Text 4–5:** Der Imker kümmert sich um die Bienen. Er trägt einen Hut mit Schleier. Der Rauch macht die Bienen ruhig. {kind.name} darf mit Schleier zuschauen!
- **Text 6–8:** Zu Besuch kommt der Imker. Er trägt einen Hut mit Schleier und bläst ein bisschen Rauch aus dem Smoker in den Stock. Der Rauch macht die Bienen ruhig. Dann nimmt er eine volle Honigwabe heraus. In der Schleuder dreht sich die Wabe so schnell, dass der Honig herausspritzt und in Gläser läuft. Die Waben bleiben ganz, die Bienen können sie wieder füllen.

### Seite 9 · `b9` Der Winter im Stock
- **Hintergrund:** `bg_sommerwiese` mit `winter:1` (Schnee), `schnee` fällt.
- **Objekte:** `bienenstock` mit Schnee (`schnee:1`) links; `wintertraube` (rundes Schnittbild, r≈50, Zittern animiert) rechts oben; `kind` in der Mitte unten, `arms:'wave'`, schaut nach rechts.
- **Kernaussage:** Bienen halten keinen Winterschlaf; sie wärmen sich in der Wintertraube und leben vom Honig.
- **Text 4–5:** Es schneit! Draußen gibt es keine Blumen. Die Bienen bleiben im Stock und sitzen ganz eng. In der Mitte ist die Königin. Im Frühling fliegen alle wieder aus.
- **Text 6–8:** Im Winter ist die Wiese weiß und es gibt keinen Nektar. Die Bienen bleiben im Stock und sitzen in einer dichten Kugel, der Wintertraube, um ihre Königin. Sie zittern mit den Flugmuskeln und machen sich so warm. Die Bienen außen und innen wechseln sich ab. Vom Honig bekommen sie Kraft. Drohnen gibt es im Winter nicht mehr. Wenn die ersten Blumen blühen, fliegen die Bienen wieder aus.

## Grafikliste (neue Symbole)

Alle: Stil „Klare Linien“, Blick/Kopf nach rechts, keine Schrift.

| Symbol | Besitzer | Merkmale (Vorbild) |
|---|---|---|
| `biene` | bienen | Seitenansicht: Kopf – Brust (pelzig, bräunlich-gelb) – Hinterleib (gelb mit drei dunklen Bändern), zwei Fühler mit Knick, große dunkle Facettenaugen, Saugrüssel, vier durchsichtige Flügel mit Adern (Vorder- + Hinterflügel), sechs Beine, die hinteren mit Pollenhöschen (`pollen:1`). Pose `flug` (Beine hängen) oder `sitzt` (Rüssel ausgestreckt, Flügel angelegt). Flügelschlag per SMIL (`still:1` schaltet ihn ab). |
| `biene_oben` | bienen (Präfix-frei, eigene Variante der Draufsicht) | Draufsicht, Kopf +x, Körpermitte = Ursprung; Flügel flach über dem Hinterleib, sechs Beine seitlich, Fühler nach vorn. `flatter:1` = Fächeln. |
| `koenigin_biene` | bienen | wie `biene_oben`, aber gestreckter, spitzer Hinterleib (reicht weit über die Flügel hinaus), kürzere Flügel, goldbraun, Markierungspunkt auf der Brust (`punkt`). |
| `drohne` | bienen | Draufsicht, dicker, plump, riesige Augen, die oben fast zusammenstoßen, Flügel länger als der Hinterleib, dunkel behaart. |
| `wabe` | bienen | Rähmchen mit Holzrahmen, sechseckige Zellen; `fuell`: `honig` (offen glänzend + verdeckelt), `brut`, `pollen`, `leer`, `mix`. |
| `bienenstock` | bienen | Beute: Ständer, Bodenbrett mit Flugloch und Anflugbrett, drei bunte Zargen, Blechdeckel mit Stein; `schnee:1`. |
| `bg_stock_innen` | bienen | Wabenwand mit Holzrahmen, Fensterbank, Glasglanz; `m`: `brut`, `honig`, `tanz`. |
| `apfelbluete` | bienen | Zweig mit drei weiß-rosa Blüten, Staubgefäße, Blätter; `pollen:1`. |
| `bluetenbaum` | bienen | Apfelbaum in Blüte (`frucht:0`) oder mit roten Äpfeln (`frucht:1`). |
| `honigglas` | bienen | Glas mit goldenem Honig, goldener Deckel mit Stoffhaube, Honiglöffel; kein Etikett. |
| `imker` | bienen | Erwachsener in weißem Schutzanzug, Strohhut mit Schleier, Handschuhe, Stiefel; `haelt`: `wabe`, `smoker`, leer. |
| `imkerhut` | bienen | Hut mit Schleier fürs Kind (Ursprung = Kopfmitte). |
| `smoker` | bienen | Blechdose mit Rauchrohr, Blasebalg, Griff. |
| `honigschleuder` | bienen | Edelstahltrommel auf Beinen, Deckel, Kurbel, Hahn; `kurbel:1` dreht (SMIL). |
| `schwaenzeltanz` | bienen | Acht-Bahn, Pfeil entlang des Laufs, wandernde Tänzerin (Kopf in Laufrichtung). |
| `flugkarte` | bienen | rundes Fenster: Wiesenkarte von oben, Stock, Sonne, Blumenfeld, Pfeil im selben Winkel. |
| `wintertraube` | bienen | rundes Schnittbild: Wabe im Hintergrund, Bienenkugel mit Königin in der Mitte. |
| `bi_margerite` | bienen | Margerite, flache Blüte schräg, weißer Strahlenkranz, gelbe Mitte. |
| `bg_sommerwiese` | bienen | Sommerwiese mit Hügeln, Wolken, Sonne; `winter:1` = Winterwiese. |

Wiederverwendet: `kind`, `lupe`, `blume`, `baum` (nicht verwendet, weil er rote Äpfel trägt), `apfel`, `rauch`, `schnee`, `sonne`, `wolke`.

## Sachprüfung
- Zehntausende Arbeiterinnen im Sommer: ja (etwa 30 000–50 000). „Mehr als tausend Eier am Tag“: ja (bis etwa 2000).
- Arbeiterinnen: Aufgabenwechsel nach Alter (putzen → füttern → bauen → bewachen → sammeln): Standardlehrbuch; „älteste Bienen sammeln“.
- Wachs wird von den Arbeiterinnen aus Drüsen am Hinterleib ausgeschwitzt; die Baukette ist so dargestellt.
- Drohnen sind Männchen, haben keinen Stachel, sammeln nicht, helfen nicht beim Brutpflegen; im Winter gibt es keine.
- Honigblase = Honigmagen; Nektar wird von Stockbienen übernommen, mit Enzymen versetzt, eingedickt (Wasser verdunstet) und verdeckelt.
- Schwänzeltanz: Winkel zur Senkrechten (oben) = Winkel zur Sonne; Länge/Dauer des Schwänzelns = Entfernung. Als Bild mit Pfeil/Sonne.
- Rauch: Der Imker beruhigt die Bienen; kein weiteres Detail (nicht ganz geklärt, weicher formuliert: „macht die Bienen ruhig“).
- Winter: Wintertraube, Heizen durch Zittern der Flugmuskeln, Wechsel innen/außen, Königin in der Mitte; keine Drohnen; kein Winterschlaf.
- Offen: Alle Zahlen sind „etwa“ bzw. „mehr als“ formuliert.

## Umsetzung (Stand 30.12.2026)
- Alle 9 Seiten und alle Symbole der Grafikliste sind gezeichnet und in der Arbeitskopie des Vorlayouts geprüft (Start- und Endbild je Seite).
- Abweichungen vom Entwurf: Lupe nur auf Seite 1; die Wabe auf Seite 7 steht als Nahaufnahme auf der Fensterbank; auf Seite 9 zeigt `wintertraube` ein rundes Schnittbild neben dem verschneiten Stock; Sonne im Hintergrund `bg_sommerwiese` steht rechts mittig (nicht hinter dem Wissenskasten).
- Animationen (SMIL, nur `animateTransform`): Flügelschlag (`biene`, `biene_oben` mit `flatter:1`), Tanzlauf (`schwaenzeltanz`: Kopf immer in Laufrichtung, geprüft), Zittern (`wintertraube`), Kurbel (`honigschleuder` mit `kurbel:1`).
- Richtungen geprüft: Flugbienen nach rechts ohne `flip`, nach links mit `flip:true`; Bienen auf der Wabe drehen sich nur über `r`.
