# Folge 18 · Akribos auf einem E-Book-Reader nutzen

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-18.ecproj) · [Schnitt in FilmCraft](folge-18.fcproj)

Führe im Hauptordner `python3 scripts/render.py 18` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-18.mp4` in diesem Folgenordner.

31,7 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Einstellungen öffnen |
| 0:07,9 | E-Ink-Modus einschalten |
| 0:11,0 | Mehr Kontrast |
| 0:14,9 | Im Bibeltext weiterlesen |
| 0:21,1 | Die Leseschrift vergrößern |
| 0:25,2 | Zwischen Fließtext und Versen wählen |

Die Aufnahmen zeigen Akribos App 1.0.1 im Format eines Android-Lesegeräts. Öffne unter „Mehr“ die Einstellungen und wähle unter „Darstellung“ den E-Ink-Modus. Die Leseschrift änderst du unter „Tabs“. In den Einstellungen kannst du außerdem „Versweise“ wählen.

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-18.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
