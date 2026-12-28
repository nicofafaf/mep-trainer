import type { Area, AreaId } from '../types';

export const AREAS: Area[] = [
  { id: 1, title: 'Anforderungen', focus: 'Was das Produkt leisten soll' },
  { id: 2, title: 'Architektur', focus: 'Wie Bausteine zusammenwirken' },
  { id: 3, title: 'UML', focus: 'Zusammenhänge sichtbar machen' },
  { id: 4, title: 'Daten', focus: 'Sauber speichern und abfragen' },
  { id: 5, title: 'Oberfläche', focus: 'Verständlich und zugänglich gestalten' },
  { id: 6, title: 'Tests', focus: 'Fehler finden, bevor sie Kosten verursachen' },
  { id: 7, title: 'Projekt', focus: 'Plan, Aufwand, Risiko und Werkzeuge' },
  { id: 8, title: 'Sicherheit', focus: 'Schützen, prüfen, begrenzen' },
  { id: 9, title: 'Prüfungsaufgaben', focus: 'Typische Aufgaben sicher lösen' },
  { id: 10, title: 'Gesprächsverhalten', focus: 'Ruhig erklären und im Dialog bleiben' },
];

export const AREA_IDS: readonly AreaId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const AREA_BY_ID = Object.fromEntries(AREAS.map((area) => [area.id, area])) as Record<
  AreaId,
  Area
>;

export function areaLabel(areaId: AreaId): string {
  return `Bereich ${String(areaId).padStart(2, '0')} · ${AREA_BY_ID[areaId].title}`;
}
