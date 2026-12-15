# App-Rundgang aufnehmen

Die sieben PNG-Dateien entstehen in der echten Flutter-Oberfläche von Akribos. Die Testkamera verwendet 414 × 850 logische Pixel und nimmt mit doppelter Auflösung auf. Die Aufnahme läuft ohne Benutzerkonto, Smartphone oder Server.

## Aufnahmen wiederholen

Der Aufruf erfolgt im Wurzelverzeichnis von `akribos-videos`. Benötigt werden Python 3, Flutter und ein separater Checkout von `akribos-app`. Die aktuelle Aufnahme verwendet [Akribos App 1.0.1](https://github.com/akribos-biblestudy/akribos-app/tree/v1.0.1).

```sh
python3 scripts/capture-mobile.py ../akribos-app
```

Der [Aufnahmestarter](../../scripts/capture-mobile.py) kopiert die benötigten App-Dateien in ein temporäres Projekt. Er prüft die Paketversionen aus `pubspec.lock`, startet den [Widget-Test](../../scripts/capture-mobile.dart) und prüft die Abmessungen aller Bilder, bevor er die Aufnahmen in den Folgen 01, 17, 18, 20 und 21 ersetzt. Der App-Checkout bleibt unangetastet. Mit `--offline` verwendet Flutter nur lokal verfügbare Pakete. Mit `--output /pfad/zur/kontrolle` erhältst du eine separate Vorschau.

Die PNGs liegen bereits im Video-Repository. Zum Rendern der bestehenden Aufnahmen brauchst du keinen App-Checkout. Für den Nachbau der Aufnahmen liefert die App das Layout, die Bedienelemente, die Leseschrift und das Logo. Die Android-Schrift Roboto stammt aus dem Flutter-SDK. In der temporären Projektkopie bindet der Starter Roboto auch für die Filterchips explizit ein. Ohne diese Angabe würde die Flutter-Testumgebung stattdessen schwarze Platzhalter zeichnen. Displayrahmen, Uhrzeit und Systemleisten sind kein Teil der App.

## Demonstrationsdaten

Die [Testdaten](../../scripts/capture-mobile.json) stammen aus dem lokalen Akribos-Testsystem. Sie enthalten öffentliche Auszüge aus der Elberfelder Bibel 1905 und Luther 1912. Die Tests zeigen Psalm 118, die Suche nach „Liebe“, die Wortstudie zu „geliebt“ in Johannes 3,16 und zwei frei erfundene Notizen zu Psalm 118. Das Smartphone in Folge 01 zeigt 1. Könige 8 in der dunklen Ansicht. Die Wortstudie öffnet sich durch einen echten Tipp auf das Wort im gerenderten Absatz.

Die Bibeltexte stammen aus `/api/reader/bibles/{Werk}/{Buch}/{Kapitel}` für die Werke `ELB1905STR` und `LUTH1912`. Die Suche verwendet die ersten vier Treffer von `/api/reader/search?q=Liebe&resource=ELB1905STR`. Die Lexikondaten stammen aus der lokalen Testausgabe von `/api/strong/G25`. Die Beispieldaten enthalten keine Sitzungs- oder Kontoinformationen.

Bild 06 zeigt die gefilterte Notizliste zu Psalm 118, Bild 07 den geöffneten Dialog „Bibliothek filtern“. Die letzte Einstellung verwendet erneut Bild 06. Prüfe die Reihenfolge von Filtersymbol, „Aktuelles Kapitel“ und dem Ergebnis „Psalm 118“. Die Planansichten und die Kapitel Johannes 5 und 6 in der Elberfelder 1932 sind in [Folge 20](../../folge-20-leseplan-app/capture/README.md) beschrieben.

Bei einer neuen App-Version die tatsächliche Position der Schaltflächen anhand der Testausgabe mit [episode.json](../episode.json) vergleichen. Die ausgegebenen Koordinaten beziehen sich auf die fertigen PNGs.
