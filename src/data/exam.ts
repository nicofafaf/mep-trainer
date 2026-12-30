/**
 * Nicos echte AP2-Prüfung vom 25.11.2026 im Bereich „Planen eines Softwareproduktes“ (AMAG GmbH, E-Procurement).
 * Vier Aufgaben mit Teilaufgaben: Wortlaut in kurz, Sprech-Kette (Erst …, dann …, zum Schluss …) und Lösung in Stichpunkten.
 * Jeder Kettenpunkt und jeder Lösungsstichpunkt hat höchstens sieben Wörter.
 */
export interface ExamPart {
  id: string;
  label: string;
  points: number;
  /** Der Wortlaut der Teilaufgabe in kurz. */
  short: string;
  /** Die Frage für den Mündlich-Modus. */
  question: string;
  /** Sprech-Kette: was ist gefragt, erster Punkt, nächster Punkt. */
  steps: string[];
  /** Kurze Stichpunkte für die mündliche Antwort. */
  solution: string[];
}

export interface ExamTask {
  id: string;
  number: string;
  title: string;
  points: number;
  parts: ExamPart[];
}

export const EXAM_DATE = '25.11.2026';
export const EXAM_SITUATION =
  'AMAG GmbH: 60 Märkte, 120 Lieferanten, E-Procurement, Scan Services.';

export const EXAM_TASKS: ExamTask[] = [
  {
    id: 'aufgabe-1',
    number: '1',
    title: 'Lieferanten überzeugen',
    points: 23,
    parts: [
      {
        id: '1a',
        label: '1a',
        points: 6,
        short: 'Zwei Argumente nennen, die Lieferanten zur Teilnahme überzeugen.',
        question: 'Welche zwei Argumente überzeugen Lieferanten?',
        steps: [
          'Erst klären: zwei Argumente für Lieferanten',
          'Dann Zeit sparen bei jeder Bestellung',
          'Dann weniger Fehler und schnellere Abläufe',
          'Dann Bestellstatus jederzeit sichtbar für Lieferanten',
          'Zum Schluss Wettbewerbsvorteil und einheitlicher Prozess',
        ],
        solution: [
          'Zeit sparen bei Bestellungen',
          'Weniger Fehler und Nacharbeit',
          'Bestellstatus jederzeit sichtbar',
          'Schnellere Abläufe mit allen Märkten',
        ],
      },
      {
        id: '1b',
        label: '1b',
        points: 8,
        short: 'Zwei weitere Projektrisiken nennen, je mit einer Gegenmaßnahme.',
        question: 'Welche zwei Risiken und welche Gegenmaßnahmen?',
        steps: [
          'Erst klären: zwei Risiken plus Gegenmaßnahme',
          'Dann Risiko Datenverlust bei Scan Services',
          'Dann Gegenmaßnahme: Backups und Übergabeprotokoll',
          'Dann Risiko Zeitverzug beim Rollout',
          'Zum Schluss Gegenmaßnahme: Pilotmarkt und Puffer',
        ],
        solution: [
          'Datenverlust: Backups und Übergabeprotokoll',
          'Zeitverzug: Pilotmarkt und Zeitpuffer',
          'Schnittstellenausfall: früher Test, Ersatzweg',
          'Fehlendes Know-how: Schulung vor dem Start',
        ],
      },
      {
        id: '1c',
        label: '1c',
        points: 9,
        short: 'Drei weitere Stakeholder nennen, jeweils mit ihrem Interesse.',
        question: 'Welche drei Stakeholder und welche Interessen?',
        steps: [
          'Erst klären: drei Stakeholder mit Interesse',
          'Dann Geschäftsführung will Erfolg und Termine',
          'Dann Märkte wollen einfache, schnelle Bestellung',
          'Dann Lieferanten wollen unkomplizierte Registrierung',
          'Zum Schluss IT will sichere, stabile Anbindung',
        ],
        solution: [
          'Geschäftsführung: Erfolg, Kosten, Termine',
          '60 Märkte: einfache Bedienung, schnelle Bestellung',
          'Lieferanten: schnelle Registrierung, wenig Aufwand',
          'IT-Betrieb: sichere und stabile Anbindung',
        ],
      },
    ],
  },
  {
    id: 'aufgabe-2',
    number: '2',
    title: 'ER-Modell und Status',
    points: 26,
    parts: [
      {
        id: '2a',
        label: '2a',
        points: 12,
        short: 'ER-Modell erweitern: Status, Zertifikate, Sterne für Qualität und Gesamtbewertung.',
        question: 'Wie erweiterst du das ER-Modell der AMAG?',
        steps: [
          'Erst klären: Entitäten, Beziehungen und Schlüssel',
          'Dann Status als Entität, 1 zu n',
          'Dann Zertifikat n zu m mit Gültigkeitszeitraum',
          'Dann Artikelqualität als Attribut an enthält',
          'Zum Schluss Gesamtbewertung an den Lieferschein',
        ],
        solution: [
          'Status (StatusID, Bezeichnung) 1:n zu Lieferant',
          'Lieferant bekommt Fremdschlüssel StatusID',
          'Zertifikat (ZertifikatID, Bezeichnung, Beschreibung)',
          'Zertifikat n:m Lieferant, Attribute gültig von/bis',
          'Sterne der Artikelqualität an Beziehung enthält',
          'Gesamtbewertung in Sternen am Lieferschein',
        ],
      },
      {
        id: '2b',
        label: '2b',
        points: 14,
        short: 'Zustandsdiagramm für die Status Neu, Beobachtet, Aktiv und Gesperrt.',
        question: 'Wie zeichnest du das Zustandsdiagramm?',
        steps: [
          'Erst klären: Status Neu, Beobachtet, Aktiv, Gesperrt',
          'Dann Start Neu, nach drei Monaten Aktiv',
          'Dann 2 bis 4: Aktiv zu Beobachtet',
          'Dann ab 7: Beobachtet zu Aktiv',
          'Zum Schluss Bewertung 1: Gesperrt, Ausgang manuell',
        ],
        solution: [
          'Start: Neu',
          'Neu → Aktiv: after(3 Monate)',
          'Aktiv → Beobachtet: bewerten() 2 bis 4',
          'Beobachtet → Aktiv: bewerten() ab 7',
          'Aktiv oder Beobachtet → Gesperrt: bewerten() 1',
          'Gesperrt → Aktiv: nur nach manueller Prüfung',
        ],
      },
    ],
  },
  {
    id: 'aufgabe-3',
    number: '3',
    title: 'Aktivitätsdiagramm Rechnungsprüfung',
    points: 22,
    parts: [
      {
        id: '3',
        label: '3',
        points: 22,
        short: 'UML-Aktivitätsdiagramm für die zweistufige Rechnungsprüfung mit Bezahlung und Archivierung.',
        question: 'Wie läuft die Rechnungsprüfung im Aktivitätsdiagramm?',
        steps: [
          'Erst klären: Ablauf in zwei Prüfstufen',
          'Dann Rechnung eingeben, drei Prüfungen parallel',
          'Dann Vorvalidierung auswerten, sonst zur Klärung',
          'Dann formale Validierung, zwei Prüfungen parallel',
          'Zum Schluss bezahlen, erledigt markieren, archivieren',
        ],
        solution: [
          'Start: Rechnung geht elektronisch ein',
          'Vorvalidierung: Lesbarkeit, Duplikat, Bestellung parallel',
          'Vorvalidierung fehlgeschlagen: zur Klärung, Ende',
          'Formale Validierung: Vollständigkeit, Plausibilität parallel',
          'Formale Validierung fehlgeschlagen: zur Klärung, Ende',
          'Erfolgreich: bezahlen, erledigt, archivieren, Ende',
        ],
      },
    ],
  },
  {
    id: 'aufgabe-4',
    number: '4',
    title: 'REST-API, OAuth2 und TLS',
    points: 28,
    parts: [
      {
        id: '4a',
        label: '4a',
        points: 3,
        short: 'Das Konzept hinter einer REST-API erläutern.',
        question: 'Welches Konzept steckt hinter einer REST-API?',
        steps: [
          'Erst klären: REST nutzt HTTP und Ressourcen',
          'Dann jede Ressource über eine URL ansprechen',
          'Dann HTTP-Methoden wie GET, POST, PUT, DELETE',
          'Zum Schluss zustandslos: jede Anfrage ist vollständig',
        ],
        solution: [
          'Ressourcen über URLs, zum Beispiel /rechnungen',
          'HTTP-Methoden: GET, POST, PUT, DELETE',
          'Zustandslos: Server speichert keinen Zustand',
          'Einheitliche Schnittstelle, Daten meist als JSON',
        ],
      },
      {
        id: '4ba',
        label: '4ba',
        points: 6,
        short: 'Ein Ziel und einen Vorteil von OAuth2 erläutern.',
        question: 'Welches Ziel und welchen Vorteil hat OAuth2?',
        steps: [
          'Erst klären: Zugriff ohne Passwortweitergabe',
          'Dann Ziel: Autorisierung über zentralen Server',
          'Dann Vorteil: Zugangsdaten bleiben beim Nutzer',
          'Dann Vorteil: zeitlich begrenztes Access Token',
          'Zum Schluss: Standard für viele Anbieter',
        ],
        solution: [
          'Ziel: API-Zugriff ohne Zugangsdaten teilen',
          'Autorisierung über zentralen Authorization Server',
          'Vorteil: Zugangsdaten bleiben beim Nutzer',
          'Vorteil: Token zeitlich begrenzt und widerrufbar',
          'Vorteil: ein Standard für viele Anbieter',
        ],
      },
      {
        id: '4bb',
        label: '4bb',
        points: 3,
        short: 'Die Vorgänge von OAuth2 in die richtige Reihenfolge bringen.',
        question: 'In welcher Reihenfolge laufen die OAuth2-Vorgänge?',
        steps: [
          'Erst klären: Reihenfolge der OAuth2-Schritte',
          'Dann Client ID und Secret anmelden',
          'Dann Nutzer meldet sich an, erlaubt Zugriff',
          'Dann Server stellt zeitlich begrenztes Token aus',
          'Zum Schluss Client schickt das Token mit',
        ],
        solution: [
          'Client ID und Client Secret an Auth-Server',
          'Nutzerautorisierung und Zustimmung erteilen',
          'Authorization Code geht an den Client',
          'Auth-Server gibt Access Token (JWT) aus',
          'Client sendet Token bei jeder API-Anfrage',
        ],
      },
      {
        id: '4c',
        label: '4c',
        points: 6,
        short: 'HTTP-Statuscodes 201, 204, 401, 403 und 404 erklären.',
        question: 'Welche Gruppe und Bedeutung haben die Statuscodes?',
        steps: [
          'Erst klären: Gruppe und Bedeutung der Codes',
          'Dann 201: Erfolg, neue Ressource angelegt',
          'Dann 204: Erfolg, keine Antwortdaten',
          'Dann 401 nicht angemeldet, 403 nicht erlaubt',
          'Zum Schluss 404: Ressource nicht gefunden',
        ],
        solution: [
          '201: 2xx Erfolg, Ressource angelegt',
          '204: 2xx Erfolg, kein Antwortinhalt',
          '401: 4xx Clientfehler, nicht authentifiziert',
          '403: 4xx Clientfehler, keine Berechtigung',
          '404: 4xx Clientfehler, Ressource nicht gefunden',
        ],
      },
      {
        id: '4da',
        label: '4da',
        points: 4,
        short: 'Das Prinzip der hybriden Verschlüsselung bei TLS erläutern.',
        question: 'Wie funktioniert die hybride Verschlüsselung?',
        steps: [
          'Erst klären: hybride Verschlüsselung bei TLS',
          'Dann symmetrischer Schlüssel für die Daten',
          'Dann asymmetrisch nur den Schlüssel austauschen',
          'Zum Schluss schnell und sicher kombinieren',
        ],
        solution: [
          'Session Key symmetrisch für die Daten',
          'Session Key asymmetrisch mit Public Key schützen',
          'Schnell für große Datenmengen',
          'Sicherer Austausch ohne gemeinsamen Schlüssel',
        ],
      },
      {
        id: '4db',
        label: '4db',
        points: 6,
        short: 'Common Name, Issuer und Valid until im Zertifikat erklären.',
        question: 'Was bedeuten Common Name, Issuer und Valid until?',
        steps: [
          'Erst klären: Begriffe aus dem TLS-Zertifikat',
          'Dann Common Name: Name des Servers',
          'Dann Issuer: ausstellende Zertifizierungsstelle',
          'Zum Schluss Valid until: Gültigkeit bis Datum',
        ],
        solution: [
          'Common Name: Domain, zum Beispiel ihk.de',
          'Issuer: ausstellende CA, zum Beispiel D-TRUST',
          'Valid until: Ende der Gültigkeit',
          'Alternative names: weitere gültige Domains',
        ],
      },
    ],
  },
];

export interface ExamPartRef {
  task: ExamTask;
  part: ExamPart;
}

/** Alle Teilaufgaben in Prüfungsreihenfolge für den Mündlich-Modus. */
export const EXAM_PARTS: ExamPartRef[] = EXAM_TASKS.flatMap((task) =>
  task.parts.map((part) => ({ task, part })),
);
