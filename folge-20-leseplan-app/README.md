# Folge 20 · Am Rechner anfangen, am Handy weiterlesen

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-20.ecproj) · [Schnitt in FilmCraft](folge-20.fcproj) · [Vorschaubild](youtube-thumbnail.jpg)

Nach Johannes 1–4 am Rechner geht es auf dem Handy mit Johannes 5 und 6 weiter. Mit demselben Konto ist der zweite gelesene Abschnitt anschließend auch im Browser zu sehen.

Führe im Hauptordner `python3 scripts/render.py 20` aus. Die Schnittclips entstehen unter `media/`, der fertige Film liegt als `folge-20.mp4` in diesem Folgenordner. Mit `python3 scripts/render.py --verify 20` prüfst du Bildzahl und Tonformat.

55 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | [Wo geht es heute weiter?](screenshots/02-eins-von-sechs.png) |
| 0:08,1 | [Nach dem Lesen „Gelesen“ wählen](screenshots/01-gelesen.png) |
| 0:13,4 | [Der erste Abschnitt ist geschafft](screenshots/02-eins-von-sechs.png) |
| 0:16,3 | [Dasselbe Konto verwenden](screenshots/03-mehr.png) |
| 0:21,4 | [Mehr und Lesepläne](screenshots/03-mehr.png) |
| 0:24,9 | [Bei Bedarf abgleichen](screenshots/04-plaene.png) |
| 0:28,5 | [Den Plan öffnen](screenshots/04-plaene.png) |
| 0:30,3 | [Mittwoch Johannes 5–6](screenshots/05-abschnitte.png) |
| 0:35,1 | [Mit Kapitel 5 beginnen](screenshots/06-johannes.png) |
| 0:38,7 | [Johannes 6 lesen](screenshots/07-details.png) |
| 0:42,6 | [Den Abschnitt abhaken](screenshots/08-gelesen.png) |
| 0:45,9 | [Am Rechner sind zwei Abschnitte erledigt](screenshots/09-zwei-von-sechs.png) |

## Beim Schnitt prüfen

Nach dem ersten Haken zeigt der Browser „1 von 6 gelesen“. In der App führt „Details“ zunächst zu „Joh 6 lesen“. Erst nach dem sechsten Kapitel wird der ganze Abschnitt als gelesen markiert. Im Schlussbild stehen „2 von 6 gelesen“ und Johannes 7–9.

Die Links in der Tabelle öffnen die jeweiligen Originalaufnahmen. Die [Szenendatei](episode.json) enthält Bildausschnitte und Klickziele. Die [Szenenzeiten](voiceover/szenenzeiten.json) geben die Startbilder und die Zeitpunkte der Klickmarkierungen an. Nach einer Änderung der Ausschnitte passe auch die Komposition in EffectCraft an.

## Bild und Ton

[Aufnahmen wiederholen](capture/README.md) · [Sprechertext](voiceover/sprechertext.txt) · [Runway-Eingabe](voiceover/runway-eingabe.txt) · [Originalaufnahme](voiceover/runway.mp3) · [Deutsche Untertitel](voiceover/untertitel.srt)

Die Stimme ist **Charlie Chatlin – Real & Casual** mit **Eleven v4**. FilmCraft verwendet die auf den Schnitt abgestimmten Spuren für [Sprache](audio/Sprecher.wav), [Musik](audio/Musik.wav) und [Effekte](audio/Effekte.wav).
