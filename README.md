# Berger Baumpflege · Sie scrollen. Ich klettere.

Vom moosigen Wurzelansatz bis zur obersten Triebspitze folgt die Kamera einer alten Stieleiche. An neun Stationen öffnen sich kurze Texte aus der Perspektive des Baumkletterers. Nach dem Blick über das Kronendach zeigt die Schlussansicht die ganze Eiche.

![Der Baumkletterer in der Krone an Station 4](vorschau/baumkrone.jpg)

## Animation öffnen

1. [Projekt als ZIP herunterladen](https://github.com/kevin1337pro/Baumpflege-Scollanimation/archive/refs/heads/main.zip) und vollständig entpacken.
2. Im entpackten Ordner `index.html` in einem aktuellen Browser öffnen. Bilder und Schriften sind enthalten. Die Animation funktioniert offline.

Nach unten scrollen oder auf dem Touchscreen nach oben wischen, um aufzusteigen. Mit den Pfeiltasten springt man zur nächsten oder vorherigen Station. Im Menü **Stationen** lässt sich jede Ansicht direkt auswählen. Der orange Punkt schließt und öffnet den Hinweis. Die Animation berücksichtigt die Systemeinstellung für reduzierte Bewegung.

## Die neun Stationen

| Nr. | Station | Direktaufruf im Browser |
| --- | --- | --- |
| 01 | Wurzelansatz | `index.html#wurzel` |
| 02 | Borke | `index.html#borke` |
| 03 | Astwunde | `index.html#ast` |
| 04 | Baumkrone | `index.html#krone` |
| 05 | Astgabel | `index.html#astgabel` |
| 06 | Feinäste | `index.html#feinaeste` |
| 07 | Eichenblatt | `index.html#eichenblatt` |
| 08 | Triebspitze | `index.html#triebspitze` |
| 09 | Kronendach | `index.html#kronendach` |

![Blick über das Kronendach an Station 9](vorschau/kronendach.jpg)

## Projektaufbau

- `index.html` enthält die Texte, die Navigation und die Bedienelemente.
- `styles.css` regelt die Gestaltung für Hoch- und Querformat.
- `kronenfahrt.js` steuert die Bildausschnitte, Übergänge und Infopunkte.
- `bilder/` enthält die vier Originalbilder der Animation.
- `fonts/` enthält Newsreader und DM Sans im WOFF2-Format mit den zugehörigen Lizenztexten.
- `vorschau/` enthält die beiden Ansichten dieser Projektbeschreibung.

Die Konzeptstudie simuliert die Kamerafahrt mit vier KI-generierten Standbildern. Der abgebildete Kletterer ist eine fiktive Darstellung. Die Bildprompts sind unter **Stationen → Zur Konzeptskizze** einsehbar.
