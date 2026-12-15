# Folge 05 · Strong-Suche auf Griechisch und Hebräisch

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-05.ecproj) · [Schnitt in FilmCraft](folge-05.fcproj)

Führe im Hauptordner `python3 scripts/render.py 5` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-05.mp4` in diesem Folgenordner.

61,4 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Vom Wort „Frieden“ ausgehen |
| 0:09,8 | Bedeutung und Strong-Nummer |
| 0:21,7 | Nach G25 suchen |
| 0:32,3 | Vorkommen und Übersetzungen |
| 0:39,6 | Hebräisch mit H suchen |
| 0:49,5 | Das Grundwort nachschlagen |

Die beiden G25-Suchbilder zeigen die Akribos-Elberfelder 1932. Prüfe in der Statistik, dass die Zahl der Wortvorkommen und die Zahl der Verse unterscheidbar bleiben. Die [Aufnahmeanleitung](capture/README.md) beschreibt den Wechsel der Textgrundlage.

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Bildnummer für jede Markierung steht zusammen mit dem gesprochenen Stichwort unter `visualCues` in den Szenenzeiten. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-05.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
