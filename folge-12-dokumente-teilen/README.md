# Folge 12 · Notizen und Ausarbeitungen weitergeben

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-12.ecproj) · [Schnitt in FilmCraft](folge-12.fcproj)

Führe im Hauptordner `python3 scripts/render.py 12` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-12.mp4` in diesem Folgenordner.

55,5 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Eine Ausarbeitung weitergeben |
| 0:10,3 | Das Dateiformat wählen |
| 0:20,9 | Anzeigenamen im Profil setzen |
| 0:28,8 | Den Leselink öffnen |
| 0:36,5 | Webadresse unverändert lassen |
| 0:46,3 | Die Freigabe beenden |

Für die Freigabe per Link braucht das Konto einen Anzeigenamen im Profil. In Szene 03 erinnert die Einblendung daran. Szene 05 zeigt, wie die neue Fassung unter derselben Webadresse sichtbar wird.

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Bildnummer für jede Markierung steht zusammen mit dem gesprochenen Stichwort unter `visualCues` in den Szenenzeiten. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-12.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
