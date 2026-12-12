# Folge 08 · Bibelstellen zu einem Thema sammeln

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-08.ecproj) · [Schnitt in FilmCraft](folge-08.fcproj)

Führe im Hauptordner `python3 scripts/render.py 8` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-08.mp4` in diesem Folgenordner.

55,2 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Das Kontomenü öffnen |
| 0:08,1 | Die Dokumente öffnen |
| 0:11,6 | Zu den Sammlungen wechseln |
| 0:15,7 | Das Thema benennen |
| 0:20,1 | Einen Abschnitt aufnehmen |
| 0:28,7 | Beim Lesen ergänzen |
| 0:35,8 | Am Vers ins Gespräch kommen |
| 0:40,5 | Andere zur Mitarbeit einladen |
| 0:48,1 | Einen Leselink erstellen |

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Bildnummer für jede Markierung steht zusammen mit dem gesprochenen Stichwort unter `visualCues` in den Szenenzeiten. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-08.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
