import { BackendStudentExamSummaryResponse as Exam } from '../../types/backend';
import { computePerformanceMetrics } from '../../services/api/studentService';

export type { Exam };
export const rounded = (n: number) => Math.round(n * 10) / 10;
export const validMarks = (score: number, max: number) =>
  Number.isFinite(score) && score >= 0 && Number.isFinite(max) && max > 0 && score <= max;
export const evaluated = (e: Exam) =>
  validMarks(e.total_marks_obtained, e.total_max_marks) &&
  Number.isFinite(e.overall_percentage) &&
  e.overall_percentage >= 0 &&
  e.overall_percentage <= 100;
export function dateLabel(date?: string | null, full = false) {
  if (!date || !Number.isFinite(Date.parse(date))) return 'Date unavailable';
  return new Date(date.length === 10 ? date + 'T12:00:00Z' : date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    ...(full ? { year: 'numeric' } : {}),
    timeZone: 'Asia/Kolkata',
  });
}
export function subjects(e: Exam) {
  return [...new Set((e.results ?? []).map((r) => r.subject_name).filter(Boolean))].join(', ');
}
export function academicRecord(raw: Exam[]) {
  const exams = [...new Map(raw.map((e) => [e.exam_id, e])).values()].sort(
    (a, b) =>
      (Date.parse(b.exam_date) || 0) - (Date.parse(a.exam_date) || 0) || a.exam_id.localeCompare(b.exam_id),
  );
  const scored = exams.filter(evaluated);
  const timeline = scored.filter((e) => Number.isFinite(Date.parse(e.exam_date))).reverse();
  const metrics = computePerformanceMetrics(scored);
  const latest = timeline[timeline.length - 1];
  const previous = timeline[timeline.length - 2];
  // Identifiers order ties for display but cannot establish within-day chronology.
  const change =
    latest &&
    previous &&
    latest.exam_date !== previous.exam_date &&
    timeline[timeline.length - 3]?.exam_date !== previous.exam_date
      ? rounded(latest.overall_percentage - previous.overall_percentage)
      : undefined;
  const bySubject = new Map<
    string,
    { id: string; name: string; score: number; max: number; exams: Set<string> }
  >();
  for (const e of exams) {
    for (const row of e.results ?? []) {
      if (!row.subject_id || !row.subject_name || !validMarks(row.marks_obtained, row.max_marks)) continue;
      const item = bySubject.get(row.subject_id) ?? {
        id: row.subject_id,
        name: row.subject_name,
        score: 0,
        max: 0,
        exams: new Set<string>(),
      };
      item.score += row.marks_obtained;
      item.max += row.max_marks;
      item.exams.add(e.exam_id);
      bySubject.set(item.id, item);
    }
  }
  return {
    exams,
    scored,
    timeline,
    latest,
    change,
    metrics,
    lowest: scored.length
      ? rounded(scored.reduce((low, e) => Math.min(low, e.overall_percentage), 100))
      : undefined,
    breakdown: [...bySubject.values()].sort((a, b) => a.name.localeCompare(b.name)),
  };
}
export type AcademicRecord = ReturnType<typeof academicRecord>;
export function trendFor(record: AcademicRecord, subjectId: string) {
  return [...record.exams].reverse().flatMap((e) => {
    if (!Number.isFinite(Date.parse(e.exam_date))) return [];
    const matches = (e.results ?? []).filter(
      (r) => r.subject_id === subjectId && validMarks(r.marks_obtained, r.max_marks),
    );
    if (subjectId ? !matches.length : !evaluated(e)) return [];
    const score = subjectId ? matches.reduce((s, r) => s + r.marks_obtained, 0) : e.total_marks_obtained;
    const maxScore = subjectId ? matches.reduce((s, r) => s + r.max_marks, 0) : e.total_max_marks;
    return [
      {
        id: e.exam_id,
        testName: e.exam_name,
        label: e.exam_name,
        date: dateLabel(e.exam_date),
        score,
        maxScore,
        percentage: rounded(subjectId ? (100 * score) / maxScore : e.overall_percentage),
        subject: subjectId ? matches[0].subject_name || '' : subjects(e),
        fullDate: dateLabel(e.exam_date, true),
      },
    ];
  });
}

export function previousComparable(record: AcademicRecord, exam: Exam) {
  if (!evaluated(exam) || !Number.isFinite(Date.parse(exam.exam_date))) return;
  const keyFor = (e: Exam) =>
    [...new Set((e.results ?? []).map((r) => r.subject_id).filter(Boolean))].sort().join('|');
  const key = keyFor(exam);
  if (!key) return;
  const matches = record.timeline.filter(
    (e) => Date.parse(e.exam_date) < Date.parse(exam.exam_date) && keyFor(e) === key,
  );
  const last = matches[matches.length - 1];
  if (last && matches[matches.length - 2]?.exam_date !== last.exam_date) return last;
}
