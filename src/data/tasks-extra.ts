import type { Task } from '../types';
import { CHAIN_BY_TOPIC } from './chains';

/**
 * Zusätzliche Aufgaben für die 27 neuen Themenfelder der mündlichen Prüfung.
 * Jedes Thema hat einen Mini-Fall und zwei Auto-Aufgaben mit verschiedenen Typen.
 * Alle Fälle spielen in Nicos Projekt HausBoard (Electric Sphere GmbH, 80 h, Abnahme 07.01.2027).
 */
export const EXTRA_TASKS: Task[] = [
  // Anforderungsarten
  {
    id: 'anforderungsarten-order',
    topic: 'anforderungsarten',
    type: 'order',
    context: 'Nico ordnet die Wünsche von Electric Sphere für HausBoard nach Anforderungsarten.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.anforderungsarten.steps],
    explanation:
      'Erst Funktionen, dann Qualität, Restriktionen und Rahmenbedingungen; so bleibt jede Anforderung klar einordenbar.',
    answerPoints: [...CHAIN_BY_TOPIC.anforderungsarten.steps],
  },
  {
    id: 'anforderungsarten-find_error',
    topic: 'anforderungsarten',
    type: 'find_error',
    context: 'Nico prüft die Anforderungsliste für HausBoard auf die richtige Art.',
    prompt: 'Welche Zuordnung von Anforderung und Art ist falsch?',
    steps: [
      'Aufgaben teilen: funktional',
      'Ladezeit unter 1 Sekunde: funktional',
      'Beschränkung auf iOS: Restriktion',
      'DSGVO-Vorgabe: Rahmenbedingung',
    ],
    wrongIndex: 1,
    explanation:
      'Die Ladezeit ist eine nicht funktionale Anforderung; die anderen Zeilen ordnen Funktion, Restriktion und Rahmenbedingung richtig zu.',
    answerPoints: ['Fehler: Ladezeit funktional', 'Ladezeit ist nicht funktional', 'Arten sauber trennen'],
  },
  {
    id: 'anforderungsarten-mini',
    topic: 'anforderungsarten',
    type: 'mini_case',
    context: 'Electric Sphere nennt für HausBoard Funktionen und Qualitätswünsche.',
    prompt: 'Welche vier Anforderungsarten unterscheidest du im Lastenheft?',
    explanation:
      'Funktionale Anforderungen beschreiben Leistungen, nicht funktionale die Qualität; Restriktionen und Rahmenbedingungen begrenzen die Lösung.',
    answerPoints: [
      'Funktionale Anforderungen',
      'Nicht funktionale Anforderungen',
      'Restriktionen',
      'Rahmenbedingungen',
    ],
  },

  // Use Cases
  {
    id: 'usecases-what_missing',
    topic: 'usecases',
    type: 'what_missing',
    context: "Der Use Case 'Aufgabe teilen' für HausBoard nennt Akteur, Ziel und Hauptablauf.",
    prompt: 'Welcher Bestandteil fehlt im Use Case für HausBoard?',
    options: [
      'Stundensatz des Entwicklers',
      'Fehlerfälle und Alternativen',
      'Farbe der Oberfläche',
      'Anzahl der Server',
    ],
    correct: 1,
    explanation:
      'Ein Use Case beschreibt auch Alternativen und Fehlerfälle; Stundensatz, Farbe und Serverzahl gehören nicht dazu.',
    answerPoints: ['Alternativen ergänzen', 'Fehlerfälle beschreiben', 'Vorbedingung prüfen'],
  },
  {
    id: 'usecases-choice',
    topic: 'usecases',
    type: 'choice',
    context: 'HausBoard soll Haushaltsmitglieder beim Teilen einer Aufgabe unterstützen.',
    prompt: "Wer ist Akteur im Use Case 'Aufgabe teilen'?",
    options: [
      'Die Datenbank von HausBoard',
      'Das Mitglied, das die Aufgabe teilt',
      'Der Server von Electric Sphere',
      'Die Oberfläche der Aufgabenliste im Browser',
    ],
    correct: 1,
    explanation:
      'Akteure sind Personen oder Systeme außerhalb der Anwendung, die mit ihr interagieren; Datenbank und Server gehören zum System.',
    answerPoints: ['Akteur ist das Mitglied', 'Akteur steht außerhalb', 'Datenbank ist kein Akteur'],
  },
  {
    id: 'usecases-mini',
    topic: 'usecases',
    type: 'mini_case',
    context: 'HausBoard soll das Teilen einer Aufgabe als Use Case beschreiben.',
    prompt: 'Welche vier Bestandteile enthält ein Use Case?',
    explanation:
      'Ein Use Case beschreibt Akteur, Vorbedingung, Ablauf und Ergebnis; Alternativen und Fehlerfälle gehören ebenfalls dazu.',
    answerPoints: ['Akteur und Ziel', 'Vor- und Nachbedingung', 'Hauptablauf in Schritten', 'Alternativen und Fehlerfälle'],
  },

  // Projekt
  {
    id: 'projekt-find_error',
    topic: 'projekt',
    type: 'find_error',
    context: 'Nico erklärt Electric Sphere, warum HausBoard ein Projekt ist.',
    prompt: 'Welche Aussage über das Projekt HausBoard ist fachlich falsch?',
    steps: [
      'HausBoard hat ein einmaliges Ziel und einen festen Termin.',
      'HausBoard hat ein eigenes Budget von 80 Stunden.',
      'HausBoard ist eine wiederkehrende Routineaufgabe im Support.',
      'Für HausBoard arbeitet ein Team mit klaren Rollen.',
    ],
    wrongIndex: 2,
    explanation:
      'Ein Projekt ist einmalig und zeitlich begrenzt; wiederkehrende Supportarbeit ist Routine und kein Projekt.',
    answerPoints: ['Fehler: Routineaufgabe', 'Projekt ist einmalig', 'Eigenes Ziel und Budget'],
  },
  {
    id: 'projekt-what_missing',
    topic: 'projekt',
    type: 'what_missing',
    context: 'Electric Sphere prüft HausBoard mit dem magischen Dreieck aus Zeit, Kosten und Qualität.',
    prompt: 'Was geschieht, wenn sich der Termin für HausBoard verkürzt?',
    options: [
      'Die Qualität bleibt ohne Folgen gleich.',
      'Kosten oder Qualität müssen sich ändern.',
      'Die Kosten sinken ohne weitere Änderung.',
      'Der Umfang wächst ohne Auswirkung.',
    ],
    correct: 1,
    explanation:
      'Zeit, Kosten und Qualität hängen zusammen; eine Verkürzung verschiebt mindestens eine der beiden anderen Größen.',
    answerPoints: ['Zeit, Kosten, Qualität', 'Zielkonflikt beachten', 'Eine Größe ändert sich'],
  },
  {
    id: 'projekt-mini',
    topic: 'projekt',
    type: 'mini_case',
    context: 'Electric Sphere startet mit Nico das Projekt HausBoard zur Aufgabenverwaltung.',
    prompt: 'Welche vier Merkmale machen HausBoard zu einem Projekt?',
    explanation:
      'Ein Projekt ist einmalig, hat ein klares Ziel, eigene Ressourcen und einen Termin; Routinearbeit wiederholt sich dagegen.',
    answerPoints: ['Einmalige Aufgabe', 'Klares Ziel', 'Begrenzte Zeit und Budget', 'Eigenes Team'],
  },

  // Projektrollen
  {
    id: 'projektrollen-choice',
    topic: 'projektrollen',
    type: 'choice',
    context: 'Im HausBoard-Projekt entscheidet Electric Sphere über Budget und Umfang.',
    prompt: 'Welche Rolle vertritt Electric Sphere im Projekt?',
    options: ['Projektleiter', 'Auftraggeber', 'Entwickler', 'Tester'],
    correct: 1,
    explanation:
      'Der Auftraggeber gibt das Projekt in Auftrag und entscheidet über Budget; der Projektleiter steuert die Umsetzung.',
    answerPoints: ['Auftraggeber', 'Gibt Projekt in Auftrag', 'Entscheidet Budget und Umfang'],
  },
  {
    id: 'projektrollen-cloze',
    topic: 'projektrollen',
    type: 'cloze',
    context: 'Der Projektleiter steuert Termine, Kosten und Kommunikation für HausBoard.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Die Rolle, die das HausBoard-Projekt plant und steuert, heißt ',
    after: '.',
    options: ['Product Owner', 'Projektleiter', 'Tester', 'Auftraggeber'],
    correct: 1,
    explanation:
      'Der Projektleiter plant, steuert und berichtet; Product Owner, Tester und Auftraggeber haben andere Aufgaben.',
    answerPoints: ['Projektleiter steuert', 'Plant Termine und Kosten', 'Berichtet an Auftraggeber'],
  },
  {
    id: 'projektrollen-mini',
    topic: 'projektrollen',
    type: 'mini_case',
    context: 'Im HausBoard-Projekt arbeiten Kunde, Projektleiter, Entwickler und Tester zusammen.',
    prompt: 'Welche vier Rollen und Aufgaben gibt es im Projekt?',
    explanation:
      'Auftraggeber und Lenkungskreis entscheiden, der Projektleiter steuert, Entwickler bauen und Tester prüfen die Qualität.',
    answerPoints: [
      'Auftraggeber Electric Sphere',
      'Projektleiter steuert Planung',
      'Entwickler setzen um',
      'Tester prüfen Qualität',
    ],
  },

  // Wasserfallmodell
  {
    id: 'wasserfall-choice',
    topic: 'wasserfall',
    type: 'choice',
    context: 'Electric Sphere möchte HausBoard nach dem Wasserfallmodell entwickeln.',
    prompt: 'Was kennzeichnet das Wasserfallmodell?',
    options: [
      'Sprints wiederholen sich alle zwei Wochen.',
      'Phasen laufen nacheinander mit festen Ergebnissen.',
      'Aufgaben laufen ohne festen Plan durch die Spalten des Boards.',
      'Jede Phase startet parallel zu den anderen.',
    ],
    correct: 1,
    explanation:
      'Im Wasserfallmodell folgt jede Phase auf die vorherige; Sprints gehören zu Scrum, Spalten zu Kanban.',
    answerPoints: ['Phasen nacheinander', 'Festes Ergebnis je Phase', 'Änderungen sind teuer'],
  },
  {
    id: 'wasserfall-cloze',
    topic: 'wasserfall',
    type: 'cloze',
    context: 'Im Wasserfallmodell schließt Nico die Anforderungsphase für HausBoard ab.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Im Wasserfallmodell beginnt die nächste Phase erst, wenn die ',
    after: ' abgeschlossen und freigegeben ist.',
    options: ['nächste Phase', 'vorherige Phase', 'parallele Planung', 'erste Abnahme'],
    correct: 1,
    explanation:
      'Jede Phase baut auf der vorherigen auf; ein Phasenwechsel ohne Freigabe erzeugt hohen Nacharbeitungsaufwand.',
    answerPoints: ['Vorherige Phase abschließen', 'Dann freigeben', 'Erst danach weiterarbeiten'],
  },
  {
    id: 'wasserfall-mini',
    topic: 'wasserfall',
    type: 'mini_case',
    context: 'Electric Sphere will HausBoard klassisch nach dem Wasserfallmodell entwickeln lassen.',
    prompt: 'Welche vier Phasen durchläuft HausBoard im Wasserfallmodell?',
    explanation:
      'Das Wasserfallmodell arbeitet die Phasen nacheinander ab; jede Phase endet mit einem Ergebnis, bevor die nächste beginnt.',
    answerPoints: ['Anforderungen erheben', 'Entwurf erstellen', 'Umsetzung und Test', 'Abnahme beim Kunden'],
  },

  // V-Modell
  {
    id: 'vmodell-order',
    topic: 'vmodell',
    type: 'order',
    context: 'Nico plant HausBoard nach dem V-Modell mit Entwurf links und Tests rechts.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.vmodell.steps],
    explanation:
      'Das V-Modell verbindet jede Entwurfsstufe mit einer passenden Teststufe; die Abnahme schließt das V ab.',
    answerPoints: [...CHAIN_BY_TOPIC.vmodell.steps],
  },
  {
    id: 'vmodell-find_error',
    topic: 'vmodell',
    type: 'find_error',
    context: 'Nico erklärt Electric Sphere die Teststufen des V-Modells für HausBoard.',
    prompt: 'Welche Zuordnung im V-Modell ist fachlich falsch?',
    steps: [
      'Der Systemtest prüft einzelne Methoden.',
      'Feinentwurf wird durch den Modultest geprüft.',
      'Grobentwurf wird durch den Integrationstest geprüft.',
      'Anforderungen werden durch den Abnahmetest geprüft.',
    ],
    wrongIndex: 0,
    explanation:
      'Der Systemtest prüft das Gesamtsystem; einzelne Methoden gehören in den Modultest.',
    answerPoints: [
      'Fehler: Systemtest prüft Methoden',
      'Modultest prüft Methoden',
      'Systemtest prüft Gesamtsystem',
    ],
  },
  {
    id: 'vmodell-mini',
    topic: 'vmodell',
    type: 'mini_case',
    context: 'Nico plant HausBoard nach dem V-Modell mit Entwurf und passenden Tests.',
    prompt: 'Welche vier Prüfstufen stehen im V-Modell rechts?',
    explanation:
      'Jeder Entwurfsstufe links steht eine Teststufe rechts gegenüber; so wird jede Anforderung früh und planbar geprüft.',
    answerPoints: ['Modultest', 'Integrationstest', 'Systemtest', 'Abnahmetest'],
  },

  // Scrum
  {
    id: 'scrum-what_missing',
    topic: 'scrum',
    type: 'what_missing',
    context: 'Das HausBoard-Team arbeitet mit Scrum und plant gerade einen neuen Sprint.',
    prompt: 'Welche Rolle fehlt im Scrum-Team von HausBoard?',
    options: ['Projektleiter', 'Qualitätsmanager', 'Product Owner', 'Lenkungskreis'],
    correct: 2,
    explanation:
      'Scrum kennt Product Owner, Scrum Master und Entwickler; ein klassischer Projektleiter oder Lenkungskreis ist nicht vorgesehen.',
    answerPoints: ['Product Owner', 'Scrum Master', 'Entwicklerteam'],
  },
  {
    id: 'scrum-choice',
    topic: 'scrum',
    type: 'choice',
    context: 'Nach zwei Wochen endet der erste Scrum-Sprint für HausBoard.',
    prompt: 'Was passiert im Sprint Review?',
    options: [
      'Das Team plant die Aufgaben für den nächsten Sprint.',
      'Das Team bespricht täglich den Fortschritt.',
      'Das Team zeigt dem Product Owner das fertige Inkrement.',
      'Das Team verbessert seine Zusammenarbeit rückblickend.',
    ],
    correct: 2,
    explanation:
      'Im Review prüft der Product Owner das Inkrement; Planung, Daily und Retrospektive sind eigene Scrum-Ereignisse.',
    answerPoints: ['Inkrement vorstellen', 'Feedback vom Product Owner', 'Backlog anpassen'],
  },
  {
    id: 'scrum-mini',
    topic: 'scrum',
    type: 'mini_case',
    context: 'Electric Sphere möchte HausBoard in kurzen Scrum-Sprints entwickeln.',
    prompt: 'Welche vier Scrum-Ereignisse begleiten einen Sprint?',
    explanation:
      'Planning startet den Sprint, das Daily steuert ihn täglich, Review und Retrospektive prüfen Ergebnis und Zusammenarbeit.',
    answerPoints: ['Sprint Planning', 'Daily Scrum', 'Sprint Review', 'Retrospektive'],
  },

  // Kanban
  {
    id: 'kanban-cloze',
    topic: 'kanban',
    type: 'cloze',
    context: 'Im HausBoard-Kanban-Board dürfen höchstens drei Aufgaben gleichzeitig laufen.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Die Begrenzung gleichzeitig laufender Aufgaben heißt ',
    after: ' je Spalte.',
    options: ['Sprint-Ziel', 'Meilenstein', 'WIP-Limit', 'Daily Scrum'],
    correct: 2,
    explanation:
      'WIP steht für Work in Progress; das Limit begrenzt parallele Arbeit und verkürzt die Durchlaufzeit.',
    answerPoints: ['WIP-Limit je Spalte', 'Weniger parallele Aufgaben', 'Kürzere Durchlaufzeit'],
  },
  {
    id: 'kanban-order',
    topic: 'kanban',
    type: 'order',
    context: 'Nico richtet für das HausBoard-Team ein Kanban-Board ein.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.kanban.steps],
    explanation:
      'Kanban beginnt mit sichtbarem Fluss, begrenzt Arbeit und misst die Durchlaufzeit; Engpässe werden so früh sichtbar.',
    answerPoints: [...CHAIN_BY_TOPIC.kanban.steps],
  },
  {
    id: 'kanban-mini',
    topic: 'kanban',
    type: 'mini_case',
    context: 'Das HausBoard-Team arbeitet mit einem Kanban-Board aus offenen und laufenden Aufgaben.',
    prompt: 'Welche vier Kanban-Elemente steuern den Arbeitsfluss?',
    explanation:
      'Kanban macht Arbeit sichtbar, begrenzt parallele Aufgaben und verbessert den Fluss anhand der gemessenen Durchlaufzeit.',
    answerPoints: ['Spalten für den Fluss', 'WIP-Limits je Spalte', 'Aufgaben durchziehen', 'Durchlaufzeit messen'],
  },

  // ROI
  {
    id: 'roi-order',
    topic: 'roi',
    type: 'order',
    context: 'Electric Sphere bewertet HausBoard über drei Jahre mit dem ROI.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.roi.steps],
    explanation:
      'Der ROI setzt Gewinn und Kosten ins Verhältnis; die Amortisationszeit beantwortet zusätzlich, ab wann sich die Investition lohnt.',
    answerPoints: [...CHAIN_BY_TOPIC.roi.steps],
  },
  {
    id: 'roi-find_error',
    topic: 'roi',
    type: 'find_error',
    context: 'Nico rechnet für HausBoard mit 6.000 Euro Kosten und 9.000 Euro Nutzen.',
    prompt: 'Welche Zeile der ROI-Rechnung für HausBoard ist falsch?',
    steps: [
      'Nutzen: 9.000 Euro',
      'ROI: 6.000 geteilt durch 9.000 = 67 Prozent',
      'Kosten: 6.000 Euro',
      'Gewinn: 9.000 minus 6.000 = 3.000 Euro',
    ],
    wrongIndex: 1,
    explanation:
      'Der ROI teilt den Gewinn von 3.000 Euro durch die Kosten von 6.000 Euro und beträgt 50 Prozent.',
    answerPoints: ['Fehler: Kosten durch Nutzen', 'Gewinn durch Kosten teilen', 'ROI beträgt 50 Prozent'],
  },
  {
    id: 'roi-mini',
    topic: 'roi',
    type: 'mini_case',
    context: 'Electric Sphere möchte für HausBoard den ROI über drei Jahre wissen.',
    prompt: 'Wie berechnest du den ROI von HausBoard?',
    explanation:
      'Der ROI setzt den Gewinn ins Verhältnis zu den Kosten; er ergänzt die Amortisationszeit um die Höhe des Überschusses.',
    answerPoints: ['Nutzen und Kosten ermitteln', 'Gewinn als Differenz', 'Gewinn durch Kosten teilen', 'Ergebnis in Prozent'],
  },

  // Nutzwertanalyse
  {
    id: 'nutzwertanalyse-cloze',
    topic: 'nutzwertanalyse',
    type: 'cloze',
    context: 'Electric Sphere gewichtet für HausBoard die Kriterien Preis und Bedienung.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'In der Nutzwertanalyse erhält jedes Kriterium ein ',
    after: ', das in die Summe einfließt.',
    options: ['Angebot', 'Protokoll', 'Gewicht', 'Budget'],
    correct: 2,
    explanation:
      'Das Gewicht zeigt, wie wichtig ein Kriterium ist; gewichtete Punkte ergeben die Nutzwertsumme je Angebot.',
    answerPoints: ['Gewicht je Kriterium', 'Punkte gewichtet addieren', 'Summen vergleichen'],
  },
  {
    id: 'nutzwertanalyse-order',
    topic: 'nutzwertanalyse',
    type: 'order',
    context: 'Nico vergleicht zwei Angebote für HausBoard mit einer Nutzwertanalyse.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.nutzwertanalyse.steps],
    explanation:
      'Erst Kriterien und Gewichte, dann Punkte und Summen; die höchste gewichtete Summe gewinnt nachvollziehbar.',
    answerPoints: [...CHAIN_BY_TOPIC.nutzwertanalyse.steps],
  },
  {
    id: 'nutzwertanalyse-mini',
    topic: 'nutzwertanalyse',
    type: 'mini_case',
    context: 'Electric Sphere vergleicht zwei Angebote für HausBoard mit der Nutzwertanalyse.',
    prompt: 'Welche vier Schritte hat die Nutzwertanalyse?',
    explanation:
      'Kriterien und Gewichte bilden die Grundlage; Punkte je Angebot ergeben addiert die gewichtete Summe für den Vergleich.',
    answerPoints: ['Kriterien und Gewichte', 'Erfüllung bewerten', 'Gewichtete Punkte rechnen', 'Summen vergleichen'],
  },

  // Angebotsvergleich
  {
    id: 'angebotsvergleich-find_error',
    topic: 'angebotsvergleich',
    type: 'find_error',
    context: 'Nico vergleicht zwei Angebote für HausBoard vor der Vergabe.',
    prompt: 'Welcher Fehler passiert beim Angebotsvergleich für HausBoard?',
    steps: [
      'Allein den Gesamtpreis der Angebote vergleichen',
      'Leistungsumfang beider Angebote gegenüberstellen',
      'Folgekosten für Wartung mit einrechnen',
      'Termine und Referenzen der Anbieter prüfen',
    ],
    wrongIndex: 0,
    explanation:
      'Der Preis allein sagt wenig aus; erst gleicher Leistungsumfang mit Folgekosten, Terminen und Referenzen macht Angebote vergleichbar.',
    answerPoints: ['Fehler: nur Preis vergleichen', 'Leistung gegenüberstellen', 'Folgekosten einrechnen'],
  },
  {
    id: 'angebotsvergleich-what_missing',
    topic: 'angebotsvergleich',
    type: 'what_missing',
    context: 'Zwei Angebote für HausBoard nennen Preise, Termine und Referenzen.',
    prompt: 'Welche Angabe fehlt für einen fairen Angebotsvergleich?',
    options: [
      'Name des Sachbearbeiters',
      'Schriftart im Angebot',
      'Farbe des Angebotsordners',
      'Laufende Wartungskosten',
    ],
    correct: 3,
    explanation:
      'Folgekosten wie Wartung beeinflussen die Gesamtkosten; Name, Schriftart und Ordnerfarbe sind für den Vergleich ohne Bedeutung.',
    answerPoints: ['Folgekosten vergleichen', 'Gesamtkosten über Laufzeit', 'Nicht nur Kaufpreis'],
  },
  {
    id: 'angebotsvergleich-mini',
    topic: 'angebotsvergleich',
    type: 'mini_case',
    context: 'Zwei Anbieter legen für HausBoard Angebote mit verschiedenen Preisen vor.',
    prompt: 'Worauf achtest du beim Angebotsvergleich für HausBoard?',
    explanation:
      'Angebote sind nur vergleichbar, wenn Leistungsumfang, Folgekosten, Termine und Referenzen mit in die Bewertung einfließen.',
    answerPoints: ['Leistung und Preis vergleichen', 'Folgekosten einrechnen', 'Termine und Referenzen prüfen', 'Entscheidung dokumentieren'],
  },

  // Kalkulation
  {
    id: 'kalkulation-choice',
    topic: 'kalkulation',
    type: 'choice',
    context: 'Nico kalkuliert für HausBoard 80 Stunden zu 60 Euro.',
    prompt: 'Was gehört in die Kalkulation des Angebots für HausBoard?',
    options: [
      'Der Wunschpreis des Kunden allein',
      'Die Gehälter aller Mitarbeiter von Electric Sphere',
      'Aufwand, Stundensatz, Material und Risiko',
      'Die Umsatzsteuer des Vorjahres',
    ],
    correct: 2,
    explanation:
      'Der Angebotspreis entsteht aus Aufwand mal Stundensatz plus Material, Risiko und Gewinn; Wünsche allein reichen nicht.',
    answerPoints: ['Aufwand mal Stundensatz', 'Material und Risiko', 'Gewinn einrechnen'],
  },
  {
    id: 'kalkulation-cloze',
    topic: 'kalkulation',
    type: 'cloze',
    context: 'Electric Sphere prüft das Angebot für HausBoard mit 80 Stunden.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Der Preis pro Arbeitsstunde im Angebot heißt ',
    after: '.',
    options: ['Puffer', 'Rabatt', 'Stundensatz', 'Meilenstein'],
    correct: 2,
    explanation:
      'Der Stundensatz multipliziert mit dem Aufwand ergibt den Personalanteil; Puffer und Rabatt sind Zu- oder Abschläge.',
    answerPoints: ['Stundensatz', 'Mal Aufwand rechnen', 'Ergibt Personalanteil'],
  },
  {
    id: 'kalkulation-mini',
    topic: 'kalkulation',
    type: 'mini_case',
    context: 'Nico erstellt für HausBoard ein Angebot über 80 Stunden.',
    prompt: 'Wie kalkulierst du den Angebotspreis für HausBoard?',
    explanation:
      'Der Preis entsteht aus geschätztem Aufwand mal Stundensatz plus Material, Risiko und Gewinn; Annahmen stehen im Angebot.',
    answerPoints: ['Aufwand je Paket schätzen', 'Stundensatz ansetzen', 'Risiko und Gewinn einrechnen', 'Preis als Summe bilden'],
  },

  // Qualitätssicherung
  {
    id: 'qualitaet-what_missing',
    topic: 'qualitaet',
    type: 'what_missing',
    context: 'Für HausBoard sind Reviews und Tests geplant; die Prüfkriterien fehlen.',
    prompt: 'Was fehlt, um die Qualität von HausBoard messbar zu prüfen?',
    options: [
      'Ein höheres Werbebudget',
      'Ein größeres Büro',
      'Ein längerer Urlaubsplan',
      'Qualitätsziele und Prüfkriterien',
    ],
    correct: 3,
    explanation:
      'Ohne messbare Qualitätsziele und Prüfkriterien lässt sich nicht bewerten, ob Reviews und Tests ausreichen.',
    answerPoints: ['Qualitätsziele festlegen', 'Prüfkriterien messbar machen', 'Ergebnis bewerten'],
  },
  {
    id: 'qualitaet-choice',
    topic: 'qualitaet',
    type: 'choice',
    context: 'Nico prüft den HausBoard-Code mit einem Review durch ein Teammitglied.',
    prompt: 'Welche Qualitätsmaßnahme ist ein Review?',
    options: [
      'Das Programm wird ohne Plan ausprobiert.',
      'Der Kunde unterschreibt das Abnahmeprotokoll.',
      'Der Entwickler schätzt den Aufwand neu.',
      'Ein Teammitglied liest den Code und meldet Fehler.',
    ],
    correct: 3,
    explanation:
      'Ein Review ist eine statische Prüfung durch Personen; ausprobieren, abnehmen und schätzen sind keine Codeprüfung.',
    answerPoints: ['Review ist statisch', 'Zweites Augenpaar prüft', 'Fehler früh finden'],
  },
  {
    id: 'qualitaet-mini',
    topic: 'qualitaet',
    type: 'mini_case',
    context: 'Für HausBoard sind Reviews, Tests und statische Analyse fest eingeplant.',
    prompt: 'Welche vier Maßnahmen sichern die Qualität von HausBoard?',
    explanation:
      'Qualität entsteht durch feste Ziele, Reviews, automatische Analyse und Tests; Fehler werden danach nachgebessert und erneut geprüft.',
    answerPoints: ['Qualitätsziele festlegen', 'Reviews im Team', 'Statische Analyse nutzen', 'Tests und Abnahme'],
  },

  // UML-Diagramme
  {
    id: 'uml-cloze',
    topic: 'uml',
    type: 'cloze',
    context: "Nico zeigt im Pflichtenheft für HausBoard den Ablauf 'Aufgabe teilen' als Diagramm.",
    prompt: 'Welches UML-Diagramm zeigt den zeitlichen Ablauf?',
    before: 'Den zeitlichen Ablauf zwischen Objekten zeigt das ',
    after: '.',
    options: ['Klassendiagramm', 'Use-Case-Diagramm', 'Vererbungsdiagramm', 'Sequenzdiagramm'],
    correct: 3,
    explanation:
      'Das Sequenzdiagramm zeigt Nachrichten zwischen Objekten in zeitlicher Reihenfolge; Klassen und Akteure stehen in anderen Diagrammen.',
    answerPoints: ['Sequenzdiagramm', 'Zeitlicher Ablauf', 'Nachrichten zwischen Objekten'],
  },
  {
    id: 'uml-order',
    topic: 'uml',
    type: 'order',
    context: 'Nico wählt für das HausBoard-Pflichtenheft die passenden UML-Diagramme aus.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.uml.steps],
    explanation:
      'UML deckt Akteure, Struktur, Abläufe und Zustände ab; jedes Diagramm beantwortet eine andere Frage im Pflichtenheft.',
    answerPoints: [...CHAIN_BY_TOPIC.uml.steps],
  },
  {
    id: 'uml-mini',
    topic: 'uml',
    type: 'mini_case',
    context: 'Nico dokumentiert HausBoard mit mehreren UML-Diagrammen für das Pflichtenheft.',
    prompt: 'Welche vier UML-Diagramme nutzt du für HausBoard?',
    explanation:
      'UML zeigt Struktur, Verhalten und Ablauf: Klassendiagramm, Use-Case-Diagramm, Sequenzdiagramm und Aktivitätsdiagramm.',
    answerPoints: ['Use-Case-Diagramm', 'Klassendiagramm', 'Sequenzdiagramm', 'Aktivitätsdiagramm'],
  },

  // Klassendiagramm
  {
    id: 'klassendiagramm-find_error',
    topic: 'klassendiagramm',
    type: 'find_error',
    context: 'Nico prüft sein Klassendiagramm für HausBoard vor der Abgabe.',
    prompt: 'Welche Aussage zum Klassendiagramm für HausBoard ist falsch?',
    steps: [
      'Die Klasse Haushalt hat die Attribute id und name.',
      'Die Klasse Aufgabe hat eine Methode zum Erledigen.',
      'Methoden werden im Klassendiagramm als Attribute bezeichnet.',
      'Die Kardinalität 1 zu n steht zwischen Haushalt und Aufgabe.',
    ],
    wrongIndex: 2,
    explanation:
      'Methoden sind Operationen der Klasse und keine Attribute; Attribute beschreiben Daten wie id und name.',
    answerPoints: ['Fehler: Methoden sind Attribute', 'Methoden sind Operationen', 'Attribute sind Daten'],
  },
  {
    id: 'klassendiagramm-what_missing',
    topic: 'klassendiagramm',
    type: 'what_missing',
    context: 'Das Klassendiagramm für HausBoard zeigt Klassen, Attribute und Methoden.',
    prompt: 'Welche Angabe fehlt im Klassendiagramm für die Beziehung?',
    options: [
      'Stundensatz der Entwickler',
      'Die Zahl der Nutzerkonten',
      'Der Abnahmetermin',
      'Kardinalität und Beziehungsart',
    ],
    correct: 3,
    explanation:
      'Kardinalität und Beziehungsart legen fest, wie viele Objekte zusammengehören; die anderen Angaben gehören nicht ins Diagramm.',
    answerPoints: ['Kardinalität eintragen', 'Beziehungsart klären', '1 zu n oder m zu n'],
  },
  {
    id: 'klassendiagramm-mini',
    topic: 'klassendiagramm',
    type: 'mini_case',
    context: 'Nico zeichnet für HausBoard ein Klassendiagramm mit Haushalt und Aufgabe.',
    prompt: 'Welche vier Angaben gehören ins Klassendiagramm?',
    explanation:
      'Klassen enthalten Name, Attribute und Methoden; Beziehungen mit Kardinalitäten und Sichtbarkeiten beschreiben das Zusammenspiel.',
    answerPoints: ['Klassenname', 'Attribute und Methoden', 'Sichtbarkeit', 'Beziehungen mit Kardinalität'],
  },

  // ER-Modell
  {
    id: 'er_modell-choice',
    topic: 'er_modell',
    type: 'choice',
    context: 'HausBoard hat Haushalte mit mehreren Mitgliedern und Aufgaben.',
    prompt: 'Wie heißt die Beziehung zwischen Haushalt und Aufgabe im ER-Modell?',
    options: ['1 zu 1', 'n zu m', '0 zu 0', '1 zu n'],
    correct: 3,
    explanation:
      'Ein Haushalt hat viele Aufgaben, jede Aufgabe gehört zu einem Haushalt; das ist eine 1-zu-n-Beziehung.',
    answerPoints: ['1 zu n', 'Ein Haushalt, viele Aufgaben', 'Fremdschlüssel in Aufgabe'],
  },
  {
    id: 'er_modell-cloze',
    topic: 'er_modell',
    type: 'cloze',
    context: 'Nico zeichnet für HausBoard Entitäten und ihre Beziehungen im ER-Modell.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Die Zahl der beteiligten Entitäten an einer Beziehung heißt ',
    after: '.',
    options: ['Normalform', 'Sichtbarkeit', 'Attributtyp', 'Kardinalität'],
    correct: 3,
    explanation:
      'Die Kardinalität gibt an, wie viele Entitäten zueinander gehören, etwa 1 zu n zwischen Haushalt und Aufgabe.',
    answerPoints: ['Kardinalität', 'Zahl der beteiligten Entitäten', '1 zu n oder m zu n'],
  },
  {
    id: 'er_modell-mini',
    topic: 'er_modell',
    type: 'mini_case',
    context: 'Nico entwirft für HausBoard ein ER-Modell mit Haushalt, Mitglied und Aufgabe.',
    prompt: 'Welche vier Elemente enthält das ER-Modell?',
    explanation:
      'Entitäten, Attribute, Beziehungen und Kardinalitäten bilden das ER-Modell; daraus entstehen später die Tabellen.',
    answerPoints: ['Entitäten', 'Attribute und Schlüssel', 'Beziehungen', 'Kardinalitäten'],
  },

  // Normalisierung
  {
    id: 'normalisierung-order',
    topic: 'normalisierung',
    type: 'order',
    context: 'Nico normalisiert das Datenmodell für HausBoard Schritt für Schritt.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.normalisierung.steps],
    explanation:
      'Die Normalisierung läuft von atomaren Werten über passende Tabellen bis zur Beseitigung von Redundanz und Anomalien.',
    answerPoints: [...CHAIN_BY_TOPIC.normalisierung.steps],
  },
  {
    id: 'normalisierung-find_error',
    topic: 'normalisierung',
    type: 'find_error',
    context: 'In der HausBoard-Tabelle Aufgabe stehen mehrfach Name und E-Mail des Mitglieds.',
    prompt: 'Welcher Fehler im Datenmodell von HausBoard fällt auf?',
    steps: [
      'Name und E-Mail stehen doppelt in jeder Aufgabe.',
      'Die Tabelle Aufgabe hat einen Primärschlüssel.',
      'Mitglied und Aufgabe sind über einen Fremdschlüssel verbunden.',
      'Jedes Attribut enthält genau einen Wert.',
    ],
    wrongIndex: 0,
    explanation:
      'Doppelte Mitgliedsdaten sind Redundanz; eine eigene Mitgliedstabelle mit Fremdschlüssel beseitigt sie.',
    answerPoints: ['Fehler: doppelte Mitgliedsdaten', 'Redundanz vermeiden', 'Eigene Mitgliedstabelle'],
  },
  {
    id: 'normalisierung-mini',
    topic: 'normalisierung',
    type: 'mini_case',
    context: 'Nicos HausBoard-Datenmodell enthält doppelte Mitgliedsdaten in jeder Aufgabe.',
    prompt: 'Welche vier Schritte führen zur Normalisierung des Datenmodells?',
    explanation:
      'Die Normalisierung entfernt Redundanzen: atomare Werte, passende Tabellen, Abhängigkeit nur vom Schlüssel und keine Änderungsanomalien.',
    answerPoints: ['Atomare Werte schaffen', 'Passende Tabellen bilden', 'Nur vom Schlüssel abhängig', 'Redundanz entfernen'],
  },

  // Architektur
  {
    id: 'architektur-what_missing',
    topic: 'architektur',
    type: 'what_missing',
    context: 'Nicos HausBoard-Architektur trennt Oberfläche, Logik und Datenzugriff.',
    prompt: 'Was fehlt, damit die Schichten sauber getrennt bleiben?',
    options: [
      'Klare Schnittstellen je Schicht',
      'Ein gemeinsames Passwort für alle',
      'Eine größere Datenbank',
      'Ein neuer Projektname',
    ],
    correct: 0,
    explanation:
      'Schnittstellen regeln den Aufruf zwischen Schichten; gemeinsame Passwörter oder größere Datenbanken trennen keine Schichten.',
    answerPoints: ['Schnittstellen zwischen Schichten', 'Abhängigkeit nur nach unten', 'Schichten klar trennen'],
  },
  {
    id: 'architektur-choice',
    topic: 'architektur',
    type: 'choice',
    context: 'Nico ordnet die HausBoard-Oberfläche, Logik und Datenzugriff einem Muster zu.',
    prompt: 'Welches Architekturmuster trennt Oberfläche, Logik und Daten?',
    options: ['Observer', 'Singleton', 'Factory Method', 'MVC'],
    correct: 3,
    explanation:
      'MVC trennt Modell, Ansicht und Steuerung; Observer, Singleton und Factory Method sind Entwurfsmuster für kleinere Probleme.',
    answerPoints: ['MVC', 'Modell, Ansicht, Steuerung', 'Schichten getrennt halten'],
  },
  {
    id: 'architektur-mini',
    topic: 'architektur',
    type: 'mini_case',
    context: 'Nico plant die Architektur von HausBoard in Schichten.',
    prompt: 'Welche vier Schichten hat die Architektur von HausBoard?',
    explanation:
      'Oberfläche, Logik und Datenzugriff werden getrennt; Abhängigkeiten zeigen nur nach unten, das Muster MVC ordnet die Zuständigkeiten.',
    answerPoints: ['Oberfläche', 'Anwendungslogik', 'Datenzugriff', 'Schichten klar trennen'],
  },

  // Schnittstellen
  {
    id: 'schnittstellen-cloze',
    topic: 'schnittstellen',
    type: 'cloze',
    context: 'HausBoard tauscht Aufgaben mit einem Kalenderdienst über eine REST-Schnittstelle.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Eine REST-Schnittstelle nutzt meist das Format ',
    after: ' für den Datenaustausch.',
    options: ['HTML', 'PDF', 'BMP', 'JSON'],
    correct: 3,
    explanation:
      'JSON ist ein kompaktes Textformat für den Datenaustausch; HTML, PDF und BMP sind keine typischen API-Formate.',
    answerPoints: ['JSON als Format', 'REST nutzt HTTP-Methoden', 'Endpunkte beschreiben'],
  },
  {
    id: 'schnittstellen-order',
    topic: 'schnittstellen',
    type: 'order',
    context: 'Nico beschreibt die Kalender-Schnittstelle für das Pflichtenheft von HausBoard.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.schnittstellen.steps],
    explanation:
      'Erst Zweck und Format klären, dann Endpunkte und Fehlerfälle; am Ende wird die Schnittstelle dokumentiert und getestet.',
    answerPoints: [...CHAIN_BY_TOPIC.schnittstellen.steps],
  },
  {
    id: 'schnittstellen-mini',
    topic: 'schnittstellen',
    type: 'mini_case',
    context: 'HausBoard soll Aufgaben mit einem Kalenderdienst über eine Schnittstelle austauschen.',
    prompt: 'Welche vier Angaben beschreiben die Schnittstelle von HausBoard?',
    explanation:
      'Eine Schnittstelle wird über Zweck, Datenformat, Endpunkte und Fehlerfälle beschrieben; Authentifizierung schützt den Zugriff.',
    answerPoints: ['Zweck und Daten', 'Format wie JSON', 'Endpunkte und Methoden', 'Fehler und Zugriffsschutz'],
  },

  // Testverfahren
  {
    id: 'testverfahren-find_error',
    topic: 'testverfahren',
    type: 'find_error',
    context: 'Nico erklärt Electric Sphere die Testverfahren für HausBoard.',
    prompt: 'Welche Zuordnung von Testverfahren ist fachlich falsch?',
    steps: [
      'Review: statisches Verfahren ohne Programmausführung',
      'Black-Box-Test: prüft über Ein- und Ausgaben',
      'Black-Box-Test: prüft jede Verzweigung im Quellcode',
      'White-Box-Test: prüft die innere Struktur des Codes',
    ],
    wrongIndex: 2,
    explanation:
      'Verzweigungen im Code prüft der White-Box-Test; Black-Box betrachtet das Verhalten von außen ohne Codekenntnis.',
    answerPoints: ['Fehler: Black-Box prüft Code', 'White-Box prüft Struktur', 'Black-Box prüft Verhalten'],
  },
  {
    id: 'testverfahren-what_missing',
    topic: 'testverfahren',
    type: 'what_missing',
    context: 'Für HausBoard plant Nico Reviews und Tests; ein statisches Verfahren fehlt noch.',
    prompt: 'Welches statische Testverfahren ergänzt den Testplan für HausBoard?',
    options: ['Code-Review', 'Grenzwertanalyse', 'Systemtest', 'Abnahmetest'],
    correct: 0,
    explanation:
      'Ein Code-Review prüft ohne Ausführung; Grenzwertanalyse, Systemtest und Abnahmetest sind dynamische Verfahren.',
    answerPoints: ['Code-Review', 'Statisch ohne Ausführung', 'Fehler früh finden'],
  },
  {
    id: 'testverfahren-mini',
    topic: 'testverfahren',
    type: 'mini_case',
    context: 'Nico wählt für HausBoard statische und dynamische Testverfahren aus.',
    prompt: 'Welche vier Testverfahren setzt du für HausBoard ein?',
    explanation:
      'Reviews prüfen statisch, Black-Box und White-Box dynamisch; die Verfahren ergänzen sich und decken verschiedene Fehler ab.',
    answerPoints: ['Review als statisches Verfahren', 'Black-Box-Test', 'White-Box-Test', 'Grenzwertanalyse'],
  },

  // Äquivalenzklassen
  {
    id: 'aequivalenz-choice',
    topic: 'aequivalenz',
    type: 'choice',
    context: 'HausBoard erlaubt für die Frist eines Termins Werte von 1 bis 30 Tagen.',
    prompt: 'Welcher Wert gehört zur ungültigen Äquivalenzklasse?',
    options: ['0 Tage', '1 Tag', '15 Tage', '30 Tage'],
    correct: 0,
    explanation:
      'Werte unter 1 und über 30 sind ungültig; 0 Tage liegt außerhalb des erlaubten Bereichs von 1 bis 30.',
    answerPoints: ['Ungültig: 0 Tage', 'Gültig: 1 bis 30', 'Je Klasse ein Wert'],
  },
  {
    id: 'aequivalenz-cloze',
    topic: 'aequivalenz',
    type: 'cloze',
    context: 'Nico testet die Fristprüfung von HausBoard an den Grenzen 0, 1, 30 und 31.',
    prompt: 'Welches Verfahren ergänzt die Testfälle?',
    before: 'Die gezielte Prüfung direkt an der Grenze heißt ',
    after: '.',
    options: ['Grenzwertanalyse', 'Nutzwertanalyse', 'Risikoanalyse', 'ABC-Analyse'],
    correct: 0,
    explanation:
      'Die Grenzwertanalyse prüft direkt gültige und ungültige Grenzen; Äquivalenzklassen wählen nur einen Wert je Bereich.',
    answerPoints: ['Grenzwertanalyse', 'Grenzen direkt testen', '0 und 31 sind ungültig'],
  },
  {
    id: 'aequivalenz-mini',
    topic: 'aequivalenz',
    type: 'mini_case',
    context: 'HausBoard erlaubt für eine Frist Werte von 1 bis 365 Tagen.',
    prompt: 'Wie testest du die Frist mit Äquivalenzklassen und Grenzwerten?',
    explanation:
      'Ein Wert je Klasse deckt gültige und ungültige Bereiche ab; die Grenzwerte 0, 1, 365 und 366 prüfen die Übergänge.',
    answerPoints: ['Klassen bilden', 'Je Klasse einen Wert', 'Grenzen 0, 1, 365, 366', 'Fälle dokumentieren'],
  },

  // Änderungsmanagement
  {
    id: 'aenderungsmanagement-order',
    topic: 'aenderungsmanagement',
    type: 'order',
    context: 'Electric Sphere ändert kurz vor der Abnahme einen Wunsch für HausBoard.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.aenderungsmanagement.steps],
    explanation:
      'Änderungen werden schriftlich erfasst, bewertet, mit dem Kunden entschieden und erst danach im Plan und in der Version nachgezogen.',
    answerPoints: [...CHAIN_BY_TOPIC.aenderungsmanagement.steps],
  },
  {
    id: 'aenderungsmanagement-find_error',
    topic: 'aenderungsmanagement',
    type: 'find_error',
    context: 'Nico prüft einen Änderungswunsch für HausBoard kurz vor der Abnahme.',
    prompt: 'Welcher Schritt im Änderungsmanagement für HausBoard ist falsch?',
    steps: [
      'Den Wunsch ohne Prüfung direkt umsetzen',
      'Auswirkung auf Aufwand und Termin prüfen',
      'Änderung mit dem Kunden bewerten',
      'Freigegebene Änderung im Plan nachziehen',
    ],
    wrongIndex: 0,
    explanation:
      'Ohne Prüfung von Aufwand und Termin entsteht unkontrollierter Zusatzaufwand; erst die Bewertung erlaubt eine Entscheidung.',
    answerPoints: ['Fehler: ungeprüft umsetzen', 'Erst Auswirkung prüfen', 'Dann mit Kunde entscheiden'],
  },
  {
    id: 'aenderungsmanagement-mini',
    topic: 'aenderungsmanagement',
    type: 'mini_case',
    context: 'Electric Sphere wünscht sich kurz vor der Abnahme eine neue HausBoard-Funktion.',
    prompt: 'Wie bearbeitest du den Änderungswunsch für HausBoard?',
    explanation:
      'Änderungen werden schriftlich erfasst, auf Aufwand und Termin geprüft, mit dem Kunden bewertet und erst dann eingeplant.',
    answerPoints: ['Wunsch schriftlich erfassen', 'Auswirkung auf Aufwand prüfen', 'Mit Kunde entscheiden', 'Plan und Version anpassen'],
  },

  // Datenschutz
  {
    id: 'datenschutz-what_missing',
    topic: 'datenschutz',
    type: 'what_missing',
    context: 'HausBoard speichert Mitgliedsdaten; Zweck, Zugriff und Löschung sind noch offen.',
    prompt: 'Welche Angabe fehlt für die Datenschutzprüfung von HausBoard?',
    options: [
      'Rechtsgrundlage der Verarbeitung',
      'Die Anzahl der Entwickler',
      'Der Stundensatz von Nico',
      'Der Name des Servers',
    ],
    correct: 0,
    explanation:
      'Die Rechtsgrundlage bestimmt, warum Daten verarbeitet werden dürfen; Entwicklerzahl, Stundensatz und Servername klären das nicht.',
    answerPoints: ['Rechtsgrundlage klären', 'Zweck der Verarbeitung', 'Nur nötige Daten'],
  },
  {
    id: 'datenschutz-choice',
    topic: 'datenschutz',
    type: 'choice',
    context: 'HausBoard speichert nur Name, E-Mail und Aufgaben der Mitglieder.',
    prompt: 'Welches Datenschutzprinzip setzt Nico damit um?',
    options: ['Datenminimierung', 'Gewährleistung', 'Amortisation', 'Nutzwertanalyse'],
    correct: 0,
    explanation:
      'Datenminimierung heißt, nur die Daten zu erheben, die für den Zweck nötig sind; die anderen Begriffe gehören nicht zum Datenschutz.',
    answerPoints: ['Datenminimierung', 'Nur nötige Daten erheben', 'Zweckgebunden speichern'],
  },
  {
    id: 'datenschutz-mini',
    topic: 'datenschutz',
    type: 'mini_case',
    context: 'HausBoard speichert Namen, E-Mail-Adressen und Aufgaben der Haushaltsmitglieder.',
    prompt: 'Welche vier Datenschutzpunkte prüfst du für HausBoard?',
    explanation:
      'Datenschutz verlangt Zweck und Rechtsgrundlage, Datenminimierung, sichere Zugriffe und Löschfristen; alles steht im Konzept.',
    answerPoints: ['Zweck und Rechtsgrundlage', 'Nur nötige Daten', 'Zugriffe absichern', 'Löschfristen und Rechte'],
  },

  // Recht
  {
    id: 'recht-cloze',
    topic: 'recht',
    type: 'cloze',
    context: 'Im Werkvertrag für HausBoard regelt Nico Haftung und Mängel.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Die gesetzliche Haftung für Mängel nach der Abnahme heißt ',
    after: '.',
    options: ['Gewährleistung', 'Amortisation', 'Kalkulation', 'Dokumentation'],
    correct: 0,
    explanation:
      'Die Gewährleistung regelt, dass der Auftragnehmer Mängel nach der Abnahme innerhalb der Frist behebt.',
    answerPoints: ['Gewährleistung', 'Mängel nach Abnahme', 'Frist im Vertrag'],
  },
  {
    id: 'recht-order',
    topic: 'recht',
    type: 'order',
    context: 'Nico prüft mit Electric Sphere die rechtlichen Punkte des HausBoard-Vertrags.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.recht.steps],
    explanation:
      'Vertrag und Rechte zuerst klären, dann Haftung und Datenschutz prüfen; Abnahme und Zahlung schließen die Regelung ab.',
    answerPoints: [...CHAIN_BY_TOPIC.recht.steps],
  },
  {
    id: 'recht-mini',
    topic: 'recht',
    type: 'mini_case',
    context: 'Electric Sphere und Nico schließen für HausBoard einen Werkvertrag.',
    prompt: 'Welche vier rechtlichen Punkte regelt der Vertrag für HausBoard?',
    explanation:
      'Der Vertrag regelt Leistung, Nutzungsrechte, Gewährleistung und Zahlung; Datenschutz und Lizenzen werden ergänzend geprüft.',
    answerPoints: ['Leistungsumfang', 'Nutzungsrechte und Lizenzen', 'Gewährleistung und Haftung', 'Abnahme und Zahlung'],
  },

  // Dokumentation
  {
    id: 'dokumentation-find_error',
    topic: 'dokumentation',
    type: 'find_error',
    context: 'Nico stellt für HausBoard das Übergabepaket zur Abnahme zusammen.',
    prompt: 'Welche Aussage zur Dokumentation von HausBoard ist falsch?',
    steps: [
      'Das Pflichtenheft beschreibt die technische Umsetzung.',
      'Die Bedienungsanleitung richtet sich an die Mitglieder.',
      'Die Bedienungsanleitung ersetzt die technische Dokumentation.',
      'Die Entwicklerdokumentation beschreibt Architektur und Schnittstellen.',
    ],
    wrongIndex: 2,
    explanation:
      'Bedienungsanleitung und technische Dokumentation haben verschiedene Zielgruppen; die eine ersetzt die andere nicht.',
    answerPoints: ['Fehler: Anleitung ersetzt Technikdoku', 'Zwei Zielgruppen', 'Beide Dokumente übergeben'],
  },
  {
    id: 'dokumentation-what_missing',
    topic: 'dokumentation',
    type: 'what_missing',
    context: 'Zur HausBoard-Übergabe liegen Pflichtenheft, Betriebsdoku und Entwicklerdoku bereit.',
    prompt: 'Welches Dokument fehlt für die Mitglieder von HausBoard?',
    options: ['Bedienungsanleitung', 'Nachkalkulation', 'Risikoliste', 'Angebotsvergleich'],
    correct: 0,
    explanation:
      'Mitglieder brauchen eine verständliche Bedienungsanleitung; Nachkalkulation, Risikoliste und Angebotsvergleich sind intern.',
    answerPoints: ['Bedienungsanleitung', 'Für Mitglieder verständlich', 'Abläufe kurz erklären'],
  },
  {
    id: 'dokumentation-mini',
    topic: 'dokumentation',
    type: 'mini_case',
    context: 'Electric Sphere erhält am 07.01.2027 HausBoard samt vollständiger Dokumentation.',
    prompt: 'Welche vier Dokumente übergibt Nico mit HausBoard?',
    explanation:
      'Zur Übergabe gehören Pflichtenheft, technische Dokumentation, Bedienungsanleitung und Betriebsdokumentation mit Zugangsdaten.',
    answerPoints: ['Lasten- und Pflichtenheft', 'Technische Dokumentation', 'Bedienungsanleitung', 'Betriebsdokumentation'],
  },

  // Wartung
  {
    id: 'wartung-choice',
    topic: 'wartung',
    type: 'choice',
    context: 'Nach der Abnahme am 07.01.2027 behebt Nico Sicherheitslücken in HausBoard.',
    prompt: 'Was gehört zur vorbeugenden Wartung von HausBoard?',
    options: [
      'Updates und Sicherheitspatches regelmäßig einspielen',
      'Fehler erst nach Kundenbeschwerde suchen',
      'Die Datenbank jährlich neu kaufen',
      'Das Angebot jedes Jahr neu schreiben',
    ],
    correct: 0,
    explanation:
      'Vorbeugende Wartung spielt Updates und Patches ein, bevor Fehler oder Angriffe entstehen; Reaktion auf Meldungen ist korrigierend.',
    answerPoints: ['Updates und Patches', 'Vorbeugend handeln', 'Regelmäßiger Wartungsplan'],
  },
  {
    id: 'wartung-cloze',
    topic: 'wartung',
    type: 'cloze',
    context: 'Für HausBoard soll Nico tägliche Sicherungen der Aufgabendaten einrichten.',
    prompt: 'Welcher Begriff ergänzt die Lücke?',
    before: 'Kopien der HausBoard-Daten für den Notfall heißen ',
    after: '.',
    options: ['Backups', 'Lizenzen', 'Protokolle', 'Schnittstellen'],
    correct: 0,
    explanation:
      'Backups sichern Daten gegen Verlust; die Wiederherstellung wird getestet, damit der Notfall wirklich abgedeckt ist.',
    answerPoints: ['Backups einrichten', 'Wiederherstellung testen', 'Verantwortlichen festlegen'],
  },
  {
    id: 'wartung-mini',
    topic: 'wartung',
    type: 'mini_case',
    context: 'Nach der Abnahme am 07.01.2027 läuft HausBoard im Betrieb bei Electric Sphere.',
    prompt: 'Welche vier Punkte gehören in den Wartungsplan für HausBoard?',
    explanation:
      'Ein Wartungsplan regelt Verfügbarkeit, Updates, Backups und Ansprechpartner; die Wartungskosten stehen im Angebot.',
    answerPoints: ['Servicezeiten und Verfügbarkeit', 'Updates und Patches', 'Backups und Wiederherstellung', 'Ansprechpartner und Fehlerprozess'],
  },

  // Präsentation
  {
    id: 'praesentation-order',
    topic: 'praesentation',
    type: 'order',
    context: 'Nico übt die mündliche Antwort zu HausBoard mit seiner Kette.',
    prompt: 'Welche Reihenfolge der Kette ist richtig?',
    items: [...CHAIN_BY_TOPIC.praesentation.steps],
    explanation:
      'Erst Ziel und Nutzen, dann die Kette mit Beispiel und Fachbegriffen; eine kurze Zusammenfassung schließt die Antwort ab.',
    answerPoints: [...CHAIN_BY_TOPIC.praesentation.steps],
  },
  {
    id: 'praesentation-find_error',
    topic: 'praesentation',
    type: 'find_error',
    context: 'Nico bereitet seine mündliche Antwort zu HausBoard vor.',
    prompt: 'Welcher Tipp für die mündliche Prüfung ist falsch?',
    steps: [
      'Ziel und Nutzen von HausBoard zuerst nennen',
      'Die Kette ruhig Punkt für Punkt erklären',
      'Fachbegriffe wie Observer kurz erklären',
      'Bei Unsicherheit lange Fachsätze auswendig vortragen',
    ],
    wrongIndex: 3,
    explanation:
      'Kurze, eigene Sätze mit Beispiel zeigen Verständnis; lange auswendige Fachsätze wirken unsicher und sind schwer verständlich.',
    answerPoints: ['Fehler: lange Fachsätze vortragen', 'Kurz und mit Beispiel antworten', 'Ruhig Punkt für Punkt'],
  },
  {
    id: 'praesentation-mini',
    topic: 'praesentation',
    type: 'mini_case',
    context: 'In der mündlichen Prüfung erklärt Nico sein HausBoard-Projekt in fünf Minuten.',
    prompt: 'Wie präsentierst du HausBoard in der mündlichen Prüfung?',
    explanation:
      'Eine gute Antwort nennt Ziel und Nutzen, erklärt die Kette ruhig und belegt sie mit einem Beispiel und klaren Fachbegriffen.',
    answerPoints: ['Ziel und Nutzen nennen', 'Kette ruhig erklären', 'Beispiel bringen', 'Fachbegriffe einfach erklären'],
  },
];
