# Ideensammlung & Entscheidungen (fortlaufend)

> Hier landet **jede Idee** aus den Gesprächen, mit Status. Sie dient als Grundlage für die spätere **Entwicklungsbeschreibung**.
> Status: ✅ entschieden · 💡 Idee/Vorschlag · ⏳ offen · 🕓 später (Phase)
> Stand 26.12.2026

## 1. Produkt & Marke
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | Name **RainbowPopcornFactory**, Domain RainbowPopcornFactory.com | 01_Konzept |
| 💡 | Produktnamen: RainbowPopcorn Buch · Film · Poster · Malbuch; Kürzel „RPF“ im Code | |
| 🕓 | Logo als Bildzeichen (z. B. Popcorntüte mit Regenbogen-Popcorn), sprachfrei | später |
| ✅ | Kein festes Maskottchen; Begleiter höchstens pro Geschichte | 03_Fragen A6 |

## 2. Geschichten
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | Geschichten werden gemeinsam als **Settings** vorbereitet: Story, Basistext, Grafiken pro Seite | 03_Fragen A3 |
| ✅ | Aufbau: **Setting** (Welt) + **Besetzung** (Rollen) + **Seitenplan**; optionale Seiten je Besetzung | Gespräch |
| ✅ | Besetzungen: Solo, Geschwister, Freunde, Kind + Mama/Papa, Familie, Großeltern, Haustier | 03_Fragen B9 |
| ✅ | **Text-Platzhalter** (Name, Spitzname, Alter, Geburtstag, Wohnort, Reiseziel, Kita …) und **Bild-Platzhalter** (Variante tauschen) | specs/04_seitenformat.md §5 |
| ✅ | Mehrzahl über Textvarianten bzw. `{rolle?mehrzahl\|einzahl}` statt automatischer Beugung | specs/04_seitenformat.md §5.1 |
| ✅ | **Wissensboxen** („Wusstest du?“) für 6–8 Jahre | 26.12. |
| ✅ | **Erzählform pro Geschichte** festlegen; Richtwerte nach Alter, Du-Form nur für Traumreisen, Gute-Nacht- und Mutmach-Geschichten | specs/04_seitenformat.md §6 |
| ✅ | Refrain pro Geschichte, Lautmalerei; keine Reime als Standard | Gespräch |
| ✅ | Länge 8–12 Seiten als Richtwert | Gespräch |
| ✅ | Erste Geschichten: **Der große Geburtstagsmorgen** (8 Seiten), **Reise durch Deutschland** (9 Seiten) | specs/stories/ |
| ✅ | Geschichte 3: **{Mama/Papa/Mama und Papa} und ich** (8 Seiten): Pfannkuchen, Enten, Pfützen, Deckenhöhle, Vorlesen, Sternschnuppe; Titel und Verben passen sich der Besetzung an | specs/stories/elternundich.md |
| ✅ | Geschichte 4: **Gute Nacht, {Wohnort}!** (8 Seiten, ab 2 Jahren): Muster Wiederholung „Gute Nacht, …!“ mit Bäckerei, Spielplatz, Bus, Eule, Häusern; Kuscheltier mit Namen | specs/stories/gutenacht.md |
| ✅ | Geschichte 5: **Wir fahren in den Urlaub!** (8 Seiten): Koffer packen, Losfahren, Unterwegs (Parallaxe, „Ich sehe was …“), Ankunft, erster Tag, Postkarte, Heimfahrt; Refrain „Sind wir bald da?“ | specs/stories/urlaub.md |
| ✅ | **Reiseziel** (Meer/Berge/Stadt) und **Verkehrsmittel** (Auto/Zug/Flugzeug) als Bild- und Text-Platzhalter, 9 Kombinationen; Bedingungen `feld:wert` / `feld!wert` für Objekte und Texte | specs/04_seitenformat.md §5.5 |
| 💡 | Urlaub: weitere Ziele (Bauernhof, Camping, Insel), Schiff/Fähre als Verkehrsmittel, echte Ziel-Wahrzeichen per Ort | urlaub |
| 💡 | Urlaub als **Andenken danach**: eigene Fotos auf Postkarte bzw. Sonderseite (Vektor-Porträt-Technik) | urlaub |
| ✅ | **Textstufe 2–3** ergänzt; fehlt eine Stufe, nimmt die App die nächstliegende | specs/04_seitenformat.md §4 |
| ✅ | Jede Geschichte legt ihre **Wiedergabe-Modi** (Abspielen, Wizard, Live) und **Textstufen** im Steckbrief fest | specs/stories/ |
| 💡 | „Eltern und ich“: Aktivitäten (Pfannkuchen, Park, Höhle …) als austauschbare Seiten zur Auswahl | elternundich |
| 💡 | „Gute Nacht“: Wahrzeichen des Wohnorts als Silhouette; Lichter gehen gestaffelt aus (mehr als zwei Keyframes) | gutenacht |
| 💡 | Weitere: Große Schwester/großer Bruder · Erster Kita-/Schultag · Die Freundebande und der Schatz · Oma, Opa und der Zauberkoffer · Wo ist [Haustier]? · Mission Mond · Der Weihnachtswunsch · Ich bin mutig · Bauernhof | Gespräch |
| 💡 | Erzählmuster: Reise mit Stationen · Suche · Problem und Lösung · Wiederholung mit Steigerung · Tagesablauf | Gespräch |
| 💡 | Personalisierungs-Stufen: 1 Name/Pronomen · 2 Vorlieben (Lieblingstier, -essen, Hobby) · 3 Lebenswelt (Wohnort, Geschwister, Haustier, Kuscheltier) | Gespräch |
| 💡 | Serien: derselbe Held in mehreren Büchern, Sammelobjekte bleiben erhalten | 01_Konzept §9 |
| 💡 | Widmungsseite „Dieses Buch gehört …“ mit Vektor-Porträt (C) | Stil-Guide §4a |

## 3. Bilder & Stil
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | Stil **Klare Linien** mit festgelegten Parametern (farbige Kontur, mittlere Stärke, abgestuft, Kopf ⅓, Punkt + Glanz, Schlagschatten, kräftig, Schraffur, sauber) | 04_Stilguide §0 |
| ✅ | Alle Grafiken als **SVG mit KI** erstellt und **Ebene für Ebene** zusammengesetzt | 03_Fragen A2 |
| ✅ | **Layout-Editor** mit Katalogen, Positionieren, Ebenen, Avatar-Platzhaltern, frei platzierbaren Sprechblasen und Textboxen | 03_Fragen A2 |
| ✅ | **Katalog-Varianten**: Kuchen mit **eigener Grafik je Kerzenzahl 2–12**; Haustier **Hund als Standard**, austauschbar oder als **eigene KI-Grafik** | specs/04_seitenformat.md §5.2 |
| ✅ | Figuren: B (Avatar mit Foto-Merkmalen) als Standard, A ohne Foto, C (Vektor-Porträt) nur für Sonderseiten | 04_Stilguide §4a |
| ✅ | Ausmalen über **unsere Malvorlagen mit Markern** | 03_Fragen C10 |
| 💡 | Seitentypen: Szene · Panorama · Nahaufnahme · Routenkarte · Wimmelbild · Reisepass/Sammelseite · Sonderseiten | Gespräch |
| 💡 | Paletten für Tag, Nacht und Jahreszeiten statt neuer Grafiken; Nachtfilter als Ebene | Vorlayout |
| 💡 | Andere Looks (Buntstift, Papierschnitt) als umschaltbare Render-Option | prototypes/stilproben/ |

## 4. Animation & Video
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | **Morph-Prinzip:** jede Seite hat Startbild und Endbild mit denselben Objekten; das Video interpoliert (wie PowerPoint-Morph) | specs/04_seitenformat.md §3 |
| ✅ | Zustandswechsel per Überblendung zweier Objekte (Kerzen an → aus) | Vorlayout |
| ✅ | **Hochwertige Cloud-Stimme**, optional Hintergrundmusik als **vorproduzierte Songs** | 03_Fragen D14, E15 |
| ✅ | Videoformate je nach Geschichte (16:9, 9:16 …), mehrere Auflösungen | 03_Fragen E15 |
| 💡 | Parallaxe über Ebenen, Kamerafahrt als eigenes Objekt, mehr als zwei Keyframes | später |
| 💡 | Eigene Stimme aufnehmen (Eltern/Großeltern lesen vor) | 01_Konzept §9 |
| 💡 | Untertitel als eigene Spur | Konzept |

## 5. App-Erlebnis
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | **Startseite** mit Wahl zwischen **Bilder** und **Geschichten** | specs/05_app-erlebnis.md §2 |
| ✅ | **Bilder-Galerie** mit komplett vorproduzierten Wimmelbildern und Big Pictures | §3 |
| ✅ | **Geschichten in Genre-Reihen** wie bei Netflix | §4 |
| ✅ | Wiedergabe-Modi: **Abspielen** · **Wizard** · **Live-Anpassung** in der laufenden Geschichte; fließender Übergang | §5 |
| ✅ | Vor- und Zurückspringen; Bild-Seiten und Video-Seiten gemischt | §6 |
| ✅ | **Admin-Live-Bearbeitung** im Player: Seiten hinzufügen, Objekte erstellen, Texte anpassen | §8 |
| ✅ | **Interaktion:** Suchen & Antippen im Wimmelbild, Ziehen & Ablegen an eine Position | §7 |
| 💡 | Weitere Interaktionen: Antippen & Reagieren, Quiz (6–8), digitales Ausmalen | §7 |
| ✅ | Kindermodus online, Touch, hoch/quer; Eltern-Tor | 03_Fragen F20 |
| ✅ | Teilen über öffentlichen Link | 03_Fragen E17 |
| 💡 | „Weiterschauen“, „Meine Bücher“, saisonale Hero-Reihe | §2, §4 |
| 💡 | Reisepass/Stempel als **Sammelalbum über mehrere Bücher** | 01_Konzept §9 |
| 💡 | Gute-Nacht-Modus (dunkel, langsam, Timer) | 01_Konzept §9 |
| 💡 | Avatar im Wimmelbild verstecken | specs/05_app-erlebnis.md §3 |

## 5b. Editor, Rollen & KI (26.12.2026)
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | Startseite mit **Rollenwahl** Admin · Eltern · Kind (Entwicklung: Umschalter oben; später Login) | specs/06_editor-und-rollen.md §2 |
| ✅ | **Ein Seiten-Editor für alle Rollen**, Rechte je Rolle | §2 |
| ✅ | Story beginnt als **Text**, Seite für Seite und Objekt für Objekt ausgebaut; Seiten-Status Text → Skizze → Layout → animiert → fertig | §3 |
| ✅ | **Basis-Canvas** (Hintergrund) per Beschreibung, Objekte in Ebenen, Sprechblasen und Textboxen | §5 |
| ✅ | Objekte anklicken, verschieben, vergrößern, drehen; Seite kopieren oder neu erzeugen | §5, Prototyp |
| ✅ | **Objektkatalog**: Identität mit Metadaten (Charakterbogen) → Versionen → Varianten → Instanzen; Kopie übernimmt alle Werte und Metadaten | §4 |
| ✅ | Varianten ableiten: andere Pose, Ansicht, Zustand oder **nur Porträt** | §4 |
| ✅ | **KI-Prompt versteht die Auswahl** und hat das Gesamtverständnis (Story, Seite, Objekte, Positionen, Texte) | §6.1 |
| ✅ | KI antwortet mit **Operationen** (transform, set_variant, add_instance, generate_object, new_version, derive_variant, set_text …), Rollenfilter, Rückgängig | §6.2 |
| 💡 | KI liefert 2–3 **Vorschläge zur Auswahl** statt nur eines Ergebnisses | Gespräch |
| 💡 | **Bodenlinie** je Szene: Objekte rasten auf dem Boden ein, die Größe folgt der Tiefe (weiter hinten = kleiner) | Gespräch |
| 💡 | Kind: Sticker-Album zum Hineinziehen in Seiten | Gespräch |

## 6. Ausgabe & Geschäft
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | PDF **A4 hoch oder quer, immer druckfertig** | 03_Fragen E16 |
| ✅ | Bilder als SVG/PNG, Video als Standardformat in mehreren Auflösungen | Konzept |
| ✅ | **Pay-as-you-go**: Credits oder Direktzahlung beim Download/Export; **Online-Druckdienst** | 03_Fragen G21 |
| 🕓 | Konten, Login, Bezahlsystem, Mehrsprachigkeit | Phase 6 |

## 7. Technik
| Status | Punkt | Details / Quelle |
|---|---|---|
| ✅ | Docker, Python-Backend, React-Frontend | 03_Fragen F18/19 |
| ✅ | Basis-SVGs mit Cloud-Modellen; Anpassungen lokal mit Qwen 4.0 (16 GB GPU) | 03_Fragen D12/13 |
| ⏳ | Qwen-Größe/Quantisierung für 16 GB; Vision-Variante vorhanden? | 03_Fragen D12 |
| ⏳ | Budget für Cloud-Modelle; Hosting-Ort | 03_Fragen |
| ✅ | Automatische SVG-Prüfung vor Freigabe (kein Text, keine Rastergrafiken, Palette, Strichstärken, Malvorlagen-Test) | 04_Stilguide §7 |
| ✅ | Ein gemeinsames Seitenformat für Editor, Player, PDF und Video | specs/04_seitenformat.md |
| 💡 | Versionierung von Vorlagen; personalisierte Bücher bleiben auf ihrer Version | specs/05_app-erlebnis.md §8 |
| 💡 | Automatischer Platzhalter-Test über alle Varianten (im Vorlayout bereits umgesetzt: 0 Fehler) | specs/04_seitenformat.md §5.1 |

## 8. Offene Punkte für die nächsten Gespräche
- ⏳ Wie sieht die Startseite genau aus? (Vorschlag: Mockup als nächster Schritt)
- ⏳ Welche Wimmelbilder und Big Pictures kommen zuerst in die Galerie?
- ⏳ Welche Geschichten laufen in welchem Modus (Abspielen / Wizard / Live)?
- ⏳ Gibt es pro Geschichte eine A4-hoch-Variante oder nur quer?
- ⏳ Text in Ruhezone im Bild oder als Textband, je Ausgabe (Vorschlag: Ruhezone, im Video gesprochen)
