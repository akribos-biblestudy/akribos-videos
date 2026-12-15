# Aufnahmen für die PDF-Layouts

[Aufnahmeskript](capture.mjs) und [Szenen](../episode.json) zeigen den Weg vom Kontomenü über die drei PDF-Beispiele bis zum fertigen Export.

Diese Fassung wurde mit Akribos Web 2.0.4 und Typst 0.15.1 aufgenommen. Alle drei Beispielseiten stammen direkt aus den im Konto verlinkten PDFs mit der aktuellen Leseschrift „Akribos Text“. Das letzte Bild zeigt den tatsächlichen Download aus der Ausarbeitung.

## Lokale Demodaten

Starte die Webanwendung lokal mit Typst und einer eigenen Testdatenbank. Verwende ein Passwortkonto mit der Endung `@demo.invalid`, einer abgeschlossenen Produkttour und einer eigenen Ausarbeitung. Die Aufnahmen zeigen „Lea Beispiel“, die Werke ELB1905 und GERKINGCOMMENTS sowie „In seiner Liebe bleiben“ zu Johannes 15,9. Für eine andere Testausarbeitung gib deren UUID in `AKRIBOS_PDF_DOCUMENT` an. Alle sichtbaren Daten müssen für die Veröffentlichung vorgesehen sein.

Das Skript prüft vorab, dass unter **Mein Konto → PDF-Export** die Studienausgabe gewählt ist. Es speichert vorübergehend das Lesemanuskript und stellt danach die Studienausgabe wieder her. Während der Aufnahme keine weiteren PDF-Exporte mit diesem Konto ausführen. Die Ausarbeitung wird lediglich geöffnet und exportiert.

## Aufnehmen

Du brauchst Node.js ab Version 22, Chromium über Playwright und `pdftoppm` aus Poppler. Installiere Playwright einmal vom Repository-Hauptordner aus.

```sh
npm ci --prefix folge-01-erklaervideo/capture
(cd folge-01-erklaervideo/capture && npx playwright install chromium)
```

Setze `AKRIBOS_URL` auf die lokale Basisadresse, beispielsweise `http://127.0.0.1:5173`, sowie `AKRIBOS_USERNAME` und `AKRIBOS_PASSWORD` in der Umgebung. Speichere keine Zugangsdaten im Repository.

```sh
cd folge-16-pdf-layouts/capture
node capture.mjs --output /tmp/akribos-pdf-vorschau
node capture.mjs --update-framing
```

Die Vorschau lässt die versionierten Bilder unverändert. `--update-framing` aktualisiert alle neun Bilder und die Zielpunkte aus den echten Bedienelementen. Nach Änderungen des Layouts auch die Ausschnitte in `episode.json` und die Animationen im EffectCraft-Projekt prüfen.

Die fünf Browseraufnahmen haben 2880 × 1800 Pixel. Die drei verlinkten A4-Beispiele „Vom Hören zum Tun“ und die aus dem Editor heruntergeladene PDF-Datei werden jeweils auf der ersten Seite mit 155 dpi gerastert. Es werden nur die PNGs übernommen.
