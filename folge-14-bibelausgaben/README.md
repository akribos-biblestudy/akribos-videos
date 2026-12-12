# Folge 14 · Die Bibelausgaben in Akribos

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-14.ecproj) · [Schnitt in FilmCraft](folge-14.fcproj)

Führe im Hauptordner `python3 scripts/render.py 14` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-14.mp4` in diesem Folgenordner.

84,5 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Vier historische Übersetzungen |
| 0:14,7 | Elberfelder 1932 |
| 0:27,3 | Luther 1912 |
| 0:38,8 | Schlachter 1951 |
| 0:47,9 | Menge 1939 |
| 0:57,1 | Was Strong-Nummern leisten |
| 1:09,2 | Automatisch zugeordnet |

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Bildnummer für jede Markierung steht zusammen mit dem gesprochenen Stichwort unter `visualCues` in den Szenenzeiten. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-14.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die [Eingabe für Runway](voiceover/runway-eingabe.txt) enthält die Aussprache des Namens mit Betonung auf dem i. Die WAV-Spur für FilmCraft enthält die zeitlich eingesetzte Aufnahme. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Editierbare Präsentationsgrafiken](graphics/) · [Quellen und Aufnahme des Zuordnungshinweises](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
