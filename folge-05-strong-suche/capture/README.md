# Bildschirmaufnahmen · Strong-Suche auf Griechisch und Hebräisch

Die Bilder 01, 02, 05 und 06 stammen aus einer lokalen Kopie von Akribos Web (`0d93e77`). Für 03 und 04 wurde die öffentliche Suche in Akribos Web 2.0.4 mit der Akribos-Elberfelder 1932 neu aufgenommen. Diese Fassung zählt für G25 **185 Vorkommen in 109 Versen**. Die Zahlen hängen von der Bibelausgabe und den Wortzuordnungen ab.

## Die sechs Bilder nachstellen

Installiere [Playwright und Chromium](../../folge-01-erklaervideo/capture/README.md#einrichtung). Die folgenden Befehle laufen im Hauptordner des Video-Repositories.

1. Stelle lokal die Werke `ELB1905`, `GREEKDE` und `STRONGS_HEBREW` bereit. Achte auf die Zuordnung des ersten „Frieden“ in Johannes 14,27 zu G1515 und des Wortes „Gott“ in 1. Mose 1,1 zu H430.
2. Erzeuge zuerst mit [capture.cjs](capture.cjs) alle sechs Bilder aus dem lokalen Bestand. Das [Profil](profile.json) verwendet zweifache Pixeldichte und für die Statistik eine Fensterbreite von 850 CSS-Pixeln.
3. Ersetze anschließend die Suchbilder 03 und 04 im selben Ausgabeordner. [current-g25.cjs](current-g25.cjs) öffnet als Gast die Suche nach G25 in `AKRIBOS.ELB` und scrollt für die zweite Aufnahme zu „Übersetzt als“.

```sh
AKRIBOS_URL=http://localhost:5173 node folge-05-strong-suche/capture/capture.cjs --output /tmp/akribos-vorschau-05
AKRIBOS_URL=https://akribos.de node folge-05-strong-suche/capture/current-g25.cjs /tmp/akribos-vorschau-05/screenshots
```

Der erste Aufruf legt `screenshots/` unter dem Ausgabeordner an. Der zweite erwartet den vollständigen Zielpfad einschließlich `screenshots/`. Ohne die jeweiligen Ausgabeangaben schreiben beide Skripte direkt in den Folgenordner. Für eine reine Aktualisierung der G25-Bilder genügt der zweite Aufruf.

Prüfe die Ausschnitte in [episode.json](../episode.json). Im ersten Bild markiert der Klickring das erste „Frieden“ im Vers. Das zugehörige `anchorWord` bezeichnet das zweite gesprochene „Frieden“ im Kommentar zur Bedienung.
