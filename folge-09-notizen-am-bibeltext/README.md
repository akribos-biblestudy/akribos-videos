# Folge 09 · Notizen mit dem Bibeltext verknüpfen

[Lokal rendern](../README.md#videos-lokal-rendern) · [Animation in EffectCraft](folge-09.ecproj) · [Schnitt in FilmCraft](folge-09.fcproj)

Führe im Hauptordner `python3 scripts/render.py 9` aus. Damit entstehen alle Schnittclips unter `media/` und der fertige Film `folge-09.mp4` in diesem Folgenordner.

80,3 Sekunden · 1920 × 1080 · 30 Bilder pro Sekunde

| Bildzeit | Gezeigter Schritt |
| --- | --- |
| 0:01,4 | Kachelanordnung öffnen |
| 0:08,4 | Notizbereich einschalten |
| 0:13,3 | Den Bezug wählen |
| 0:24,6 | Neben dem Bibeltext schreiben |
| 0:29,9 | Eine weitere Stelle eintippen |
| 0:39,2 | Die Vorschau öffnen |
| 0:44,0 | Den Wortlaut übernehmen |
| 0:49,2 | Das eingefügte Zitat lesen |
| 0:53,4 | Die Übersetzung festlegen |
| 1:00,9 | Zur Notizübersicht wechseln |
| 1:05,6 | Die Notizspalte synchronisieren |
| 1:14,1 | Die Notizen zum Kapitel sehen |

Der Einstieg führt über die Kachelanordnung zum Notizbereich. In Szene 03 markiert der erste Ring den Übersetzungsbezug. Bei etwa 0:23 zeigt der zusätzliche Ring die Schaltfläche für eine neue Notiz zu Johannes 15,9. Prüfe in der EffectCraft-Komposition **03 · Bildausschnitt** die Ebene **Fokus · Notiz anlegen**, bevor du die Szene exportierst.

## Bearbeiten und exportieren

Öffne in EffectCraft die Komposition mit dem Namen des Schritts. Der Titel, die Aufnahme, die Vergrößerung und ein gegebenenfalls eingeblendeter Klickring sind einzeln bearbeitbar. Die Zeitmarken in der Hauptkomposition zeigen die Szenenfolge. In der **Render Queue** trägt jede Ausgabe den Namen ihrer Szene. Rendere geänderte Szenen wieder auf das eingestellte Ziel unter `media/`.

Öffne das [FilmCraft-Projekt](folge-09.fcproj) und wähle **File → Export → Media…**. Verwende H.264, **Match Source – Adaptive High Bitrate**, **VBR, 1 pass**, Ziel **20 Mbit/s**, Maximum **30 Mbit/s** und **Range → Entire Source**. Lass GPU Rendering ausgeschaltet. Der Mix verwendet AAC Stereo, 48 kHz und 320 kbit/s. Diese Werte stehen auch bei der Sequenz unter **Window → Metadata**.

## Sprecher und Aufnahmematerial

Der [deutsche Sprechertext](voiceover/sprechertext.txt) und die [Originalaufnahme aus Runway](voiceover/runway.mp3) gehören zusammen. Verwendet wurden die Einstellungen aus Folge 01 mit **Eleven v4** und **Charlie Chatlin – Real & Casual**. Die WAV-Spur für FilmCraft enthält den zeitlich eingesetzten Take. Musik und Soundeffekte liegen auf eigenen Spuren. Die [deutschen Untertitel](voiceover/untertitel.srt) lassen sich direkt bei YouTube hochladen.

[Aufnahme der Screenshots](capture/README.md) · [Bildquellen und Ausschnitte](episode.json) · [Szenenzeiten](voiceover/szenenzeiten.json) · [Gemeinsame Schriften](../README.md#schriftarten-installieren)
