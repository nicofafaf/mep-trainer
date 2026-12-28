/** Local date keys (YYYY-MM-DD). All learning days follow the phone's local time. */

const pad = (value: number): string => String(value).padStart(2, '0');
const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'] as const;

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

export function fromDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1, 12, 0, 0, 0);
}

export function addDays(key: string, days: number): string {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

export function daysBetween(from: string, to: string): number {
  const [fromYear, fromMonth, fromDay] = from.split('-').map(Number);
  const [toYear, toMonth, toDay] = to.split('-').map(Number);
  const start = Date.UTC(fromYear, (fromMonth ?? 1) - 1, fromDay ?? 1);
  const end = Date.UTC(toYear, (toMonth ?? 1) - 1, toDay ?? 1);
  return Math.round((end - start) / 86_400_000);
}

const longFormatter = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

export function formatDateLong(key: string): string {
  return longFormatter.format(fromDateKey(key));
}

/** Short plan label, for example "Mo, 28.12." */
export function formatPlanDate(key: string): string {
  const date = fromDateKey(key);
  return `${WEEKDAYS[date.getDay()]}, ${pad(date.getDate())}.${pad(date.getMonth() + 1)}.`;
}

/** Short date, for example "28.12.2026". */
export function formatDateShort(key: string): string {
  const date = fromDateKey(key);
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
}
