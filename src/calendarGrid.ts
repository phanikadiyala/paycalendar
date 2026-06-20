export interface GridDay {
  date: Date;
  dateKey: string;
  inMonth: boolean;
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

export function buildMonthWeeks(year: number, monthIndex: number): GridDay[][] {
  const firstOfMonth = new Date(year, monthIndex, 1);
  const startOffset = firstOfMonth.getDay();
  const gridStart = new Date(year, monthIndex, 1 - startOffset);

  const lastOfMonth = new Date(year, monthIndex + 1, 0);
  const endOffset = 6 - lastOfMonth.getDay();
  const totalDays =
    Math.round((lastOfMonth.getTime() - gridStart.getTime()) / MS_PER_DAY) + 1 + endOffset;

  const days: GridDay[] = [];
  for (let i = 0; i < totalDays; i++) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    days.push({ date, dateKey: dateKey(date), inMonth: date.getMonth() === monthIndex });
  }

  const weeks: GridDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}
