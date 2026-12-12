# Folge 16 · PDF-Layouts für Notizen und Ausarbeitungen

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-16.ecproj) · [Schnitt in FilmCraft](folge-16.fcproj)

Führe im Hauptordner `python3 scripts/render.py 16` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-16.mp4` in diesem Folgenordner.

44,7 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | PDF-Export öffnen |
| 0:09,5 | Vorlagen vergleichen |
| 0:13,8 | Studienausgabe |
| 0:17,8 | Buchsatz |
| 0:23,2 | Lesemanuskript |
| 0:29,2 | Das Layout speichern |
| 0:31,8 | Name aus dem Profil |
| 0:35,5 | Als PDF exportieren |
| 0:40,4 | Die fertige PDF-Datei |

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-16.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
