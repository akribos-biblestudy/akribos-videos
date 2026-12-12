# Folge 02 · Wo finde ich was in Akribos?

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-02.ecproj) · [Schnitt in FilmCraft](folge-02.fcproj)

Führe im Hauptordner `python3 scripts/render.py 2` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-02.mp4` in diesem Folgenordner.

41,1 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Den Reader finden |
| 0:08,1 | Eine Stelle aufschlagen |
| 0:16,0 | Ein Werk hinzufügen |
| 0:24,7 | Persönliche Inhalte öffnen |
| 0:31,1 | Sammlungen und Hilfe |

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-02.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Die [Hörprobe aus dem fertigen Film](voiceover/hoerprobe-einstieg.mp3) enthält den ersten Satz mit Musik. Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die [Eingabe für Runway](voiceover/runway-eingabe.txt) enthält die Aussprache des Namens mit Betonung auf dem i. In der WAV-Spur für FilmCraft wurde das Wort Akribos aus der [freigegebenen Ausspracheprobe](../sprecher/README.md) in den Satz eingesetzt. Der [geschnittene Take ohne Musik](voiceover/sprecher-mit-referenzaussprache.wav) steht für spätere Schnittfassungen zur Verfügung. Die [Schnittpositionen](voiceover/aussprache-schnitt.json) beziehen sich auf die Originalaufnahme. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
