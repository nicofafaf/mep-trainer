import type { TopicId } from '../types';

/**
 * Kurze Sprech-Ketten für die mündliche Prüfung.
 * Jedes Thema hat eine Frage und 4 bis 5 Stichpunkte im Sprechton („Erst …, dann …, zum Schluss …“).
 * Jeder Punkt hat höchstens sieben Wörter; die Ketten sind der Hauptweg zum Lernen.
 */
export interface Chain {
  topic: TopicId;
  question: string;
  steps: string[];
}

export const CHAINS: Chain[] = [
  {
    topic: 'lastenheft',
    question: 'Wie entsteht das Lastenheft für HausBoard?',
    steps: [
      'Erst schreibt der Kunde: Was und Wozu',
      'Dann Ziele und Nutzen festhalten',
      'Dann Funktionen und Rahmenbedingungen sammeln',
      'Dann Budget und Wünsche ergänzen',
      'Zum Schluss gemeinsam freigeben',
    ],
  },
  {
    topic: 'pflichtenheft',
    question: 'Wie planst du das Pflichtenheft für HausBoard?',
    steps: [
      'Erst das Lastenheft lesen und verstehen',
      'Dann Anforderungen konkretisieren',
      'Dann Architektur und Datenmodell beschreiben',
      'Dann Testplan und Abnahmekriterien festlegen',
      'Zum Schluss mit dem Kunden abstimmen',
    ],
  },
  {
    topic: 'anforderungen',
    question: 'Wie machst du Anforderungen prüfbar?',
    steps: [
      'Erst den Wunsch genau erfragen',
      'Dann eine messbare Größe nennen',
      'Dann die Bedingung dazuschreiben',
      'Dann den Zielwert festlegen',
      'Zum Schluss als Akzeptanzkriterium prüfen',
    ],
  },
  {
    topic: 'anforderungsarten',
    question: 'Wie unterscheidest du Anforderungsarten?',
    steps: [
      'Erst funktionale Anforderungen wie Aufgaben teilen',
      'Dann nicht funktionale wie Ladezeit nennen',
      'Dann Qualitätsmerkmale messbar beschreiben',
      'Dann Rahmenbedingungen als Restriktionen notieren',
      'Zum Schluss jede Anforderung kategorisieren',
    ],
  },
  {
    topic: 'usecases',
    question: 'Wie beschreibst du einen Use Case für HausBoard?',
    steps: [
      'Erst Akteur und Ziel bestimmen',
      'Dann Vorbedingung und Auslöser notieren',
      'Dann Hauptablauf in Schritten schreiben',
      'Dann Alternativen und Fehlerfälle ergänzen',
      'Zum Schluss Nachbedingung und Nutzen prüfen',
    ],
  },
  {
    topic: 'projekt',
    question: 'Was macht HausBoard zu einem Projekt?',
    steps: [
      'Erst einmalige Aufgabe mit klarem Ziel',
      'Dann eigenes Budget und fester Termin',
      'Dann ein Team mit Verantwortlichkeiten',
      'Dann Abgrenzung zu Tagesaufgaben',
      'Zum Schluss Zeit, Kosten und Qualität prüfen',
    ],
  },
  {
    topic: 'projektrollen',
    question: 'Welche Rollen braucht das HausBoard-Projekt?',
    steps: [
      'Erst Auftraggeber Electric Sphere benennen',
      'Dann Projektleiter für Planung und Steuerung',
      'Dann Entwickler für die Umsetzung',
      'Dann Tester für die Qualität',
      'Zum Schluss Lenkungskreis für Entscheidungen',
    ],
  },
  {
    topic: 'wasserfall',
    question: 'Wie gehst du beim Wasserfallmodell vor?',
    steps: [
      'Erst Anforderungen vollständig erheben',
      'Dann die Lösung entwerfen',
      'Dann implementieren und testen',
      'Dann beim Kunden abnehmen',
      'Zum Schluss jede Phase abschließen, dann weiter',
    ],
  },
  {
    topic: 'vmodell',
    question: 'Wie nutzt du das V-Modell für HausBoard?',
    steps: [
      'Erst Anforderungen und Entwurf festlegen',
      'Dann die Umsetzung Schritt für Schritt bauen',
      'Dann jede Stufe gegen ihren Entwurf testen',
      'Dann Integration und System vollständig prüfen',
      'Zum Schluss mit dem Kunden abnehmen',
    ],
  },
  {
    topic: 'scrum',
    question: 'Wie läuft ein Scrum-Sprint in HausBoard ab?',
    steps: [
      'Erst Product Backlog priorisieren',
      'Dann Sprint Planning für zwei Wochen',
      'Dann täglich kurzes Daily im Team',
      'Dann Sprint Review und Retrospektive',
      'Zum Schluss das Inkrement ausliefern',
    ],
  },
  {
    topic: 'kanban',
    question: 'Wie steuerst du HausBoard mit Kanban?',
    steps: [
      'Erst Arbeitsfluss in Spalten sichtbar machen',
      'Dann WIP-Limits je Spalte setzen',
      'Dann Aufgaben durch den Fluss ziehen',
      'Dann Engpässe früh erkennen',
      'Zum Schluss Durchlaufzeit messen und verbessern',
    ],
  },
  {
    topic: 'aufwand',
    question: 'Wie schätzt du den Aufwand für HausBoard?',
    steps: [
      'Erst in kleine Arbeitspakete zerlegen',
      'Dann ein ähnliches Projekt vergleichen',
      'Dann optimistisch, realistisch und pessimistisch schätzen',
      'Dann den Erwartungswert berechnen',
      'Zum Schluss Puffer und Annahmen notieren',
    ],
  },
  {
    topic: 'netzplan',
    question: 'Wie gehst du beim Netzplan vor?',
    steps: [
      'Erst Vorgänge und Abhängigkeiten sammeln',
      'Dann die Dauer je Vorgang eintragen',
      'Dann früheste und späteste Zeiten berechnen',
      'Dann Puffer und kritischen Pfad bestimmen',
      'Zum Schluss den Endtermin prüfen',
    ],
  },
  {
    topic: 'gantt',
    question: 'Wie baust du das Gantt-Diagramm für HausBoard?',
    steps: [
      'Erst die Arbeitspakete in Reihenfolge bringen',
      'Dann Balken mit Dauer einzeichnen',
      'Dann Abhängigkeiten und Puffer ergänzen',
      'Dann Meilensteine als Raute markieren',
      'Zum Schluss den Fortschritt laufend vergleichen',
    ],
  },
  {
    topic: 'machbarkeit',
    question: 'Wie prüfst du die Machbarkeit von HausBoard?',
    steps: [
      'Erst Anforderungen und Rahmenbedingungen klären',
      'Dann technisch, wirtschaftlich und rechtlich prüfen',
      'Dann Abläufe und Personal organisieren',
      'Dann Lücken und Risiken bewerten',
      'Zum Schluss die Entscheidung dokumentieren',
    ],
  },
  {
    topic: 'wirtschaftlichkeit',
    question: 'Wie berechnest du die Wirtschaftlichkeit von HausBoard?',
    steps: [
      'Erst die Gesamtkosten ausrechnen',
      'Dann 80 Stunden mal 60 Euro',
      'Dann die monatliche Einsparung bestimmen',
      'Dann Kosten durch Einsparung teilen',
      'Zum Schluss: Amortisation nach 12 Monaten',
    ],
  },
  {
    topic: 'roi',
    question: 'Wie berechnest du den ROI von HausBoard?',
    steps: [
      'Erst Gesamtnutzen und Gesamtkosten ermitteln',
      'Dann Gewinn als Differenz ausrechnen',
      'Dann Gewinn durch Kosten teilen',
      'Dann das Ergebnis in Prozent angeben',
      'Zum Schluss mit der Amortisation vergleichen',
    ],
  },
  {
    topic: 'nutzwertanalyse',
    question: 'Wie vergleichst du Angebote mit der Nutzwertanalyse?',
    steps: [
      'Erst Kriterien und Gewichte festlegen',
      'Dann Erfüllung je Angebot bewerten',
      'Dann gewichtete Punkte ausrechnen',
      'Dann Summen je Angebot vergleichen',
      'Zum Schluss das beste Angebot begründen',
    ],
  },
  {
    topic: 'angebotsvergleich',
    question: 'Wie vergleichst du Angebote für HausBoard?',
    steps: [
      'Erst Leistungen und Preise nebeneinander stellen',
      'Dann gleiche Leistungsumfänge prüfen',
      'Dann Folgekosten und Wartung einrechnen',
      'Dann Referenzen und Termine bewerten',
      'Zum Schluss Entscheidung nachvollziehbar dokumentieren',
    ],
  },
  {
    topic: 'kalkulation',
    question: 'Wie kalkulierst du das Angebot für HausBoard?',
    steps: [
      'Erst Aufwand je Arbeitspaket schätzen',
      'Dann Stundensatz und Materialkosten ansetzen',
      'Dann Risiko und Gewinn einrechnen',
      'Dann Angebotspreis als Summe bilden',
      'Zum Schluss mit dem Kunden verhandeln',
    ],
  },
  {
    topic: 'risiko',
    question: 'Wie gehst du mit Risiken in HausBoard um?',
    steps: [
      'Erst Risiken sammeln und beschreiben',
      'Dann Wahrscheinlichkeit und Schaden bewerten',
      'Dann den Erwartungswert ausrechnen',
      'Dann eine Strategie wählen',
      'Zum Schluss Maßnahme und Verantwortlichen festlegen',
    ],
  },
  {
    topic: 'qualitaet',
    question: 'Wie sicherst du die Qualität von HausBoard?',
    steps: [
      'Erst Qualitätsziele und Prüfkriterien festlegen',
      'Dann Reviews im Team fest einplanen',
      'Dann statische Analyse automatisch laufen lassen',
      'Dann Tests und Abnahme durchführen',
      'Zum Schluss Fehler nachbessern und prüfen',
    ],
  },
  {
    topic: 'uml',
    question: 'Welche UML-Diagramme nutzt du für HausBoard?',
    steps: [
      'Erst Use-Case-Diagramm für die Akteure',
      'Dann Klassendiagramm für Struktur und Beziehungen',
      'Dann Sequenzdiagramm für Abläufe zwischen Objekten',
      'Dann Aktivitätsdiagramm für den Prozess',
      'Zum Schluss Zustandsdiagramm für Aufgabenstatus',
    ],
  },
  {
    topic: 'klassendiagramm',
    question: 'Wie zeichnest du das Klassendiagramm für HausBoard?',
    steps: [
      'Erst Klassen mit Attributen und Methoden sammeln',
      'Dann Beziehungen und Kardinalitäten eintragen',
      'Dann Vererbung und Schnittstellen modellieren',
      'Dann Sichtbarkeit für Attribute festlegen',
      'Zum Schluss mit dem Code abgleichen',
    ],
  },
  {
    topic: 'entwurfsmuster',
    question: 'Wie nutzt du Observer in HausBoard?',
    steps: [
      'Erst das Subjekt führt die Beobachterliste',
      'Dann Ansichten als Beobachter anmelden',
      'Dann eine Aufgabe im Modell ändern',
      'Dann alle Beobachter benachrichtigen',
      'Zum Schluss aktualisieren sich Liste und Kalender',
    ],
  },
  {
    topic: 'architektur',
    question: 'Wie baust du die Architektur von HausBoard?',
    steps: [
      'Erst Anforderungen an Wartbarkeit und Skalierung prüfen',
      'Dann Schichten für Oberfläche, Logik, Daten festlegen',
      'Dann jede Schicht über Schnittstellen trennen',
      'Dann Abhängigkeiten nur nach unten erlauben',
      'Zum Schluss das Muster MVC zuordnen',
    ],
  },
  {
    topic: 'schnittstellen',
    question: 'Wie gestaltest du die Schnittstelle für HausBoard?',
    steps: [
      'Erst Zweck und Daten der Schnittstelle klären',
      'Dann Format wie JSON festlegen',
      'Dann Endpunkte und Methoden beschreiben',
      'Dann Fehlerfälle und Authentifizierung regeln',
      'Zum Schluss die Schnittstelle dokumentieren und testen',
    ],
  },
  {
    topic: 'er_modell',
    question: 'Wie erstellst du das ER-Modell für HausBoard?',
    steps: [
      'Erst Entitäten aus den Anforderungen ableiten',
      'Dann Attribute und Schlüssel zuordnen',
      'Dann Beziehungen mit Kardinalitäten zeichnen',
      'Dann 1:n und m:n unterscheiden',
      'Zum Schluss in Tabellen überführen',
    ],
  },
  {
    topic: 'datenmodell',
    question: 'Wie baust du das Datenmodell für HausBoard?',
    steps: [
      'Erst Entitäten und Attribute bestimmen',
      'Dann Primärschlüssel je Entität festlegen',
      'Dann Kardinalitäten der Beziehungen klären',
      'Dann Fremdschlüssel in die n-Tabelle setzen',
      'Zum Schluss das Modell auf Normalform prüfen',
    ],
  },
  {
    topic: 'normalisierung',
    question: 'Wie bringst du HausBoard in die dritte Normalform?',
    steps: [
      'Erst alle Daten atomar machen',
      'Dann zusammengehörige Attribute je Tabelle speichern',
      'Dann Nichtschlüssel vom Schlüssel abhängig machen',
      'Dann Wiederholungen und Redundanz entfernen',
      'Zum Schluss Anomalien beim Ändern vermeiden',
    ],
  },
  {
    topic: 'testverfahren',
    question: 'Welche Testverfahren nutzt du für HausBoard?',
    steps: [
      'Erst statische Verfahren wie Review einsetzen',
      'Dann dynamische Tests am laufenden Programm',
      'Dann Black-Box über Ein- und Ausgaben',
      'Dann White-Box über den Code',
      'Zum Schluss mit Grenzwerten nachprüfen',
    ],
  },
  {
    topic: 'aequivalenz',
    question: 'Wie testest du HausBoard mit Äquivalenzklassen?',
    steps: [
      'Erst Eingabebereiche in Klassen aufteilen',
      'Dann je Klasse einen Wert auswählen',
      'Dann gültige und ungültige Klassen prüfen',
      'Dann Grenzwerte als Sonderfall testen',
      'Zum Schluss jeden Fall dokumentieren',
    ],
  },
  {
    topic: 'testplan',
    question: 'Wie planst du die Tests für HausBoard?',
    steps: [
      'Erst Testziele und Umfang festlegen',
      'Dann Teststufen und Verfahren wählen',
      'Dann Testdaten und Umgebung vorbereiten',
      'Dann Verantwortliche und Termine verteilen',
      'Zum Schluss Abnahmekriterien festhalten',
    ],
  },
  {
    topic: 'aenderungsmanagement',
    question: 'Wie gehst du mit Änderungswünschen in HausBoard um?',
    steps: [
      'Erst Änderungswunsch schriftlich erfassen',
      'Dann Auswirkung auf Aufwand und Termin prüfen',
      'Dann Änderung mit dem Kunden bewerten',
      'Dann freigegebene Änderung im Plan nachziehen',
      'Zum Schluss Version und Dokumentation anpassen',
    ],
  },
  {
    topic: 'datenschutz',
    question: 'Wie berücksichtigst du Datenschutz in HausBoard?',
    steps: [
      'Erst Zweck und Rechtsgrundlage der Daten klären',
      'Dann nur notwendige Daten erheben',
      'Dann Zugriffe und Speicherort absichern',
      'Dann Löschfristen und Rechte umsetzen',
      'Zum Schluss Datenschutz im Konzept dokumentieren',
    ],
  },
  {
    topic: 'recht',
    question: 'Welche rechtlichen Punkte prüfst du für HausBoard?',
    steps: [
      'Erst Vertrag und Leistungsumfang festhalten',
      'Dann Nutzungsrechte und Lizenzen klären',
      'Dann Gewährleistung und Haftung regeln',
      'Dann Datenschutz und Impressum prüfen',
      'Zum Schluss Abnahme und Zahlung festlegen',
    ],
  },
  {
    topic: 'dokumentation',
    question: 'Welche Dokumentation übergibst du mit HausBoard?',
    steps: [
      'Erst Lasten- und Pflichtenheft freigeben',
      'Dann Architektur und Datenmodell beschreiben',
      'Dann Bedienungsanleitung für Mitglieder schreiben',
      'Dann Entwickler- und Betriebsdoku ergänzen',
      'Zum Schluss alles mit dem Kunden abnehmen',
    ],
  },
  {
    topic: 'wartung',
    question: 'Wie planst du Wartung und Betrieb von HausBoard?',
    steps: [
      'Erst gewünschte Verfügbarkeit und Servicezeiten klären',
      'Dann Updates und Sicherheitspatches einplanen',
      'Dann Backups und Wiederherstellung testen',
      'Dann Fehlerprozess und Ansprechpartner festlegen',
      'Zum Schluss Wartungskosten im Angebot nennen',
    ],
  },
  {
    topic: 'praesentation',
    question: 'Wie erklärst du deine Lösung in der mündlichen Prüfung?',
    steps: [
      'Erst Ziel und Nutzen von HausBoard nennen',
      'Dann die Kette ruhig und geordnet erklären',
      'Dann ein Beispiel aus dem Projekt bringen',
      'Dann Fachbegriffe in einfachen Worten erklären',
      'Zum Schluss offene Fragen klären und zusammenfassen',
    ],
  },
  {
    topic: 'abnahme',
    question: 'Wie läuft die Abnahme von HausBoard ab?',
    steps: [
      'Erst Abnahmetests aus dem Lastenheft ableiten',
      'Dann Tests mit dem Kunden durchführen',
      'Dann Abweichungen bewerten und Nachbesserung vereinbaren',
      'Dann das Abnahmeprotokoll unterschreiben',
      'Zum Schluss Dokumentation und Zugangsdaten übergeben',
    ],
  },
];

export const CHAIN_BY_TOPIC = Object.fromEntries(CHAINS.map((chain) => [chain.topic, chain])) as Record<
  TopicId,
  Chain
>;
