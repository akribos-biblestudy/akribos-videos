# Folge 06 · Arbeitsbereiche und Layouts einrichten

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-06.ecproj) · [Schnitt in FilmCraft](folge-06.fcproj)

Führe im Hauptordner `python3 scripts/render.py 6` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-06.mp4` in diesem Folgenordner.

81,9 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Die Kachelanordnung öffnen |
| 0:07,3 | Ein Layout wählen |
| 0:16,8 | Den Notizbereich einschalten |
| 0:23,2 | Neben dem Bibeltext schreiben |
| 0:32,8 | Einen Tab verschieben |
| 0:40,5 | Die Spaltenbreite ändern |
| 0:49,4 | Die Ansicht speichern |
| 0:55,7 | Einen Arbeitsbereich anlegen |
| 1:00,9 | Einen Namen vergeben |
| 1:11,2 | Die Ansicht wieder öffnen |

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Bildnummer für jede Markierung steht zusammen mit dem gesprochenen Stichwort unter `visualCues` in den Szenenzeiten. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-06.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
