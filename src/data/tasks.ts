import type { Task } from '../types';

/**
 * 53 Aufgaben im IHK-Stil für „Planen eines Softwareproduktes“ (FIAE).
 * Alle Fälle spielen in Nicos Projekt HausBoard (Electric Sphere GmbH, 80 h, Abnahme 07.01.2027).
 * Verteilung: 13 Themen mit je einem Mini-Fall und drei Auto-Aufgaben; die Abnahme hat eine vierte Auto-Aufgabe.
 * Jeder Auto-Typ kommt achtmal vor, jeder Mini-Fall einmal.
 */
export const TASKS: Task[] = [
  // 1 Lastenheft
  {
    id: 'lastenheft-choice',
    topic: 'lastenheft',
    type: 'choice',
    context: 'Electric Sphere beauftragt Nico mit HausBoard; der Kunde liefert eine Wunschliste.',
    prompt: 'Wer erstellt das Lastenheft und mit welchem Schwerpunkt?',
    options: [
      'Auftragnehmer Nico: Schwerpunkt Was und Wozu',
      'Auftragnehmer Nico: Schwerpunkt Wie und Womit',
      'Auftraggeber Electric Sphere: Schwerpunkt Was und Wozu',
      'Auftraggeber Electric Sphere: Schwerpunkt Wie und Womit',
    ],
    correct: 2,
    explanation:
      'Lastenheft: Auftraggeber beschreibt Was und Wozu. Das Wie und Womit steht im Pflichtenheft des Auftragnehmers.',
    answerPoints: [
      'Auftraggeber Electric Sphere',
      'Was und Wozu',
      'Ziele und Nutzen',
      'Rahmenbedingungen festhalten',
    ],
  },
  {
    id: 'lastenheft-cloze',
    topic: 'lastenheft',
    type: 'cloze',
    context: 'Im Lastenheft legt Electric Sphere verbindlich fest, was HausBoard leisten soll.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Das Lastenheft beschreibt ',
    after: ' aus Sicht des Auftraggebers.',
    options: ['das Wie und Womit', 'das Was und Wozu', 'die Architektur', 'den Testplan'],
    correct: 1,
    explanation:
      'Das Lastenheft legt Was und Wozu fest; Architektur, Testplan und Womit gehören zum Pflichtenheft.',
    answerPoints: ['Was und Wozu', 'Sicht des Auftraggebers', 'Nicht das technische Wie'],
  },
  {
    id: 'lastenheft-order',
    topic: 'lastenheft',
    type: 'order',
    context: 'Electric Sphere und Nico klären HausBoard vom Kundenwunsch bis zur Umsetzungsplanung.',
    prompt: 'Welche Reihenfolge vom Kundenwunsch bis zur Abstimmung ist richtig?',
    items: [
      'Lastenheft durch Electric Sphere erstellen',
      'Anforderungen mit dem Kunden klären',
      'Pflichtenheft durch Nico erstellen',
      'Pflichtenheft gemeinsam abstimmen',
    ],
    explanation:
      'Erst Was und Wozu klären, dann das Wie planen; erst danach wird das Pflichtenheft gemeinsam abgestimmt.',
    answerPoints: [
      'Lastenheft durch Electric Sphere erstellen',
      'Anforderungen mit dem Kunden klären',
      'Pflichtenheft durch Nico erstellen',
      'Pflichtenheft gemeinsam abstimmen',
    ],
  },
  {
    id: 'lastenheft-mini',
    topic: 'lastenheft',
    type: 'mini_case',
    context: 'Electric Sphere liefert für HausBoard eine Wunschliste mit Zielen, Funktionen und Budget.',
    prompt: 'Welche vier Angaben gehören in ein Lastenheft?',
    explanation:
      'Das Lastenheft hält Ziele, Anforderungen, Rahmenbedingungen und Budget fest; die technische Umsetzung folgt später.',
    answerPoints: [
      'Ziele und Nutzen',
      'Funktionale Anforderungen',
      'Nicht funktionale Anforderungen',
      'Rahmenbedingungen und Budget',
    ],
  },

  // 2 Pflichtenheft
  {
    id: 'pflichtenheft-choice',
    topic: 'pflichtenheft',
    type: 'choice',
    context: 'Nico erhält das freigegebene Lastenheft für HausBoard und plant die Umsetzung.',
    prompt: 'Was leistet das Pflichtenheft?',
    options: [
      'Es beschreibt, wie das Lastenheft technisch umgesetzt wird.',
      'Es beschreibt, welche Ziele der Auftraggeber erreichen will.',
      'Es ersetzt das Lastenheft als rechtliche Grundlage.',
      'Es dokumentiert die Abnahme des fertigen Systems und die Übergabe.',
    ],
    correct: 0,
    explanation:
      'Das Pflichtenheft beschreibt das Wie; Ziele und Was stehen im Lastenheft, die Abnahme ist nur ein Teil davon.',
    answerPoints: ['Auftragnehmer beschreibt das Wie', 'Aus Lastenheft ableiten', 'Technische Umsetzung planen'],
  },
  {
    id: 'pflichtenheft-find_error',
    topic: 'pflichtenheft',
    type: 'find_error',
    context: 'Nico prüft den Entwurf des Pflichtenhefts für HausBoard vor der Freigabe.',
    prompt: 'Welcher Schritt ist fachlich falsch?',
    steps: [
      'Anforderungen aus dem Lastenheft übernehmen und konkretisieren',
      'Architektur, Datenmodell und Schnittstellen beschreiben',
      'Testplan und Abnahmekriterien festlegen',
      'Pflichtenheft erst nach der Abnahme mit dem Kunden abstimmen',
    ],
    wrongIndex: 3,
    explanation:
      'Das Pflichtenheft wird vor der Umsetzung abgestimmt; eine Abstimmung erst nach der Abnahme widerspricht dem Ablauf.',
    answerPoints: [
      'Fehler: Abstimmung nach Abnahme',
      'Pflichtenheft vor Umsetzung abstimmen',
      'Lastenheft bleibt Grundlage',
    ],
  },
  {
    id: 'pflichtenheft-what_missing',
    topic: 'pflichtenheft',
    type: 'what_missing',
    context: 'Im Pflichtenheft für HausBoard stehen Architektur, Datenmodell und Schnittstellen.',
    prompt: 'Welche Ergänzung fehlt dem Pflichtenheft?',
    options: [
      'Unternehmensziele und Nutzen',
      'Zahlungsplan und Vertragsstrafen',
      'Marktanalyse und Zielgruppen',
      'Testplan und Abnahmekriterien',
    ],
    correct: 3,
    explanation:
      'Testplan und Abnahmekriterien gehören ins Wie; Ziele, Vertragsfragen und Marktanalyse gehören nicht ins Pflichtenheft.',
    answerPoints: ['Testplan ergänzen', 'Abnahmekriterien festlegen', 'Technische Umsetzung konkretisieren'],
  },
  {
    id: 'pflichtenheft-mini',
    topic: 'pflichtenheft',
    type: 'mini_case',
    context: 'Electric Sphere will HausBoard mit 80 Stunden Budget einführen; Nico plant die Umsetzung.',
    prompt: 'Welche vier Inhalte gehören ins Pflichtenheft?',
    explanation:
      'Das Pflichtenheft konkretisiert das Lastenheft und beschreibt Technik, Schnittstellen, Datenmodell sowie Test und Abnahme.',
    answerPoints: [
      'Umsetzung und Technik',
      'Architektur und Schnittstellen',
      'Datenmodell und Entwurfsmuster',
      'Testplan und Abnahme',
    ],
  },

  // 3 Anforderungen
  {
    id: 'anforderungen-cloze',
    topic: 'anforderungen',
    type: 'cloze',
    context: 'Electric Sphere verlangt, dass die HausBoard-Aufgabenliste schnell lädt.',
    prompt: 'Welche Formulierung macht die Anforderung prüfbar?',
    before: 'Die Aufgabenliste lädt auf dem Referenzgerät in ',
    after: ' Sekunden.',
    options: ['möglichst wenigen', 'angemessen vielen', 'höchstens 2', 'meistens unter 3'],
    correct: 2,
    explanation:
      'Nur ein fester Grenzwert ist messbar; „möglichst“, „angemessen“ und „meistens“ lassen keinen eindeutigen Test zu.',
    answerPoints: ['Messbarer Grenzwert', 'Referenzgerät nennen', 'Nicht funktionale Anforderung'],
  },
  {
    id: 'anforderungen-order',
    topic: 'anforderungen',
    type: 'order',
    context: 'Nico schreibt für HausBoard eine User Story mit Rolle, Wunsch und Nutzen.',
    prompt: 'Welche Reihenfolge der Satzteile ist richtig?',
    items: [
      'Als Haushaltsmitglied',
      'möchte ich Aufgaben teilen',
      'damit alle den Stand sehen',
      'und Fristen nicht verpassen',
    ],
    explanation:
      'Die User Story folgt dem Muster Rolle, Wunsch, Nutzen; eine andere Reihenfolge zerlegt den Satz und seine Aussage.',
    answerPoints: [
      'Als Haushaltsmitglied',
      'möchte ich Aufgaben teilen',
      'damit alle den Stand sehen',
      'und Fristen nicht verpassen',
    ],
  },
  {
    id: 'anforderungen-find_error',
    topic: 'anforderungen',
    type: 'find_error',
    context: 'Nico prüft vier Akzeptanzkriterien für das Teilen einer HausBoard-Aufgabe.',
    prompt: 'Welches Kriterium ist nicht prüfbar?',
    steps: [
      'Die geteilte Aufgabe erscheint in unter 2 Sekunden bei allen Mitgliedern',
      'Die Oberfläche wirkt auf alle Nutzer hochwertig und intuitiv',
      'Leere Eingaben werden mit einer Fehlermeldung abgelehnt',
      'Ein Mitglied ohne Bearbeitungsrecht kann die Aufgabe lesen, aber nicht ändern',
    ],
    wrongIndex: 1,
    explanation:
      '„Hochwertig“ und „intuitiv“ sind subjektiv; die anderen Kriterien lassen sich mit Zeitwert, Eingabetest oder Rollentest prüfen.',
    answerPoints: [
      'Nicht prüfbar: hochwertig und intuitiv',
      'Durch Messbares ersetzen',
      'Akzeptanzkriterium testbar formulieren',
    ],
  },
  {
    id: 'anforderungen-mini',
    topic: 'anforderungen',
    type: 'mini_case',
    context: 'Electric Sphere wünscht sich für HausBoard eine einfache Bedienung und schnelle Listen.',
    prompt: 'Welche zwei messbaren Anforderungen mit Akzeptanzkriterium formulierst du?',
    explanation:
      'Messbare Anforderungen nennen eine Größe, eine Bedingung und einen Zielwert, damit ein Test Bestehen oder Nichtbestehen zeigt.',
    answerPoints: [
      'Liste lädt unter 1 Sekunde',
      'Anmeldung in höchstens 3 Schritten',
      'Fehlermeldung bei leerer Eingabe',
      'Kennzahl und Testbedingung nennen',
    ],
  },

  // 4 Aufwandsschätzung
  {
    id: 'aufwand-choice',
    topic: 'aufwand',
    type: 'choice',
    context: 'Nico soll den Aufwand für HausBoard mit 80 Stunden belastbar schätzen.',
    prompt: 'Welche Methode nutzt Erfahrung aus einem ähnlichen Projekt?',
    options: ['Delphi-Methode', 'Drei-Punkt-Schätzung', 'Analogie-Schätzung', 'Grenzwertanalyse'],
    correct: 2,
    explanation:
      'Die Analogie-Schätzung überträgt Erfahrungswerte aus einem Vergleichsprojekt; Delphi und Drei-Punkt beruhen auf Expertenwissen.',
    answerPoints: ['Analogie: Vergleichsprojekt', 'Delphi: Expertenrunde', 'Drei-Punkt: drei Schätzwerte'],
  },
  {
    id: 'aufwand-cloze',
    topic: 'aufwand',
    type: 'cloze',
    context: 'Nico schätzt ein HausBoard-Arbeitspaket mit optimistischem, realistischem und pessimistischem Wert.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Aus den drei Werten bildet die Drei-Punkt-Schätzung einen ',
    after: '.',
    options: [
      'linearen Mittelwert ohne Gewichtung',
      'gewichteten Erwartungswert',
      'prozentualen Sicherheitsaufschlag',
      'festen Stundenpuffer',
    ],
    correct: 1,
    explanation:
      'Die Drei-Punkt-Schätzung gewichtet den realistischen Wert vierfach; ein ungewichteter Mittelwert oder fester Puffer bleibt gröber.',
    answerPoints: ['Opti, realistisch, pessimistisch', 'Realistisch vierfach gewichten', 'Erwartungswert berechnen'],
  },
  {
    id: 'aufwand-what_missing',
    topic: 'aufwand',
    type: 'what_missing',
    context: 'Nico nennt für HausBoard nur die Summe von 80 Stunden.',
    prompt: 'Welche Ergänzung fehlt einer belastbaren Schätzung?',
    options: [
      'Annahmen und Puffer',
      'Stundensatz und Rabatt',
      'Teamgröße und Gehälter',
      'Kunde und Ansprechpartner',
    ],
    correct: 0,
    explanation:
      'Annahmen und Puffer machen die Schätzung prüfbar; Stundensatz, Gehälter und Ansprechpartner betreffen Kalkulation oder Organisation.',
    answerPoints: ['Annahmen dokumentieren', 'Puffer einplanen', 'Ergebnis begründen'],
  },
  {
    id: 'aufwand-mini',
    topic: 'aufwand',
    type: 'mini_case',
    context: 'Electric Sphere gibt für HausBoard 80 Stunden vor; fünf Arbeitspakete sind bekannt.',
    prompt: 'Wie schätzt du die 80 Stunden nachvollziehbar ab?',
    explanation:
      'Eine belastbare Schätzung nennt Methode, Annahmen, Puffer und Ergebnis und gleicht die Summe mit dem Budget ab.',
    answerPoints: [
      'Aufwand je Arbeitspaket schätzen',
      'Analogie oder Delphi begründen',
      'Annahmen und Puffer dokumentieren',
      'Summe mit 80 Stunden abgleichen',
    ],
  },

  // 5 Netzplan
  {
    id: 'netzplan-order',
    topic: 'netzplan',
    type: 'order',
    context: 'Für HausBoard gilt: Anforderungen → Datenmodell → Aufgabenliste → Abnahme.',
    prompt: 'Welche Reihenfolge der Vorgänge ist richtig?',
    items: [
      'Anforderungen klären',
      'Datenmodell entwerfen',
      'Aufgabenliste umsetzen',
      'Abnahme durchführen',
    ],
    explanation:
      'Die Kette hat keinen Puffer und bestimmt mit ihrer Gesamtdauer den Endtermin; die Reihenfolge folgt den Abhängigkeiten.',
    answerPoints: [
      'Anforderungen klären',
      'Datenmodell entwerfen',
      'Aufgabenliste umsetzen',
      'Abnahme durchführen',
    ],
  },
  {
    id: 'netzplan-find_error',
    topic: 'netzplan',
    type: 'find_error',
    context: 'Nico erklärt Electric Sphere den Netzplan für HausBoard.',
    prompt: 'Welche Aussage zum kritischen Pfad ist fachlich falsch?',
    steps: [
      'Er umfasst den längsten Weg vom Start bis zum Ende.',
      'Seine Vorgänge haben einen Gesamtpuffer von null.',
      'Ein Verzug auf ihm verschiebt den Projektendtermin.',
      'Er enthält die Vorgänge mit dem größten Gesamtpuffer.',
    ],
    wrongIndex: 3,
    explanation:
      'Der kritische Pfad hat keinen Puffer; Vorgänge mit großem Gesamtpuffer liegen auf unkritischen Wegen und können warten.',
    answerPoints: ['Kritischer Pfad: längster Weg', 'Gesamtpuffer null', 'Verzug verschiebt Endtermin'],
  },
  {
    id: 'netzplan-what_missing',
    topic: 'netzplan',
    type: 'what_missing',
    context: 'Der Netzplan für HausBoard zeigt Vorgänge, Dauern und Abhängigkeiten.',
    prompt: 'Was fehlt, um Puffer und kritischen Pfad zu berechnen?',
    options: [
      'Kosten und Stundensätze je Vorgang',
      'Verantwortliche und Urlaubsplanung',
      'Früheste und späteste Zeitpunkte',
      'Risiken und Gegenmaßnahmen',
    ],
    correct: 2,
    explanation:
      'Puffer entsteht aus frühesten und spätesten Zeiten; Kosten, Personal und Risiken gehören in andere Teilpläne.',
    answerPoints: ['Früheste Zeiten berechnen', 'Späteste Zeiten berechnen', 'Puffer und kritischen Pfad ableiten'],
  },
  {
    id: 'netzplan-mini',
    topic: 'netzplan',
    type: 'mini_case',
    context: 'Vier Arbeitspakete für HausBoard liegen auf dem kritischen Pfad; das Datenmodell verzögert sich um drei Tage.',
    prompt: 'Welche Folge hat der Verzug und welche Maßnahme hilft?',
    explanation:
      'Auf dem kritischen Pfad gibt es keinen Puffer; Gegenmaßnahmen müssen die Kette direkt verkürzen oder parallelisieren.',
    answerPoints: [
      'Endtermin verschiebt sich drei Tage',
      'Kein Puffer auf kritischem Pfad',
      'Parallele Arbeiten beschleunigen',
      'Kritischen Pfad laufend prüfen',
    ],
  },

  // 6 Gantt
  {
    id: 'gantt-cloze',
    topic: 'gantt',
    type: 'cloze',
    context: 'Nico stellt den HausBoard-Zeitplan als Gantt-Diagramm dar.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Eine Raute im Gantt-Diagramm markiert einen ',
    after: ' ohne eigene Dauer.',
    options: ['Vorgangsbalken', 'Meilenstein', 'Zeitpuffer', 'kritischen Pfad'],
    correct: 1,
    explanation:
      'Rauten kennzeichnen Meilensteine; Balken zeigen Vorgänge, Puffer sind Zeitreserven und der kritische Pfad gehört zum Netzplan.',
    answerPoints: ['Raute: Meilenstein', 'Meilenstein hat keine Dauer', 'Balken zeigen Vorgänge'],
  },
  {
    id: 'gantt-order',
    topic: 'gantt',
    type: 'order',
    context: 'HausBoard wird bis 07.01.2027 abgenommen; Nico plant die Phasen im Gantt-Diagramm.',
    prompt: 'Welche zeitliche Reihenfolge der Phasen ist richtig?',
    items: [
      'Lastenheft freigeben',
      'Pflichtenheft abstimmen',
      'HausBoard umsetzen und testen',
      'Abnahme am 07.01. durchführen',
    ],
    explanation:
      'Gantt zeigt die zeitliche Abfolge; jede Phase baut auf der abgestimmten Vorleistung auf und endet im Abnahmetermin.',
    answerPoints: [
      'Lastenheft freigeben',
      'Pflichtenheft abstimmen',
      'HausBoard umsetzen und testen',
      'Abnahme am 07.01. durchführen',
    ],
  },
  {
    id: 'gantt-what_missing',
    topic: 'gantt',
    type: 'what_missing',
    context: 'Das Gantt-Diagramm für HausBoard zeigt Balken für Arbeitspakete und Rauten für Meilensteine.',
    prompt: 'Was fehlt, um Verzögerungen früh zu erkennen?',
    options: [
      'Kostenstellen und Stundensätze',
      'Risikoliste und Maßnahmen',
      'Personalplan und Urlaubstage',
      'Abhängigkeiten und Puffer',
    ],
    correct: 3,
    explanation:
      'Abhängigkeiten und Puffer zeigen die Auswirkung von Verzug; Kosten, Risiken und Urlaub sind eigene Planungsinhalte.',
    answerPoints: ['Abhängigkeiten einzeichnen', 'Pufferzeiten ausweisen', 'Verzug auf Endtermin bewerten'],
  },
  {
    id: 'gantt-mini',
    topic: 'gantt',
    type: 'mini_case',
    context: 'Electric Sphere möchte den HausBoard-Zeitplan mit Meilensteinen und Abhängigkeiten sehen.',
    prompt: 'Welche drei Vorteile bietet das Gantt-Diagramm gegenüber einer Terminliste?',
    explanation:
      'Gantt macht Dauer, Überschneidungen und Abhängigkeiten auf einen Blick sichtbar und zeigt Verzug direkter.',
    answerPoints: [
      'Zeitliche Überschneidungen sichtbar',
      'Abhängigkeiten und Puffer erkennbar',
      'Meilensteine klar markiert',
      'Fortschritt leicht vergleichbar',
    ],
  },

  // 7 Machbarkeit
  {
    id: 'machbarkeit-order',
    topic: 'machbarkeit',
    type: 'order',
    context:
      'Vor dem Start von HausBoard prüft Nico technische, wirtschaftliche, rechtliche und organisatorische Machbarkeit.',
    prompt: 'Welche Reihenfolge der Machbarkeitsschritte ist richtig?',
    items: [
      'Anforderungen und Rahmenbedingungen erfassen',
      'Machbarkeitslücken und Risiken bewerten',
      'Alternativen und Maßnahmen prüfen',
      'Machbarkeitsentscheidung dokumentieren',
    ],
    explanation:
      'Erst Rahmen und Risiken klären, dann Alternativen prüfen und zuletzt die Entscheidung festhalten; die Reihenfolge vermeidet Fehlstarts.',
    answerPoints: [
      'Anforderungen und Rahmenbedingungen erfassen',
      'Machbarkeitslücken und Risiken bewerten',
      'Alternativen und Maßnahmen prüfen',
      'Machbarkeitsentscheidung dokumentieren',
    ],
  },
  {
    id: 'machbarkeit-find_error',
    topic: 'machbarkeit',
    type: 'find_error',
    context: 'Nico dokumentiert die Machbarkeit für HausBoard; die App speichert Haushaltsdaten.',
    prompt: 'Welche Aussage zur Machbarkeit ist fachlich falsch?',
    steps: [
      'Rechtlich: Die DSGVO-Prüfung entfällt, weil die Daten lokal liegen.',
      'Technisch: Das Team beherrscht den geplanten Technologie-Stack.',
      'Wirtschaftlich: Der Nutzen rechtfertigt den Aufwand von 80 Stunden.',
      'Organisatorisch: Betrieb und Wartung sind für ein Jahr gesichert.',
    ],
    wrongIndex: 0,
    explanation:
      'Die DSGVO gilt unabhängig vom Speicherort; die anderen Zeilen prüfen Technik, Nutzen und Betrieb.',
    answerPoints: ['Fehler: DSGVO-Prüfung entfällt', 'Rechtliche Machbarkeit prüfen', 'DSGVO gilt auch lokal'],
  },
  {
    id: 'machbarkeit-what_missing',
    topic: 'machbarkeit',
    type: 'what_missing',
    context: 'Nico prüft HausBoard technisch, wirtschaftlich und rechtlich; der Ablauf im Team ist noch offen.',
    prompt: 'Welcher Prüfbereich schließt die Machbarkeitsanalyse ab?',
    options: [
      'Zeitliche Machbarkeit',
      'Organisatorische Machbarkeit',
      'Ökologische Machbarkeit',
      'Technische Machbarkeit',
    ],
    correct: 1,
    explanation:
      'Offene Abläufe und Zuständigkeiten fallen in die organisatorische Machbarkeit; Technik, Wirtschaft und Recht sind bereits geprüft.',
    answerPoints: [
      'Organisatorisch: Abläufe und Personal',
      'Ablauf im Team klären',
      'Verantwortlichkeiten festlegen',
    ],
  },
  {
    id: 'machbarkeit-mini',
    topic: 'machbarkeit',
    type: 'mini_case',
    context: 'HausBoard hat 80 Stunden Budget, zwei Entwickler und die Abnahme am 07.01.2027.',
    prompt: 'Welche vier Machbarkeitsaspekte prüfst du für HausBoard und warum?',
    explanation:
      'Eine Machbarkeitsprüfung bewertet Technik, Wirtschaft, Recht und Organisation samt Termin und dokumentiert ihr Ergebnis.',
    answerPoints: [
      'Technisch: Know-how und Technik passen',
      'Wirtschaftlich: 80 Stunden reichen',
      'Zeitlich: Meilensteine bis 07.01. realistisch',
      'Rechtlich: DSGVO und Verträge geprüft',
    ],
  },

  // 8 Wirtschaftlichkeit
  {
    id: 'wirtschaftlichkeit-choice',
    topic: 'wirtschaftlichkeit',
    type: 'choice',
    context: 'HausBoard kostet 80 Stunden zu je 60 Euro und spart 400 Euro pro Monat.',
    prompt: 'Nach welcher Zeit sind die Kosten amortisiert?',
    options: ['Nach 10 Monaten', 'Nach 15 Monaten', 'Nach 12 Monaten', 'Nach 20 Monaten'],
    correct: 2,
    explanation:
      '80 × 60 = 4.800 Euro; geteilt durch 400 Euro pro Monat ergibt sich eine Amortisationszeit von 12 Monaten.',
    answerPoints: ['80 Stunden × 60 Euro', '4.800 geteilt durch 400', 'Amortisation nach 12 Monaten'],
  },
  {
    id: 'wirtschaftlichkeit-cloze',
    topic: 'wirtschaftlichkeit',
    type: 'cloze',
    context: 'Electric Sphere vergleicht für HausBoard die Einsparungen mit den Gesamtkosten.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Die Amortisationszeit ist erreicht, sobald die Einsparungen die ',
    after: ' decken.',
    options: ['Personalkosten', 'Lizenzkosten', 'Betriebskosten', 'Gesamtkosten'],
    correct: 3,
    explanation:
      'Amortisation deckt alle Projektkosten; Personal-, Lizenz- oder Betriebskosten sind nur Teilbeträge der Gesamtrechnung.',
    answerPoints: ['Einsparungen decken Gesamtkosten', 'Amortisationszeit berechnen', 'Alle Kosten einbeziehen'],
  },
  {
    id: 'wirtschaftlichkeit-find_error',
    topic: 'wirtschaftlichkeit',
    type: 'find_error',
    context: 'Nico stellt Electric Sphere die Wirtschaftlichkeitsrechnung für HausBoard vor.',
    prompt: 'Welche Zeile der Rechnung ist falsch?',
    steps: [
      'Entwicklungsaufwand: 80 h × 60 € = 4.800 €',
      'Amortisationszeit: 4.800 € / 400 € = 24 Monate',
      'Monatliche Einsparung durch weniger Abstimmung: 400 €',
      'Ab dem 13. Monat übersteigt die Einsparung die Projektkosten',
    ],
    wrongIndex: 1,
    explanation:
      '4.800 geteilt durch 400 ergibt 12 Monate; nach einem Jahr sind die Kosten gedeckt, ab Monat 13 entsteht Überschuss.',
    answerPoints: ['Fehler: 24 statt 12 Monate', '4.800 / 400 = 12', 'Ab Monat 13 Überschuss'],
  },
  {
    id: 'wirtschaftlichkeit-mini',
    topic: 'wirtschaftlichkeit',
    type: 'mini_case',
    context: 'HausBoard kostet 80 Stunden zu 60 Euro und spart 400 Euro monatlich.',
    prompt: 'Wie berechnest du die Amortisationszeit und wie bewertest du das Ergebnis?',
    explanation:
      'Die Amortisationszeit setzt Gesamtkosten ins Verhältnis zur monatlichen Einsparung; nach 12 Monaten ist das Budget zurückverdient.',
    answerPoints: [
      '80 Stunden × 60 Euro',
      '4.800 geteilt durch 400',
      'Kosten nach 12 Monaten gedeckt',
      'Ab Monat 13 entsteht Überschuss',
    ],
  },

  // 9 Risiko
  {
    id: 'risiko-choice',
    topic: 'risiko',
    type: 'choice',
    context:
      'Nico entwickelt früh eine Ersatzanmeldung, weil die HausBoard-Schnittstelle zu spät kommen könnte.',
    prompt: 'Welche Risikostrategie wendet Nico an?',
    options: ['Risiko vermeiden', 'Risiko verringern', 'Risiko übertragen', 'Risiko akzeptieren'],
    correct: 1,
    explanation:
      'Die Ersatzlösung senkt die Auswirkung; vermeiden beseitigt die Ursache, übertragen gibt sie ab und akzeptieren lässt sie bestehen.',
    answerPoints: ['Risiko verringern', 'Auswirkung durch Ersatzlösung senken', 'Wahrscheinlichkeit und Schaden bewerten'],
  },
  {
    id: 'risiko-cloze',
    topic: 'risiko',
    type: 'cloze',
    context: 'Nico bewertet für HausBoard das Risiko eines verspäteten Schnittstellen-Lieferanten.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Risiko = Eintrittswahrscheinlichkeit × ',
    after: '.',
    options: ['Schadenshöhe', 'Schadensdauer', 'Ursachenzahl', 'Eintrittsort'],
    correct: 0,
    explanation:
      'Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe; Dauer, Ursachenzahl und Ort sind keine Faktoren dieser Bewertung.',
    answerPoints: ['Risiko = Wahrscheinlichkeit × Schaden', 'Schadenshöhe bewerten', 'Maßnahmen daraus ableiten'],
  },
  {
    id: 'risiko-what_missing',
    topic: 'risiko',
    type: 'what_missing',
    context:
      'Für das Risiko „Datenverlust“ bei HausBoard notiert Nico Wahrscheinlichkeit 20 % und Schadenshöhe 2.000 Euro.',
    prompt: 'Welche Angabe fehlt für die Berechnung des Erwartungswerts?',
    options: [
      'Die Eintrittsdauer des Schadens',
      'Die Zahl betroffener Systeme',
      'Keine; 20 % × 2.000 € = 400 €',
      'Der maximale Projektpuffer',
    ],
    correct: 2,
    explanation:
      'Der Erwartungswert ist Wahrscheinlichkeit × Schadenshöhe; Dauer, Systemzahl und Puffer ändern diese Rechnung nicht.',
    answerPoints: ['Erwartungswert = 400 Euro', '20 % × 2.000 Euro', 'Keine weitere Angabe nötig'],
  },
  {
    id: 'risiko-mini',
    topic: 'risiko',
    type: 'mini_case',
    context: 'Der Schnittstellen-Lieferant für HausBoard meldet sich erst zwei Wochen vor der Abnahme.',
    prompt: 'Wie bewertest du das Risiko und welche zwei Gegenmaßnahmen schlägst du vor?',
    explanation:
      'Wahrscheinlichkeit und Schadenshöhe bestimmen die Priorität; Maßnahmen senken Eintritt oder Auswirkung des Risikos.',
    answerPoints: [
      'Wahrscheinlichkeit hoch, Schaden hoch',
      'Frühzeitig Termin bestätigen lassen',
      'Ersatzschnittstelle parallel vorbereiten',
      'Verantwortlichen und Frist festlegen',
    ],
  },

  // 10 Entwurfsmuster
  {
    id: 'entwurfsmuster-choice',
    topic: 'entwurfsmuster',
    type: 'choice',
    context: 'Neue Aufgaben in HausBoard sollen Liste, Kalender und Zähler gleichzeitig aktualisieren.',
    prompt: 'Welches Entwurfsmuster entkoppelt die Ansichten vom Datenmodell?',
    options: ['Decorator', 'Adapter', 'Template Method', 'Observer'],
    correct: 3,
    explanation:
      'Observer benachrichtigt lose gekoppelte Beobachter; Decorator erweitert, Adapter übersetzt und Template Method legt Schritte fest.',
    answerPoints: ['Observer', 'Subjekt führt Beobachterliste', 'Lose Kopplung der Ansichten'],
  },
  {
    id: 'entwurfsmuster-cloze',
    topic: 'entwurfsmuster',
    type: 'cloze',
    context: 'Nico kapselt in HausBoard die Erzeugung verschiedener Aufgaben-Objekte in einer Fabrikmethode.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Das Entwurfsmuster Factory Method kapselt die ',
    after: ' von Objekten.',
    options: ['Erzeugung', 'Benachrichtigung', 'Übersetzung', 'Zustandsänderung'],
    correct: 0,
    explanation:
      'Factory Method verlagert die Objekterzeugung in Unterklassen; Benachrichtigung, Übersetzung und Zustand sind Aufgaben anderer Muster.',
    answerPoints: ['Factory erzeugt Objekte', 'Erzeugung in Unterklassen', 'Client kennt konkrete Klasse nicht'],
  },
  {
    id: 'entwurfsmuster-order',
    topic: 'entwurfsmuster',
    type: 'order',
    context: 'Nico beschreibt den Observer-Ablauf, wenn in HausBoard eine Aufgabe angelegt wird.',
    prompt: 'Welche Reihenfolge des Observer-Ablaufs ist richtig?',
    items: [
      'Aufgabe wird im Datenmodell angelegt',
      'Subjekt benachrichtigt alle Beobachter',
      'Beobachter fragen neuen Zustand ab',
      'Liste und Kalender aktualisieren sich',
    ],
    explanation:
      'Das Subjekt kennt nur die Beobachter-Schnittstelle; die Beobachter holen den Zustand ab und aktualisieren danach ihre Darstellung.',
    answerPoints: [
      'Aufgabe wird im Datenmodell angelegt',
      'Subjekt benachrichtigt alle Beobachter',
      'Beobachter fragen neuen Zustand ab',
      'Liste und Kalender aktualisieren sich',
    ],
  },
  {
    id: 'entwurfsmuster-mini',
    topic: 'entwurfsmuster',
    type: 'mini_case',
    context: 'HausBoard zeigt Aufgaben in Liste, Kalender und Wochenplan; alle Ansichten sollen sofort reagieren.',
    prompt: 'Welches Muster wählst du und wie hält es die Ansichten entkoppelt?',
    explanation:
      'Observer hält Subjekt und Beobachter lose gekoppelt; neue Ansichten lassen sich ohne Änderung am Datenmodell ergänzen.',
    answerPoints: [
      'Observer',
      'Subjekt führt Beobachterliste',
      'Änderung löst Benachrichtigung aus',
      'Ansichten aktualisieren sich selbst',
    ],
  },

  // 11 Datenmodell
  {
    id: 'datenmodell-cloze',
    topic: 'datenmodell',
    type: 'cloze',
    context: 'In HausBoard gehört jede Aufgabe zu genau einem Haushalt; ein Haushalt hat viele Aufgaben.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Die Tabelle Aufgabe enthält als ',
    after: ' den Verweis auf haushalt_id.',
    options: ['Primärschlüssel', 'Indexschlüssel', 'Fremdschlüssel', 'Kandidatenschlüssel'],
    correct: 2,
    explanation:
      'Der Fremdschlüssel verweist auf den Primärschlüssel der 1-Seite; Index, Kandidat und Primärschlüssel erfüllen andere Aufgaben.',
    answerPoints: ['1:n-Beziehung', 'Fremdschlüssel in Aufgabe', 'Verweis auf haushalt_id'],
  },
  {
    id: 'datenmodell-order',
    topic: 'datenmodell',
    type: 'order',
    context: 'Nico leitet das relationale Datenmodell für HausBoard aus den Anforderungen ab.',
    prompt: 'Welche Reihenfolge der Modellierungsschritte ist richtig?',
    items: [
      'Entitäten und Attribute bestimmen',
      'Primärschlüssel je Entität festlegen',
      'Kardinalitäten der Beziehungen klären',
      'Fremdschlüssel in die n-Tabelle aufnehmen',
    ],
    explanation:
      'Erst Entitäten, Schlüssel und Kardinalitäten klären; daraus folgt die Platzierung des Fremdschlüssels auf der n-Seite.',
    answerPoints: [
      'Entitäten und Attribute bestimmen',
      'Primärschlüssel je Entität festlegen',
      'Kardinalitäten der Beziehungen klären',
      'Fremdschlüssel in die n-Tabelle aufnehmen',
    ],
  },
  {
    id: 'datenmodell-find_error',
    topic: 'datenmodell',
    type: 'find_error',
    context: 'Nico prüft das ER-Modell für HausBoard mit Haushalt, Mitglied und Aufgabe.',
    prompt: 'Welche Aussage zum Datenmodell ist fachlich falsch?',
    steps: [
      'Ein Haushalt kann viele Aufgaben haben.',
      'Jede Aufgabe gehört zu genau einem Haushalt.',
      'Der Fremdschlüssel haushalt_id steht in der Tabelle Haushalt.',
      'Ein Mitglied kann in mehreren Haushalten Aufgaben haben.',
    ],
    wrongIndex: 2,
    explanation:
      'Der Fremdschlüssel haushalt_id gehört in die n-Seite, also in die Tabelle Aufgabe; in Haushalt steht der Primärschlüssel.',
    answerPoints: ['Fehler: Fremdschlüssel in Haushalt', 'Fremdschlüssel gehört in Aufgabe', 'Haushalt 1:n Aufgabe'],
  },
  {
    id: 'datenmodell-mini',
    topic: 'datenmodell',
    type: 'mini_case',
    context:
      'HausBoard speichert Haushalte, Mitglieder und Aufgaben; jede Aufgabe hat genau ein zuständiges Mitglied.',
    prompt: 'Welche Beziehungen und Schlüssel braucht das Datenmodell für HausBoard?',
    explanation:
      'Beziehungen werden über Primär- und Fremdschlüssel abgebildet; die n-Seite trägt den Fremdschlüssel zur 1-Seite.',
    answerPoints: ['Haushalt 1:n Aufgabe', 'Mitglied 1:n Aufgabe', 'Primärschlüssel je Tabelle', 'Fremdschlüssel auf n-Seite'],
  },

  // 12 Testplan
  {
    id: 'testplan-choice',
    topic: 'testplan',
    type: 'choice',
    context: 'Nico testet in HausBoard die Eingabe einer Frist, die zwischen 0 und 365 Tagen liegen darf.',
    prompt: 'Welche Methode prüft gezielt die Werte 0, 1, 365 und 366 Tage?',
    options: ['Äquivalenzklassenbildung', 'Grenzwertanalyse', 'Ursache-Wirkungs-Analyse', 'Exploratives Testen'],
    correct: 1,
    explanation:
      'Die Grenzwertanalyse prüft gerade noch gültige und gerade ungültige Werte; Äquivalenzklassen fassen ganze Bereiche zusammen.',
    answerPoints: ['Grenzwertanalyse', 'Gerade gültig und ungültig prüfen', '365 und 366 testen'],
  },
  {
    id: 'testplan-find_error',
    topic: 'testplan',
    type: 'find_error',
    context: 'Nico prüft den Testplan für HausBoard vor der Abnahme am 07.01.',
    prompt: 'Welche Zuordnung von Teststufe und Aufgabe ist fachlich falsch?',
    steps: [
      'Modultest: Eine Funktion wird isoliert geprüft.',
      'Integrationstest: Das Zusammenspiel zweier Module wird geprüft.',
      'Systemtest: Das Gesamtsystem wird gegen die Anforderungen geprüft.',
      'Abnahmetest: Nico prüft den Quellcode auf Programmierfehler.',
    ],
    wrongIndex: 3,
    explanation:
      'Der Abnahmetest prüft das Gesamtsystem aus Kundensicht; Quellcode prüft das Entwicklungsteam im Review oder Modultest.',
    answerPoints: ['Fehler: Abnahme prüft Quellcode', 'Abnahme prüft Anforderungen', 'Modultest prüft Funktionen'],
  },
  {
    id: 'testplan-what_missing',
    topic: 'testplan',
    type: 'what_missing',
    context: 'Im Testplan für HausBoard stehen Testziele, Teststufen, Testdaten und Zeitplan.',
    prompt: 'Welche fehlende Angabe legt fest, wann ein Test bestanden ist?',
    options: [
      'Verantwortliche und Stellvertretungen',
      'Abnahmekriterien und Toleranzgrenzen',
      'Testumgebung und Zugangsdaten',
      'Risiken und Prioritäten',
    ],
    correct: 1,
    explanation:
      'Abnahmekriterien und Toleranzgrenzen definieren Bestehen oder Nichtbestehen; die übrigen Angaben organisieren die Durchführung.',
    answerPoints: ['Abnahmekriterien festlegen', 'Toleranzgrenzen nennen', 'Bestanden oder nicht bestanden'],
  },
  {
    id: 'testplan-mini',
    topic: 'testplan',
    type: 'mini_case',
    context: 'Electric Sphere nimmt HausBoard am 07.01.2027 ab; der Testplan liegt Nico vor.',
    prompt: 'Welche vier Bestandteile muss der Testplan enthalten?',
    explanation:
      'Ein Testplan regelt Ziele, Umfang, Stufen, Verantwortliche, Testdaten und Abnahmekriterien und ordnet sie dem Zeitplan zu.',
    answerPoints: [
      'Testziele und Testumfang',
      'Teststufen und Testverfahren',
      'Testdaten und Testumgebung',
      'Verantwortliche und Abnahmekriterien',
    ],
  },

  // 13 Abnahme
  {
    id: 'abnahme-choice',
    topic: 'abnahme',
    type: 'choice',
    context: 'Electric Sphere prüft HausBoard am 07.01.2027 gegen das Lastenheft.',
    prompt: 'Was ist das Ergebnis einer erfolgreichen Abnahme?',
    options: [
      'Das Abnahmeprotokoll bestätigt die vertragsgemäße Leistung.',
      'Das Pflichtenheft wird rückwirkend an die Abnahme angepasst.',
      'Das Lastenheft wird durch den Systemtest vollständig ersetzt.',
      'Die Gewährleistung beginnt erst nach der letzten Wartung.',
    ],
    correct: 0,
    explanation:
      'Das Protokoll bestätigt die Leistung; Lastenheft und Pflichtenheft bleiben unverändert, die Gewährleistung beginnt mit der Abnahme.',
    answerPoints: [
      'Abnahmeprotokoll bestätigt Leistung',
      'Vertragsgemäße Leistung dokumentieren',
      'Gewährleistung beginnt mit Abnahme',
    ],
  },
  {
    id: 'abnahme-order',
    topic: 'abnahme',
    type: 'order',
    context: 'HausBoard wird am 07.01.2027 durch Electric Sphere abgenommen.',
    prompt: 'Welche Reihenfolge der Abnahmeschritte ist richtig?',
    items: [
      'Abnahmetests aus dem Lastenheft ableiten',
      'Abnahmetests mit dem Kunden durchführen',
      'Abweichungen bewerten und Nachbesserung vereinbaren',
      'Abnahmeprotokoll unterschreiben und übergeben',
    ],
    explanation:
      'Erst Tests durchführen, dann Abweichungen klären und zuletzt das Protokoll unterschreiben; so bleibt die Abnahme nachweisbar.',
    answerPoints: [
      'Abnahmetests aus dem Lastenheft ableiten',
      'Abnahmetests mit dem Kunden durchführen',
      'Abweichungen bewerten und Nachbesserung vereinbaren',
      'Abnahmeprotokoll unterschreiben und übergeben',
    ],
  },
  {
    id: 'abnahme-find_error',
    topic: 'abnahme',
    type: 'find_error',
    context: 'Nico bereitet die Abnahme von HausBoard am 07.01.2027 vor.',
    prompt: 'Welcher Schritt widerspricht einer ordnungsgemäßen Abnahme?',
    steps: [
      'Abnahmetests aus den Anforderungen des Lastenhefts ableiten',
      'Die Abnahme ohne unterschriebenes Protokoll erklären',
      'Offene Mängel mit Bewertung und Frist im Protokoll festhalten',
      'Dokumentation, Zugangsdaten und Schulung übergeben',
    ],
    wrongIndex: 1,
    explanation:
      'Ohne unterschriebenes Protokoll fehlt der Nachweis; Mängel, Fristen und Übergabe gehören in eine ordnungsgemäße Abnahme.',
    answerPoints: ['Fehler: ohne Protokoll abnehmen', 'Abnahmeprotokoll unterschreiben', 'Mängel und Fristen festhalten'],
  },
  {
    id: 'abnahme-what_missing',
    topic: 'abnahme',
    type: 'what_missing',
    context: 'Kurz vor der HausBoard-Abnahme liegen Tests, Mängelliste und Übergabedokumente vor.',
    prompt: 'Welches Dokument fehlt für den rechtssicheren Abschluss der Abnahme?',
    options: [
      'Das Angebot mit Stundensätzen',
      'Die interne Nachkalkulation',
      'Das unterschriebene Abnahmeprotokoll',
      'Der Entwurf des Lastenhefts',
    ],
    correct: 2,
    explanation:
      'Das unterschriebene Protokoll dokumentiert Ergebnis und Mängel; Angebot, Kalkulation und Lastenheft-Entwurf sind keine Abnahmebelege.',
    answerPoints: [
      'Abnahmeprotokoll unterschreiben',
      'Ergebnis und Mängel festhalten',
      'Rechtssicheren Abschluss dokumentieren',
    ],
  },
  {
    id: 'abnahme-mini',
    topic: 'abnahme',
    type: 'mini_case',
    context: 'Electric Sphere nimmt HausBoard am 07.01.2027 ab; zwei kleinere Mängel sind noch offen.',
    prompt: 'Was prüft der Kunde bei der Abnahme und wie hält Nico das Ergebnis fest?',
    explanation:
      'Die Abnahme prüft die Anforderungen des Lastenhefts; das Protokoll hält Ergebnis, Mängel und Nachbesserungsfristen fest.',
    answerPoints: [
      'Abnahmetests nach Lastenheft',
      'Offene Mängel bewerten',
      'Nachbesserung mit Frist vereinbaren',
      'Abnahmeprotokoll unterschreiben lassen',
    ],
  },
];

export const TASK_BY_ID = Object.fromEntries(TASKS.map((task) => [task.id, task])) as Record<
  string,
  Task
>;

export const TASK_TYPE_LABEL: Record<Task['type'], string> = {
  choice: 'Entscheiden',
  cloze: 'Lücke füllen',
  order: 'Sortieren',
  find_error: 'Fehler finden',
  what_missing: 'Was fehlt?',
  mini_case: 'Mini-Fall',
};
