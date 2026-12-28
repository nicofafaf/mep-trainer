import type { Mnemonic } from '../types';

export const MNEMONICS: Mnemonic[] = [
  {
    id: 'mnem-01',
    area: 1,
    prompt: 'Formuliere in einem Satz den Unterschied zwischen Lastenheft und Pflichtenheft.',
    sample: 'Lastenheft: Was und wozu. Pflichtenheft: Wie und womit.',
  },
  {
    id: 'mnem-02',
    area: 1,
    prompt: 'Bring die Prioritäten Muss, Soll und Kann in einen kurzen Merksatz.',
    sample: 'Muss immer, Soll möglichst, Kann vielleicht.',
  },
  {
    id: 'mnem-03',
    area: 2,
    prompt: 'Formuliere einen Merksatz zu Kopplung und Kohäsion.',
    sample: 'Lose gekoppelt, hoch kohäsiv: wenig Abhängigkeit nach außen, viel Zusammenhang innen.',
  },
  {
    id: 'mnem-04',
    area: 3,
    prompt: 'Formuliere einen Merksatz zu include und extend.',
    sample: 'include ist Pflicht, extend ist die optionale Erweiterung.',
  },
  {
    id: 'mnem-05',
    area: 4,
    prompt: 'Fasse die drei Normalformen in einem Satz zusammen.',
    sample: 'Erste Normalform: atomar. Zweite: alles hängt vom ganzen Schlüssel ab. Dritte: nichts hängt transitiv voneinander ab.',
  },
  {
    id: 'mnem-06',
    area: 5,
    prompt: 'Formuliere einen Merksatz zur Barrierefreiheit einer Oberfläche.',
    sample: 'Kontrast, Größe, klarer Text: Farbe nie als einziges Mittel.',
  },
  {
    id: 'mnem-07',
    area: 6,
    prompt: 'Formuliere einen Merksatz zur Grenzwertanalyse.',
    sample: 'Teste unter der Grenze, auf der Grenze und über der Grenze.',
  },
  {
    id: 'mnem-08',
    area: 7,
    prompt: 'Formuliere einen Merksatz zur Risikobewertung.',
    sample: 'Risiko ist Wahrscheinlichkeit mal Schaden. Ohne beides ist es kein Risiko.',
  },
  {
    id: 'mnem-09',
    area: 8,
    prompt: 'Formuliere einen Merksatz zu Hashing und Verschlüsselung.',
    sample: 'Ein Hash ist ein Siegel, Verschlüsselung ist ein Umschlag.',
  },
  {
    id: 'mnem-10',
    area: 8,
    prompt: 'Formuliere einen Merksatz gegen SQL-Injection.',
    sample: 'Nie zusammensetzen, immer Prepared Statements mit Parametern.',
  },
  {
    id: 'mnem-11',
    area: 9,
    prompt: 'Formuliere einen Merksatz für eine vollständige Schnittstellenbeschreibung.',
    sample: 'Zweck, Weg, Daten, Rechte, Fehler, Beispiel.',
  },
  {
    id: 'mnem-12',
    area: 10,
    prompt: 'Formuliere einen Merksatz für dein Verhalten in der mündlichen Prüfung.',
    sample: 'Nachfragen, laut denken, nie schweigen.',
  },
];

export const MNEMONIC_BY_ID = Object.fromEntries(MNEMONICS.map((item) => [item.id, item]));
