import type { Application } from '../types';

export const APPLICATIONS: Application[] = [
  {
    id: 'app-01',
    area: 1,
    title: 'Bestell-App für ein Café',
    scenario:
      'Ein Café mit Mittagstisch möchte eine kleine Bestell-App. Gäste sollen am Tisch bestellen und bezahlen können. Die Inhaberin arbeitet allein im Service und möchte keine zusätzliche Komplexität.',
    task: 'Formuliere zwei funktionale und eine nicht funktionale Anforderung. Priorisiere jede als Muss, Soll oder Kann und begründe die Priorität kurz.',
    solutionPoints: [
      'Funktional, Muss: Gäste können Speisen und Getränke am Tisch auswählen und bestellen. Ohne diese Funktion gibt es keinen Nutzen.',
      'Funktional, Soll: Die Küche sieht neue Bestellungen sofort auf einem Bildschirm. Wichtig für den Ablauf, kann im Notfall anfangs über einen Ausdruck gelöst werden.',
      'Nicht funktional, Soll: Eine Bestellung ist in unter zwei Sekunden abgeschickt. Das Tempo ist Teil des Mittagsgeschäfts.',
      'Nicht funktional, Kann: Die App ist auch ohne Netzwerk nutzbar. Wünschenswert, aber für den Start nicht zwingend.',
      'Jede Anforderung ist prüfbar formuliert und enthält ein messbares Kriterium.',
    ],
    qualityNote: 'Stark ist eine Antwort, die funktional und nicht funktional klar trennt und die Priorität aus Nutzen und Aufwand ableitet.',
  },
  {
    id: 'app-02',
    area: 2,
    title: 'Architektur für einen Fahrradkurier',
    scenario:
      'Ein Fahrradkurier startet in einer Stadt. Das Team hat fünf Personen, bis zum Start sind acht Wochen. Zuerst werden etwa 200 Bestellungen pro Tag erwartet, später möglicherweise 5.000. Bezahlt wird über einen externen Zahlungsanbieter.',
    task: 'Empfehle eine Architektur und eine Schnittstellenart. Begründe deine Entscheidung mit drei Argumenten und nenne ein Risiko.',
    solutionPoints: [
      'Modularer Monolith mit Schichten: Präsentation, Anwendungslogik, Datenzugriff. Das ist in acht Wochen mit fünf Personen realistisch.',
      'REST-Schnittstelle über HTTPS und JSON für die Verbindung zur App und zum Zahlungsanbieter. Ressourcen wie Bestellungen und Touren werden über URLs und HTTP-Methoden angesprochen.',
      'Argumente: einfache Entwicklung und Betrieb, geringe Netzwerkkomplexität, spätere Aufteilung in Microservices bleibt möglich.',
      'Datenbank relational mit Transaktionen für Bestellungen und Zahlungen.',
      'Risiko: Das Wachstum auf 5.000 Bestellungen pro Tag kann Last erzeugen. Maßnahme: Lasttests, Caching und klare Modulgrenzen, damit der Bestellprozess später getrennt skaliert werden kann.',
    ],
    qualityNote: 'Eine gute Begründung nennt Anforderungen, vergleicht Optionen und bleibt bei einer umsetzbaren Entscheidung. Microservices ohne Not sind hier kein guter Rat.',
  },
  {
    id: 'app-03',
    area: 3,
    title: 'Bestellprozess als Aktivitätsdiagramm',
    scenario:
      'Im Online-Shop bestellt ein Kunde ein Produkt. Das System prüft die Zahlung, das Lager verpackt und versendet. Schlägt die Zahlung fehl, muss der Kunde informiert werden.',
    task: 'Beschreibe ein Aktivitätsdiagramm mit den Bahnen Kunde, System und Lager. Baue eine Entscheidung, eine Parallelisierung und einen Fehlerfall ein.',
    solutionPoints: [
      'Start in der Bahn Kunde: Produkt wählen, Daten eingeben, Zahlung auslösen.',
      'Bahn System: Verfügbarkeit und Zahlung prüfen. Danach Entscheidung „Zahlung erfolgreich?“ mit Bedingungen [ja] und [nein].',
      'Fehlerfall [nein]: Meldung an den Kunden senden, zurück zur Zahlung oder Endknoten „abgebrochen“.',
      'Erfolgsfall [ja]: Fork-Balken. Parallel laufen in der Bahn System „Rechnung erstellen“ und in der Bahn Lager „Ware kommissionieren und verpacken“.',
      'Join-Balken führt beide Zweige zusammen. Danach versendet das Lager, das System informiert den Kunden, Endknoten.',
    ],
    qualityNote: 'Wichtig sind saubere Symbole: Raute mit Bedingungen, Balken für Parallelität, klare Zuständigkeit pro Bahn.',
  },
  {
    id: 'app-04',
    area: 4,
    title: 'Vom ER-Modell zu Tabellen',
    scenario:
      'Ein Kunde kann mehrere Bestellungen aufgeben. Eine Bestellung enthält mehrere Artikel, ein Artikel kann in vielen Bestellungen vorkommen. Für jede Position wird die Menge gespeichert.',
    task: 'Zeichne gedanklich das ER-Modell und überführe es in Tabellen. Nenne Primär- und Fremdschlüssel und begründe die Anzahl der Tabellen.',
    solutionPoints: [
      'Entitäten: Kunde, Bestellung, Artikel. Beziehung Kunde–Bestellung ist 1:n, Bestellung–Artikel ist n:m mit Attribut Menge.',
      'Tabelle kunde: kunde_id als Primärschlüssel, Name, E-Mail.',
      'Tabelle bestellung: bestellung_id als Primärschlüssel, kunde_id als Fremdschlüssel, Datum, Status.',
      'Tabelle artikel: artikel_id als Primärschlüssel, Bezeichnung, Preis.',
      'Zwischentabelle bestellposition: bestellung_id und artikel_id als zusammengesetzter Primärschlüssel, beide einzeln Fremdschlüssel, dazu Menge. Vier Tabellen.',
    ],
    qualityNote: 'Die n:m-Beziehung wird immer über eine Zwischentabelle aufgelöst. Bei 1:n liegt der Fremdschlüssel auf der n-Seite.',
  },
  {
    id: 'app-05',
    area: 5,
    title: 'Anmeldeformular für eine Schulung',
    scenario:
      'Ein Weiterbildungsanbieter braucht ein Formular für Firmenschulungen. Erfasst werden Name, E-Mail, Firma, Wunschtermin und die Bestätigung der Teilnahmebedingungen. Das Formular wird überwiegend am Smartphone ausgefüllt.',
    task: 'Entwirf das Formular und erkläre vier Gestaltungsentscheidungen. Gehe auf Fehlermeldungen und Bedienbarkeit ein.',
    solutionPoints: [
      'Einspaltiges Layout mit sichtbaren Labels über den Feldern; passende Eingabetypen für E-Mail, Text und Datum.',
      'Pflichtfelder werden mit Text gekennzeichnet. Die Teilnahmebedingungen werden über eine Checkbox mit verlinktem Text bestätigt.',
      'Absenden-Knopf mindestens 44 Pixel hoch und klar beschriftet, zum Beispiel „Anmeldung absenden“.',
      'Validierung erst nach dem Absenden, dann konkrete Meldung direkt am Feld. Fehler nicht nur rot markieren, sondern Text ergänzen.',
      'Barrierefreiheit: Kontrast mindestens 4,5 zu 1, Schrift ab 16 Pixeln, sichtbarer Fokus, Bedienung per Tastatur und Screenreader.',
    ],
    qualityNote: 'Gute Antworten verbinden Aufbau, Fehlertoleranz und Barrierefreiheit mit dem Nutzungskontext Smartphone.',
  },
  {
    id: 'app-06',
    area: 6,
    title: 'Testfälle für ein Passwortfeld',
    scenario:
      'Das Passwortfeld akzeptiert Eingaben von 8 bis 20 Zeichen. Mindestens eine Ziffer ist Pflicht. Die Anwendung soll Eingaben außerhalb dieser Regeln klar ablehnen.',
    task: 'Bestimme Äquivalenzklassen und Grenzwerte. Nenne drei Testarten und begründe, warum du sie einsetzt.',
    solutionPoints: [
      'Gültige Klasse: 8 bis 20 Zeichen mit mindestens einer Ziffer, zum Beispiel „abc12345“.',
      'Ungültige Klassen: zu kurz, zu lang, keine Ziffer, leer. Je ein repräsentativer Testfall.',
      'Grenzwerte: 7, 8, 9 Zeichen sowie 19, 20, 21 Zeichen. Zusätzlich ein 8-stelliges Passwort ohne Ziffer.',
      'Unit-Test für die Prüffunktion: schnell und deckt alle Regeln isoliert ab.',
      'Blackbox-Test über die Oberfläche: prüft die sichtbare Meldung und den Ablauf.',
      'Integrationstest mit der Registrierung: stellt sicher, dass ein gültiges Passwort gespeichert und ein ungültiges abgelehnt wird.',
    ],
    qualityNote: 'Wichtig ist die Begründung: Jede Testart deckt ein anderes Risiko ab. Die Grenzwerte gehören direkt an die Ränder.',
  },
  {
    id: 'app-07',
    area: 7,
    title: 'Vereinswebsite: Kosten, Risiko, Änderung',
    scenario:
      'Ein Sportverein möchte eine neue Website. Der Aufwand wird auf 20 Personentage geschätzt, ein Personentag wird mit 8 Stunden zu 80 Euro berechnet. Die Website soll in sechs Wochen online sein. Nach dem Start fällt auf, dass eine englische Sprachversion gewünscht ist.',
    task: 'Berechne die Personalkosten. Nenne einen Meilenstein und ein Risiko mit Maßnahme. Beschreibe den Umgang mit der späten Änderung.',
    solutionPoints: [
      'Personalkosten: 20 Personentage × 8 Stunden × 80 Euro = 12.800 Euro. Sachkosten kommen zusätzlich dazu.',
      'Meilenstein: „Konzept und Inhaltsstruktur freigegeben“ nach zwei Wochen, ohne Dauer, mit klarem Ergebnis.',
      'Risiko: Fehlende Texte und Bilder der Abteilungen. Wahrscheinlichkeit mittel, Schaden hoch, weil der Start wackelt. Maßnahme: Inhaltsplan mit Frist und feste Ansprechperson.',
      'Späte Änderung ist ein Change Request: schriftlich erfassen, Aufwand für Übersetzung und Technik schätzen, Auswirkung auf Zeit und Kosten zeigen.',
      'Der Auftraggeber entscheidet, ob die Sprachversion später kommt oder Budget und Termin angepasst werden. Ergebnis dokumentieren.',
    ],
    qualityNote: 'Trenne klar zwischen Aufwand, Dauer und Kosten. Ein Change Request wird bewertet und entschieden, nicht nebenbei eingebaut.',
  },
  {
    id: 'app-08',
    area: 8,
    title: 'Sicherheitskonzept für einen Login',
    scenario:
      'Ein Kundenportal hat eine Anmeldung mit E-Mail und Passwort. Nach dem Login können Kunden ihre Bestellungen und Adressen sehen. Ein Entwickler hat bisher SQL-Abfragen aus Text zusammengesetzt und Fehlermeldungen ungefiltert ausgegeben.',
    task: 'Nenne fünf Sicherheitsmaßnahmen und begründe jede kurz. Gehe auf Passwörter, Datenbank, Eingaben, Übertragung und Rechte ein.',
    solutionPoints: [
      'HTTPS mit TLS: schützt Passwort, Session-Cookie und Kundendaten auf dem Weg durch das Netz.',
      'Passwort-Hashing mit Argon2 oder bcrypt und individuellem Salt: Passwörter sind nicht rückrechenbar, auch wenn die Datenbank abfließt.',
      'Prepared Statements für alle SQL-Abfragen: Benutzereingaben werden nie als SQL-Code ausgeführt, SQL-Injection wird verhindert.',
      'Inputvalidierung serverseitig und kontextgerechte Ausgabe: verhindert XSS und unerwartete Daten. Fehlermeldungen verraten keine internen Details.',
      'Least Privilege und Datenminimierung: Der Datenbanknutzer hat nur nötige Rechte, Kunden sehen nur eigene Bestellungen, Logs enthalten keine Passwörter.',
    ],
    qualityNote: 'Eine gute Antwort nennt nicht nur Schlagwörter, sondern jeweils den Angriff und die Wirkung der Maßnahme.',
  },
  {
    id: 'app-09',
    area: 9,
    title: 'Schnittstelle zum Parkhaus-Sensor',
    scenario:
      'Eine Parkhaus-App soll anzeigen, wie viele Plätze frei sind. Die Daten kommen von einem Sensor-Gateway pro Parkhaus. Die App fragt alle 30 Sekunden ab.',
    task: 'Beschreibe die Schnittstelle zwischen App und Gateway. Nenne Protokoll, Endpunkt, Authentifizierung, Daten, Fehlerfälle und ein Beispiel.',
    solutionPoints: [
      'Zweck: Aktuelle Anzahl freier Parkplätze je Parkhaus abrufen. Art: REST über HTTPS, Format JSON.',
      'Endpunkt: GET /api/v1/parkhaus/{id}/status. Pfadparameter id ist die Parkhaus-ID.',
      'Authentifizierung: API-Schlüssel im Header oder OAuth-Token; nur lesender Zugriff für die App.',
      'Antwort 200: { "parkhausId": "P1", "frei": 42, "gesamt": 120, "stand": "2026-12-28T10:15:00Z" }.',
      'Fehler: 401 nicht authentifiziert, 404 Parkhaus unbekannt, 429 zu viele Anfragen, 503 Sensor nicht erreichbar. Die App zeigt dann den letzten Stand mit Zeitstempel oder einen Hinweis.',
      'Versionierung über /v1/, Abfrageintervall 30 Sekunden, Antwortzeit und Ausfallverhalten festhalten.',
    ],
    qualityNote: 'Eine Schnittstellenbeschreibung ist vollständig, wenn ein anderes Team damit arbeiten könnte. Beispiel und Fehlerfälle gehören dazu.',
  },
  {
    id: 'app-10',
    area: 10,
    title: 'Wenn die Definition nicht parat ist',
    scenario:
      'Der Prüfer fragt: „Erkläre mir, warum Normalisierung wichtig ist.“ Du kennst die genaue Definition der dritten Normalform in diesem Moment nicht mehr sicher.',
    task: 'Was tust du und was sagst du? Formuliere deinen Einstieg und deinen weiteren Weg.',
    solutionPoints: [
      'Ruhig bleiben, kurz nachdenken und laut denken statt zu schweigen.',
      'Mit dem sicheren Kern beginnen: „Normalisierung beseitigt Redundanz und verhindert Änderungsfehler.“',
      'Ein eigenes Beispiel geben: Kundenname und Adresse in jeder Bestellung. Ändert sich die Adresse, müssten viele Zeilen angepasst werden.',
      'Die Normalformen ableiten: 1NF atomar, 2NF keine teilweise Abhängigkeit, 3NF keine transitive Abhängigkeit. Ein kleines Tabellenbild am Flipchart darf helfen.',
      'Unsicherheit offen benennen: „Bei der genauen Formulierung der 3NF bin ich gerade nicht sicher, aber das Prinzip ist …“',
    ],
    qualityNote: 'Bewertet wird das strukturierte Denken. Ein sicherer Teil, ein Beispiel und ein ehrlicher Umgang mit der Lücke sind besser als Schweigen.',
  },
  {
    id: 'app-11',
    area: 1,
    title: 'MVP für Restaurant-Reservierungen',
    scenario:
      'Ein Start-up möchte Reservierungen für Restaurants digitalisieren. Geplant sind eine App, Treuepunkte, Tischplanung in Echtzeit und Bezahlung. Das Geld reicht zunächst für drei Monate und ein kleines Team.',
    task: 'Beschreibe ein sinnvolles MVP. Welche Funktionen sind enthalten, welche nicht? Wie misst du den Erfolg?',
    solutionPoints: [
      'MVP für ein einzelnes Restaurant: Gast wählt Datum, Uhrzeit und Personenzahl und sendet eine Reservierungsanfrage.',
      'Das Restaurant bestätigt oder lehnt manuell über eine einfache Liste ab. Keine native App, keine Treuepunkte, keine Echtzeit-Tischplanung, keine Bezahlung.',
      'Der Kernnutzen ist testbar: Kommt eine Reservierung sicher beim Restaurant an und spart es telefonische Arbeit?',
      'Messgrößen: Anzahl bestätigter Reservierungen, Zeit bis zur Bestätigung, Abbruchquote, Feedback von Gästen und Personal.',
      'Nach dem Test wird anhand der Daten entschieden, was als Nächstes gebaut wird. Das MVP muss stabil und nutzbar sein, nicht unfertig.',
    ],
    qualityNote: 'Ein MVP ist die kleinste Version mit echtem Nutzen. Es testet eine Annahme und ist kein unfertiges Endprodukt.',
  },
  {
    id: 'app-12',
    area: 6,
    title: 'Release nach Änderung an der Preisberechnung',
    scenario:
      'Kurz vor dem Release ändert ein Teammitglied die Rabattberechnung im Warenkorb. Die Änderung ist klein, betrifft aber Geldbeträge und die Rechnungsstellung.',
    task: 'Welche Maßnahmen und Tests planst du vor dem Merge und vor dem Release? Begründe die Reihenfolge.',
    solutionPoints: [
      'Code-Review vor dem Merge: Eine zweite Person prüft Logik, Rundung, Grenzfälle und Lesbarkeit.',
      'Unit-Tests für die Rabattregeln: gültige Rabatte, kein Rabatt, Grenzwerte, ungültige Werte, Rundung auf Cent.',
      'Integrationstest mit Warenkorb, Datenbank und Rechnungsstellung: Der Rabatt muss überall gleich erscheinen.',
      'Regressionstest der bestehenden Bestell- und Zahlungsfälle, weil die Änderung alte Abläufe beeinflussen kann.',
      'Abnahmetest oder manueller Prüfschritt für den kritischen Bestellprozess. Ergebnisse in der Testdokumentation festhalten, erst dann Release.',
    ],
    qualityNote: 'Die Reihenfolge folgt dem Risiko: erst billig und früh prüfen, dann das Zusammenspiel, dann den Geschäftsprozess.',
  },
];

export const APPLICATION_BY_ID = Object.fromEntries(APPLICATIONS.map((item) => [item.id, item]));
