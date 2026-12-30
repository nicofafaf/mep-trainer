# MEP Lernwerk

Kurze tägliche Lernrunde für die mündliche Ergänzungsprüfung (MEP) im Prüfungsbereich **Planen eines Softwareproduktes** (Fachinformatiker Anwendungsentwicklung, IHK AO 2020). Gebaut für Nico: 15 bis 20 Minuten am iPhone in Safari und am Desktop. Kein Login, kein Backend, alle Daten bleiben in `localStorage` auf dem Gerät.

## Aufbau

- **Prüfung** (Startansicht, erster Reiter, Hauptweg für diese Woche): **Deine Prüfung** zeigt die vier Aufgaben der AP2 vom 25.11.2026 (AMAG GmbH, E-Procurement) mit Wortlaut in kurz, Sprech-Kette („Erst …, dann …, zum Schluss …“) und Lösung in kurzen Stichpunkten. **Mündlich üben** fragt die zwölf Teilaufgaben nacheinander ab: Frage groß, **Antwort zeigen** deckt die Lösung Stichpunkt für Stichpunkt auf, danach **Saß** oder **Nochmal**.
- **Kette** (zweiter Reiter): 40 kleine Karten, je Thema eine geordnete Sprech-Kette mit 4 bis 5 Stichpunkten („Erst …, dann …, zum Schluss …“, je Punkt unter acht Wörter). Zuerst steht die Kette, darunter die Frage. **Drucken / PDF** gibt alle Themen hintereinander auf einem Kompaktblatt aus, ein Thema pro Karte.
- **Mündlich**: Frage groß, laut für sich antworten, **Antwort zeigen** deckt Punkt 1 auf, Tippen auf die Kette oder **Nächster Punkt** deckt Schritt für Schritt weiter auf. Danach nur **Saß** (nächstes Thema) und **Nochmal** (gleiche Frage neu). Keine Punkte, keine Optionen.
- **Heute**: nur „Heute: 1 Ding“ und ein Startknopf. Ein Ding ist eine Runde mit acht Karten.
- **Runde**: sechs Kartentypen im Wechsel: Entscheiden, Lücke füllen, Sortieren, Fehler finden, „Was fehlt?“ und Mini-Fall. Jede Karte hat eine Frage, einen Satz Kontext und eine knappe Begründung. Die kurze Antwort erscheint erst auf „Antwort zeigen“. Der Selbstcheck hat zwei Flächen: **Gewusst** und **Nicht gewusst**. Sortieraufgaben nutzen dieselben kurzen Stichpunkte wie die Kette.
- **Desktop und Handy**: Am Desktop füllt die Lernkarte die verfügbare Fläche mit `min(1100 px, 92 vw)`, zentriert. Frage, Antworten, Zeilen, Kopfzeile und Fortschritt sind deutlich größer; am Handy bleiben Text ab 16 px, Ziele ab 44 px und kein horizontales Scrollen erhalten.
- **Rundenanalyse**: sofort nach der Runde ein Balken je Thema in Grün, Gelb oder Rot und ein Satz, was als Nächstes dran ist.
- **Plan**: Lernplan bis **07.01.2027** (Abnahme des Prüfungsprojekts) über alle 40 Themen, pro Tag 15–20 Minuten mit vier festen Themen. Rote Themen rücken automatisch nach vorn. Die Abnahme steht immer am 07.01.
- **Analyse**: alle 40 Themen als Balken, nächster Schritt, MEP-Rechner (`nötig = 150 − 2 × schriftlich`, Startwert 43) und Zurücksetzen.

## Themen und Inhalte

40 Themen in der Reihenfolge des Lernplans: Lastenheft, Pflichtenheft, Anforderungen, Anforderungsarten, Use Cases, Projekt, Projektrollen, Wasserfallmodell, V-Modell, Scrum, Kanban, Aufwandsschätzung, Netzplan, Gantt, Machbarkeit, Wirtschaftlichkeit, ROI, Nutzwertanalyse, Angebotsvergleich, Kalkulation, Risiko, Qualitätssicherung, UML-Diagramme, Klassendiagramm, Entwurfsmuster, Architektur, Schnittstellen, ER-Modell, Datenmodell, Normalisierung, Testverfahren, Äquivalenzklassen, Testplan, Änderungsmanagement, Datenschutz, Recht, Dokumentation, Wartung, Präsentation, Abnahme.

Die ersten 13 Themen stammen aus dem ursprünglichen Trainer, die 27 weiteren decken die übrigen Felder einer mündlichen Prüfung im Bereich Planen eines Softwareproduktes ab. Jedes Thema hat eine Sprech-Kette für die mündliche Prüfung und einen Mini-Fall; dazu kommen zwei bis vier Auto-Aufgaben mit verschiedenen Typen. Die 19 Sortieraufgaben übernehmen die Stichpunkte der jeweiligen Kette. Jeder Auto-Typ kommt 18- bis 19-mal vor, jeder Mini-Fall einmal: 134 Aufgaben. Alle Fälle spielen in Nicos Projekt **HausBoard** (Electric Sphere GmbH, 80 h, Abnahme am 07.01.2027).

Die Auto-Aufgaben haben je vier fachlich plausible Antworten, Reihenfolgen oder Fehlerstellen. Die richtige Antwort wechselt die Position, die Länge der Optionen verrät sie nicht, und die Begründung nennt kurz, warum die anderen nicht passen.

## Farben und Regeln

- **Grün**: alle Karten des Themas mit „Gewusst“ und automatisch richtig.
- **Gelb**: gemischt, oder „Gewusst“ trotz falscher Antwort.
- **Rot**: alle Karten mit „Nicht gewusst“.
- Eine Runde enthält alle sechs Typen, zwei Zusatzkarten aus den heutigen Themen und nie zwei gleiche Typen hintereinander.
- Die Startseite zeigt nur „Heute: 1 Ding“ und den Startknopf.

## Entwicklung und Prüfung

```bash
npm install
npx playwright install chromium
npm run dev        # http://localhost:3000
npm test           # Vitest: Inhalte, Plan, Rundenauswahl, Analyse, Ablauf, MEP-Rechner
npm run build      # TypeScript-Prüfung + statischer Export in dist/
npm run test:e2e   # Build + Playwright bei 390 × 844 und 1600 × 900, Screenshots in screenshots/
node scripts/measure-layout.mjs after   # Layoutmaße und Screenshots messen (Preview auf 127.0.0.1:4173 nötig)
```

Der Klicktest spielt eine komplette Runde mit allen sechs Kartentypen durch, prüft Selbstcheck, Rundenanalyse, Persistenz, Unterbrechen und Fortsetzen, den Plan bis 07.01.2027, den MEP-Rechner, den Reset-Dialog, Manifest, Icons, Service Worker, Offline-Start und reduzierte Bewegung. `e2e/ansichten.spec.ts` prüft die Ketten-Ansicht samt Druckansicht und den Mündlich-Modus (schrittweises Aufdecken, Tippen, Saß, Nochmal, alle 40 Themen) bei 390 × 844 und 1600 × 900. `before-*` und `after-*` in `screenshots/` zeigen den früheren Vorher/Nachher-Vergleich.

## PWA und Export

- `npm run build` erzeugt `dist/` für den Wurzelpfad `/` (Vite `base: "/"`), vorgesehen für `https://mep.hausnsu.de/`.
- `dist/` ist Teil des Repos. Manifest, Icons, Service Worker und Skripte nutzen Wurzelpfade.
- Der Service Worker `/sw.js` legt alle gehashten Dateien in den Cache, startet die App offline und räumt alte Caches auf.
- Upload-Archiv: `tar -czf mep-dist.tgz -C dist .` und über den Upload-Endpunkt des Servers nach `/var/www/mep` bringen. Danach `https://mep.hausnsu.de/` in Safari öffnen und **Teilen → Zum Home-Bildschirm → Hinzufügen** wählen.

## Struktur

```text
src/
  data/        Themen, 40 Sprech-Ketten, 134 Aufgaben (HausBoard) und Nicos AP2-Prüfung (exam.ts)
  lib/         Datum, Rundenauswahl, Analyse, Plan, Ablauf, Speicherung, MEP-Rechner
  screens/     Heute, Runde, Rundenanalyse/Analyse, Plan
  components/  Icons
  App.tsx      Navigation, aktive Runde, Reset-Dialog
e2e/           Playwright-Klicktests
scripts/       Chromium-Hilfe und Icon-Erzeugung
screenshots/   Aufnahmen bei 390 × 844, 1600 × 900 und Vorher/Nachher-Messung
dist/          statischer Export für /
```
