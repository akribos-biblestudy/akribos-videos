# Folge 07 · Verse markieren und kopieren

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-07.ecproj) · [Schnitt in FilmCraft](folge-07.fcproj)

Führe im Hauptordner `python3 scripts/render.py 7` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-07.mp4` in diesem Folgenordner.

64,6 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Das Versmenü öffnen |
| 0:08,1 | Wortlaut kopieren |
| 0:14,9 | Einen Link weitergeben |
| 0:21,7 | Eine Farbe wählen |
| 0:26,7 | Den markierten Vers sehen |
| 0:30,9 | Das Kontomenü öffnen |
| 0:34,3 | Zum Konto wechseln |
| 0:36,7 | Darstellung öffnen |
| 0:40,0 | Der Farbe einen Namen geben |
| 0:48,2 | Eine eigene Farbe ergänzen |
| 0:55,3 | Alle Verse einer Farbe finden |
| 0:59,2 | Im Text weiterlesen |

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Bildnummer für jede Markierung steht zusammen mit dem gesprochenen Stichwort unter `visualCues` in den Szenenzeiten. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-07.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
