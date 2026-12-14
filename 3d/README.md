# Berger Baumpflege · Die Eiche in 3D

[Im Browser aufsteigen](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/) · [Ursprüngliche Bildfolge](https://kevin1337pro.github.io/Baumpflege-Scollanimation/)

Die Kamera folgt einer rund 15 Meter hohen Stieleiche vom Wurzelansatz am Boden bis zum obersten Trieb. Scrollen oder Wischen bewegt die Kamera. Am orangefarbenen Punkt lässt sich der Hinweis ein- und ausklappen. Über **Stationen** oder die Pfeiltasten ist jeder Halt direkt erreichbar.

**Frei drehen** öffnet die Gesamtansicht. Mit der Maus oder einem Finger lässt sich die Eiche drehen. Mausrad, zwei Finger oder die Schaltflächen + und − verändern die Entfernung. **Esc** führt zum Aufstieg zurück.

Die 3D-Ansicht braucht WebGL 2. Wer im Betriebssystem eine reduzierte Bewegung eingestellt hat, wechselt direkt zwischen den Haltepunkten.

## Die neun Stationen

| Nr. | Station | Direktaufruf im Browser |
| --- | --- | --- |
| 01 | Wurzelansatz | [#wurzel](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#wurzel) |
| 02 | Borke | [#borke](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#borke) |
| 03 | Astwunde | [#ast](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#ast) |
| 04 | Baumkrone | [#krone](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#krone) |
| 05 | Astgabel | [#astgabel](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#astgabel) |
| 06 | Feinäste | [#feinaeste](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#feinaeste) |
| 07 | Eichenblatt | [#eichenblatt](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#eichenblatt) |
| 08 | Triebspitze | [#triebspitze](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#triebspitze) |
| 09 | Kronendach | [#kronendach](https://kevin1337pro.github.io/Baumpflege-Scollanimation/3d/#kronendach) |

## Modell und Kamera

Der Baum ist ein eigens konstruiertes Modell einer Stieleiche (*Quercus robur*). Seine Form ist frei entworfen. Die Bildschirmdarstellung nutzt dieselbe Geometrie wie der GLB-Export. Die Maßeinheit ist ein Meter, die Y-Achse zeigt nach oben. Der Boden liegt bei Y = 0. Die Wurzeln tauchen etwas in den Boden ein.

Die elf Modellteile umfassen Stamm, Wurzeln, Kronengerüst, Äste, junge Triebe, Überwallung, Schnittfläche, Moospolster, Blätter, Laubzweige und Knospen. Die Blattflächen in der Nahaufnahme sind einzeln gewölbt. Für dichte Bereiche der Krone werden zusätzlich gebogene Flächen mit freigestellten Zweigen verwendet. Alle Flächen haben feste Positionen und Ausrichtungen im Raum. Der Baum ist statisch. Kamera, Kletterseil, Beleuchtung, Wiese, Bodenpflanzen und die beiden Panoramen gehören zur Webszene.

## Entwicklung

Die statische Website liegt vollständig in diesem Verzeichnis. Sie benötigt beim Aufruf keine JavaScript-Bibliotheken von fremden Servern. Zum lokalen Testen einen Webserver in diesem Verzeichnis starten, etwa mit `python3 -m http.server 8080`. Nach Änderungen an den Quelldateien mit `npm install` und `npm run build` die Datei `eiche.js` neu erzeugen.

- `src/oak.js` konstruiert alle Teile der Eiche mit einem festen Zufallsstartwert.
- `src/height.js` enthält die Höhenwerte der Borke für die Oberflächenstruktur.
- `src/undergrowth.js` erzeugt Gräser, Farne, Laub und Eicheln.
- `src/scene.js` legt die 3D-Kamera, ihre Kurven, den Fokus, das Licht und die Materialien fest.
- `src/app.js` verbindet Scrollposition, Menüpunkte und freie Drehung mit der Szene.
- `src/thumbs.json` enthält kleine Vorschaubilder für das Stationsmenü.
- `index.html` und `styles.css` enthalten die Texte, die Navigation und das responsive Layout.

## Rinde, Moos und Waldboden

Die folgenden Materialien sind unter [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) verfügbar. Für die Webansicht wurden die Karten in JPEG gespeichert und zum Teil verkleinert.

| Material | Quelle | Karten |
| --- | --- | --- |
| Eichenborke | [Bark 012 von ambientCG](https://ambientcg.com/view?id=Bark012) | `bark.jpg` · `bark-n.jpg` · Höhenwerte in `src/height.js` |
| Moos | [Moss 002 von ambientCG](https://ambientcg.com/a/Moss002) | `moss.jpg` |
| Waldboden | [Forest Leaves 02 von Rob Tuytel, Poly Haven](https://polyhaven.com/a/forest_leaves_02) | `earth.jpg` · `earth-n.jpg` |

Die Grundfarben verwenden sRGB. Die Normalenkarten folgen der OpenGL-Konvention. Die Höhenwerte sind lineare Daten.

Die Lizenzangaben stehen bei [ambientCG](https://docs.ambientcg.com/license/) und [Poly Haven](https://polyhaven.com/license).

## Umgebung

Die 360°-Panoramen stammen von [Poly Haven](https://polyhaven.com/license) und stehen unter [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Die Webversion verwendet die tonemapped JPEGs in 4.096 × 2.048 Pixeln.

- `meadow.jpg` – [Meadow 2](https://polyhaven.com/a/meadow_2) von Sergej Majboroda.
- `summit.jpg` – [Spaichingen Hill](https://polyhaven.com/a/spaichingen_hill) von Andreas Mischok.

## Blatt, Laubzweig und Schnittfläche

Die drei Texturen `assets/leaf.webp`, `assets/twig.webp` und `assets/scar.jpg` wurden mit der integrierten Bildgenerierung von OpenAI für dieses Modell erstellt. Das GLB enthält das einzelne Blatt und den Laubzweig als PNG.

## Software und Schrift

[Three.js r180](https://threejs.org/) · [MIT-Lizenz](three-LICENSE.txt)  
Newsreader und DM Sans · SIL Open Font License 1.1 · [Newsreader](fonts/newsreader-OFL.txt) · [DM Sans](fonts/dm-sans-OFL.txt)
