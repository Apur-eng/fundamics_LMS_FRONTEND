import { Platform } from 'react-native';
/**
 * PRODUCTION STUDENT API SERVICE & DATA MAPPERS
 * =========================================================================
 * Integrates directly with FastAPI backend endpoints:
 * - GET /api/v1/student/me/attendance/summary
 * - GET /api/v1/student/me/results
 * - GET /api/v1/student/me/notes
 *
 * Transforms backend DTOs into clean models consumed by the UI.
 * =========================================================================
 */

import { apiClient, USE_MOCK_API, buildApiUrl } from './apiClient';
import {
  BackendStudentAttendanceSummary,
  BackendMonthlyAttendanceResponse,
  BackendStudentExamSummaryResponse,
  BackendNoteResponse,
} from '../../types/backend';
import {
  StudentDashboardData,
  RecentResultItem,
  SubjectResultItem,
  NoticeItem,
  PerformanceMetrics,
  PerformanceTrendPoint,
  MonthlyAttendanceSummary,
  ResultDocumentItem,
} from '../../types/dashboard';
import { notificationsService } from './notificationsService';
import { storageService } from '../storage/storageService';
import {
  MOCK_STUDENT_DASHBOARD,
  DEV_FIXTURE_SEPTEMBER_ATTENDANCE,
} from './mockData';

// --- DATA MAPPERS ---

export const minimumAttendance = 75;

export const mapBackendAttendance = (
  dto: BackendStudentAttendanceSummary
): StudentDashboardData['attendance'] => {
  const percentage = Math.round(dto.attendance_percentage * 10) / 10;
  let status: 'EXCELLENT' | 'GOOD' | 'WARNING' = 'GOOD';
  if (percentage >= 90) {
    status = 'EXCELLENT';
  } else if (percentage < minimumAttendance) {
    status = 'WARNING';
  }

  return {
    percentage,
    presentDays: dto.present_days,
    absentDays: dto.absent_days,
    lateDays: dto.late_days,
    excusedDays: dto.excused_days,
    totalDays: dto.total_working_days,
    status,
  };
};

export const computePerformanceMetrics = (
  results: BackendStudentExamSummaryResponse[]
): PerformanceMetrics => {
  const evaluated = (results || []).filter(exam =>
    Number.isFinite(exam.overall_percentage) && exam.overall_percentage >= 0 && exam.overall_percentage <= 100 &&
    Number.isFinite(exam.total_marks_obtained) && exam.total_marks_obtained >= 0 && exam.total_max_marks > 0 && Number.isFinite(exam.total_max_marks)
  );
  if (evaluated.length === 0) {
    return { averageScore: 0, highestScore: 0, deltaTrend: 0, trendDirection: 'STABLE', testsCompleted: 0, trendPoints: [] };
  }

  // Undated evaluations still count toward the summary, but cannot establish a timeline.
  const dated = evaluated.filter(exam => Number.isFinite(Date.parse(exam.exam_date)))
    .sort((a, b) => Date.parse(a.exam_date) - Date.parse(b.exam_date));
  const percentages = evaluated.map((e) => e.overall_percentage);
  const sum = percentages.reduce((acc, p) => acc + p, 0);
  const averageScore = Math.round((sum / percentages.length) * 10) / 10;
  const highestScore = Math.round(percentages.reduce((best, value) => Math.max(best, value), 0) * 10) / 10;

  let deltaTrend = 0;
  let trendDirection: 'UP' | 'DOWN' | 'STABLE' = 'STABLE';
  if (dated.length >= 2) {
    const latest = dated[dated.length - 1].overall_percentage;
    const previous = dated[dated.length - 2].overall_percentage;
    const rawDiff = latest - previous;
    deltaTrend = Math.round(Math.abs(rawDiff) * 10) / 10;
    trendDirection = rawDiff > 0 ? 'UP' : rawDiff < 0 ? 'DOWN' : 'STABLE';
  }

  const trendPoints: PerformanceTrendPoint[] = dated.slice(-5).map((e, idx) => ({
    id: e.exam_id,
    label: `T${idx + 1}`,
    testName: e.exam_name,
    score: e.total_marks_obtained,
    maxScore: e.total_max_marks,
    percentage: Math.round(e.overall_percentage * 10) / 10,
    date: new Date(e.exam_date.length === 10 ? e.exam_date + 'T12:00:00' : e.exam_date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    }),
  }));

  return {
    averageScore,
    deltaTrend,
    trendDirection,
    testsCompleted: evaluated.length,
    highestScore,
    trendPoints,
  };
};

export const mapBackendResults = (
  dtos: BackendStudentExamSummaryResponse[]
): RecentResultItem[] => {
  return dtos.map((exam) => {
    // If exam has individual subject results, pick primary subject or default to Combined
    const hasSubjects = exam.results && exam.results.length > 0;
    const primarySubject =
      hasSubjects && exam.results[0].subject_name
        ? exam.results.length === 1
          ? exam.results[0].subject_name
          : `${exam.results[0].subject_name} & ${exam.results.length - 1} more`
        : '';

    const docResult = hasSubjects
      ? exam.results.find((r) => r.has_document || !!r.document_file_id)
      : undefined;

    const rawResults = exam.results || [];
    const subjectResults: SubjectResultItem[] =
      rawResults.length > 0
        ? rawResults.map((r) => ({
            resultId: r.id,
            subjectName: r.subject_name || primarySubject,
            marksObtained: Math.round(r.marks_obtained),
            maxMarks: Math.round(r.max_marks),
            percentage: Math.round(r.percentage * 10) / 10,
            grade: r.grade || null,
            hasDocument: r.has_document ?? false,
          }))
        : [
            {
              resultId: exam.exam_id,
              subjectName: primarySubject,
              marksObtained: Math.round(exam.total_marks_obtained),
              maxMarks: Math.round(exam.total_max_marks),
              percentage: Math.round(exam.overall_percentage * 10) / 10,
              grade: null,
              hasDocument: false,
            },
          ];

    return {
      id: exam.exam_id,
      testName: exam.exam_name,
      subject: primarySubject,
      subjectMarks: (exam.results || []).filter(result => result.subject_name).map(result => ({
        id: result.id, name: result.subject_name!, score: result.marks_obtained, possible: result.max_marks,
      })),
      score: exam.total_marks_obtained,
      maxScore: exam.total_max_marks,
      date: exam.exam_date,
      hasDocument: !!docResult,
      documentFilename: docResult?.document_filename || null,
      resultId: docResult?.id || (hasSubjects ? exam.results[0].id : undefined),
      publishedAt: docResult?.published_at || (hasSubjects ? exam.results[0].published_at : null),
      subjectResults,
    };
  });
};

export const extractResultDocuments = (
  dtos: BackendStudentExamSummaryResponse[]
): ResultDocumentItem[] => {
  if (!dtos || dtos.length === 0) return [];
  const documents: ResultDocumentItem[] = [];

  for (const exam of dtos) {
    if (exam.results && exam.results.length > 0) {
      for (const res of exam.results) {
        if (res.has_document || res.document_file_id) {
          documents.push({
            resultId: res.id,
            examId: exam.exam_id,
            examName: exam.exam_name,
            subjectName: res.subject_name || undefined,
            title: `${exam.exam_name} · ${res.subject_name || 'Result document'}`,
            filename: res.document_filename || `${exam.exam_name}_Scorecard.pdf`,
            publishedAt: res.published_at,
            examDate: exam.exam_date,
            score: Math.round(res.marks_obtained * 10) / 10,
            maxScore: Math.round(res.max_marks * 10) / 10,
            percentage: Math.round(res.percentage * 10) / 10,
          });
        }
      }
    }
  }

  // Sort latest published first
  return documents.sort((a, b) => {
    const timeA = new Date(a.publishedAt || a.examDate || '').getTime() || 0;
    const timeB = new Date(b.publishedAt || b.examDate || '').getTime() || 0;
    return timeB - timeA;
  });
};

export const mapBackendNotesToNotices = (
  notes: BackendNoteResponse[]
): NoticeItem[] => {
  return notes.map((note) => ({
    id: note.id,
    title: note.title,
    category: note.subject_name || 'Academic Material',
    date: new Date(note.created_at).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    }),
    isUrgent: false,
  }));
};

// --- SERVICE IMPLEMENTATION ---

export const studentService = {
  /**
   * Fetches student attendance summary from /api/v1/student/me/attendance/summary
   */
  async getAttendanceSummary(refresh = false): Promise<BackendStudentAttendanceSummary> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(200);
      return {
        student_id: 'usr-std-001',
        student_code: 'FND-2025-1042',
        total_working_days: 86,
        present_days: 81,
        absent_days: 4,
        late_days: 1,
        excused_days: 0,
        attendance_percentage: 94.2,
      };
    }
    const res = await apiClient.getStudentRead<BackendStudentAttendanceSummary>(
      '/student/me/attendance/summary', refresh
    );
    return res.data;
  },

  /**
   * Fetches student results from /api/v1/student/me/results
   */
  async getExamResults(refresh = false): Promise<BackendStudentExamSummaryResponse[]> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(200);
      return [
        {
          exam_id: 'exam-08',
          exam_name: 'Weekly Board Simulation #8',
          exam_date: '2026-09-28',
          total_marks_obtained: 285,
          total_max_marks: 300,
          overall_percentage: 95.0,
          results: [
            {
              id: 'res-01',
              exam_id: 'exam-08',
              exam_name: 'Weekly Board Simulation #8',
              student_id: 'usr-std-001',
              subject_id: 'sub-phy',
              subject_name: 'Physics',
              marks_obtained: 96,
              max_marks: 100,
              percentage: 96.0,
              grade: 'A+',
              published_at: '2026-09-29T10:00:00Z',
              has_document: false,
            },
            {
              id: 'res-02',
              exam_id: 'exam-08',
              exam_name: 'Weekly Board Simulation #8',
              student_id: 'usr-std-001',
              subject_id: 'sub-mat',
              subject_name: 'Mathematics',
              marks_obtained: 98,
              max_marks: 100,
              percentage: 98.0,
              grade: 'A+',
              published_at: '2026-09-29T10:00:00Z',
              has_document: false,
            },
            {
              id: 'res-03',
              exam_id: 'exam-08',
              exam_name: 'Weekly Board Simulation #8',
              student_id: 'usr-std-001',
              subject_id: 'sub-che',
              subject_name: 'Chemistry',
              marks_obtained: 91,
              max_marks: 100,
              percentage: 91.0,
              grade: 'A+',
              published_at: '2026-09-29T10:00:00Z',
              has_document: false,
            },
          ],
        },
      ];
    }
    const res = await apiClient.getStudentRead<BackendStudentExamSummaryResponse[]>(
      '/student/me/results', refresh
    );
    if (!Array.isArray(res.data)) throw new Error('Examination results are unavailable.');
    return res.data;
  },

  /**
   * Returns the direct API URL for a student result document.
   * Endpoint: GET /api/v1/student/me/results/{result_id}/document
   */
  getResultDocumentUrl(resultId: string): string {
    return buildApiUrl(`/student/me/results/${resultId}/document`);
  },

  /**
   * Downloads the result document for a given result_id using the authenticated API client.
   * Endpoint: GET /api/v1/student/me/results/{result_id}/document
   *
   * Returns an openable URL:
   *  - Web: a `blob:` object URL
   *  - Native: a `data:<mime>;base64,...` URI
   *
   * The caller is responsible for revoking blob URLs after use (web only).
   */
  async fetchResultDocumentAsUrl(resultId: string): Promise<string> {
    if (USE_MOCK_API) {
      await apiClient.simulateLatency(350);
      return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="100%" height="100%" fill="%23f8fafc"/><rect x="20" y="20" width="560" height="760" fill="white" stroke="%23cbd5e1" stroke-width="2" rx="8"/><text x="40" y="80" font-family="sans-serif" font-size="20" font-weight="bold" fill="%230f172a">FUNDAMICS ACADEMIC COPY</text><text x="40" y="110" font-family="sans-serif" font-size="13" fill="%2364748b">Verified Evaluated Answer Sheet</text><line x1="40" y1="130" x2="560" y2="130" stroke="%23e2e8f0" stroke-width="1.5"/><text x="40" y="175" font-family="sans-serif" font-size="15" fill="%231e293b">Evaluation Status: Official Faculty Verified</text><text x="40" y="205" font-family="sans-serif" font-size="13" fill="%23475569">Marks Recorded and Document Upload Verified.</text></svg>';
    }

    const blob = await apiClient.fetchBlob(`/student/me/results/${resultId}/document`);

    // Web: create an object URL directly from the blob
    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      return URL.createObjectURL(blob);
    }

    // Native (React Native): convert blob to base64 data URI via FileReader
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to convert document to viewable format'));
        }
      };
      reader.onerror = () => reject(new Error('Document read failed'));
      reader.readAsDataURL(blob);
    });
  },

  /**
   * Fetches published notes and study materials from /api/v1/student/me/notes
   */
  async getStudentNotes(refresh = false): Promise<BackendNoteResponse[]> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(200);
      return [
        {
          id: 'note-01',
          title: 'Electromagnetic Induction & Lenz Law — Lecture Notes',
          description: 'Complete derivations and solved ISC numericals.',
          class_id: 'cls-xii',
          batch_id: 'batch-p1',
          subject_id: 'sub-phy',
          subject_name: 'Physics',
          file_id: 'file-note-01',
          original_filename: 'EMI_Lenz_Law_Notes.pdf',
          file_size_bytes: 1843200,
          status: 'PUBLISHED',
          created_at: '2026-09-24T09:00:00Z',
        },
        {
          id: 'note-02',
          title: 'Definite Integrals & Properties — DPP #14',
          description: 'Practice sheet with board-pattern solutions.',
          class_id: 'cls-xii',
          batch_id: 'batch-p1',
          subject_id: 'sub-mat',
          subject_name: 'Mathematics',
          file_id: 'file-note-02',
          original_filename: 'Definite_Integrals_DPP14.pdf',
          file_size_bytes: 1245184,
          status: 'PUBLISHED',
          created_at: '2026-09-22T11:30:00Z',
        },
      ];
    }
    const res = await apiClient.getStudentRead<BackendNoteResponse[]>(
      '/student/me/notes', refresh
    );
    return res.data || [];
  },

  /**
   * Aggregates real backend data for the Student Dashboard.
   * Concurrently queries attendance, exam results, and notices.
   */
  async getDashboardData(refresh = false): Promise<StudentDashboardData> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(350);
      return MOCK_STUDENT_DASHBOARD;
    }

    const user = await storageService.getUserSession();
    const [summary, exams, notices] = await Promise.allSettled([
      this.getAttendanceSummary(refresh),
      this.getExamResults(refresh),
      notificationsService.getNotifications(undefined, refresh),
    ]);
    const unavailableSections = [
      [summary, 'Attendance'], [exams, 'Results'], [notices, 'Notices'],
    ] as const;
    const failed = unavailableSections.filter(([response]) => response.status === 'rejected').map(([, label]) => label);
    if (failed.length === unavailableSections.length) throw new Error('Unable to load your academic records.');
    const name = user?.name?.trim() || '';
    const hour = new Date().getHours();
    return {
      greeting: hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening',
      academicProfile: {
        studentName: name, admissionNumber: user?.admissionNo || '', classGrade: user?.classOrDept === 'Enrolled Scholar' ? '' : user?.classOrDept || '',
        board: '', branch: '',
      },
      unavailableSections: failed,
      attendance: summary.status === 'fulfilled' ? mapBackendAttendance(summary.value) : undefined,
      recentResults: exams.status === 'fulfilled' ? mapBackendResults(exams.value).sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)) : [],
      performanceMetrics: exams.status === 'fulfilled' ? computePerformanceMetrics(exams.value) : undefined,
      upcomingClasses: [],
      notices: notices.status === 'fulfilled' ? notices.value.data || [] : [],
    };
  },

  /**
   * Fetches day-wise attendance for a specified month.
   * Connects to /api/v1/student/me/attendance/logs for the requested calendar month.
   */
  async getDailyAttendance(_month: string, refresh = false): Promise<MonthlyAttendanceSummary> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(250);
      return DEV_FIXTURE_SEPTEMBER_ATTENDANCE;
    }

    const res = await apiClient.getStudentRead<BackendMonthlyAttendanceResponse>(
      `/student/me/attendance/logs?month=${_month}`, refresh
    );
    if (res.data && res.data.daily_records) {
      return {
        monthName: new Date(res.data.month + '-01T12:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
        monthKey: res.data.month,
        presentDays: res.data.present_days,
        absentDays: res.data.absent_days,
        scheduledDays: res.data.total_scheduled_days,
        percentage: res.data.attendance_percentage,
        records: res.data.daily_records.map((r) => {
          const dayNumber = parseInt(r.date.split('-')[2], 10);
          const dayOfWeek = new Date(r.date + 'T12:00:00').getDay();
          const status = r.status as MonthlyAttendanceSummary['records'][number]['status'];
          return {
            date: r.date,
            sessionCount: r.session_count ?? 1,
            dayNumber,
            dayOfWeek,
            status,
            remarks: r.remarks || undefined,
          };
        }),
      };
    }
    throw new Error('Attendance history is unavailable.');
  },

  /**
   * Securely streams and downloads an authenticated student result / scorecard document.
   * Connects to GET /api/v1/student/me/results/{result_id}/document
   */
  async downloadResultDocument(
    resultId: string,
    preferredFilename?: string
  ): Promise<{ success: boolean; filename?: string }> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(350);
      return { success: true, filename: preferredFilename || 'Scorecard.pdf' };
    }

    const token = apiClient.getToken() || (await storageService.getAuthToken());
    if (!token) {
      throw new Error('Authentication required. Please sign in again.');
    }

    const url = buildApiUrl(`/student/me/results/${resultId}/document`);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/pdf,application/octet-stream,image/*,*/*',
      },
    });

    if (response.status === 401) {
      throw new Error('Session expired. Please sign in again.');
    }
    if (response.status === 403) {
      throw new Error('This document is not yet published or access is restricted.');
    }
    if (response.status === 404) {
      throw new Error('The requested scorecard document was not found on the server.');
    }
    if (!response.ok) {
      throw new Error(`Download request failed (HTTP ${response.status}).`);
    }

    let filename = preferredFilename || 'Scorecard.pdf';
    const disposition = response.headers.get('content-disposition');
    if (disposition) {
      const match = disposition.match(/filename=["']?([^"';]+)["']?/i);
      if (match && match[1]) {
        filename = match[1].trim();
      }
    }

    const blob = await response.blob();
    if (!blob || blob.size === 0) {
      throw new Error('Received an empty document.');
    }

    if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined') {
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 60000);
      return { success: true, filename };
    }

    return { success: true, filename };
  },

  /**
   * Securely previews an authenticated student result / scorecard document in a new tab.
   * Connects to GET /api/v1/student/me/results/{result_id}/document
   */
  async viewResultDocument(resultId: string): Promise<{ success: boolean }> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(350);
      return { success: true };
    }

    const token = apiClient.getToken() || (await storageService.getAuthToken());
    if (!token) {
      throw new Error('Authentication required. Please sign in again.');
    }

    const url = buildApiUrl(`/student/me/results/${resultId}/document`);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/pdf,image/*,*/*',
      },
    });

    if (response.status === 401) {
      throw new Error('Session expired. Please sign in again.');
    }
    if (response.status === 403) {
      throw new Error('This document is not yet published or access is restricted.');
    }
    if (response.status === 404) {
      throw new Error('The requested scorecard document was not found on the server.');
    }
    if (!response.ok) {
      throw new Error(`Document request failed (HTTP ${response.status}).`);
    }

    const blob = await response.blob();
    if (!blob || blob.size === 0) {
      throw new Error('Received an empty document.');
    }

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const blobUrl = window.URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 120000);
      return { success: true };
    }

    return { success: true };
  },

  /**
   * Securely streams and downloads an authorized student note / study material file.
   * Connects to GET /api/v1/student/me/notes/{note_id}/download
   */
  async downloadNoteFile(
    noteId: string,
    preferredFilename?: string
  ): Promise<{ success: boolean; filename?: string }> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(350);
      return { success: true, filename: preferredFilename || 'StudyMaterial.pdf' };
    }

    const token = apiClient.getToken() || (await storageService.getAuthToken());
    if (!token) {
      throw new Error('Authentication required. Please sign in again.');
    }

    const url = buildApiUrl(`/student/me/notes/${noteId}/download`);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/pdf,application/octet-stream,image/*,*/*',
      },
    });

    if (response.status === 401) {
      throw new Error('Session expired. Please sign in again.');
    }
    if (response.status === 403) {
      throw new Error('This study material is restricted or not authorized for your batch.');
    }
    if (response.status === 404) {
      throw new Error('The requested study material file was not found on the server.');
    }
    if (!response.ok) {
      throw new Error(`Download request failed (HTTP ${response.status}).`);
    }

    let filename = preferredFilename || 'StudyMaterial.pdf';
    const disposition = response.headers.get('content-disposition');
    if (disposition) {
      const match = disposition.match(/filename=["']?([^"';]+)["']?/i);
      if (match && match[1]) {
        filename = match[1].trim();
      }
    }

    const blob = await response.blob();
    if (!blob || blob.size === 0) {
      throw new Error('Received an empty file.');
    }

    if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined') {
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 60000);
      return { success: true, filename };
    }

    return { success: true, filename };
  },

  /**
   * Securely previews an authorized student note / study material file in a new tab.
   * Connects to GET /api/v1/student/me/notes/{note_id}/download
   */
  async viewNoteFile(noteId: string): Promise<{ success: boolean }> {
    if (apiClient.isMockSession()) {
      await apiClient.simulateLatency(350);
      return { success: true };
    }

    const token = apiClient.getToken() || (await storageService.getAuthToken());
    if (!token) {
      throw new Error('Authentication required. Please sign in again.');
    }

    const url = buildApiUrl(`/student/me/notes/${noteId}/download`);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/pdf,image/*,*/*',
      },
    });

    if (response.status === 401) {
      throw new Error('Session expired. Please sign in again.');
    }
    if (response.status === 403) {
      throw new Error('This study material is restricted or not authorized for your batch.');
    }
    if (response.status === 404) {
      throw new Error('The requested study material file was not found on the server.');
    }
    if (!response.ok) {
      throw new Error(`File request failed (HTTP ${response.status}).`);
    }

    const blob = await response.blob();
    if (!blob || blob.size === 0) {
      throw new Error('Received an empty file.');
    }

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const blobUrl = window.URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 120000);
      return { success: true };
    }

    return { success: true };
  },
};
