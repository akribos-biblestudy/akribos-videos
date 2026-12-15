# Lesepläne im Browser aufnehmen

[Das Aufnahmeskript](../../scripts/capture-plans.mjs) erzeugt die Browserbilder der Folgen **19, 21 und 22** in einem Durchlauf. Es verwendet Akribos Web 2.0.4 und zwei frische Gastprofile. Die Einstellungen des normalen Browsers bleiben unverändert.

## Voraussetzungen und Aufruf

Benötigt werden Node.js ab 22 und die Playwright-Version aus Folge 01. Führe die Befehle im Hauptordner von `akribos-videos` aus.

```sh
npm ci --prefix folge-01-erklaervideo/capture
(cd folge-01-erklaervideo/capture && npx playwright install chromium)
AKRIBOS_URL=https://akribos.de AKRIBOS_BIBLE=AKRIBOS.ELB \
  node scripts/capture-plans.mjs --output /tmp/akribos-leseplaene \
  --frames /tmp/akribos-leseplaene/gastbilder.json
```

Der Aufruf legt die PNGs in den jeweiligen Unterordnern `folge-…/screenshots/` im Ausgabeverzeichnis ab. Ohne `--output` schreibt das Skript in die Projektordner. Die optionale Datei aus `--frames` enthält vorgeschlagene Ausschnitte und die im Browser gemessenen Klickpunkte. Für den Schnitt können mehrere Einstellungen aus derselben Aufnahme entstehen. Die dafür gewählten Ausschnitte stehen in [episode.json](../episode.json).

Chromium nimmt ein Fenster von 1280 × 720 CSS-Pixeln mit 1,5-facher Auflösung auf. Die PNGs sind 1920 × 1080 Pixel groß. Sprache und Zeitzone sind `de-DE` und `Europe/Berlin`. Der Beispielkalender ist auf Dezember 2026 festgelegt.

## Das Beispiel nachstellen

Öffne im Kontomenü „Lesepläne“. Ohne vorhandenen Plan erscheint der Editor sofort. Mit einem vorhandenen Plan wählst du „Neuer Plan“. Verwende „Eigene Auswahl“, nenne den Plan **Johannes in zwei Wochen** und wähle Johannes 1 bis 21. Beginne am Montag, dem 14. Dezember 2026, wähle zwei Wochen und lasse nur Montag, Mittwoch und Freitag aktiv.

Schalte „Kapitel nach ihrer Verszahl gewichten“ einmal aus. Die Vorschau zeigt für den 16. Dezember Johannes 5–7. Schalte die Gewichtung wieder ein, um dieselbe Aufteilung wie in den anderen Folgen zu erhalten.

| Lesetag | Datum | Kapitel |
| --- | --- | --- |
| 1 | Mo., 14. Dezember | Johannes 1–4 |
| 2 | Mi., 16. Dezember | Johannes 5–6 |
| 3 | Fr., 18. Dezember | Johannes 7–9 |
| 4 | Mo., 21. Dezember | Johannes 10–12 |
| 5 | Mi., 23. Dezember | Johannes 13–17 |
| 6 | Fr., 25. Dezember | Johannes 18–21 |

Mit „Plan starten“ öffnest du die Übersicht. „Abschnitt lesen“ führt zum ersten Kapitel. Für die späteren Aufnahmen setzt das Skript die Haken über die Oberfläche und öffnet die geteilte Vorlage in einem zweiten Gastprofil.

[Gerätewechsel mit Demokonto](../../folge-20-leseplan-app/capture/README.md) · [Leseverlauf](../../folge-21-lesetag-nachholen/capture/README.md) · [Vorlage teilen](../../folge-22-leseplan-teilen/capture/README.md)
