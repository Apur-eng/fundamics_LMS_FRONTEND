import { MonthlyBarData } from '../components/charts/MonthlyAttendanceBarChart';

export interface UpcomingClassItem {
  id: string;
  subject: string;
  topic: string;
  teacherName: string;
  time: string;
  room: string;
  status: 'UPCOMING' | 'LIVE' | 'COMPLETED';
}

export interface SubjectResultItem {
  /** The individual result_id — used to construct the document download URL */
  resultId: string;
  subjectName: string;
  marksObtained: number;
  maxMarks: number;
  percentage: number;
  grade: string | null;
  /** Whether the admin has uploaded a scanned copy / scorecard for this result */
  hasDocument: boolean;
}

export interface RecentResultItem {
  id: string;
  testName: string;
  subject: string;
  score: number;
  maxScore: number;
  date: string;
  subjectMarks?: { id: string; name: string; score: number; possible: number }[];
  hasDocument?: boolean;
  documentFilename?: string | null;
  resultId?: string;
  publishedAt?: string | null;
  /** Detailed per-subject breakdown including document availability */
  subjectResults?: SubjectResultItem[];
}

export interface ResultDocumentItem {
  resultId: string;
  examId: string;
  examName: string;
  subjectName?: string;
  title: string;
  filename: string;
  publishedAt?: string | null;
  examDate?: string;
  score?: number;
  maxScore?: number;
  percentage?: number;
}

export interface DayAttendanceRecord {
  sessionCount?: number;
  date: string; // YYYY-MM-DD
  dayNumber: number; // 1-31
  dayOfWeek: number; // 0 (Sun) to 6 (Sat)
  status: 'PRESENT' | 'ABSENT' | 'OFF' | 'HOLIDAY' | 'LATE' | 'EXCUSED';
  remarks?: string;
}

export interface MonthlyAttendanceSummary {
  monthName: string; // e.g. "September 2026"
  monthKey: string; // "2026-09"
  presentDays: number;
  absentDays: number;
  scheduledDays: number;
  percentage: number;
  records: DayAttendanceRecord[];
}

export interface PerformanceTrendPoint {
  id: string;
  label: string; // e.g. "T1", "T2"
  testName: string;
  score: number;
  maxScore: number;
  percentage: number;
  date: string;
}

export interface PerformanceMetrics {
  averageScore: number;
  deltaTrend: number; // e.g. +4.6
  trendDirection: 'UP' | 'DOWN' | 'STABLE';
  testsCompleted: number;
  highestScore: number;
  trendPoints: PerformanceTrendPoint[];
}

export interface NoticeItem {
  id: string;
  title: string;
  category: string;
  content?: string;
  date: string;
  isUrgent?: boolean;
}

export interface StudyResourceItem {
  id: string;
  title: string;
  subject?: string;
  originalFilename?: string;
  fileSizeBytes?: number;
  date?: string;
}

export interface StudentDashboardData {
  greeting: string;
  academicProfile: {
    studentName: string;
    admissionNumber: string;
    classGrade: string;
    board: string;
    branch: string;
    academicSession?: string;
  };
  unavailableSections?: string[];
  attendance?: {
    percentage: number;
    presentDays: number;
    absentDays?: number;
    lateDays?: number;
    excusedDays?: number;
    totalDays: number;
    status: 'EXCELLENT' | 'GOOD' | 'WARNING';
  };
  dayWiseAttendance?: MonthlyAttendanceSummary;
  monthlyAttendanceHistory?: MonthlyBarData[];
  performanceMetrics?: PerformanceMetrics;
  upcomingClasses: UpcomingClassItem[];
  recentResults: RecentResultItem[];
  notices: NoticeItem[];
  studyResources?: StudyResourceItem[];
}

export interface TeacherScheduleItem {
  id: string;
  batchName: string;
  subject: string;
  time: string;
  room: string;
  attendanceMarked: boolean;
}

export interface TeacherTaskItem {
  id: string;
  title: string;
  deadline: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface LowAttendanceStudentItem {
  id: string;
  name: string;
  studentCode: string;
  percentage: number;
  presentDays: number;
  totalDays: number;
  batchName?: string;
}

export interface StudentAtRiskItem {
  id: string;
  name: string;
  studentCode: string;
  averageScore: number;
  lastScore: number;
  status: 'DECLINING' | 'BELOW_60';
  batchName?: string;
}

export interface TeacherBatchAnalytics {
  batchId: string;
  batchName: string;
  className: string;
  totalStudents: number;
  attendance: {
    overallPercentage: number;
    presentToday: number;
    absentToday: number;
    dailyTrends: { day: string; percentage: number; present: number; absent: number }[];
    monthlyTrends: MonthlyBarData[];
    lowAttendanceStudents: LowAttendanceStudentItem[];
  };
  examination: {
    averageMarks: number;
    highestMarks: number;
    lowestMarks: number;
    latestExamName: string;
    distribution: { label: string; count: number; percentage: number; color: string }[];
    studentsAtRisk: StudentAtRiskItem[];
    progression: { examId: string; examName: string; date: string; averageScore: number; highestScore: number }[];
  };
}

export interface TeacherDashboardData {
  greeting: string;
  facultyProfile: {
    name: string;
    department: string;
    designation: string;
    branch: string;
  };
  metrics: {
    totalBatches: number;
    totalStudents: number;
    pendingAssessments: number;
    classesToday: number;
  };
  todaySchedule: TeacherScheduleItem[];
  urgentTasks: TeacherTaskItem[];
  analytics?: TeacherBatchAnalytics[];
}

export interface BranchOverviewItem {
  branchName: string;
  studentCount: number;
  facultyCount: number;
  attendanceRate: number;
}

export interface SystemActivityItem {
  id: string;
  activity: string;
  timestamp: string;
  actor: string;
}

export interface AdminAttendanceAnalytics {
  totalStudents: number;
  overallPercentage: number;
  presentToday: number;
  absentToday: number;
  batchComparison: { batchName: string; className: string; percentage: number; totalStudents: number }[];
  monthlyTrends: MonthlyBarData[];
  lowAttendanceStudents: LowAttendanceStudentItem[];
}

export interface AdminAcademicAnalytics {
  overallAverage: number;
  highestMarks: number;
  lowestMarks: number;
  batchComparison: { batchName: string; className: string; averageMarks: number; highestMarks: number }[];
  distribution: { label: string; count: number; percentage: number; color: string }[];
  studentsAtRisk: StudentAtRiskItem[];
  examComparisons: { examId: string; examName: string; date: string; averageScore: number; highestScore: number; lowestScore: number }[];
}

export interface AdminDashboardData {
  metrics: {
    activeStudents: number;
    activeFaculty: number;
    overallAttendanceToday: number;
    feeCollectionProgress: number;
  };
  branchOverviews: BranchOverviewItem[];
  recentSystemActivity: SystemActivityItem[];
  analytics?: {
    attendance: AdminAttendanceAnalytics;
    examination: AdminAcademicAnalytics;
  };
}
