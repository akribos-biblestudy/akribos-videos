# E-Ink-Darstellung aufnehmen

Die Aufnahmen entstehen mit Akribos App 1.0.1. Der [Flutter-Test](../../scripts/capture-mobile.dart) startet die App mit 660 × 900 logischen Pixeln. Er zeigt Johannes 3,16 in der Elberfelder Bibel 1905 mit einer fiktiven gelben Markierung, öffnet **Mehr → Einstellungen** und schaltet unter **Darstellung** den E-Ink-Modus ein. Anschließend kehrt er zum Lesen zurück, öffnet die Tab-Übersicht und ruft die Textdarstellung auf. Die PNG-Dateien entstehen mit zweifacher Auflösung.

```sh
python3 scripts/capture-mobile.py ../akribos-app
```

Der Aufruf im Wurzelverzeichnis von `akribos-videos` aktualisiert gleichzeitig die App-Bilder der Folgen 01, 17, 20 und 21. Die [Aufnahmeanleitung](../../folge-17-app-rundgang/capture/README.md) beschreibt Abhängigkeiten und Bildquellen. Die Fokusbereiche stehen in [episode.json](../episode.json). Reaktionszeit und Bildwiederholung eines konkreten E-Book-Readers lassen sich aus den Widget-Aufnahmen nicht ableiten.
