import { DayAttendanceRecord, MonthlyAttendanceSummary } from '../../types/dashboard';
import { BackendStudentAttendanceSummary } from '../../types/backend';

export type Logs = Record<string, MonthlyAttendanceSummary | null | undefined>;
export const dayKey = (date: Date) => date.toISOString().slice(0, 10);
export function campusToday() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  return ['year', 'month', 'day'].map((type) => parts.find((p) => p.type === type)?.value).join('-');
}
export function shiftDay(key: string, days: number) {
  const date = new Date(key + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + days);
  return dayKey(date);
}
export function monthOffset(key: string, offset: number) {
  const date = new Date(key.slice(0, 7) + '-01T12:00:00Z');
  date.setUTCMonth(date.getUTCMonth() + offset);
  return dayKey(date).slice(0, 7);
}
export function label(key: string, options: Intl.DateTimeFormatOptions) {
  return new Date((key.length === 7 ? key + '-01' : key) + 'T12:00:00Z').toLocaleDateString('en-IN', {
    ...options,
    timeZone: 'UTC',
  });
}
export function period(logs: Logs, start: string, end: string) {
  const counts = { PRESENT: 0, ABSENT: 0, LATE: 0, EXCUSED: 0 };
  for (let month = start.slice(0, 7); month <= end.slice(0, 7); month = monthOffset(month, 1)) {
    const log = logs[month];
    if (!log) return { state: log === null ? 'Unavailable' : 'Loading' } as const;
    for (const row of log.records) {
      if (row.date < start || row.date > end || row.status === 'HOLIDAY' || row.status === 'OFF') continue;
      const count = row.sessionCount ?? 1;
      if (!Object.prototype.hasOwnProperty.call(counts, row.status) || !Number.isInteger(count) || count < 1)
        return { state: 'Unavailable' } as const;
      counts[row.status] += count;
    }
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const attended = counts.PRESENT + counts.LATE;
  return {
    state: 'Ready',
    counts,
    total,
    attended,
    rate: total ? (100 * attended) / total : undefined,
  } as const;
}
export type Period = ReturnType<typeof period>;
export function recovery(s: BackendStudentAttendanceSummary, target: number) {
  const categories = [s.present_days, s.absent_days, s.late_days, s.excused_days];
  if (
    !(target > 0 && target < 100) ||
    !s.total_working_days ||
    categories.some((n) => !Number.isInteger(n) || n < 0) ||
    categories.reduce((a, b) => a + b, 0) !== s.total_working_days
  )
    return;
  const attended = s.present_days + s.late_days;
  if (
    !Number.isFinite(s.attendance_percentage) ||
    Math.abs((100 * attended) / s.total_working_days - s.attendance_percentage) > 0.011
  )
    return;
  return Math.max(0, Math.ceil((target * s.total_working_days - 100 * attended) / (100 - target)));
}
export function dayStatus(rows: DayAttendanceRecord[], date: string, today: string) {
  const names = [
    ...new Set(
      rows.map(
        (r) =>
          ({
            PRESENT: 'Present',
            ABSENT: 'Absent',
            LATE: 'Late',
            EXCUSED: 'Excused',
            HOLIDAY: 'No class',
            OFF: 'No class',
          })[r.status] || 'Unknown',
      ),
    ),
  ];
  return names.length > 1 ? 'Mixed' : names[0] || (date > today ? 'Upcoming' : 'Unrecorded');
}
