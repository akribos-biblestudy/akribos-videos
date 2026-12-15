# Folge 17 · Die Akribos-App kennenlernen

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-17.ecproj) · [Schnitt in FilmCraft](folge-17.fcproj)

Führe im Hauptordner `python3 scripts/render.py 17` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-17.mp4` in diesem Folgenordner.

35,5 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | [Auf der Leiste den Bereich wechseln](screenshots/01-lesen.png) |
| 0:04,3 | [Zur Bibelstelle](screenshots/01-lesen.png) |
| 0:07,0 | [Buch und Kapitel wählen](screenshots/02-buch-und-kapitel.png) |
| 0:14,5 | [Im Text wischen und Werk wechseln](screenshots/01-lesen.png) |
| 0:17,3 | [Alle Werke unter Tabs](screenshots/03-tabs.png) |
| 0:20,1 | [Im Werk suchen](screenshots/04-suchen.png) |
| 0:23,4 | [Wörter mit Strong-Nummer antippen](screenshots/05-wortstudie.png) |
| 0:27,0 | [Notizen filtern](screenshots/06-notizen.png) |
| 0:29,0 | [Aktuelles Kapitel wählen](screenshots/07-filter.png) |
| 0:31,6 | [Notizen zu Psalm 118](screenshots/06-notizen.png) |

Akribos App 1.0.1 unterscheidet zwei Wischgesten. Auf der unteren Leiste wechselst du den Bereich, im Bibeltext das geöffnete Werk. Für die Wortstudie tippe ohne aktive Textauswahl auf ein Wort mit Strong-Nummer. Unter „Notizen“ öffnest du den Filter, wählst „Aktuelles Kapitel“ und bestätigst mit „Anwenden“. Der Eintrag „Psalm 118“ zeigt den aktiven Filter.

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-17.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. In der WAV-Spur für FilmCraft ist „Akribos“ durch die freigegebene Aussprache aus Variante 3 ersetzt. [Aussprache und Hörprobe](../sprecher/README.md) · [Schnittdaten](voiceover/aussprache-schnitt.json) Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
