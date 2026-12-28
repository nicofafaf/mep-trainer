# MEP Lernwerk

Eigenständige Lern-App für die mündliche Ergänzungsprüfung (MEP) im Prüfungsbereich **Planen eines Softwareproduktes** (Fachinformatiker Anwendungsentwicklung, IHK AO 2020). Gebaut für Nico: täglich rund 10 bis 15 Minuten am iPhone in Safari. Kein Login, kein Backend, kein Quiz. Alle Daten bleiben in `localStorage` auf dem Gerät.

## Tagesrunde

1. **Begriff des Tages**: ein Begriff, kurz erklärt, mit drei Kernpunkten.
2. **Drei Abrufkarten**: Frage, eigene Antwort eintippen, Antwort abgeben, Musterantwort vergleichen, Selbstcheck „Gewusst / Fast / Nicht gewusst“.
3. **Anwendungsfall**: Aufgabe, eigene Antwort, Musterlösung, freiwillige Selbstbewertung.
4. **Merksatz**: eigenen Satz formulieren, Muster-Merksatz öffnen, Tag abschließen.

## Kartenfächer

| Fach | Wiederholung | Regel |
| --- | --- | --- |
| 0 Heute | neu | Neue Karten starten hier. |
| 1 Morgen | 1 Tag | Nicht gewusst und fast gewusst. |
| 2 3 Tage | 3 Tage | Gewusst aus Fach 0 oder 1. |
| 3 7 Tage | 7 Tage | Gewusst aus Fach 2. |
| 4 14 Tage | 14 Tage | Gewusst aus Fach 3 oder 4. |

Pro Tag werden drei Abrufkarten gewählt: zuerst fällige gelernte Karten, dann neue Karten über die Bereiche verteilt. Reichen beide nicht, werden die nächsten Wiederholungen vorgezogen. Jede Karte hat ID, Bereich 1 bis 10 und eine Musterantwort in Stichpunkten.

## Fortschritt und MEP-Rechner

- Tage in Folge, Tage gelernt, heute fällige Abrufkarten der Tagesrunde.
- Fortschritt je Bereich (durchschnittliches Kartenfach in Prozent) und die drei schwächsten begonnenen Bereiche.
- MEP-Rechner: `nötig = 150 − 2 × schriftlich`, Startwert 43, Eingabe 0 bis 100. Negative Ergebnisse werden als 0 angezeigt.
- „Alles zurücksetzen“ löscht den lokalen Fortschritt nach Bestätigung.

## Inhalte

- 10 Bereiche: Anforderungen, Architektur, UML, Daten, Oberfläche, Tests, Projekt, Sicherheit, Prüfungsaufgaben, Gesprächsverhalten.
- 20 Begriffe des Tages, 63 Abrufkarten, 12 Anwendungsfälle, 12 Merksätze.
- Ein Abdeckungstest prüft, dass alle geforderten Begriffe in den Lerntexten vorkommen.

## Entwicklung und Prüfung

```bash
npm install
npx playwright install chromium
npm run icons      # erzeugt die PNG-Icons in public/icons
npm run dev        # http://localhost:3000
npm test           # Vitest: Fälligkeit, Fächer, Serie, MEP-Rechner, Inhalt, Ablauf
npm run build      # TypeScript-Prüfung + statischer Export in dist/
npm run test:e2e   # Build + Playwright bei 390 × 844, Screenshots in screenshots/
```

Der E2E-Test spielt die Tagesrunde durch, bewertet die Antworten, prüft den Fortschritt nach Reload, die Kartenfächer, den MEP-Rechner, den Zurücksetzen-Dialog, Manifest, Icons, Service Worker, Offline-Start und reduzierte Bewegung. Screenshots liegen unter `screenshots/`.

Hinweis für schlanke Linux-Umgebungen ohne Systembibliotheken: Liegen die benötigten Bibliotheken und Schriftgrundlagen unter `.chromium-libs/`, nutzen Playwright und die Icon-Erzeugung sie automatisch. Das Verzeichnis ist nicht Teil des Projekts. Auf einem normalen Rechner mit installiertem Playwright-Chromium bleibt es einfach leer.

## PWA und statischer Export

- `npm run build` erzeugt `dist/` für den Wurzelpfad `/` (Vite `base: "/"`), vorgesehen für `https://mep.hausnsu.de/`. Skripte, Styles, Icons, Manifest und Service Worker nutzen Wurzelpfade.
- `dist/` ist Teil des Repos, weil genau dieser Ordner ausgeliefert wird. Der Ordner funktioniert nur an einer Domain-Wurzel, nicht in einem Unterordner.
- Das Vite-Plugin schreibt `/sw.js` mit allen gehashten Assets in den Precache. Der Service Worker startet die App offline und räumt alte Caches auf.
- Das Manifest liegt unter `/manifest.webmanifest`, die Icons unter `/icons/`. Apple-Meta-Tags sind enthalten; die App ist als Standalone-App installierbar.
- Ausliefern: den Inhalt von `dist/` an der Wurzel von `https://mep.hausnsu.de` bereitstellen und in Safari öffnen, dann **Teilen → Zum Home-Bildschirm → Hinzufügen** wählen. Nach Änderungen an `src/` immer `npm run build` laufen lassen und `dist/` mit committen.

## Struktur

```text
src/
  data/        Bereiche, Begriffe, Karten, Anwendungsfälle, Merksätze, Abdeckung
  lib/          Datum, Fächerlogik, Tagesablauf, Fortschritt, MEP-Rechner, Speicherung
  screens/      Heute, Karten, Fortschritt
  components/   kleine UI-Bausteine
  App.tsx       Navigation, Zustand, Zurücksetzen-Dialog
e2e/            Playwright-Test
scripts/        Icon-Erzeugung
screenshots/    Aufnahmen bei 390 × 844
dist/           statischer Export für / (eingecheckt)
```
