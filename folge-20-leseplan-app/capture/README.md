# Im Browser anfangen und in der App weiterlesen

Die drei Browserbilder und die sechs App-Bilder entstehen getrennt. Der Browserdurchlauf prüft den Abgleich über die App-Schnittstelle einer lokalen Akribos-Installation. Die Handyansichten stammen aus einem Flutter-Widget-Test mit demselben Beispielplan und festen Daten.

## Browser und Kontoabgleich

Installiere [Playwright und Chromium](../../folge-19-leseplan-erstellen/capture/README.md#voraussetzungen-und-aufruf). Verwende eine isolierte lokale Installation von Akribos Web 2.0.4 mit dem Werk `ELB1905` und für jeden Durchlauf ein frisches Passwortkonto ohne Lesepläne. Für die Aufnahme hatte **Lea Beispiel** die Einführungstour abgeschlossen. Der Anzeigename wird im Bild sichtbar.

Die folgenden Befehle laufen unter Bash im Hauptordner des Video-Repositories. Passe die lokale Portnummer an. `--account` akzeptiert ausschließlich einen lokalen Host.

```bash
(
  export AKRIBOS_URL=http://127.0.0.1:5173 AKRIBOS_BIBLE=ELB1905
  read -r -p 'E-Mail des Demokontos ' AKRIBOS_USERNAME
  read -rs -p 'Passwort des Demokontos ' AKRIBOS_PASSWORD
  echo
  export AKRIBOS_USERNAME AKRIBOS_PASSWORD
  node scripts/capture-plans.mjs --account --output /tmp/akribos-leseplaene \
    --frames /tmp/akribos-leseplaene/kontobilder.json
)
```

Das Skript legt **Johannes in zwei Wochen** im Demokonto an und markiert Johannes 1–4 im Reader als gelesen. Ein zweiter Client liest über `/api/reading-plans` den Stand des Kontos und meldet anschließend Johannes 5–6 als gelesen. Der Browser übernimmt diese Änderung über „Jetzt abgleichen“. Der Plan bleibt im Demokonto gespeichert.

Prüfe in Bild 02 „1 von 6 gelesen“ und Johannes 5–6. In Bild 09 müssen „2 von 6 gelesen“ und Johannes 7–9 stehen. Die Übersetzung und die geöffneten Tabs können auf den Geräten unterschiedlich sein.

## App-Aufnahmen

Für die Bilder 03 bis 08 benötigst du den [Flutter-Aufbau aus Folge 17](../../folge-17-app-rundgang/capture/README.md). Der Aufruf erstellt alle mobilen Beispielbilder der Serie.

```sh
python3 scripts/capture-mobile.py ../akribos-app --output /tmp/akribos-leseplaene
```

Die Aufnahmen zeigen in Akribos App 1.0.1 den Weg über „Mehr“ und „Lesepläne“ zum ersten offenen Abschnitt. „Im Reader lesen“ öffnet Johannes 5. Prüfe, dass unter „Details“ zunächst „Joh 6 lesen“ und nach dem letzten Kapitel „Als gelesen markieren“ zu sehen ist. Die Handyansichten verwenden Auszüge aus der Elberfelder 1932.
