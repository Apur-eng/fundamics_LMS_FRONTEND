import { label, shiftDay } from '../attendance/attendanceAnalytics';

export interface Day {
  id: string;
  teacher_id: string;
  date: string;
  check_in_at: string | null;
  check_out_at: string | null;
  served_minutes: number;
  status: string;
}
export const dateText = (date: string) => label(date, { day: 'numeric', month: 'short', year: 'numeric' });
export function time(value: string | null | undefined) {
  if (!value || !Number.isFinite(Date.parse(value))) return '—';
  return new Date(value).toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
export function minutes(row?: Day) {
  if (
    !row ||
    !row.check_in_at ||
    !row.check_out_at ||
    ['INCOMPLETE', 'CONFLICT', 'ABSENT', 'HOLIDAY'].includes(row.status)
  )
    return;
  const delta = Date.parse(row.check_out_at) - Date.parse(row.check_in_at);
  if (!Number.isFinite(delta) || delta < 0) return;
  if (row.served_minutes == null) return Math.floor(delta / 60000);
  if (Number.isSafeInteger(row.served_minutes) && row.served_minutes >= 0) return row.served_minutes;
}
export const duration = (n?: number) =>
  n === undefined ? '—' : Math.floor(n / 60) + 'h ' + String(n % 60).padStart(2, '0') + 'm';
export const titles: Record<string, string> = {
  PRESENT: 'Present',
  ABSENT: 'Absent',
  HALF_DAY: 'Half day',
  REVIEW_REQUIRED: 'Review required',
  INCOMPLETE: 'Incomplete',
  HOLIDAY: 'Holiday',
  CONFLICT: 'Conflicting records',
};
export function status(row?: Day) {
  if (!row) return 'No record';
  if (['HOLIDAY', 'ABSENT', 'CONFLICT'].includes(row.status)) return titles[row.status];
  if (!row.check_in_at && row.check_out_at) return 'Check-in not recorded';
  if (row.check_in_at && !row.check_out_at) return 'Check-out not recorded';
  return titles[row.status] || row.status;
}
export function dailyRows(rows: Day[], owner: string) {
  const byDate = new Map<string, Day>();
  for (const row of rows) {
    if (row.teacher_id !== owner || !owner || !row.id || !/^\d{4}-\d\d-\d\d$/.test(row.date))
      throw new Error('Invalid attendance response');
    const existing = byDate.get(row.date);
    if (!existing) byDate.set(row.date, row);
    else if (existing.id !== row.id)
      byDate.set(row.date, { ...row, status: 'CONFLICT', check_in_at: null, check_out_at: null });
  }
  return [...byDate.values()].sort((a, b) => b.date.localeCompare(a.date));
}
export function totals(rows: Day[]) {
  const complete = rows.map(minutes).filter((n): n is number => n !== undefined);
  const sum = complete.reduce((a, b) => a + b, 0);
  const count = (s: string) => rows.filter((r) => r.status === s).length;
  return {
    total: complete.length ? sum : undefined,
    average: complete.length ? Math.round(sum / complete.length) : undefined,
    present: count('PRESENT'),
    absent: count('ABSENT'),
    half: count('HALF_DAY'),
    review: count('REVIEW_REQUIRED'),
    incomplete: rows.filter((r) => !['HOLIDAY', 'ABSENT'].includes(r.status) && minutes(r) === undefined)
      .length,
  };
}
export function weekStart(today: string) {
  return shiftDay(today, -((new Date(today + 'T12:00:00Z').getUTCDay() + 6) % 7));
}
