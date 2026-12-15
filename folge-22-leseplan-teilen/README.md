# Folge 22 · Ein Leseplan für den Hauskreis

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-22.ecproj) · [Schnitt in FilmCraft](folge-22.fcproj) · [Vorschaubild](youtube-thumbnail.jpg)

Im Browser teilst du eine Vorlage mit dem Hauskreis. Ein zweites Profil übernimmt den Lesebereich, ändert den Beginn und startet einen eigenen Plan. Die beiden Lesestände bleiben getrennt.

Führe im Hauptordner `python3 scripts/render.py 22` aus. Die Schnittclips entstehen unter `media/`, der fertige Film liegt als `folge-22.mp4` in diesem Folgenordner. Mit `python3 scripts/render.py --verify 22` prüfst du Bildzahl und Tonformat.

44 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | [Gemeinsam lesen, den eigenen Stand behalten](screenshots/01-plan-teilen.png) |
| 0:06,4 | [Eine Vorlage für die Gruppe](screenshots/01-plan-teilen.png) |
| 0:09,8 | [Unter „Plan verwalten“ den Plan teilen](screenshots/01-plan-teilen.png) |
| 0:13,5 | [Den Link kopieren](screenshots/02-link-kopieren.png) |
| 0:15,7 | [Den kopierten Link an die Gruppe schicken](screenshots/03-kopiert.png) |
| 0:17,4 | [Die Vorlage in einem zweiten Profil öffnen](screenshots/04-vorlage.png) |
| 0:21,2 | [Auswahl und Lesebereich prüfen](screenshots/04-vorlage.png) |
| 0:25,9 | [Den eigenen Starttermin wählen](screenshots/05-beginn.png) |
| 0:29,2 | [Die neuen Termine prüfen](screenshots/05-beginn.png) |
| 0:32,3 | [Einen eigenen Plan starten](screenshots/05-beginn.png) |
| 0:35,3 | [Neuer Plan ohne gelesene Abschnitte](screenshots/06-neuer-plan.png) |
| 0:37,7 | [Der eigene Fortschritt bleibt privat](screenshots/01-plan-teilen.png) |

## Beim Schnitt prüfen

Vergleiche die letzten beiden Ansichten. Der neue Plan beginnt am 21. Dezember mit „0 von 6 gelesen“. Der ursprüngliche Plan behält seine drei gelesenen Abschnitte. Der Link zur Vorlage darf keinen Leseverlauf enthalten.

Die Links in der Tabelle öffnen die jeweiligen Originalaufnahmen. Die [Szenendatei](episode.json) enthält Bildausschnitte und Klickziele. Die [Szenenzeiten](voiceover/szenenzeiten.json) geben die Startbilder und die Zeitpunkte der Klickmarkierungen an. Nach einer Änderung der Ausschnitte passe auch die Komposition in EffectCraft an.

## Bild und Ton

[Aufnahmen wiederholen](capture/README.md) · [Sprechertext](voiceover/sprechertext.txt) · [Runway-Eingabe](voiceover/runway-eingabe.txt) · [Originalaufnahme](voiceover/runway.mp3) · [Deutsche Untertitel](voiceover/untertitel.srt)

Die Stimme ist **Charlie Chatlin – Real & Casual** mit **Eleven v4**. FilmCraft verwendet die auf den Schnitt abgestimmten Spuren für [Sprache](audio/Sprecher.wav), [Musik](audio/Musik.wav) und [Effekte](audio/Effekte.wav).
