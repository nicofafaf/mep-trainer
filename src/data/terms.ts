import type { Term } from '../types';

export const TERMS: Term[] = [
  {
    id: 'term-anf-lasten-pflichten',
    area: 1,
    title: 'Lastenheft und Pflichtenheft',
    definition: [
      'Das Lastenheft beschreibt, was der Auftraggeber braucht und warum. Es enthält Ziele, Anforderungen und Rahmenbedingungen.',
      'Das Pflichtenheft beschreibt, wie der Auftragnehmer diese Anforderungen umsetzt. Es ist die verbindliche Grundlage für die Umsetzung.',
    ],
    keyPoints: [
      'Lastenheft: Sicht des Auftraggebers. Was wird gebraucht und wozu?',
      'Pflichtenheft: Sicht des Auftragnehmers. Wie wird es umgesetzt?',
      'Das Pflichtenheft wird aus dem Lastenheft abgeleitet und mit dem Auftraggeber abgestimmt.',
    ],
  },
  {
    id: 'term-anf-user-story',
    area: 1,
    title: 'User Story und Akzeptanzkriterien',
    definition: [
      'Eine User Story beschreibt eine Anforderung aus Sicht einer Rolle: „Als [Rolle] möchte ich [Ziel], damit [Nutzen].“',
      'Akzeptanzkriterien legen fest, wann die Story fertig und testbar ist.',
    ],
    keyPoints: [
      'Aufbau: Rolle, Wunsch, Nutzen.',
      'Akzeptanzkriterien sind prüfbare Bedingungen, keine Lösungsvorgaben.',
      'Eine gute Story ist klein, unabhängig, wertvoll, schätzbar und testbar.',
    ],
  },
  {
    id: 'term-arch-schichten-mvc',
    area: 2,
    title: 'Schichtenmodell und MVC',
    definition: [
      'Ein Schichtenmodell teilt die Software in übereinanderliegende Schichten. Typisch sind Präsentation, Anwendungslogik und Datenzugriff. Jede Schicht nutzt nur die Schicht direkt darunter.',
      'MVC trennt die Oberfläche in drei Rollen: Das Model hält Daten und Logik, die View zeigt sie an, der Controller nimmt Eingaben entgegen und vermittelt zwischen beiden.',
    ],
    keyPoints: [
      'Schichten trennen Zuständigkeiten und machen Änderungen leichter.',
      'MVC: Model, View, Controller. Die View enthält möglichst wenig Logik.',
      'Klare Schnittstellen zwischen den Schichten senken die Kopplung.',
    ],
  },
  {
    id: 'term-arch-rest-soap-graphql',
    area: 2,
    title: 'REST, SOAP und GraphQL',
    definition: [
      'REST ist ein Architekturstil für Schnittstellen. Ressourcen werden über URLs angesprochen, HTTP-Methoden legen die Operation fest. Jede Anfrage ist statusfrei.',
      'SOAP ist ein strenges Protokoll mit XML-Nachrichten und WSDL-Vertrag. GraphQL ist eine Abfragesprache, bei der der Client in einer Anfrage genau die Felder wählt, die er braucht.',
    ],
    keyPoints: [
      'REST: ressourcenorientiert, nutzt HTTP, gut cachefähig.',
      'SOAP: formaler Vertrag, starke Typprüfung, verbreitet in Bestandssystemen.',
      'GraphQL: ein Endpunkt, flexible Abfragen, schützt vor Über- und Unterabfragen.',
    ],
  },
  {
    id: 'term-uml-anwendungsfall',
    area: 3,
    title: 'Anwendungsfalldiagramm',
    definition: [
      'Ein Anwendungsfalldiagramm zeigt, welche Akteure welche Anwendungsfälle im System nutzen. Die Systemgrenze ist ein Rechteck, das System heißt und die Anwendungsfälle umschließt.',
      'include bedeutet: Ein Anwendungsfall nutzt einen anderen immer. extend bedeutet: Ein anderer Anwendungsfall erweitert den Ablauf optional, zum Beispiel bei einem Sonderfall.',
    ],
    keyPoints: [
      'Akteur: Person oder System außerhalb der Systemgrenze.',
      'include zeigt eine notwendige Teilanwendung, der Pfeil zeigt zum eingebundenen Fall.',
      'extend zeigt eine optionale Erweiterung, der Pfeil zeigt zum erweiterten Fall.',
    ],
  },
  {
    id: 'term-uml-klasse',
    area: 3,
    title: 'Klassendiagramm',
    definition: [
      'Ein Klassendiagramm zeigt Klassen mit ihren Attributen und Methoden sowie die Beziehungen zwischen ihnen. Jede Klasse hat drei Abschnitte: Name, Attribute, Methoden.',
      'Sichtbarkeit wird mit Zeichen vor dem Namen angegeben: + öffentlich, − privat, # geschützt, ~ paketweit. Multiplizitäten stehen an den Enden der Assoziation.',
    ],
    keyPoints: [
      'Attribute beschreiben Zustand, Methoden beschreiben Verhalten.',
      'Vererbung: Die Unterklasse erbt Attribute und Methoden der Oberklasse.',
      'Multiplizität 1..* heißt: mindestens ein Objekt, zum Beispiel ein Kunde mit mehreren Bestellungen.',
    ],
  },
  {
    id: 'term-daten-relational',
    area: 4,
    title: 'Relationale Datenbank und Schlüssel',
    definition: [
      'Eine relationale Datenbank speichert Daten in Tabellen mit Zeilen und Spalten. Jede Tabelle beschreibt ein Thema, jede Zeile ein Objekt.',
      'Der Primärschlüssel identifiziert jede Zeile eindeutig. Der Fremdschlüssel verweist auf den Primärschlüssel einer anderen Tabelle und sichert die referenzielle Integrität.',
    ],
    keyPoints: [
      'Primärschlüssel: eindeutig und nicht null.',
      'Fremdschlüssel: darf mehrfach vorkommen und verbindet Tabellen.',
      'Beziehungen werden über Schlüssel abgebildet, nicht durch doppelte Datensätze.',
    ],
  },
  {
    id: 'term-daten-normalformen',
    area: 4,
    title: 'Normalformen 1 bis 3',
    definition: [
      'Normalisierung beseitigt Redundanzen und verhindert Einfüge-, Änderungs- und Löschfehler. Dafür werden Tabellen schrittweise zerlegt.',
      'Erste Normalform: alle Werte sind atomar. Zweite Normalform: jedes Nichtschlüsselattribut hängt vom vollständigen Schlüssel ab. Dritte Normalform: keine Nichtschlüsselattribute hängen voneinander ab.',
    ],
    keyPoints: [
      '1NF: keine Listen in einer Zelle, keine Wiederholungsgruppen.',
      '2NF: keine teilweise Abhängigkeit von einem zusammengesetzten Schlüssel.',
      '3NF: keine transitive Abhängigkeit über ein anderes Nichtschlüsselattribut.',
    ],
  },
  {
    id: 'term-ober-ergonomie',
    area: 5,
    title: 'Ergonomie und Barrierefreiheit',
    definition: [
      'Ergonomie sorgt dafür, dass eine Oberfläche ihre Aufgabe gut erfüllt. Wichtige Regeln sind Aufgabenangemessenheit, Konsistenz, verständliche Rückmeldung, Fehlertoleranz und Steuerbarkeit.',
      'Barrierefreiheit heißt: möglichst alle Menschen können die Oberfläche nutzen, auch mit Sehschwäche, Motorik-Einschränkung oder Screenreader.',
    ],
    keyPoints: [
      'Kontrast von mindestens 4,5 zu 1 für normalen Text.',
      'Ausreichende Schriftgröße und zoombare Texte, keine festen Pixelhöhen.',
      'Farbe nie als einziges Mittel einsetzen, immer zusätzlich Text oder Symbol.',
    ],
  },
  {
    id: 'term-ober-wireframe',
    area: 5,
    title: 'Wireframe, Mockup und Prototyp',
    definition: [
      'Ein Wireframe zeigt den groben Aufbau einer Seite: Bereiche, Reihenfolge und Funktion. Farben und Gestaltung fehlen bewusst.',
      'Ein Mockup ist ein statisches, ausgearbeitetes Design mit Farben, Schriften und echten Inhalten. Ein Prototyp ist bedienbar und bildet Abläufe nach.',
    ],
    keyPoints: [
      'Wireframe: Struktur und Informationshierarchie.',
      'Mockup: visuelles Erscheinungsbild, noch ohne echte Funktion.',
      'Prototyp: Klickstrecke für Nutzertests und Abstimmung im Team.',
    ],
  },
  {
    id: 'term-test-stufen',
    area: 6,
    title: 'Teststufen und Testarten',
    definition: [
      'Tests laufen auf mehreren Stufen: Unit-Tests prüfen einzelne Bausteine, Integrationstests das Zusammenspiel, Systemtests das gesamte System und Abnahmetests die Anforderungen des Auftraggebers.',
      'Statische Tests führen keinen Code aus, zum Beispiel Reviews. Dynamische Tests führen Code mit Testdaten aus. Blackbox-Tests prüfen Verhalten von außen, Whitebox-Tests auch innere Pfade.',
    ],
    keyPoints: [
      'Unit, Integration, System, Abnahme: von klein nach groß.',
      'Statisch prüft Artefakte, dynamisch prüft Laufzeitverhalten.',
      'Blackbox: Spezifikation. Whitebox: Code, Zweige und Bedingungen.',
    ],
  },
  {
    id: 'term-test-verfahren',
    area: 6,
    title: 'Äquivalenzklassen und Grenzwertanalyse',
    definition: [
      'Bei Äquivalenzklassen teilst du Eingaben in Gruppen mit gleichem erwartetem Verhalten. Für jede gültige und ungültige Klasse wählst du einen repräsentativen Wert.',
      'Die Grenzwertanalyse prüft zusätzlich die Ränder eines gültigen Bereichs, weil dort die meisten Fehler auftreten. Getestet werden Minimum, Maximum und die Werte direkt daneben.',
    ],
    keyPoints: [
      'Gültige und ungültige Äquivalenzklassen bilden.',
      'Grenzwerte: Minimum − 1, Minimum, Minimum + 1, Maximum − 1, Maximum, Maximum + 1.',
      'Beide Verfahren sind Blackbox-Verfahren und sparen Testfälle.',
    ],
  },
  {
    id: 'term-proj-scrum',
    area: 7,
    title: 'Scrum: Rollen, Artefakte, Events',
    definition: [
      'Scrum ist ein agiles Rahmenwerk. Ein Team liefert in kurzen Sprints von ein bis vier Wochen nutzbare Produktteile und holt regelmäßig Feedback.',
      'Rollen: Product Owner, Scrum Master und Entwicklerteam. Artefakte: Product Backlog, Sprint Backlog und Increment. Events: Sprint Planning, Daily Scrum, Sprint Review und Retrospektive.',
    ],
    keyPoints: [
      'Product Owner priorisiert das Product Backlog und vertritt den Nutzen.',
      'Scrum Master beseitigt Hindernisse und achtet auf den Prozess.',
      'Das Increment muss die Definition of Done erfüllen.',
    ],
  },
  {
    id: 'term-proj-wirtschaftlichkeit',
    area: 7,
    title: 'Wirtschaftlichkeit und Amortisation',
    definition: [
      'Wirtschaftlichkeit vergleicht den Nutzen mit den Kosten. Eine Investition ist wirtschaftlich, wenn der Nutzen die Kosten übersteigt.',
      'Die Amortisationszeit ist der Zeitraum, bis die Einsparungen oder Einnahmen die Anschaffungskosten gedeckt haben.',
    ],
    keyPoints: [
      'Aufwand ist die Arbeit in Personentagen, Dauer ist die Kalenderzeit.',
      'Kosten = Aufwand × Stundensatz + Sachkosten.',
      'Amortisation: Rückflussdauer der Investition.',
    ],
  },
  {
    id: 'term-sich-cia',
    area: 8,
    title: 'CIA-Schutzziele',
    definition: [
      'CIA steht für Vertraulichkeit, Integrität und Verfügbarkeit. Vertraulichkeit heißt: nur Berechtigte sehen die Daten. Integrität heißt: Daten sind korrekt und unverändert. Verfügbarkeit heißt: Daten und Systeme sind nutzbar, wenn sie gebraucht werden.',
      'Dazu kommen oft Authentizität, also die Echtheit des Absenders, und Verbindlichkeit, also die Nachweisbarkeit einer Aktion.',
    ],
    keyPoints: [
      'Vertraulichkeit: Zugriff nur mit Recht, zum Beispiel Verschlüsselung.',
      'Integrität: Schutz vor unbemerkter Veränderung, zum Beispiel Prüfsummen.',
      'Verfügbarkeit: Schutz vor Ausfall, zum Beispiel Backups und Redundanz.',
    ],
  },
  {
    id: 'term-sich-hash-encryption',
    area: 8,
    title: 'Hashing und Verschlüsselung',
    definition: [
      'Hashing rechnet einen Wert einseitig in einen Prüfwert fester Länge um. Aus dem Hash lässt sich die Eingabe nicht zurückrechnen. Passwörter werden deshalb gehasht, nie verschlüsselt.',
      'Verschlüsselung ist umkehrbar. Nur mit dem richtigen Schlüssel wird aus dem Geheimtext wieder Klartext. Sie schützt Daten bei der Übertragung und auf dem Gerät.',
    ],
    keyPoints: [
      'Passwort-Hashing: langsames Verfahren wie Argon2 oder bcrypt, mit individuellem Salt.',
      'Verschlüsselung: symmetrisch mit einem Schlüssel oder asymmetrisch mit Schlüsselpaar.',
      'HTTPS nutzt TLS, also Verschlüsselung der Übertragung.',
    ],
  },
  {
    id: 'term-pruef-er-modell',
    area: 9,
    title: 'ER-Modell in Tabellen überführen',
    definition: [
      'Aus dem ER-Modell werden Tabellen. Jede Entität wird eine Tabelle, jeder Primärschlüssel bleibt Primärschlüssel, Attribute werden Spalten.',
      'Eine 1:n-Beziehung wird über einen Fremdschlüssel auf der n-Seite abgebildet. Eine n:m-Beziehung wird zu einer eigenen Zwischentabelle mit zwei Fremdschlüsseln.',
    ],
    keyPoints: [
      'Entität → Tabelle, Attribut → Spalte.',
      '1:n: Fremdschlüssel auf der n-Seite.',
      'n:m: Zwischentabelle mit zusammengesetztem Primärschlüssel.',
    ],
  },
  {
    id: 'term-pruef-schnittstelle',
    area: 9,
    title: 'Eine Schnittstelle beschreiben',
    definition: [
      'Eine Schnittstellenbeschreibung sagt, wie zwei Systeme miteinander sprechen. Sie ist so genau, dass ein anderes Team die Schnittstelle nutzen oder bauen kann.',
      'Beschreibe Zweck, Übertragungsweg, Authentifizierung, Eingabedaten, Ausgabedaten, Fehlerfälle und ein kurzes Beispiel.',
    ],
    keyPoints: [
      'Zweck und Art: REST, SOAP, GraphQL, Datei oder Nachricht.',
      'Eingabe, Ausgabe, Datentypen, Pflichtfelder und Statuscodes.',
      'Fehlerfälle, Versionierung und ein Beispielaufruf.',
    ],
  },
  {
    id: 'term-gespraech-laut-denken',
    area: 10,
    title: 'Laut denken und nachfragen',
    definition: [
      'In der mündlichen Prüfung zählt nicht nur die Lösung, sondern auch der Weg dorthin. Sprich deine Annahmen aus, wiederhole die Aufgabe in eigenen Worten und frage nach, wenn eine Angabe fehlt.',
      'Schweigen wirkt unsicher und gibt dem Prüfer keine Chance, dich zu führen. Wenn du ins Stocken kommst, sage, was du sicher weißt, und leite den nächsten Schritt daraus ab.',
    ],
    keyPoints: [
      'Aufgabe wiederholen und Annahmen nennen.',
      'Gezielt nachfragen, dann strukturiert laut denken.',
      'Nie schweigen: lieber einen bekannten Teil sicher erklären.',
    ],
  },
  {
    id: 'term-gespraech-fachbegriff',
    area: 10,
    title: 'Fachbegriffe mit eigenem Beispiel erklären',
    definition: [
      'Ein Fachbegriff ist erst dann erklärt, wenn dein Gegenüber ihn versteht. Nutze dafür drei Schritte: Definition in einem Satz, eigenes Beispiel, Nutzen oder Folge.',
      'Ein selbst gewähltes Beispiel zeigt, dass du den Begriff wirklich verstanden hast. Es ist besser als eine Aufzählung von Schlagwörtern.',
    ],
    keyPoints: [
      'Definition: kurz und in eigenen Worten.',
      'Beispiel: aus einem Projekt, einem Alltag oder der Prüfungsaufgabe.',
      'Nutzen: Warum ist das wichtig? Was passiert ohne?',
    ],
  },
];

export const TERM_BY_ID = Object.fromEntries(TERMS.map((term) => [term.id, term]));
