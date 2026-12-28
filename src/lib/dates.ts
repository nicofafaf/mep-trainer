/** Local date keys in the form YYYY-MM-DD. All learning days follow the phone's local time. */

const pad = (value: number): string => String(value).padStart(2, '0');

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

const shortFormatter = new Intl.DateTimeFormat('de-DE', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

export function formatDateLong(key: string): string {
  return longFormatter.format(fromDateKey(key));
}

export function formatDateShort(key: string): string {
  return shortFormatter.format(fromDateKey(key));
}
