# Akribos-Videos

Hier liegen die Quellen aller 22 Akribos-Erklärvideos. Du kannst jede Folge aus einem normalen Git-Klon bis zum fertigen Film rendern. Die Projekte, Bildschirmaufnahmen, Schriften, Grafiken, Sprachaufnahmen, Musik, Effekte und Untertitel sind enthalten. Die 250 Schnittclips und 22 fertigen Filme entstehen lokal.

[So renderst du die Videos](#videos-lokal-rendern) · [YouTube-Titel, Beschreibungen und Schlagwörter](youtube/README.md) · [Alle Vorschaubilder](youtube/thumbnail-uebersicht.jpg) · [Kanalbanner](youtube/akribos-kanalbanner.jpg)

| Folge | Thema und Projektdateien | Dauer | YouTube-Thumbnail |
| --- | --- | --- | --- |
| 01 | [Akribos kennenlernen](folge-01-erklaervideo/README.md) | 1:00 | [Thumbnail](folge-01-erklaervideo/youtube-thumbnail.jpg) |
| 02 | [Wo finde ich was in Akribos?](folge-02-orientierung/README.md) | 0:41 | [Thumbnail](folge-02-orientierung/youtube-thumbnail.jpg) |
| 03 | [Tabs miteinander verknüpfen](folge-03-tab-verknuepfungen/README.md) | 0:43 | [Thumbnail](folge-03-tab-verknuepfungen/youtube-thumbnail.jpg) |
| 04 | [Wörter und Formulierungen suchen](folge-04-suche/README.md) | 0:56 | [Thumbnail](folge-04-suche/youtube-thumbnail.jpg) |
| 05 | [Strong-Suche auf Griechisch und Hebräisch](folge-05-strong-suche/README.md) | 1:01 | [Thumbnail](folge-05-strong-suche/youtube-thumbnail.jpg) |
| 06 | [Arbeitsbereiche und Layouts einrichten](folge-06-arbeitsbereiche-layouts/README.md) | 1:22 | [Thumbnail](folge-06-arbeitsbereiche-layouts/youtube-thumbnail.jpg) |
| 07 | [Verse markieren und kopieren](folge-07-verse-markieren-und-kopieren/README.md) | 1:05 | [Thumbnail](folge-07-verse-markieren-und-kopieren/youtube-thumbnail.jpg) |
| 08 | [Bibelstellen zu einem Thema sammeln](folge-08-stellensammlungen/README.md) | 0:55 | [Thumbnail](folge-08-stellensammlungen/youtube-thumbnail.jpg) |
| 09 | [Notizen mit dem Bibeltext verknüpfen](folge-09-notizen-am-bibeltext/README.md) | 1:20 | [Thumbnail](folge-09-notizen-am-bibeltext/youtube-thumbnail.jpg) |
| 10 | [Ausarbeitungen auf dem Board organisieren](folge-10-ausarbeitungen-organisieren/README.md) | 0:43 | [Thumbnail](folge-10-ausarbeitungen-organisieren/youtube-thumbnail.jpg) |
| 11 | [Eine Ausarbeitung für den Einsatz vorbereiten](folge-11-ausarbeitungen-bearbeiten/README.md) | 0:47 | [Thumbnail](folge-11-ausarbeitungen-bearbeiten/youtube-thumbnail.jpg) |
| 12 | [Notizen und Ausarbeitungen weitergeben](folge-12-dokumente-teilen/README.md) | 0:56 | [Thumbnail](folge-12-dokumente-teilen/youtube-thumbnail.jpg) |
| 13 | [Notizen importieren und exportieren](folge-13-notizen-import-export/README.md) | 1:37 | [Thumbnail](folge-13-notizen-import-export/youtube-thumbnail.jpg) |
| 14 | [Die Bibelausgaben in Akribos](folge-14-bibelausgaben/README.md) | 1:24 | [Thumbnail](folge-14-bibelausgaben/youtube-thumbnail.jpg) |
| 15 | [Feedback an Akribos geben](folge-15-feedback/README.md) | 0:43 | [Thumbnail](folge-15-feedback/youtube-thumbnail.jpg) |
| 16 | [PDF-Layouts wählen und vergleichen](folge-16-pdf-layouts/README.md) | 0:45 | [Thumbnail](folge-16-pdf-layouts/youtube-thumbnail.jpg) |
| 17 | [Die Akribos-App kennenlernen](folge-17-app-rundgang/README.md) | 0:36 | [Thumbnail](folge-17-app-rundgang/youtube-thumbnail.jpg) |
| 18 | [Auf einem E-Book-Reader lesen](folge-18-eink-reader/README.md) | 0:32 | [Thumbnail](folge-18-eink-reader/youtube-thumbnail.jpg) |
| 19 | [Johannes in zwei Wochen](folge-19-leseplan-erstellen/README.md) | 1:04 | [Thumbnail](folge-19-leseplan-erstellen/youtube-thumbnail.jpg) |
| 20 | [Am Rechner anfangen, am Handy weiterlesen](folge-20-leseplan-app/README.md) | 0:55 | [Thumbnail](folge-20-leseplan-app/youtube-thumbnail.jpg) |
| 21 | [Einen Lesetag nachholen](folge-21-lesetag-nachholen/README.md) | 0:45 | [Thumbnail](folge-21-lesetag-nachholen/youtube-thumbnail.jpg) |
| 22 | [Ein Leseplan für den Hauskreis](folge-22-leseplan-teilen/README.md) | 0:44 | [Thumbnail](folge-22-leseplan-teilen/youtube-thumbnail.jpg) |

Die Folgen 19 bis 22 begleiten den Leseplan **Johannes in zwei Wochen**. Du kannst im [Browser einen Plan erstellen](folge-19-leseplan-erstellen/README.md), [am Handy weiterlesen](folge-20-leseplan-app/README.md), [einen verpassten Lesetag nachholen](folge-21-lesetag-nachholen/README.md) oder [eine Vorlage für den Hauskreis teilen](folge-22-leseplan-teilen/README.md).

## Videos lokal rendern

1. Klone das Repository mit Git. Die vollständigen WAV-Tonspuren sind als normale Dateien enthalten. Git LFS, ein Zugang zu Runway, ein Akribos-Konto und ein Webserver sind für den Videoschnitt entbehrlich.
2. Installiere die [Schriftarten](#schriftarten-installieren) und starte die Editoren bei Bedarf neu.
3. Verwende Python ab 3.10, FFmpeg mit `ffprobe` sowie die Kommandozeilenprogramme `effectcraft-cli` und `filmcraft-cli`. Unter Linux erkennt der [Renderer](scripts/render.py) auch die Flatpaks `ai.storyteller.effectcraft` und `ai.storyteller.filmcraft`. Getestet mit EffectCraft 0.26.0 und FilmCraft 0.21.1 unter Linux.

Führe die Befehle im Hauptordner aus. Die erste Prüfung läuft auch ohne installierte Editoren.

```sh
python3 scripts/render.py --check
python3 scripts/render.py 7
python3 scripts/render.py --verify 7
```

Danach findest du im Ordner der Folge den Film `folge-07.mp4` sowie die von FilmCraft verwendeten ProRes-Clips unter `media/`. Jede Folge wird zunächst in einem leeren Arbeitsordner gebaut. Erst nach der Prüfung übernimmt das Skript die Ergebnisse. Für einen schon vorhandenen Export ist `--replace` nötig.

| Was du erstellen möchtest | Befehl |
| --- | --- |
| Die vier Leseplanfolgen als MP4 | `python3 scripts/render.py --mp4-only --output ../ausgabe 19 20 21 22` |
| Alle Folgen mit Schnittclips | `python3 scripts/render.py` |
| Folgen 1 und 7 erneut exportieren | `python3 scripts/render.py --replace 1 7` |
| Nur fertige Filme in einem eigenen Ordner | `python3 scripts/render.py --mp4-only --output ../ausgabe` |
| Die fertigen Filme dort prüfen | `python3 scripts/render.py --verify --mp4-only --output ../ausgabe` |

Plane für einen vollständigen Export zusätzlich zu den Quellen Platz für 250 ProRes-Clips und 22 Filme ein. Bei `--mp4-only` bleiben die Zwischenclips nur während des Exports der jeweiligen Folge erhalten. Bei bereits vorhandenen Schnittclips aktualisiert dieser Modus nur den Film. Vor dem Arbeiten im FilmCraft-Projekt alle Clips im Folgenordner neu erzeugen.

### Am Schnitt arbeiten

EffectCraft enthält die Texte, Bewegungen, Ausschnitte und Übergänge. FilmCraft kombiniert die Bildclips mit den drei Tonspuren. Zum erneuten Rendern der vorhandenen Aufnahmen reichen die Projektdateien und ihre Quellen. Wer von Hand rendert, legt im Folgenordner zuerst den Ordner `media/` an und rendert die vollständige Warteschlange in EffectCraft. Danach das FilmCraft-Projekt öffnen. Nach dem Speichern mit `python3 scripts/project_paths.py folge-07-verse-markieren-und-kopieren` die relativen Pfade wiederherstellen und mit `python3 scripts/render.py --check` prüfen.

Die Videos und temporäre Renderordner sind in `.gitignore` ausgeschlossen. Mit `python3 scripts/check-sources.py` kannst du nach `git add` prüfen, ob alle Quellen erfasst und die Videos ausgeschlossen sind. GitHub Actions prüft das bei jedem Push und Pull Request. Bitte keine Videoexporte mit `git add -f` hinzufügen. Ausgaben für die Website werden als separates Medienpaket außerhalb der Git-Historie bereitgestellt.

### Neue Aufnahmen

Für die Aktualisierung vom 15. Dezember 2026 verwenden wir [Akribos Web 2.0.4](https://github.com/akribos-biblestudy/akribos/tree/v2.0.4) und [Akribos App 1.0.1](https://github.com/akribos-biblestudy/akribos-app/tree/v1.0.1). Unveränderte Browserbilder aus der früheren Produktion bleiben erhalten. Die Anleitung im jeweiligen Ordner `capture/` nennt die benötigten Werke und Beispieldaten.

| Aufnahme | Anleitung |
| --- | --- |
| Browserbilder der Folgen 19, 21 und 22 | [Zwei Gastprofile mit festem Beispielkalender](folge-19-leseplan-erstellen/capture/README.md) |
| Gerätewechsel in Folge 20 | [Lokales Demokonto und Abgleich mit der App-Schnittstelle](folge-20-leseplan-app/capture/README.md) |
| App-Bilder der Folgen 01, 17, 18, 20 und 21 | [Flutter-Aufnahmen mit lokalen Beispieldaten](folge-17-app-rundgang/capture/README.md) |
| G25 in Folge 05 und PDF-Seiten in Folge 16 | [Suche in der aktuellen Elberfelder](folge-05-strong-suche/capture/README.md) · [PDF-Aufnahmen](folge-16-pdf-layouts/capture/README.md) |

Die Bildgrößen und Ausschnitte müssen zur Animation passen. Nach einer Änderung der Fokuswerte in `episode.json` die Kompositionen in EffectCraft entsprechend nachführen und den Klickring beim gesprochenen Stichwort prüfen. Die Renderwarteschlange liest die Animation aus der `.ecproj`-Datei. Die Vorschaubilder für die Folgen 16 bis 22 entstehen mit `python3 scripts/render-covers.py` aus den aktuellen Aufnahmen und den mitgelieferten Schriften. Dafür wird zusätzlich Pillow benötigt.

### Nach der Bereinigung der Git-Historie

Die Commit-IDs der früheren Stände haben sich geändert. Für bestehende Klone empfiehlt sich ein frischer Klon in einem neuen Ordner. Eigene unveröffentlichte Änderungen vorher sichern und gezielt als Patches übernehmen. Alte Branches nicht mit der bereinigten Historie zusammenführen, sonst kommen die früheren Videoverweise zurück.

## Schriftarten installieren

Installiere [Akribos Text Regular](fonts/akribos-text-regular.ttf) und [Akribos Text SemiBold](fonts/akribos-text-semibold.ttf) einmal pro Benutzerkonto. Die EffectCraft-Projekte verwenden für die Szenentitel außerdem [Noto Sans Bold](fonts/noto-sans/NotoSans-Bold.ttf) und im Intro auch [Noto Sans Regular](fonts/noto-sans/NotoSans-Regular.ttf). [Lizenz von Noto Sans](fonts/noto-sans/OFL.txt) Starte EffectCraft nach der Installation neu. Die Schriftlizenz liegt bei den Dateien. [SIL Open Font License](fonts/OFL.txt)

**Linux** – Öffne ein Terminal im Hauptordner dieses Repos und führe aus:

```sh
font_dir="${XDG_DATA_HOME:-$HOME/.local/share}/fonts/Akribos"
install -d "$font_dir"
install -m 644 fonts/*.ttf fonts/noto-sans/*.ttf "$font_dir/"
fc-cache -f "$font_dir"
fc-list 'Akribos Text' family style
```

Die letzte Zeile sollte **Regular** und **SemiBold** anzeigen.

**Windows** – Markiere die TTF-Dateien aus `fonts/` und `fonts/noto-sans/` im Explorer, klicke mit der rechten Maustaste und wähle **Installieren**. Je nach Windows-Version steht der Eintrag unter **Weitere Optionen anzeigen**. [Microsoft-Anleitung](https://support.microsoft.com/en-us/office/add-a-font-b7c5f17c-4426-4b53-967f-455339c564c1)

**macOS** – Ziehe die TTF-Dateien aus `fonts/` und `fonts/noto-sans/` im Finder in die **Schriftsammlung**. [Apple-Anleitung](https://support.apple.com/guide/font-book/install-and-validate-fonts-fntbk1000/mac)

### Zitate und griechische Wörter in den Grafiken von Folge 14

Zum Bearbeiten der sechs SVG-Grafiken von Folge 14 brauchst du zusätzlich **Liberation Serif Regular**. Die bereits exportierten PNGs kannst du mit den installierten Akribos-Schriften direkt in EffectCraft und FilmCraft verwenden. [Liberation Serif Regular](fonts/liberation-serif/LiberationSerif-Regular.ttf) · [Schriftlizenz](fonts/liberation-serif/OFL.txt)

Unter **Linux** installierst du die zusätzliche Schrift vom Repo-Hauptordner aus mit diesen Befehlen.

```sh
font_dir="${XDG_DATA_HOME:-$HOME/.local/share}/fonts/Akribos"
install -d "$font_dir"
install -m 644 fonts/liberation-serif/LiberationSerif-Regular.ttf "$font_dir/"
fc-cache -f "$font_dir"
fc-match 'Liberation Serif:style=Regular'
```

Unter **Windows** öffnest du im Explorer `fonts/liberation-serif`, klickst mit der rechten Maustaste auf `LiberationSerif-Regular.ttf` und wählst **Installieren**. Unter **macOS** ziehst du diese Datei aus dem Finder in die **Schriftsammlung**. Starte deinen Grafikeditor anschließend neu.

## Weitere Folgen

Die gemeinsamen Hintergründe und das Logo liegen unter [seriengrafik/](seriengrafik/). Als Vorlage für einen neuen Schritt eignet sich die [Orientierungsfolge](folge-02-orientierung/README.md). Die Szenendatei `episode.json` ordnet jeder Einstellung einen Titel, eine Aufnahme und einen Bildausschnitt zu. In `voiceover/szenenzeiten.json` stehen die jeweiligen Startbilder und die Zeitpunkte für die Klickmarkierungen. Die Capture-Anleitung jeder Folge beschreibt die benötigten Beispieldaten, die Zugangsdaten als Umgebungsvariablen und den Aufruf des Aufnahme-Skripts.

Für die Sprecherstimme verwende in Runway **Eleven v4** und **Charlie Chatlin – Real & Casual**. Über **Reuse settings** kannst du die Einstellungen einer vorhandenen Aufnahme übernehmen. Für die Betonung auf dem **i** gib den Namen im gesprochenen Satz als `/aˈkʁiːbɔs/` ein. Als Hörvergleich dient [Variante 3 der Ausspracheprobe](sprecher/README.md). Prüfe die Aufnahme im vollständigen Satz. Im Bild, im lesbaren Sprechertext und in den Untertiteln steht **Akribos**. Die Untertitel jeder Anleitung liegen als deutsche SRT-Datei im Ordner `voiceover/`.
