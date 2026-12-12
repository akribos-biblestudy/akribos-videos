# Folge 17 · Die Akribos-App kennenlernen

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-17.ecproj) · [Schnitt in FilmCraft](folge-17.fcproj)

Führe im Hauptordner `python3 scripts/render.py 17` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-17.mp4` in diesem Folgenordner.

35,5 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Zur Bibelstelle |
| 0:06,9 | Buch und Kapitel wählen |
| 0:14,4 | Zwischen Werken wechseln |
| 0:19,9 | Im geöffneten Werk suchen |
| 0:23,2 | Die Wortstudie öffnen |
| 0:26,9 | Notizen zum Kapitel finden |

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-17.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. In der WAV-Spur für FilmCraft ist „Akribos“ durch die freigegebene Aussprache aus Variante 3 ersetzt. [Aussprache und Hörprobe](../sprecher/README.md) · [Schnittdaten](voiceover/aussprache-schnitt.json) Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
