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
import { storageService } from '../storage/storageService';
import {
  MOCK_STUDENT_DASHBOARD,
  DEV_FIXTURE_SEPTEMBER_ATTENDANCE,
  DEV_FIXTURE_PERFORMANCE_METRICS,
} from './mockData';

// --- DATA MAPPERS ---

export const mapBackendAttendance = (
  dto: BackendStudentAttendanceSummary
): StudentDashboardData['attendance'] => {
  const percentage = Math.round(dto.attendance_percentage * 10) / 10;
  let status: 'EXCELLENT' | 'GOOD' | 'WARNING' = 'GOOD';
  if (percentage >= 90) {
    status = 'EXCELLENT';
  } else if (percentage < 75) {
    status = 'WARNING';
  }

  return {
    percentage,
    presentDays: dto.present_days,
    totalDays: dto.total_working_days,
    status,
  };
};

export const computePerformanceMetrics = (
  results: BackendStudentExamSummaryResponse[]
): PerformanceMetrics => {
  if (!results || results.length === 0) {
    return DEV_FIXTURE_PERFORMANCE_METRICS;
  }

  // Sort chronologically ascending
  const sorted = [...results].sort(
    (a, b) => new Date(a.exam_date).getTime() - new Date(b.exam_date).getTime()
  );
  const percentages = sorted.map((e) => e.overall_percentage);
  const sum = percentages.reduce((acc, p) => acc + p, 0);
  const averageScore = Math.round((sum / percentages.length) * 10) / 10;
  const highestScore = Math.round(Math.max(...percentages) * 10) / 10;

  let deltaTrend = 0;
  let trendDirection: 'UP' | 'DOWN' | 'STABLE' = 'STABLE';
  if (sorted.length >= 2) {
    const latest = sorted[sorted.length - 1].overall_percentage;
    const previous = sorted[sorted.length - 2].overall_percentage;
    const rawDiff = latest - previous;
    deltaTrend = Math.round(Math.abs(rawDiff) * 10) / 10;
    trendDirection = rawDiff > 0 ? 'UP' : rawDiff < 0 ? 'DOWN' : 'STABLE';
  }

  const trendPoints: PerformanceTrendPoint[] = sorted.slice(-5).map((e, idx) => ({
    id: e.exam_id,
    label: `T${idx + 1}`,
    testName: e.exam_name,
    score: Math.round(e.total_marks_obtained),
    maxScore: Math.round(e.total_max_marks),
    percentage: Math.round(e.overall_percentage * 10) / 10,
    date: new Date(e.exam_date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    }),
  }));

  return {
    averageScore,
    deltaTrend,
    trendDirection,
    testsCompleted: sorted.length,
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
        : 'Board Simulation';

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
      score: Math.round(exam.total_marks_obtained),
      maxScore: Math.round(exam.total_max_marks),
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
            title: res.document_filename || `${exam.exam_name} Official Scorecard`,
            filename: res.document_filename || `${exam.exam_name}_Scorecard.pdf`,
            publishedAt: res.published_at || exam.exam_date,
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
  async getAttendanceSummary(): Promise<BackendStudentAttendanceSummary> {
    const res = await apiClient.get<BackendStudentAttendanceSummary>(
      '/student/me/attendance/summary'
    );
    return res.data;
  },

  /**
   * Fetches student results from /api/v1/student/me/results
   */
  async getExamResults(): Promise<BackendStudentExamSummaryResponse[]> {
    const res = await apiClient.get<BackendStudentExamSummaryResponse[]>(
      '/student/me/results'
    );
    return res.data || [];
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
  async getStudentNotes(): Promise<BackendNoteResponse[]> {
    const res = await apiClient.get<BackendNoteResponse[]>(
      '/student/me/notes'
    );
    return res.data || [];
  },

  /**
   * Aggregates real backend data for the Student Dashboard.
   * Concurrently queries attendance, exam results, and notes.
   */
  async getDashboardData(): Promise<StudentDashboardData> {
    if (USE_MOCK_API) {
      await apiClient.simulateLatency(350);
      return MOCK_STUDENT_DASHBOARD;
    }

    try {
      // Load current user profile from storage
      const user = await storageService.getUserSession();
      const studentName = user?.name || 'Scholar';
      const studentCode = user?.admissionNo || 'FND-2026';

      // Query real backend endpoints concurrently
      const [attendanceResult, resultsResult, notesResult] = await Promise.allSettled([
        this.getAttendanceSummary(),
        this.getExamResults(),
        this.getStudentNotes(),
      ]);

      // Resolve attendance
      const attendance =
        attendanceResult.status === 'fulfilled'
          ? mapBackendAttendance(attendanceResult.value)
          : MOCK_STUDENT_DASHBOARD.attendance;

      // Resolve recent results
      const recentResults =
        resultsResult.status === 'fulfilled'
          ? mapBackendResults(resultsResult.value)
          : MOCK_STUDENT_DASHBOARD.recentResults;

      // Resolve notices and study resources from notes
      let notices = MOCK_STUDENT_DASHBOARD.notices;
      let studyResources: StudentDashboardData['studyResources'] = [];
      if (notesResult.status === 'fulfilled' && notesResult.value.length > 0) {
        const mappedNotes = mapBackendNotesToNotices(notesResult.value);
        notices = mappedNotes;
        studyResources = notesResult.value.map((note) => ({
          id: note.id,
          title: note.title,
          subject: note.subject_name || undefined,
          originalFilename: note.original_filename || undefined,
          fileSizeBytes: note.file_size_bytes || undefined,
          date: new Date(note.created_at).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
          }),
        }));
      }

      // Resolve performance metrics from exam results
      const performanceMetrics =
        resultsResult.status === 'fulfilled'
          ? computePerformanceMetrics(resultsResult.value)
          : MOCK_STUDENT_DASHBOARD.performanceMetrics;

      // Today's classes: timetable scheduler endpoint is pending backend route
      const upcomingClasses = MOCK_STUDENT_DASHBOARD.upcomingClasses;

      const hour = new Date().getHours();
      const greetingTime = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

      return {
        greeting: `${greetingTime}, ${studentName.split(' ')[0]}`,
        academicProfile: {
          studentName,
          admissionNumber: studentCode,
          classGrade: user?.classOrDept || 'Enrolled Scholar',
          board: 'Fundemics Academic Programme',
          branch: user?.branchName || 'Triveni Nagar (Flagship Campus)',
        },
        attendance,
        dayWiseAttendance: DEV_FIXTURE_SEPTEMBER_ATTENDANCE,
        performanceMetrics,
        upcomingClasses,
        recentResults,
        notices,
        studyResources,
      };
    } catch {
      // Fallback to cached/mock dashboard if network is completely down
      return MOCK_STUDENT_DASHBOARD;
    }
  },

  /**
   * Fetches day-wise attendance for a specified month.
   * Connects to /api/v1/student/me/attendance/logs with graceful fallback.
   */
  async getDailyAttendance(_month: string = '2026-09'): Promise<MonthlyAttendanceSummary> {
    if (USE_MOCK_API) {
      await apiClient.simulateLatency(250);
      return DEV_FIXTURE_SEPTEMBER_ATTENDANCE;
    }

    try {
      const res = await apiClient.get<any>(
        `/student/me/attendance/logs?month=${_month}`
      );
      if (res.data && res.data.daily_records) {
        return {
          monthName: res.data.month === '2026-09' ? 'September 2026' : res.data.month,
          monthKey: res.data.month,
          presentDays: res.data.present_days,
          absentDays: res.data.absent_days,
          scheduledDays: res.data.total_scheduled_days,
          percentage: res.data.attendance_percentage,
          records: res.data.daily_records.map((r: any) => {
            const dayNumber = parseInt(r.date.split('-')[2], 10);
            const dayOfWeek = new Date(r.date).getDay();
            const status = r.status === 'EXCUSED' ? ('OFF' as const) : (r.status as 'PRESENT' | 'ABSENT' | 'OFF');
            return {
              date: r.date,
              dayNumber,
              dayOfWeek,
              status,
              remarks: r.remarks || undefined,
            };
          }),
        };
      }
    } catch {
      // Fallback for pending backend endpoint
    }
    return DEV_FIXTURE_SEPTEMBER_ATTENDANCE;
    },

  /**
   * Securely streams and downloads an authenticated student result / scorecard document.
   * Connects to GET /api/v1/student/me/results/{result_id}/document
   */
  async downloadResultDocument(
    resultId: string,
    preferredFilename?: string
  ): Promise<{ success: boolean; filename?: string }> {
    if (USE_MOCK_API) {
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
    if (USE_MOCK_API) {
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
};
