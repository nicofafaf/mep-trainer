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
