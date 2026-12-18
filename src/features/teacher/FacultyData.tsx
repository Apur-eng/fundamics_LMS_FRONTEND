import React, { useState, useContext, useEffect, createContext, useCallback, useRef } from 'react';
import { apiClient } from '../../services/api/apiClient';
import { BackendTeacherAttendanceSummary, BackendNoticeResponse } from '../../types/backend';
import { Day, dailyRows } from './biometrics';
import { campusToday } from '../attendance/attendanceAnalytics';

async function records() {
  const token = apiClient.getToken();
  const summary = await apiClient.get<BackendTeacherAttendanceSummary>('/teacher/me/attendance/summary');
  if (!summary.success || !summary.data?.teacher_id) throw new Error('Summary unavailable');
  const rows: Day[] = [];
  const ids = new Set<string>();
  for (let offset = 0; ; offset += 100) {
    if (token !== apiClient.getToken()) throw new Error('Session changed');
    const response = await apiClient.get<Day[]>('/teacher/me/attendance/records?limit=100&offset=' + offset);
    if (!response.success || !Array.isArray(response.data)) throw new Error('Records unavailable');
    const page = response.data;
    if (page.length && page.every((r) => ids.has(r.id))) throw new Error('Repeated page');
    page.forEach((r) => ids.add(r.id));
    rows.push(...page);
    if (page.length < 100) break;
  }
  return dailyRows(rows, summary.data.teacher_id);
}
async function circulars() {
  const response = await apiClient.get<BackendNoticeResponse[]>('/notices?limit=100');
  if (!response.success || !Array.isArray(response.data)) throw new Error('Circulars unavailable');
  return response.data
    .filter((n) => n.is_active && ['ALL', 'TEACHERS'].includes(n.target_audience))
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
}
function useData() {
  const [days, setDays] = useState<Day[] | null>();
  const [notices, setNotices] = useState<BackendNoticeResponse[] | null>();
  const [busy, setBusy] = useState(false);
  const [today, setToday] = useState(campusToday);
  const sequence = useRef(0);
  const refresh = useCallback(async () => {
    const request = ++sequence.current;
    setBusy(true);
    setToday(campusToday());
    await Promise.all([
      records()
        .catch(() => null)
        .then((value) => {
          if (request === sequence.current) setDays(value);
        }),
      circulars()
        .catch(() => null)
        .then((value) => {
          if (request === sequence.current) setNotices(value);
        }),
    ]);
    if (request === sequence.current) setBusy(false);
  }, []);
  useEffect(() => {
    refresh();
    const timer = setInterval(() => {
      if (campusToday() !== today) setToday(campusToday());
    }, 60000);
    return () => {
      sequence.current++;
      clearInterval(timer);
    };
  }, [today, refresh]);
  return { days, notices, busy, today, refresh };
}
const Data = createContext<ReturnType<typeof useData> | null>(null);
export function FacultyProvider({ children }: { children: React.ReactNode }) {
  return <Data.Provider value={useData()}>{children}</Data.Provider>;
}
export function useFaculty() {
  return useContext(Data)!;
}
