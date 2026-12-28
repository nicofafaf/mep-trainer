import type { RecallCard } from '../types';

/**
 * 63 Abrufkarten. Jede Karte hat eine ID, einen Bereich und eine Musterantwort in Stichpunkten.
 * Neue Karten werden über die Bereiche verteilt in die Tagesrunde aufgenommen.
 */
export const CARDS: RecallCard[] = [
  // Bereich 1 – Anforderungen
  {
    id: 'anf-01',
    area: 1,
    prompt: 'Erkläre den Unterschied zwischen funktionalen und nicht funktionalen Anforderungen. Nenne je ein Beispiel.',
    answerPoints: [
      'Funktionale Anforderung: Was das System tut, welche Funktion oder welches Verhalten es bietet.',
      'Beispiel: Ein Nutzer kann sich mit E-Mail und Passwort anmelden.',
      'Nicht funktionale Anforderung: Wie oder wie gut das System es tut, also eine Qualitätseigenschaft.',
      'Beispiel: Eine Antwort kommt in unter einer Sekunde oder das System ist zu 99 Prozent verfügbar.',
      'Beide Arten müssen prüfbar formuliert sein.',
    ],
  },
  {
    id: 'anf-02',
    area: 1,
    prompt: 'Nenne drei Techniken zur Anforderungserhebung und je einen Vor- und Nachteil.',
    answerPoints: [
      'Interview: tiefe Einblicke und Rückfragen möglich; kostet Zeit und hängt an wenigen Personen.',
      'Workshop: gemeinsame Klärung und schnelle Entscheidungen; Termin mit vielen Beteiligten ist schwer.',
      'Fragebogen: viele Personen werden erreicht; keine Rückfragen, Missverständnisse bleiben leicht.',
      'Beobachtung: zeigt den echten Arbeitsablauf; kann die Arbeitenden stören.',
      'Prototyp: frühes Feedback und bessere Vorstellung; braucht Zeit und kann Erwartungen wecken.',
    ],
  },
  {
    id: 'anf-03',
    area: 1,
    prompt: 'Was bedeuten Muss-, Soll- und Kann-Anforderungen?',
    answerPoints: [
      'Muss: zwingend erforderlich. Ohne sie ist das Produkt nicht abnahmefähig.',
      'Soll: wichtig, aber nicht lebensnotwendig. Abweichungen müssen begründet werden.',
      'Kann: optional oder wünschenswert. Umsetzung nur, wenn Zeit und Budget es erlauben.',
      'Die Priorisierung hilft bei Zielkonflikten zwischen Umfang, Zeit und Kosten.',
    ],
  },
  {
    id: 'anf-04',
    area: 1,
    prompt: 'Welche fünf Machbarkeitsarten prüfst du vor dem Projektstart?',
    answerPoints: [
      'Technisch: Ist die Lösung mit vorhandener Technik und Know-how umsetzbar?',
      'Wirtschaftlich: Steht der Nutzen in einem sinnvollen Verhältnis zu den Kosten?',
      'Rechtlich: Sind Datenschutz, Verträge und Gesetze eingehalten?',
      'Organisatorisch: Passen Abläufe, Personal und Verantwortlichkeiten?',
      'Zeitlich: Ist der Termin mit den verfügbaren Ressourcen realistisch?',
    ],
  },
  {
    id: 'anf-05',
    area: 1,
    prompt: 'Was ist ein MVP und was ist er nicht?',
    answerPoints: [
      'MVP heißt Minimum Viable Product: die kleinste nutzbare Version, die eine Kernidee testet.',
      'Es enthält genug Wert für echte Nutzer und liefert messbares Feedback.',
      'Ein MVP ist nicht einfach eine unfertige oder fehlerhafte Version.',
      'Ein MVP ist auch nicht das Endprodukt mit allen Funktionen.',
    ],
  },
  {
    id: 'anf-06',
    area: 1,
    prompt: 'Welche Stakeholder sind bei einem Online-Shop typisch, und warum analysierst du sie?',
    answerPoints: [
      'Typisch: Kundschaft, Auftraggeber, Lager, Support, IT-Betrieb, Datenschutz, Marketing, Zahlungsdienstleister.',
      'Du erkennst Erwartungen, Einfluss und Betroffenheit der Beteiligten.',
      'Frühe Einbindung verhindert Konflikte und späte Änderungen.',
      'Widersprüchliche Interessen werden sichtbar und lassen sich priorisieren.',
    ],
  },

  // Bereich 2 – Architektur
  {
    id: 'arch-01',
    area: 2,
    prompt: 'Erkläre Monolith und Microservices. Nenne je einen Vor- und Nachteil.',
    answerPoints: [
      'Monolith: eine Anwendung, die als eine Einheit gebaut und ausgeliefert wird.',
      'Vorteil: einfacher Aufbau, einfaches Testen und Ausliefern. Nachteil: Kopplung und schwereres Skalieren einzelner Teile.',
      'Microservices: kleine, unabhängig auslieferbare Dienste entlang fachlicher Grenzen, oft mit eigenen Daten.',
      'Vorteil: unabhängige Skalierung und Teams. Nachteil: Netzwerkfehler, Betrieb und Tests werden aufwendiger.',
    ],
  },
  {
    id: 'arch-02',
    area: 2,
    prompt: 'Was bedeutet Statusfreiheit bei REST, und warum ist sie wichtig?',
    answerPoints: [
      'Der Server speichert keinen Sitzungszustand zwischen zwei Anfragen.',
      'Jede Anfrage enthält alle nötigen Angaben, zum Beispiel ein Token und die gewünschte Ressource.',
      'Dadurch lassen sich Anfragen leicht auf mehrere Server verteilen.',
      'Wiederholungen und Lastverteilung werden einfacher; ein Serverausfall verliert keinen Sitzungszustand.',
    ],
  },
  {
    id: 'arch-03',
    area: 2,
    prompt: 'Ordne die HTTP-Methoden zu: Daten lesen, neu anlegen, ersetzen, ändern, löschen. Welche sind sicher oder idempotent?',
    answerPoints: [
      'GET liest Daten. Sicher und idempotent, ändert nichts.',
      'POST legt neu an. Nicht idempotent, mehrere Aufrufe können mehrere Datensätze erzeugen.',
      'PUT ersetzt eine Ressource vollständig. Idempotent.',
      'PATCH ändert einen Teil. Nicht immer idempotent, hängt von der Änderung ab.',
      'DELETE löscht eine Ressource. Idempotent, ein zweiter Aufruf ändert das Ergebnis nicht.',
    ],
  },
  {
    id: 'arch-04',
    area: 2,
    prompt: 'Wann nutzt du SOAP, wann GraphQL, wann REST?',
    answerPoints: [
      'SOAP: strenger Vertrag über WSDL, XML, eingebaute Sicherheits- und Transaktionsstandards; typisch für Bestands- und Unternehmenssysteme.',
      'GraphQL: Der Client braucht unterschiedliche Feldkombinationen; ein Endpunkt liefert genau die gewählten Felder und vermeidet Über- oder Unterabfragen.',
      'REST: ressourcenorientierte Schnittstelle mit HTTP-Methoden, gut cachefähig und einfach zu verstehen.',
      'Entscheidung nach Anforderungen: Vertragssicherheit, Flexibilität der Abfragen, Einfachheit und vorhandene Systeme.',
    ],
  },
  {
    id: 'arch-05',
    area: 2,
    prompt: 'Nenne drei Entwurfsmuster und das Problem, das sie lösen.',
    answerPoints: [
      'Singleton: stellt sicher, dass es genau eine Instanz gibt, zum Beispiel für eine Konfiguration.',
      'Factory: kapselt die Erzeugung von Objekten, der Client kennt die konkrete Klasse nicht.',
      'Observer: informiert mehrere Beobachter automatisch, wenn sich ein Subjekt ändert.',
      'Repository: kapselt den Zugriff auf Daten und trennt Fachlogik von der Datenbank.',
      'Adapter: übersetzt zwischen zwei nicht kompatiblen Schnittstellen.',
      'Strategy: macht austauschbare Algorithmen hinter einer gemeinsamen Schnittstelle verfügbar.',
    ],
  },
  {
    id: 'arch-06',
    area: 2,
    prompt: 'Erkläre Kopplung und Kohäsion. Welche Werte sind gut?',
    answerPoints: [
      'Kopplung ist die Abhängigkeit zwischen Bausteinen. Niedrige Kopplung ist gut.',
      'Kohäsion ist der inhaltliche Zusammenhalt innerhalb eines Bausteins. Hohe Kohäsion ist gut.',
      'Geringe Kopplung erleichtert Austausch und Tests, weil Änderungen wenige Stellen betreffen.',
      'Hohe Kohäsion bedeutet: Eine Klasse oder ein Modul hat eine klare, zusammengehörige Aufgabe.',
    ],
  },

  // Bereich 3 – UML
  {
    id: 'uml-01',
    area: 3,
    prompt: 'Welche Elemente hat ein Anwendungsfalldiagramm, und was bedeuten include und extend?',
    answerPoints: [
      'Akteur: Person oder externes System, dargestellt als Strichfigur.',
      'Systemgrenze: Rechteck mit dem Systemnamen, darin liegen die Anwendungsfälle als Ovale.',
      'Assoziation: Linie zwischen Akteur und Anwendungsfall.',
      'include: Ein Anwendungsfall nutzt einen anderen immer. Der Pfeil zeigt zum eingebundenen Fall.',
      'extend: Ein Anwendungsfall erweitert einen anderen optional, zum Beispiel bei einem Sonderfall. Der Pfeil zeigt zum erweiterten Fall.',
    ],
  },
  {
    id: 'uml-02',
    area: 3,
    prompt: 'Welche Bestandteile hat eine Klasse „Bestellung“ im Klassendiagramm?',
    answerPoints: [
      'Klassenname, Attribute und Methoden in drei Abschnitten.',
      'Attribute zum Beispiel: bestellId, datum, status. Methoden zum Beispiel: berechneSumme(), storniere().',
      'Sichtbarkeit: + öffentlich, − privat, # geschützt, ~ paketweit.',
      'Multiplizität: Eine Bestellung enthält 1..* Positionen, jede Position gehört zu genau einer Bestellung.',
      'Vererbung: Eine Unterklasse erbt Attribute und Methoden der Oberklasse; Pfeil mit leerem Dreieck zeigt zur Oberklasse.',
    ],
  },
  {
    id: 'uml-03',
    area: 3,
    prompt: 'Wann nutzt du ein Aktivitätsdiagramm, und welche Symbole verwendet es?',
    answerPoints: [
      'Für Abläufe und Geschäftsprozesse, auch mit mehreren Beteiligten.',
      'Startknoten als gefüllter Kreis, Endknoten als Kreis mit Ring, Aktion als Rechteck mit runden Ecken.',
      'Entscheidung und Zusammenführung als Raute mit Bedingungen in eckigen Klammern.',
      'Parallelisierung mit Balken: Fork teilt in parallele Zweige, Join führt sie wieder zusammen.',
      'Bahnen, auch Swimlanes genannt, ordnen Aktionen den Verantwortlichen zu.',
    ],
  },
  {
    id: 'uml-04',
    area: 3,
    prompt: 'Was zeigt ein Sequenzdiagramm?',
    answerPoints: [
      'Den zeitlichen Ablauf von Nachrichten zwischen Objekten oder Akteuren.',
      'Lebenslinien laufen senkrecht nach unten, die Zeit verläuft von oben nach unten.',
      'Nachrichten sind Pfeile: synchron mit vollem Pfeil, Antwort oft gestrichelt.',
      'Aktivierungsbalken zeigen, wann ein Objekt arbeitet.',
      'Fragmente wie alt, opt oder loop bilden Bedingungen, Optionen und Wiederholungen ab.',
    ],
  },
  {
    id: 'uml-05',
    area: 3,
    prompt: 'Was zeigt ein Zustandsdiagramm?',
    answerPoints: [
      'Die Zustände eines Objekts und die Übergänge zwischen ihnen.',
      'Ein Übergang wird durch ein Ereignis ausgelöst und kann eine Bedingung und eine Aktion haben.',
      'Start- und Endzustand begrenzen den Lebenszyklus.',
      'Beispiel Bestellung: neu → bezahlt → versendet → zugestellt; bei Storno Übergang nach storniert.',
      'Es beschreibt ein einzelnes Objekt, nicht den Ablauf über mehrere Rollen.',
    ],
  },
  {
    id: 'uml-06',
    area: 3,
    prompt: 'Erkläre die Multiplizität 1:n und n:m an einem Beispiel.',
    answerPoints: [
      '1:n: Ein Kunde hat viele Bestellungen, jede Bestellung gehört zu genau einem Kunden. Die 1 steht am Kunden, n an den Bestellungen.',
      'n:m: Viele Studierende belegen viele Kurse, jeder Kurs hat viele Teilnehmende.',
      'In der Datenbank wird 1:n über einen Fremdschlüssel auf der n-Seite abgebildet.',
      'n:m braucht eine Zwischentabelle mit den Primärschlüsseln beider Seiten als Fremdschlüssel.',
      'Weitere Angaben: 0..1 heißt höchstens eins, 1..* heißt mindestens eins.',
    ],
  },

  // Bereich 4 – Daten
  {
    id: 'daten-01',
    area: 4,
    prompt: 'Erkläre Primärschlüssel und Fremdschlüssel.',
    answerPoints: [
      'Primärschlüssel: eindeutige Kennung jeder Zeile. Er ist eindeutig, nicht null und möglichst unveränderlich.',
      'Fremdschlüssel: verweist auf den Primärschlüssel einer anderen Tabelle, zum Beispiel bestellung.kunde_id auf kunde.kunde_id.',
      'Der Fremdschlüssel sichert die referenzielle Integrität: Es gibt keine Bestellung für einen nicht vorhandenen Kunden.',
      'Fremdschlüssel dürfen mehrfach vorkommen, zum Beispiel bei einer 1:n-Beziehung.',
    ],
  },
  {
    id: 'daten-02',
    area: 4,
    prompt: 'Nenne die vier NoSQL-Arten und je einen Einsatzfall.',
    answerPoints: [
      'Dokumentdatenbank: speichert JSON-ähnliche Dokumente, oft mit flexiblem Schema; geeignet für Inhalte und Produktkataloge.',
      'Key-Value-Store: einfache Zuordnung Schlüssel zu Wert; geeignet für Cache und Sitzungen.',
      'Graphdatenbank: speichert Knoten und Kanten; geeignet für soziale Netze, Empfehlungen und Beziehungsanalysen.',
      'Spaltenfamilie: breite, verteilte Tabellen mit Spaltenfamilien; geeignet für sehr große Datenmengen und Zeitreihen.',
      'NoSQL heißt nicht „ohne Schema“. Das Schema wird oft in der Anwendung festgelegt.',
    ],
  },
  {
    id: 'daten-03',
    area: 4,
    prompt: 'Erkläre die 1., 2. und 3. Normalform.',
    answerPoints: [
      '1NF: Alle Attributwerte sind atomar, es gibt keine Listen in einer Zelle und keine Wiederholungsgruppen.',
      '2NF: 1NF erfüllt und jedes Nichtschlüsselattribut hängt vom vollständigen Primärschlüssel ab, nicht nur von einem Teil.',
      '3NF: 2NF erfüllt und kein Nichtschlüsselattribut hängt von einem anderen Nichtschlüsselattribut ab.',
      'Ziel der Normalisierung: weniger Redundanz und keine Einfüge-, Änderungs- oder Löschfehler.',
    ],
  },
  {
    id: 'daten-04',
    area: 4,
    prompt: 'Was bedeutet ACID? Nenne ein Beispiel.',
    answerPoints: [
      'Atomicity: Alles oder nichts. Eine Transaktion wird vollständig oder gar nicht ausgeführt.',
      'Consistency: Die Datenbank bleibt in einem gültigen Zustand, Regeln und Constraints gelten.',
      'Isolation: Parallele Transaktionen beeinflussen sich nicht sichtbar wie bei einer seriellen Ausführung.',
      'Durability: Eine bestätigte Transaktion bleibt auch nach einem Absturz erhalten.',
      'Beispiel Überweisung: Abbuchung und Gutschrift passieren gemeinsam oder keine von beiden.',
    ],
  },
  {
    id: 'daten-05',
    area: 4,
    prompt: 'Schreibe eine SQL-Abfrage: Kunden mit Anzahl ihrer Bestellungen, nur Kunden mit mindestens zwei Bestellungen, sortiert nach Anzahl absteigend.',
    answerPoints: [
      'SELECT k.kunde_id, k.name, COUNT(b.bestellung_id) AS anzahl',
      'FROM kunde k JOIN bestellung b ON b.kunde_id = k.kunde_id',
      'GROUP BY k.kunde_id, k.name',
      'HAVING COUNT(b.bestellung_id) >= 2',
      'ORDER BY anzahl DESC;',
      'Hinweis: HAVING filtert nach der Gruppierung, WHERE filtert vorher die Zeilen.',
    ],
  },
  {
    id: 'daten-06',
    area: 4,
    prompt: 'Was ist ein Index, und was ist ein ORM? Nenne je einen Vor- und Nachteil.',
    answerPoints: [
      'Index: eine zusätzliche Suchstruktur, meist ein B-Baum, die WHERE, JOIN und ORDER BY beschleunigt.',
      'Vorteil: schnellere Abfragen. Nachteil: belegt Speicher und macht Einfügen, Ändern und Löschen langsamer.',
      'ORM: Object-Relational Mapping bildet Klassen auf Tabellen und Objekte auf Zeilen ab.',
      'Vorteil: weniger wiederkehrender Datenbankcode, typsicherer Zugriff. Nachteil: versteckte Abfragen und mögliche Performanceprobleme, zum Beispiel N+1-Abfragen.',
    ],
  },

  // Bereich 5 – Oberfläche
  {
    id: 'ober-01',
    area: 5,
    prompt: 'Nenne vier Ergonomie-Regeln für eine Anwendung.',
    answerPoints: [
      'Aufgabenangemessenheit: Die Oberfläche unterstützt die Aufgabe direkt und ohne Umwege.',
      'Selbstbeschreibungsfähigkeit: Funktionen und Zustände sind ohne Handbuch verständlich.',
      'Erwartungskonformität: Gleiche Dinge verhalten sich gleich, Begriffe und Layout sind konsistent.',
      'Fehlertoleranz: Fehleingaben werden abgefangen und verständlich erklärt, Daten gehen nicht verloren.',
      'Steuerbarkeit und Lernförderlichkeit: Nutzer können Schritte abbrechen, zurückgehen und den Umgang leicht lernen.',
    ],
  },
  {
    id: 'ober-02',
    area: 5,
    prompt: 'Wie machst du eine Oberfläche barrierefrei? Nenne vier Maßnahmen.',
    answerPoints: [
      'Kontrast von mindestens 4,5 zu 1 für normalen Text und ausreichend große Schriftgröße.',
      'Farbe nie als einziges Mittel: Fehler und Status zusätzlich mit Text oder Symbol kennzeichnen.',
      'Sichtbare Beschriftungen und verknüpfte Labels, nicht nur Platzhaltertext.',
      'Bedienung per Tastatur mit sichtbarem Fokus, sinnvolle Reihenfolge und Alternativtexte für Bilder.',
      'Trefferflächen von mindestens 44 × 44 Pixeln und keine Inhalte, die nur bei Bewegung erscheinen.',
    ],
  },
  {
    id: 'ober-03',
    area: 5,
    prompt: 'Warum darf Farbe nie das einzige Mittel sein? Nenne Beispiele.',
    answerPoints: [
      'Farben werden von manchen Menschen nicht oder anders wahrgenommen, zum Beispiel bei Farbfehlsichtigkeit.',
      'Schlechte Displays, helles Licht oder ein Schwarz-Weiß-Ausdruck können Unterschiede verwischen.',
      'Deshalb immer ein zweites Merkmal ergänzen: Text, Symbol, Muster, Linie oder Position.',
      'Beispiel: Ein Pflichtfeld ist nicht nur rot umrandet, sondern zeigt den Text „Pflichtfeld fehlt“.',
      'Beispiel: Ein Status ist nicht nur grün oder rot, sondern trägt die Beschriftung „Bezahlt“ oder „Überfällig“.',
    ],
  },
  {
    id: 'ober-04',
    area: 5,
    prompt: 'Was ist Responsive Design? Nenne drei Techniken.',
    answerPoints: [
      'Das Layout passt sich an Bildschirmgröße, Ausrichtung und Eingabegerät an.',
      'Mobile First: zuerst das kleine Layout entwerfen, dann für größere Breiten erweitern.',
      'Flexible Raster und relative Einheiten wie rem, Prozent und fr statt fester Pixelbreiten.',
      'Media Queries setzen Breakpoints, ab denen sich Spalten, Abstände oder Navigation ändern.',
      'Responsive Bilder, gut umbrechender Text, keine horizontale Scrollleiste und Trefferflächen ab 44 Pixeln.',
    ],
  },
  {
    id: 'ober-05',
    area: 5,
    prompt: 'Grenze Wireframe, Mockup und Prototyp voneinander ab.',
    answerPoints: [
      'Wireframe: grober Aufbau mit grauen Kästen, zeigt Struktur, Reihenfolge und Funktion, ohne Gestaltung.',
      'Mockup: ausgearbeitetes, statisches Design mit Farben, Schriften und Inhalten.',
      'Prototyp: bedienbare Nachbildung mit Verlinkungen oder Logik, zeigt Abläufe und Reaktionen.',
      'Einsatz: Wireframe früh für Struktur, Mockup für das Aussehen, Prototyp für Nutzertests und Abstimmung.',
    ],
  },
  {
    id: 'ober-06',
    area: 5,
    prompt: 'Entwirf ein Login-Formular. Welche Punkte beachtest du?',
    answerPoints: [
      'Sichtbare Labels über den Feldern, einspaltiges Layout und passende Eingabetypen wie email und password.',
      'Passwort einblenden ermöglichen, Autocomplete sinnvoll setzen, Pflichtfelder klar kennzeichnen.',
      'Erst nach dem Absenden prüfen, dann konkrete Fehlermeldung direkt am Feld und nicht nur farblich.',
      'Primärer Anmelden-Knopf mindestens 44 Pixel hoch, klarer Fokus und Bedienung per Tastatur.',
      'Link „Passwort vergessen“ und ein Hinweis, dass die Eingabe verschlüsselt übertragen wird.',
    ],
  },

  // Bereich 6 – Tests
  {
    id: 'test-01',
    area: 6,
    prompt: 'Nenne die vier Teststufen und was jeweils geprüft wird.',
    answerPoints: [
      'Unit-Test: eine einzelne Funktion, Klasse oder Komponente isoliert, meist durch Entwickler.',
      'Integrationstest: das Zusammenspiel mehrerer Komponenten und Schnittstellen.',
      'Systemtest: das gesamte System gegen die Anforderungen, inklusive nicht funktionaler Anforderungen.',
      'Abnahmetest: der Auftraggeber prüft, ob das Produkt seinen Geschäftszweck erfüllt.',
      'Jede Stufe hat eigene Ziele; Fehler sollen möglichst früh gefunden werden.',
    ],
  },
  {
    id: 'test-02',
    area: 6,
    prompt: 'Was ist der Unterschied zwischen statischem und dynamischem Test sowie zwischen Blackbox und Whitebox?',
    answerPoints: [
      'Statischer Test: Artefakte werden ohne Ausführung geprüft, zum Beispiel Code-Review oder statische Analyse.',
      'Dynamischer Test: Der Code wird mit Testdaten ausgeführt und das Ergebnis beobachtet.',
      'Blackbox: Prüfung von außen nur über Eingaben und Ausgaben, auf Basis der Spezifikation.',
      'Whitebox: Prüfung mit Kenntnis des Codes, zum Beispiel Zweige, Bedingungen und Pfade.',
    ],
  },
  {
    id: 'test-03',
    area: 6,
    prompt: 'Erkläre Äquivalenzklassen und Grenzwertanalyse an einem Eingabefeld für Zahlen von 1 bis 100.',
    answerPoints: [
      'Äquivalenzklassen: gültig 1 bis 100, ungültig kleiner als 1, ungültig größer als 100, ungültig leer oder kein Zahlenwert.',
      'Je Klasse genügt ein repräsentativer Wert, zum Beispiel 50, 0, 101 und „abc“.',
      'Grenzwerte: 0, 1, 2 sowie 99, 100 und 101.',
      'Tests direkt an und neben der Grenze finden die typischen Fehler, zum Beispiel bei „kleiner als“ statt „kleiner gleich“.',
    ],
  },
  {
    id: 'test-04',
    area: 6,
    prompt: 'Wie ist ein guter Testfall aufgebaut?',
    answerPoints: [
      'Eindeutige ID oder Name und Bezug zur Anforderung.',
      'Vorbedingungen und Testdaten.',
      'Schritte beziehungsweise Eingaben.',
      'Erwartetes Ergebnis, eindeutig und prüfbar.',
      'Tatsächliches Ergebnis, Status, Tester und Datum; der Test ist reproduzierbar und von anderen unabhängig.',
    ],
  },
  {
    id: 'test-05',
    area: 6,
    prompt: 'Was ist ein Regressionstest, und wann führst du ihn durch?',
    answerPoints: [
      'Ein Regressionstest wiederholt bestehende Tests, um alte Fehler nach einer Änderung auszuschließen.',
      'Durchführung nach Fehlerbehebungen, neuen Funktionen, Refactoring, Updates und vor jedem Release.',
      'Auswahl risikobasiert: kritische Geschäftsprozesse und Bereiche, die von der Änderung betroffen sind.',
      'Automatisierung spart Zeit und macht Wiederholungen zuverlässig.',
    ],
  },
  {
    id: 'test-06',
    area: 6,
    prompt: 'Nenne drei Qualitätsmerkmale nach ISO 25010 und erkläre den Nutzen eines Code-Reviews.',
    answerPoints: [
      'ISO 25010 kennt unter anderem funktionale Eignung, Leistungseffizienz, Kompatibilität, Benutzbarkeit, Zuverlässigkeit, Sicherheit, Wartbarkeit und Portabilität.',
      'Ein Code-Review ist ein statischer Test: Andere Entwickler lesen den Code vor dem Merge.',
      'Nutzen: Fehler früh finden, Wissen teilen, einheitliche Qualität und bessere Wartbarkeit.',
      'Gut funktionierende Reviews sind klein, freundlich und prüfen Lesbarkeit, Logik, Sicherheit und Tests.',
    ],
  },
  {
    id: 'test-07',
    area: 6,
    prompt: 'Was gehört in eine Testdokumentation?',
    answerPoints: [
      'Teststrategie und Testplan: Ziele, Umfang, Stufen, Verantwortliche, Umgebung.',
      'Testfälle mit Vorbedingungen, Eingaben, erwartetem Ergebnis und Bezug zur Anforderung.',
      'Testergebnisse und Testprotokoll mit Status, Datum und Version.',
      'Fehlerberichte mit Schritten zur Reproduktion, Schweregrad und Status.',
      'Traceability: Welche Anforderung ist durch welchen Test abgedeckt?',
    ],
  },

  // Bereich 7 – Projekt
  {
    id: 'proj-01',
    area: 7,
    prompt: 'Vergleiche Wasserfall und agiles Vorgehen.',
    answerPoints: [
      'Wasserfall: Phasen laufen nacheinander, Anforderungen werden früh festgelegt, Änderungen sind teuer.',
      'Agil: kurze Iterationen liefern nutzbare Teilergebnisse, Anforderungen werden laufend priorisiert.',
      'Wasserfall passt zu stabilen Anforderungen und festen Verträgen; agil zu unsicheren Anforderungen und frühem Feedback.',
      'Agil verlagert Risiko nach vorn, braucht aber aktive Mitwirkung des Auftraggebers.',
    ],
  },
  {
    id: 'proj-02',
    area: 7,
    prompt: 'Nenne die drei Scrum-Rollen und ihre Aufgabe.',
    answerPoints: [
      'Product Owner: maximiert den Produktwert, pflegt und priorisiert das Product Backlog.',
      'Scrum Master: achtet auf den Scrum-Prozess, beseitigt Hindernisse und coacht das Team.',
      'Entwicklerteam: liefert in jedem Sprint ein fertiges, nutzbares Increment und organisiert die Arbeit selbst.',
      'Die Rollen sind klar getrennt; der Product Owner ist nicht der Chef des Teams.',
    ],
  },
  {
    id: 'proj-03',
    area: 7,
    prompt: 'Nenne die Scrum-Artefakte und die Scrum-Events.',
    answerPoints: [
      'Artefakte: Product Backlog, Sprint Backlog, Increment mit Definition of Done.',
      'Events: Sprint als Rahmen von ein bis vier Wochen, Sprint Planning, Daily Scrum, Sprint Review, Retrospektive.',
      'Sprint Planning plant das Ziel und die Backlog-Einträge für den Sprint.',
      'Daily Scrum stimmt die Arbeit für 24 Stunden ab, Review holt Feedback, Retrospektive verbessert die Zusammenarbeit.',
    ],
  },
  {
    id: 'proj-04',
    area: 7,
    prompt: 'Was ist ein Meilenstein, und was ist der kritische Pfad?',
    answerPoints: [
      'Meilenstein: ein wichtiges Ereignis oder Ergebnis mit Datum und ohne eigene Dauer, zum Beispiel „Lastenheft freigegeben“.',
      'Kritischer Pfad: der längste Weg durch das Projektnetz. Er bestimmt die kürzeste Projektdauer.',
      'Vorgänge auf dem kritischen Pfad haben keinen Puffer. Eine Verzögerung dort verzögert das ganze Projekt.',
      'Der kritische Pfad kann sich ändern, wenn sich Dauern verschieben.',
    ],
  },
  {
    id: 'proj-05',
    area: 7,
    prompt: 'Erkläre Aufwand, Dauer und Kosten und wie du die Wirtschaftlichkeit bewertest.',
    answerPoints: [
      'Aufwand: die benötigte Arbeit, zum Beispiel 20 Personentage.',
      'Dauer: die Kalenderzeit. Mehrere Personen können parallel arbeiten, aber nicht jede Aufgabe ist teilbar.',
      'Kosten: Aufwand × Stundensatz plus Sachkosten wie Lizenzen und Hardware.',
      'Wirtschaftlichkeit: Nutzen und Kosten vergleichen, zum Beispiel über Rückfluss oder Kosten-Nutzen-Verhältnis.',
      'Amortisation: Zeit, bis die Einnahmen oder Einsparungen die Investition gedeckt haben.',
    ],
  },
  {
    id: 'proj-06',
    area: 7,
    prompt: 'Wie gehst du mit Risiken und Change Requests um?',
    answerPoints: [
      'Risiko = Eintrittswahrscheinlichkeit × Schaden. Ohne Eintrittswahrscheinlichkeit oder Auswirkung ist es kein Risiko.',
      'Risiken identifizieren, bewerten, priorisieren und Maßnahmen planen: vermeiden, verringern, übertragen oder akzeptieren.',
      'Risiken regelmäßig überwachen und Maßnahmen nachführen.',
      'Change Request: Änderungswunsch schriftlich erfassen, Auswirkung auf Umfang, Zeit, Kosten und Qualität bewerten.',
      'Über die Annahme entscheidet die zuständige Instanz mit dem Auftraggeber; danach Plan und Backlog aktualisieren.',
    ],
  },
  {
    id: 'proj-07',
    area: 7,
    prompt: 'Erkläre Repository, Commit, Branch, Merge und Pull Request in Git.',
    answerPoints: [
      'Repository: Projektordner mit gesamter Versionshistorie und Konfiguration.',
      'Commit: gespeicherter Schnappschuss der Änderungen mit Nachricht und Autor.',
      'Branch: eigener Entwicklungszweig, damit Änderungen die Hauptlinie nicht stören.',
      'Merge: führt die Änderungen eines Branch in einen anderen zusammen.',
      'Pull Request: Antrag, einen Branch zu prüfen und anschließend zu mergen; Ort für Review und Diskussion.',
    ],
  },
  {
    id: 'proj-08',
    area: 7,
    prompt: 'Was unterscheidet Bibliothek und Framework, was ist eine Entwicklungsumgebung und was ist SaaS?',
    answerPoints: [
      'Bibliothek: Du rufst ihren Code auf und behältst die Kontrolle über den Ablauf.',
      'Framework: Es gibt den Ablauf vor und ruft deinen Code auf. Die Kontrolle liegt beim Framework.',
      'Entwicklungsumgebung, IDE: Werkzeug zum Schreiben, Ausführen, Debuggen und Testen von Code.',
      'SaaS: Software as a Service. Die Software läuft beim Anbieter und wird über das Internet genutzt, zum Beispiel ein Webmail-Dienst.',
    ],
  },

  // Bereich 8 – Sicherheit
  {
    id: 'siche-01',
    area: 8,
    prompt: 'Welche drei Schutzziele umfasst CIA? Erkläre sie kurz.',
    answerPoints: [
      'Confidentiality, Vertraulichkeit: Nur Berechtigte dürfen Daten lesen.',
      'Integrity, Integrität: Daten sind korrekt, vollständig und unverändert.',
      'Availability, Verfügbarkeit: Systeme und Daten sind nutzbar, wenn sie gebraucht werden.',
      'Beispiele: Verschlüsselung schützt Vertraulichkeit, Signaturen die Integrität, Backups die Verfügbarkeit.',
    ],
  },
  {
    id: 'siche-02',
    area: 8,
    prompt: 'Erkläre Rechte- und Datenminimierung.',
    answerPoints: [
      'Least Privilege: Jede Person und jeder Dienst bekommt nur die Rechte, die für die Aufgabe nötig sind.',
      'Rechte regelmäßig prüfen und entziehen; Admin-Rechte nicht für die tägliche Arbeit nutzen.',
      'Datenminimierung: Nur Daten erheben, die für den Zweck erforderlich sind.',
      'Zugriff auf Need-to-know begrenzen und Daten nach Ablauf der Aufbewahrungsfrist löschen.',
    ],
  },
  {
    id: 'siche-03',
    area: 8,
    prompt: 'Was ist der Unterschied zwischen Hashing und Verschlüsselung? Warum werden Passwörter gehasht?',
    answerPoints: [
      'Hashing ist einseitig: Aus dem Hash lässt sich der Klartext nicht zurückrechnen. Verschlüsselung ist mit Schlüssel umkehrbar.',
      'Passwörter werden gehasht, weil die Anwendung das Passwort nicht zurücklesen muss; sie vergleicht nur Hashes.',
      'Passwort-Hashing nutzt ein langsames Verfahren wie Argon2 oder bcrypt mit individuellem Salt.',
      'Salt verhindert vorberechnete Tabellen und gleiche Hashes bei gleichen Passwörtern.',
      'Verschlüsselung schützt übertragene oder gespeicherte Daten, zum Beispiel per HTTPS.',
    ],
  },
  {
    id: 'siche-04',
    area: 8,
    prompt: 'Wie verhinderst du SQL-Injection, XSS und CSRF?',
    answerPoints: [
      'SQL-Injection: Keine SQL-Strings aus Benutzereingaben bauen. Prepared Statements mit Parametern nutzen und Datenbankrechte begrenzen.',
      'XSS: Ausgaben kontextgerecht kodieren, Eingaben validieren, kein ungeprüftes HTML einfügen, Content Security Policy setzen.',
      'CSRF: Formulare mit Anti-CSRF-Token schützen, Cookies mit SameSite setzen, Origin prüfen und bei kritischen Aktionen erneut bestätigen.',
      'Zusätzlich: HTTPS, sichere Session-Cookies und regelmäßige Updates.',
    ],
  },
  {
    id: 'siche-05',
    area: 8,
    prompt: 'Wie validierst du Eingaben, und warum loggst du? Was gehört nicht ins Log?',
    answerPoints: [
      'Inputvalidierung immer serverseitig, zusätzlich clientseitig für schnelle Rückmeldung.',
      'Whitelist nutzen: erlaubte Typen, Längen, Formate und Werte prüfen, unerwartete Eingaben ablehnen.',
      'Ausgaben kontextgerecht kodieren, damit gültige Eingaben keinen Schaden anrichten.',
      'Logging hält sicherheitsrelevante Ereignisse fest: Anmeldungen, Fehlversuche, Rechteänderungen, Fehler.',
      'Nicht ins Log gehören Passwörter, Tokens und unnötige personenbezogene Daten. Logs schützen und begrenzt aufbewahren.',
    ],
  },
  {
    id: 'siche-06',
    area: 8,
    prompt: 'Warum HTTPS, und was fordert die DSGVO?',
    answerPoints: [
      'HTTPS verschlüsselt die Übertragung mit TLS, schützt Anmeldedaten und Cookies und sichert die Integrität.',
      'Der Server weist sein Zertifikat aus; HSTS erzwingt HTTPS.',
      'DSGVO: Rechtsgrundlage, Zweckbindung, Datenminimierung, Transparenz und Datenschutzerklärung.',
      'Betroffenenrechte: Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit.',
      'Datenschutz durch Technik und datenschutzfreundliche Voreinstellungen, Auftragsverarbeitungsverträge, Löschfristen und Meldung von Datenschutzverstößen.',
    ],
  },

  // Bereich 9 – Prüfungsaufgaben
  {
    id: 'pruef-01',
    area: 9,
    prompt: 'Formuliere eine User Story für eine Rezept-App: Nutzer sollen Rezepte nach Zutaten suchen. Nenne zwei Akzeptanzkriterien.',
    answerPoints: [
      '„Als Hobbyköchin möchte ich Rezepte nach vorhandenen Zutaten suchen, damit ich Lebensmittel nutze, die ich schon zu Hause habe.“',
      'Akzeptanzkriterium 1: Ich kann mehrere Zutaten eingeben und sehe nur Rezepte, die alle diese Zutaten enthalten.',
      'Akzeptanzkriterium 2: Bei leerer Suche erscheint ein Hinweis; die Suche liefert innerhalb von zwei Sekunden ein Ergebnis.',
      'Rolle, Wunsch und Nutzen sind enthalten; die Kriterien sind prüfbar und ohne Lösungsvorgabe.',
    ],
  },
  {
    id: 'pruef-02',
    area: 9,
    prompt: 'Du sollst ein Anwendungsfalldiagramm für ein Bibliothekssystem zeichnen und zwei User Stories bilden. Beschreibe dein Vorgehen.',
    answerPoints: [
      'Akteure bestimmen: Leser und Bibliothekar. Systemgrenze um das Bibliothekssystem ziehen.',
      'Anwendungsfälle: Buch suchen, Buch ausleihen, Buch zurückgeben, Mahnung schreiben.',
      'include: „Buch ausleihen“ bindet „Verfügbarkeit prüfen“ immer ein. extend: „Mahnung schreiben“ erweitert „Buch zurückgeben“ bei Überschreitung der Frist.',
      'User Story 1: „Als Leser möchte ich ein verfügbares Buch ausleihen, damit ich es mitnehmen kann.“ Akzeptanzkriterium: Das Buch ist danach als ausgeliehen markiert.',
      'User Story 2: „Als Bibliothekar möchte ich Mahnungen erzeugen, damit überfällige Bücher zurückkommen.“ Akzeptanzkriterium: Nur überfällige Ausleihen erscheinen in der Mahnliste.',
    ],
  },
  {
    id: 'pruef-03',
    area: 9,
    prompt: 'Aktivitätsdiagramm mit Bahnen und Fehlerfall für eine Bestellung: Welche Bahnen und welcher Fehlerfall?',
    answerPoints: [
      'Bahnen: Kunde, System, Versand. Jede Aktion liegt in der Bahn des Verantwortlichen.',
      'Ablauf: Kunde wählt Artikel und gibt Daten ein. System prüft Verfügbarkeit und Zahlung.',
      'Entscheidung: Zahlung erfolgreich? Bei Nein Fehlerfall: Meldung an den Kunden, zurück zur Zahlung oder Abbruch.',
      'Bei Ja: Bestellung bestätigen, danach Fork. Parallel laufen Rechnung schreiben und Paket packen, danach Join.',
      'Versand informiert den Kunden; Endknoten nach erfolgreicher Zustellung oder nach Abbruch.',
    ],
  },
  {
    id: 'pruef-04',
    area: 9,
    prompt: 'ER-Modell in Tabellen überführen: Studierende und Kurse stehen in einer n:m-Beziehung. Wie viele Tabellen und welche Schlüssel?',
    answerPoints: [
      'Drei Tabellen: student, kurs und die Zwischentabelle belegung.',
      'student: student_id als Primärschlüssel, dazu Name und weitere Attribute.',
      'kurs: kurs_id als Primärschlüssel, dazu Titel und weitere Attribute.',
      'belegung: student_id und kurs_id sind zusammen der Primärschlüssel und einzeln Fremdschlüssel auf student und kurs.',
      'Bei einer 1:n-Beziehung gäbe es keine Zwischentabelle, sondern einen Fremdschlüssel auf der n-Seite.',
    ],
  },
  {
    id: 'pruef-05',
    area: 9,
    prompt: 'Drei Teststrategien nennen und begründen: Wie gehst du bei einer Bestellfunktion vor?',
    answerPoints: [
      'Unit-Test für die Preisberechnung: schnell, isoliert und deckt viele Grenzfälle ab.',
      'Integrationstest für die Zahlungsschnittstelle: prüft das Zusammenspiel mit einem externen System und Fehlerantworten.',
      'System- oder Abnahmetest für den gesamten Bestellprozess: prüft den Geschäftsnutzen aus Sicht des Kunden.',
      'Zusätzlich Blackbox-Verfahren wie Äquivalenzklassen und Grenzwertanalyse für Eingabefelder.',
      'Begründung jeweils über Risiko, Schnittstelle und Ziel der Teststufe.',
    ],
  },
  {
    id: 'pruef-06',
    area: 9,
    prompt: 'Wie beschreibst du eine Schnittstelle und wie begründest du eine Architektur?',
    answerPoints: [
      'Schnittstelle: Zweck, Art und Protokoll, zum Beispiel REST über HTTPS mit JSON.',
      'Endpunkt und Methode, Authentifizierung und Berechtigung, Eingabefelder mit Typ und Pflichtstatus.',
      'Ausgabe, Statuscodes, Fehlerfälle, Versionierung und ein Beispielaufruf.',
      'Architektur: Anforderungen an Last, Sicherheit, Teamgröße, Zeit und Budget sammeln.',
      'Optionen vergleichen und Trade-offs nennen, zum Beispiel Schichten und modularer Monolith statt Microservices bei kleinem Team.',
    ],
  },

  // Bereich 10 – Gesprächsverhalten
  {
    id: 'gespr-01',
    area: 10,
    prompt: 'Du bekommst eine Aufgabe, die du nicht vollständig verstehst. Wie beginnst du das Gespräch?',
    answerPoints: [
      'Aufgabe in eigenen Worten wiederholen und das Ziel bestätigen lassen.',
      'Gezielt nachfragen: Umfang, Format, Ergebnis, Zeitrahmen, Zielgruppe.',
      'Annahmen ausdrücklich nennen, zum Beispiel „Ich gehe von einem Online-Shop mit einem Lager aus“.',
      'Dann laut denken und mit dem sicheren Teil beginnen. Nicht schweigen.',
    ],
  },
  {
    id: 'gespr-02',
    area: 10,
    prompt: 'Wie erklärst du einen Fachbegriff in der mündlichen Prüfung?',
    answerPoints: [
      'Definition in einem klaren Satz, ohne den Begriff nur mit anderen Schlagwörtern zu umschreiben.',
      'Ein eigenes, konkretes Beispiel nennen.',
      'Nutzen oder Folge erklären: Was bringt das Verfahren, was passiert ohne?',
      'Ruhig sprechen, Fachbegriffe nur verwenden, wenn du sie erklären kannst.',
    ],
  },
  {
    id: 'gespr-03',
    area: 10,
    prompt: 'Was tust du, wenn du im Gespräch nicht weiterweißt?',
    answerPoints: [
      'Nie schweigen. Laut denken und sagen, was du sicher weißt.',
      'Struktur anbieten: „Ich kenne die genaue Definition nicht, würde aber so vorgehen …“',
      'Vom bekannten Beispiel ableiten oder eine Teilfrage beantworten.',
      'Bei Bedarf nachfragen, ob du den Teil überspringen und später darauf zurückkommen darfst.',
      'Nichts erfinden. Unsicherheit klar benennen.',
    ],
  },
  {
    id: 'gespr-04',
    area: 10,
    prompt: 'Welche Hilfsmittel darfst du am Flipchart nutzen, und was beachtest du?',
    answerPoints: [
      'Ein kleines Diagramm, zum Beispiel Anwendungsfall-, Aktivitäts- oder ER-Modell, ist erlaubt.',
      'Auch ein kurzer SQL-Satz oder eine Skizze einer Schnittstelle ist in Ordnung.',
      'Groß und lesbar schreiben, wenige Elemente, klare Beschriftung.',
      'Beim Zeichnen erklären, nicht nur malen. Linien, Pfeile und Multiplizitäten sauber setzen.',
    ],
  },
  {
    id: 'gespr-05',
    area: 10,
    prompt: 'Wie antwortest du auf die Frage „Erkläre mir REST“ in etwa 60 Sekunden?',
    answerPoints: [
      '„REST ist ein Architekturstil für verteilte Systeme. Ressourcen werden über URLs angesprochen.“',
      '„HTTP-Methoden legen die Operation fest: GET liest, POST legt an, PUT ersetzt, DELETE löscht.“',
      '„Jede Anfrage ist statusfrei und enthält alle nötigen Informationen, zum Beispiel ein Token.“',
      '„Vorteile sind einfache Skalierung, Caching und gute Testbarkeit.“',
      '„Beispiel: GET /kunden/42 liefert den Kunden mit der ID 42.“',
    ],
  },
  {
    id: 'gespr-06',
    area: 10,
    prompt: 'Was machst du, wenn der Prüfer widerspricht oder eine Nachfrage stellt?',
    answerPoints: [
      'Ausreden lassen und die Nachfrage vollständig anhören.',
      'Prüfen, ob ein Missverständnis vorliegt, und die eigene Aussage gegebenenfalls präzisieren.',
      'Mit Argument, Standard oder Beispiel begründen, sachlich bleiben und nicht streiten.',
      'Einen berechtigten Einwand anerkennen und die Antwort korrigieren.',
    ],
  },
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((card) => [card.id, card]));
export const ALL_CARDS = CARDS;
