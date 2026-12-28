# MEP Lernwerk

Kurze tägliche Lernrunde für die mündliche Ergänzungsprüfung (MEP) im Prüfungsbereich **Planen eines Softwareproduktes** (Fachinformatiker Anwendungsentwicklung, IHK AO 2020). Gebaut für Nico: 15 bis 20 Minuten am iPhone in Safari. Kein Login, kein Backend, alle Daten bleiben in `localStorage` auf dem Gerät.

## Aufbau

- **Heute**: nur „Heute: 1 Ding“ und ein Startknopf. Ein Ding ist eine Runde mit acht Karten.
- **Runde**: sechs Kartentypen im Wechsel: Entscheiden, Lücke füllen, Sortieren, Fehler finden, „Was fehlt?“ und Mini-Fall. Jede Karte hat eine Frage, einen Satz Kontext und höchstens zwei Zeilen Feedback. Die kurze Antwort erscheint erst auf „Antwort zeigen“. Jeder Punkt hat höchstens fünf Wörter. Der Selbstcheck hat zwei Flächen: **Gewusst** und **Nicht gewusst**.
- **Rundenanalyse**: sofort nach der Runde ein Balken je Thema in Grün, Gelb oder Rot und ein Satz, was als Nächstes dran ist.
- **Plan**: Lernplan bis **07.01.2027** (Abnahme des Prüfungsprojekts), pro Tag 15–20 Minuten mit zwei festen Themen. Rote Themen rücken automatisch nach vorn. Die Abnahme steht immer am 07.01.
- **Analyse**: alle 13 Themen als Balken, nächster Schritt, MEP-Rechner (`nötig = 150 − 2 × schriftlich`, Startwert 43) und Zurücksetzen.

## Themen und Inhalte

13 Themen: Lastenheft, Pflichtenheft, Anforderungen, Aufwandsschätzung, Netzplan, Gantt, Machbarkeit, Wirtschaftlichkeit, Risiko, Entwurfsmuster, Datenmodell, Testplan, Abnahme.

Jedes Thema hat einen Mini-Fall und drei weitere Aufgaben. Alle Fälle spielen in Nicos Projekt **HausBoard** (Electric Sphere GmbH, 80 h, Abnahme am 07.01.2027).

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
npm run test:e2e   # Build + Playwright bei 390 × 844, Screenshots in screenshots/
```

Der Klicktest spielt eine komplette Runde mit allen sechs Kartentypen durch, prüft Selbstcheck, Rundenanalyse, Persistenz, Unterbrechen und Fortsetzen, den Plan bis 07.01.2027, den MEP-Rechner, den Reset-Dialog, Manifest, Icons, Service Worker, Offline-Start und reduzierte Bewegung.

## PWA und Export

- `npm run build` erzeugt `dist/` für den Wurzelpfad `/` (Vite `base: "/"`), vorgesehen für `https://mep.hausnsu.de/`.
- `dist/` ist Teil des Repos. Manifest, Icons, Service Worker und Skripte nutzen Wurzelpfade.
- Der Service Worker `/sw.js` legt alle gehashten Dateien in den Cache, startet die App offline und räumt alte Caches auf.
- Upload-Archiv: `tar -czf mep-dist.tgz -C dist .` und über den Upload-Endpunkt des Servers nach `/var/www/mep` bringen. Danach `https://mep.hausnsu.de/` in Safari öffnen und **Teilen → Zum Home-Bildschirm → Hinzufügen** wählen.

## Struktur

```text
src/
  data/        Themen und 53 Aufgaben (HausBoard-Mini-Fälle)
  lib/         Datum, Rundenauswahl, Analyse, Plan, Ablauf, Speicherung, MEP-Rechner
  screens/     Heute, Runde, Rundenanalyse/Analyse, Plan
  components/  Icons
  App.tsx      Navigation, aktive Runde, Reset-Dialog
e2e/           Playwright-Klicktests
scripts/       Chromium-Hilfe und Icon-Erzeugung
screenshots/   Aufnahmen bei 390 × 844
dist/          statischer Export für /
```
