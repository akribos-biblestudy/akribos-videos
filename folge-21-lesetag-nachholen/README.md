# Folge 21 · Einen Lesetag nachholen

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-21.ecproj) · [Schnitt in FilmCraft](folge-21.fcproj) · [Vorschaubild](youtube-thumbnail.jpg)

Der für Freitag vorgesehene Abschnitt Johannes 7–9 wird am Samstag nachgeholt. Im Kalender erscheint der tatsächliche Lesetag. Ein versehentlicher Haken bei Johannes 10–12 lässt sich wieder entfernen.

Führe im Hauptordner `python3 scripts/render.py 21` aus. Die Schnittclips entstehen unter `media/`, der fertige Film liegt als `folge-21.mp4` in diesem Folgenordner. Mit `python3 scripts/render.py --verify 21` prüfst du Bildzahl und Tonformat.

45 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | [Freitag verpasst? Am Samstag weiterlesen](screenshots/01-freitag.png) |
| 0:06,1 | [Den offenen Abschnitt aufrufen](screenshots/01-freitag.png) |
| 0:12,5 | [Erst nach Johannes 9 abhaken](screenshots/02-gelesen.png) |
| 0:15,3 | [Der Termin im Plan bleibt Freitag](screenshots/07-pausieren.png) |
| 0:17,9 | [Den Lesetag im Verlauf nachsehen](screenshots/03-verlauf.png) |
| 0:22,2 | [In der App die letzten sieben Tage](screenshots/09-verlauf.png) |
| 0:23,7 | [Am Samstag nachgeholt](screenshots/04-samstag.png) |
| 0:25,9 | [Einen falschen Haken zurücknehmen](screenshots/05-rueckgaengig.png) |
| 0:32,9 | [Johannes 7–9 bleibt gelesen](screenshots/06-korrigiert.png) |
| 0:35,3 | [Den Plan pausieren](screenshots/07-pausieren.png) |
| 0:38,7 | [Mit den ursprünglichen Terminen fortsetzen](screenshots/08-fortsetzen.png) |

## Beim Schnitt prüfen

Prüfe den Wechsel vom offenen Freitag zum abgehakten Freitag. Im Verlauf bleibt der Eintrag am Samstag auch nach der Korrektur von Johannes 10–12 sichtbar. „Plan fortsetzen“ muss nach dem Pausieren an derselben Stelle erscheinen.

Die Links in der Tabelle öffnen die jeweiligen Originalaufnahmen. Die [Szenendatei](episode.json) enthält Bildausschnitte und Klickziele. Die [Szenenzeiten](voiceover/szenenzeiten.json) geben die Startbilder und die Zeitpunkte der Klickmarkierungen an. Nach einer Änderung der Ausschnitte passe auch die Komposition in EffectCraft an.

## Bild und Ton

[Aufnahmen wiederholen](capture/README.md) · [Sprechertext](voiceover/sprechertext.txt) · [Runway-Eingabe](voiceover/runway-eingabe.txt) · [Originalaufnahme](voiceover/runway.mp3) · [Deutsche Untertitel](voiceover/untertitel.srt)

Die Stimme ist **Charlie Chatlin – Real & Casual** mit **Eleven v4**. FilmCraft verwendet die auf den Schnitt abgestimmten Spuren für [Sprache](audio/Sprecher.wav), [Musik](audio/Musik.wav) und [Effekte](audio/Effekte.wav).
