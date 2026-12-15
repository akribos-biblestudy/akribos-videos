# Aufnahmen für „Stellensammlungen“

Die Bilder stammen aus echten Ansichten der deutschen Akribos-Web-App. Für diese Folge wurde eine lokale Kopie mit dem fiktiven Konto **Lea Beispiel** in Chromium aufgenommen. Die PNGs in [screenshots/](../screenshots/) sind die Originalaufnahmen mit zweifacher Pixeldichte. Die Ausschnitte, die Positionen der Fokussignale und ihre gesprochenen Auslöser stehen in [episode.json](../episode.json) (Bildpositionen in Originalpixeln).

## Beispieldaten

Die Aufnahme entstand unter Akribos Web 2.0.4. Verwende für jeden Durchlauf ein frisches lokales Demokonto mit abgeschlossener Produkttour, ohne Stellensammlungen und mit ELB1905 als Standardbibel. Die gezeigte Fassung verwendet 115 % Leseschrift. Die Anmeldung und alle Schreibvorgänge gehören in eine isolierte lokale Testinstanz.

Das Skript legt **Licht und Leben** an und erfasst zuerst die leere Sammlung mit dem eingetragenen Bereich Johannes 1,4–5. Nach dem Klick überprüft es beide Einträge und fotografiert das Ergebnis. Anschließend prüft es am Vers Johannes 8,12, dass die Sammlung im Versmenü noch **keinen Haken** hat. Es fügt den Vers hinzu, öffnet die Sammlung erneut und speichert den Beispielkommentar zu Johannes 1,4. Für die Ansicht **Mitglieder** wird nur eine fiktive Adresse eingetragen. Das Skript verschickt keine Einladung und veröffentlicht die Sammlung nicht.

## Erneut aufnehmen

Im Hauptordner des Video-Repos installierst du einmal die gemeinsame Browser-Abhängigkeit:

```sh
npm ci --prefix folge-01-erklaervideo/capture
(cd folge-01-erklaervideo/capture && npx playwright install chromium)
```

Setze `AKRIBOS_URL` auf die Adresse der vorbereiteten Akribos-Installation und setze `AKRIBOS_USERNAME` und `AKRIBOS_PASSWORD` für das Demokonto. Im Ordner dieser Anleitung kannst du die Szenen auflisten oder zum Vergleich in ein anderes Verzeichnis schreiben:

```sh
node capture.mjs --list
node capture.mjs --output /tmp/akribos-folge-08-probe
```

Mit `--shot 5` wird nur Szene 5 mit beiden Bildern ausgegeben. Auch bei einer einzelnen Szene durchläuft das Skript die gesamte Aufnahme mit allen beschriebenen Schreibvorgängen. Ohne `--output` landen die Aufnahmen wieder im Folgenordner. Bei einer geänderten Oberfläche übernimmt `--update-framing` die von den sichtbaren Bedienelementen abgeleiteten Ausschnitte in `episode.json`. Prüfe die neu gesetzten Ausschnitte im Bild, bevor du sie in die EffectCraft-Komposition übernimmst. Die bestehenden Masken und Fokussignale in einem manuell gespeicherten EffectCraft-Projekt bleiben eigenständig editierbar.

Namen und Referenzen für das Demokonto kannst du in [targets.json](targets.json) ändern. EffectCraft verwendet die gespeicherten PNG-Dateien für die Bildgestaltung.

## Zusätzliche Bilder in EffectCraft

Die Komposition „05 · Bildausschnitt“ wechselt nach dem Klick ab dem lokalen Bild 147 zum gespeicherten Ergebnis (`afterImage`). Die Komposition „06 · Bildausschnitt“ zeigt zunächst die Aufnahme aus Szene 1 im Ausschnitt um Vers 12 (`beforeImage`). Ab dem lokalen Bild 110 ist das ausgeklappte Versmenü zu sehen. Die zugehörigen Bildpunkte stehen in `episode.json`. Prüfe beim erneuten Aufnehmen den vom Skript ausgegebenen Wert „Versnummer“ und die beiden Klickringe dieser Szene.
