/**
 * MOCK DATA REPOSITORY
 * =========================================================================
 * NOTE: These mock fixtures are strictly for development phase testing.
 * They replicate the exact payload contracts expected from the FastAPI backend.
 * All mock data is clearly isolated and marked for replacement in future phases.
 * =========================================================================
 */

import { User } from '../../types/auth';
import {
  StudentDashboardData,
  TeacherDashboardData,
  AdminDashboardData,
  MonthlyAttendanceSummary,
  PerformanceMetrics,
  TeacherBatchAnalytics,
  AdminAttendanceAnalytics,
  AdminAcademicAnalytics,
} from '../../types/dashboard';
import { MonthlyBarData } from '../../components/charts/MonthlyAttendanceBarChart';

// --- DEVELOPMENT FIXTURE: MONTHLY ATTENDANCE HISTORY (6 MONTHS) ---
export const DEV_FIXTURE_MONTHLY_ATTENDANCE_HISTORY: MonthlyBarData[] = [
  { monthKey: '2026-05', monthName: 'May', presentDays: 21, absentDays: 2, totalDays: 23, percentage: 91.3 },
  { monthKey: '2026-06', monthName: 'Jun', presentDays: 23, absentDays: 1, totalDays: 24, percentage: 95.8 },
  { monthKey: '2026-07', monthName: 'Jul', presentDays: 22, absentDays: 3, totalDays: 25, percentage: 88.0 },
  { monthKey: '2026-08', monthName: 'Aug', presentDays: 23, absentDays: 2, totalDays: 25, percentage: 92.0 },
  { monthKey: '2026-09', monthName: 'Sep', presentDays: 24, absentDays: 2, totalDays: 26, percentage: 92.3 },
  { monthKey: '2026-10', monthName: 'Oct', presentDays: 23, absentDays: 1, totalDays: 24, percentage: 95.8 },
];

// --- DEVELOPMENT FIXTURE: SEPTEMBER 2026 DAY-WISE ATTENDANCE ---
export const DEV_FIXTURE_SEPTEMBER_ATTENDANCE: MonthlyAttendanceSummary = {
  monthName: 'September 2026',
  monthKey: '2026-09',
  presentDays: 24,
  absentDays: 2,
  scheduledDays: 26,
  percentage: 92.3,
  records: Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    // 1 Sep 2026 was Tuesday (dayOfWeek = 2)
    const dayOfWeek = (2 + i) % 7; // 0=Sun, 1=Mon, ..., 6=Sat
    const date = `2026-09-${day < 10 ? '0' + day : day}`;

    if (dayOfWeek === 0) {
      return { date, dayNumber: day, dayOfWeek, status: 'OFF' as const, remarks: 'Sunday - Institute Closed' };
    }
    // Absent on day 16 and 25
    if (day === 16) {
      return { date, dayNumber: day, dayOfWeek, status: 'ABSENT' as const, remarks: 'Medical Leave' };
    }
    if (day === 25) {
      return { date, dayNumber: day, dayOfWeek, status: 'ABSENT' as const, remarks: 'Family Emergency' };
    }
    return { date, dayNumber: day, dayOfWeek, status: 'PRESENT' as const };
  }),
};

// --- DEVELOPMENT FIXTURE: TEST PERFORMANCE METRICS & TRENDS ---
export const DEV_FIXTURE_PERFORMANCE_METRICS: PerformanceMetrics = {
  averageScore: 91.8,
  deltaTrend: 4.6,
  trendDirection: 'UP',
  testsCompleted: 4,
  highestScore: 98,
  trendPoints: [
    { id: 'res-04', label: 'T1', testName: 'Weekly Test #6', score: 87, maxScore: 100, percentage: 87, date: '15 Sep' },
    { id: 'res-03', label: 'T2', testName: 'Organic Reactions', score: 91, maxScore: 100, percentage: 91, date: '20 Sep' },
    { id: 'res-02', label: 'T3', testName: 'Calculus Precision', score: 98, maxScore: 100, percentage: 98, date: '24 Sep' },
    { id: 'res-01', label: 'T4', testName: 'Board Simulation #8', score: 96, maxScore: 100, percentage: 96, date: '28 Sep' },
  ],
};

// --- MOCK USERS ---
export const MOCK_STUDENT_USER: User = {
  id: 'usr-std-001',
  name: 'Aryan Srivastava',
  email: 'aryan.srivastava@student.fundamics.in',
  phone: '9876543210',
  role: 'STUDENT',
  branchId: 'br-triveni',
  branchName: 'Triveni Nagar (Flagship Campus)',
  classOrDept: 'Class XII (ISC Science)',
  admissionNo: 'FND-2025-1042',
};

export const MOCK_TEACHER_USER: User = {
  id: 'usr-tch-001',
  name: 'Manish K. Verma',
  email: 'manish.verma@fundamics.in',
  phone: '7800001288',
  role: 'TEACHER',
  branchId: 'br-triveni',
  branchName: 'Triveni Nagar & Aliganj',
  classOrDept: 'Department of Physics & Mathematics',
};

export const MOCK_ADMIN_USER: User = {
  id: 'usr-adm-001',
  name: 'Mayank Aggarwal',
  email: 'admin@fundamics.in',
  phone: '7617018888',
  role: 'ADMIN',
  branchId: 'br-all',
  branchName: 'Central Academic Administration',
  classOrDept: 'Executive Leadership',
};

// --- MOCK STUDENT DASHBOARD PAYLOAD ---
export const MOCK_STUDENT_DASHBOARD: StudentDashboardData = {
  greeting: 'Good afternoon, Aryan',
  academicProfile: {
    studentName: 'Aryan Srivastava',
    admissionNumber: 'FND-2025-1042',
    classGrade: 'Class XII — Science (PCM)',
    board: 'ISC Board',
    branch: 'Triveni Nagar Campus',
  },
  attendance: {
    percentage: 94.2,
    presentDays: 81,
    totalDays: 86,
    status: 'EXCELLENT',
  },
  dayWiseAttendance: DEV_FIXTURE_SEPTEMBER_ATTENDANCE,
  monthlyAttendanceHistory: DEV_FIXTURE_MONTHLY_ATTENDANCE_HISTORY,
  performanceMetrics: DEV_FIXTURE_PERFORMANCE_METRICS,
  upcomingClasses: [
    {
      id: 'cls-01',
      subject: 'Physics',
      topic: 'Electromagnetic Induction & Alternating Current',
      teacherName: 'Manish K. Verma (IIT Dhanbad)',
      time: '10:30 AM – 12:00 PM',
      room: 'Hall A (Smart Room)',
      status: 'LIVE',
    },
    {
      id: 'cls-02',
      subject: 'Mathematics',
      topic: 'Definite Integrals & Calculus Precision',
      teacherName: 'Mayank Aggarwal',
      time: '12:00 PM – 01:30 PM',
      room: 'Room 102',
      status: 'UPCOMING',
    },
    {
      id: 'cls-03',
      subject: 'Chemistry',
      topic: 'Organic Reaction Mechanisms & Kinetics',
      teacherName: 'Dr. S. K. Gupta',
      time: '02:00 PM – 03:30 PM',
      room: 'Chemistry Lab 2',
      status: 'UPCOMING',
    },
  ],
  recentResults: [
    {
      id: 'res-01',
      testName: 'Weekly Board Simulation #8',
      subject: 'Physics',
      score: 96,
      maxScore: 100,
      date: '2026-09-28',
      subjectResults: [
        {
          resultId: 'sub-res-01',
          subjectName: 'Physics (Theory & Practical)',
          marksObtained: 96,
          maxMarks: 100,
          percentage: 96,
          grade: 'A1',
          hasDocument: true,
        },
      ],
    },
    {
      id: 'res-02',
      testName: 'Calculus Precision Check',
      subject: 'Mathematics',
      score: 98,
      maxScore: 100,
      date: '2026-09-24',
      subjectResults: [
        {
          resultId: 'sub-res-02',
          subjectName: 'Mathematics',
          marksObtained: 98,
          maxMarks: 100,
          percentage: 98,
          grade: 'A1',
          hasDocument: true,
        },
      ],
    },
    {
      id: 'res-03',
      testName: 'Organic Reactions Unit Test',
      subject: 'Chemistry',
      score: 91,
      maxScore: 100,
      date: '2026-09-20',
      subjectResults: [
        {
          resultId: 'sub-res-03',
          subjectName: 'Organic Chemistry',
          marksObtained: 91,
          maxMarks: 100,
          percentage: 91,
          grade: 'A2',
          hasDocument: false,
        },
      ],
    },
    {
      id: 'res-04',
      testName: 'Weekly Test #6',
      subject: 'Physics',
      score: 87,
      maxScore: 100,
      date: '2026-09-15',
      subjectResults: [
        {
          resultId: 'sub-res-04',
          subjectName: 'Mechanics & Wave Optics',
          marksObtained: 87,
          maxMarks: 100,
          percentage: 87,
          grade: 'B1',
          hasDocument: false,
        },
      ],
    },
  ],
  notices: [
    {
      id: 'not-01',
      title: 'Pre-Board Mock Series datesheet released for ISC Class XII',
      category: 'Exams',
      date: '26 Sep 2026',
      isUrgent: false,
    },
    {
      id: 'not-02',
      title: 'Sunday doubt clearance session announced for Physics',
      category: 'Academic Batch',
      date: '28 Sep 2026',
      isUrgent: true,
    },
  ],
};

// --- MOCK TEACHER ANALYTICS FIXTURE ---
export const DEV_FIXTURE_TEACHER_ANALYTICS: TeacherBatchAnalytics[] = [
  {
    batchId: 'batch-p1-xii',
    batchName: 'Batch P1 (Class XII ISC Science)',
    className: 'Class XII — Science',
    totalStudents: 42,
    attendance: {
      overallPercentage: 89.4,
      presentToday: 38,
      absentToday: 4,
      dailyTrends: [
        { day: 'Mon', percentage: 92.8, present: 39, absent: 3 },
        { day: 'Tue', percentage: 90.5, present: 38, absent: 4 },
        { day: 'Wed', percentage: 95.2, present: 40, absent: 2 },
        { day: 'Thu', percentage: 88.1, present: 37, absent: 5 },
        { day: 'Fri', percentage: 90.5, present: 38, absent: 4 },
        { day: 'Sat', percentage: 85.7, present: 36, absent: 6 },
      ],
      monthlyTrends: [
        { monthKey: '2026-06', monthName: 'Jun', presentDays: 22, absentDays: 2, totalDays: 24, percentage: 91.7 },
        { monthKey: '2026-07', monthName: 'Jul', presentDays: 23, absentDays: 3, totalDays: 26, percentage: 88.5 },
        { monthKey: '2026-08', monthName: 'Aug', presentDays: 22, absentDays: 3, totalDays: 25, percentage: 88.0 },
        { monthKey: '2026-09', monthName: 'Sep', presentDays: 24, absentDays: 2, totalDays: 26, percentage: 92.3 },
        { monthKey: '2026-10', monthName: 'Oct', presentDays: 21, absentDays: 3, totalDays: 24, percentage: 87.5 },
      ],
      lowAttendanceStudents: [
        { id: 'std-low-01', name: 'Kabir Rastogi', studentCode: 'FND-2025-1088', percentage: 68.2, presentDays: 58, totalDays: 85 },
        { id: 'std-low-02', name: 'Prerna Mishra', studentCode: 'FND-2025-1104', percentage: 71.8, presentDays: 61, totalDays: 85 },
      ],
    },
    examination: {
      averageMarks: 81.2,
      highestMarks: 98,
      lowestMarks: 48,
      latestExamName: 'Weekly Board Simulation #8',
      distribution: [
        { label: 'Distinction (≥90%)', count: 14, percentage: 33.3, color: '#13866B' },
        { label: 'First Class (75-89%)', count: 18, percentage: 42.9, color: '#527DA8' },
        { label: 'Second Class (60-74%)', count: 7, percentage: 16.7, color: '#C58A32' },
        { label: 'Needs Attention (<60%)', count: 3, percentage: 7.1, color: '#C43D4B' },
      ],
      studentsAtRisk: [
        { id: 'std-risk-01', name: 'Rohan Tripathi', studentCode: 'FND-2025-1092', averageScore: 52.4, lastScore: 48, status: 'BELOW_60' },
        { id: 'std-risk-02', name: 'Ananya Saxena', studentCode: 'FND-2025-1110', averageScore: 61.0, lastScore: 54, status: 'DECLINING' },
      ],
      progression: [
        { examId: 'ex-01', examName: 'Unit Check #5', date: '05 Sep', averageScore: 76.5, highestScore: 94 },
        { examId: 'ex-02', examName: 'Weekly Test #6', date: '12 Sep', averageScore: 78.0, highestScore: 96 },
        { examId: 'ex-03', examName: 'Organic Reactions', date: '19 Sep', averageScore: 82.5, highestScore: 98 },
        { examId: 'ex-04', examName: 'Board Simulation #8', date: '26 Sep', averageScore: 81.2, highestScore: 98 },
      ],
    },
  },
  {
    batchId: 'batch-m2-xi',
    batchName: 'Batch M2 (Class XI ISC PCM)',
    className: 'Class XI — Science',
    totalStudents: 38,
    attendance: {
      overallPercentage: 92.1,
      presentToday: 35,
      absentToday: 3,
      dailyTrends: [
        { day: 'Mon', percentage: 94.7, present: 36, absent: 2 },
        { day: 'Tue', percentage: 92.1, present: 35, absent: 3 },
        { day: 'Wed', percentage: 89.5, present: 34, absent: 4 },
        { day: 'Thu', percentage: 94.7, present: 36, absent: 2 },
        { day: 'Fri', percentage: 92.1, present: 35, absent: 3 },
        { day: 'Sat', percentage: 89.5, present: 34, absent: 4 },
      ],
      monthlyTrends: [
        { monthKey: '2026-06', monthName: 'Jun', presentDays: 23, absentDays: 1, totalDays: 24, percentage: 95.8 },
        { monthKey: '2026-07', monthName: 'Jul', presentDays: 24, absentDays: 2, totalDays: 26, percentage: 92.3 },
        { monthKey: '2026-08', monthName: 'Aug', presentDays: 23, absentDays: 2, totalDays: 25, percentage: 92.0 },
        { monthKey: '2026-09', monthName: 'Sep', presentDays: 24, absentDays: 2, totalDays: 26, percentage: 92.3 },
      ],
      lowAttendanceStudents: [
        { id: 'std-low-03', name: 'Devendra Pandey', studentCode: 'FND-2025-1150', percentage: 69.4, presentDays: 59, totalDays: 85 },
      ],
    },
    examination: {
      averageMarks: 76.8,
      highestMarks: 95,
      lowestMarks: 44,
      latestExamName: 'Kinematics & Vectors Check',
      distribution: [
        { label: 'Distinction (≥90%)', count: 9, percentage: 23.7, color: '#13866B' },
        { label: 'First Class (75-89%)', count: 17, percentage: 44.7, color: '#527DA8' },
        { label: 'Second Class (60-74%)', count: 8, percentage: 21.1, color: '#C58A32' },
        { label: 'Needs Attention (<60%)', count: 4, percentage: 10.5, color: '#C43D4B' },
      ],
      studentsAtRisk: [
        { id: 'std-risk-03', name: 'Shreya Shukla', studentCode: 'FND-2025-1155', averageScore: 54.0, lastScore: 49, status: 'BELOW_60' },
      ],
      progression: [
        { examId: 'ex-11', examName: 'Foundation Test #1', date: '10 Aug', averageScore: 72.0, highestScore: 90 },
        { examId: 'ex-12', examName: 'Calculus Intro', date: '25 Aug', averageScore: 74.5, highestScore: 92 },
        { examId: 'ex-13', examName: 'Newton Laws', date: '10 Sep', averageScore: 76.0, highestScore: 94 },
        { examId: 'ex-14', examName: 'Kinematics Check', date: '24 Sep', averageScore: 76.8, highestScore: 95 },
      ],
    },
  },
];

// --- MOCK TEACHER DASHBOARD PAYLOAD ---
export const MOCK_TEACHER_DASHBOARD: TeacherDashboardData = {
  greeting: 'Welcome back, Sir',
  facultyProfile: {
    name: 'Manish K. Verma',
    department: 'Department of Physics & Mathematics',
    designation: 'Senior Faculty & Co-Founder',
    branch: 'Triveni Nagar & Aliganj',
  },
  metrics: {
    totalBatches: 5,
    totalStudents: 148,
    pendingAssessments: 12,
    classesToday: 3,
  },
  todaySchedule: [
    {
      id: 'sch-01',
      batchName: 'Batch P1 (Class XII ISC Science)',
      subject: 'Physics (EMI & AC)',
      time: '04:30 PM – 06:00 PM',
      room: 'Hall A',
      attendanceMarked: false,
    },
    {
      id: 'sch-02',
      batchName: 'Batch M2 (Class XI ISC PCM)',
      subject: 'Physics (Rotational Dynamics)',
      time: '06:15 PM – 07:45 PM',
      room: 'Hall B',
      attendanceMarked: false,
    },
    {
      id: 'sch-03',
      batchName: 'Special CMS Advanced Guidance',
      subject: 'Problems in General Physics',
      time: '08:00 PM – 09:00 PM',
      room: 'Seminar Room',
      attendanceMarked: true,
    },
  ],
  urgentTasks: [
    {
      id: 'tsk-01',
      title: 'Evaluate Unit Test #8 Papers for Class XII Physics',
      deadline: 'Tomorrow, 5:00 PM',
      priority: 'HIGH',
    },
    {
      id: 'tsk-02',
      title: 'Upload Revision Notes for Wave Optics',
      deadline: '30 Sep 2026',
      priority: 'MEDIUM',
    },
  ],
  analytics: DEV_FIXTURE_TEACHER_ANALYTICS,
};

// --- MOCK ADMIN ANALYTICS FIXTURE ---
export const DEV_FIXTURE_ADMIN_ANALYTICS: {
  attendance: AdminAttendanceAnalytics;
  examination: AdminAcademicAnalytics;
} = {
  attendance: {
    totalStudents: 542,
    overallPercentage: 91.8,
    presentToday: 498,
    absentToday: 44,
    batchComparison: [
      { batchName: 'Batch P1 (Class XII ISC)', className: 'Class XII', percentage: 93.4, totalStudents: 42 },
      { batchName: 'Batch M2 (Class XI ISC)', className: 'Class XI', percentage: 92.1, totalStudents: 38 },
      { batchName: 'Batch C1 (Class X ICSE)', className: 'Class X', percentage: 94.6, totalStudents: 45 },
      { batchName: 'Morning Batch A (Triveni)', className: 'Class X', percentage: 89.2, totalStudents: 40 },
      { batchName: 'Evening Batch B (Aliganj)', className: 'Class XII', percentage: 88.5, totalStudents: 36 },
    ],
    monthlyTrends: [
      { monthKey: '2026-05', monthName: 'May', presentDays: 22, absentDays: 2, totalDays: 24, percentage: 91.7 },
      { monthKey: '2026-06', monthName: 'Jun', presentDays: 23, absentDays: 1, totalDays: 24, percentage: 95.8 },
      { monthKey: '2026-07', monthName: 'Jul', presentDays: 23, absentDays: 3, totalDays: 26, percentage: 88.5 },
      { monthKey: '2026-08', monthName: 'Aug', presentDays: 23, absentDays: 2, totalDays: 25, percentage: 92.0 },
      { monthKey: '2026-09', monthName: 'Sep', presentDays: 24, absentDays: 2, totalDays: 26, percentage: 92.3 },
      { monthKey: '2026-10', monthName: 'Oct', presentDays: 22, absentDays: 2, totalDays: 24, percentage: 91.7 },
    ],
    lowAttendanceStudents: [
      { id: 'adm-low-01', name: 'Kabir Rastogi', studentCode: 'FND-2025-1088', batchName: 'Batch P1', percentage: 68.2, presentDays: 58, totalDays: 85 },
      { id: 'adm-low-02', name: 'Devendra Pandey', studentCode: 'FND-2025-1150', batchName: 'Batch M2', percentage: 69.4, presentDays: 59, totalDays: 85 },
      { id: 'adm-low-03', name: 'Prerna Mishra', studentCode: 'FND-2025-1104', batchName: 'Batch P1', percentage: 71.8, presentDays: 61, totalDays: 85 },
      { id: 'adm-low-04', name: 'Sameer Verma', studentCode: 'FND-2025-1201', batchName: 'Morning Batch A', percentage: 73.0, presentDays: 62, totalDays: 85 },
    ],
  },
  examination: {
    overallAverage: 79.5,
    highestMarks: 99,
    lowestMarks: 42,
    batchComparison: [
      { batchName: 'Batch P1 (Class XII)', className: 'Class XII', averageMarks: 81.2, highestMarks: 98 },
      { batchName: 'Batch M2 (Class XI)', className: 'Class XI', averageMarks: 76.8, highestMarks: 95 },
      { batchName: 'Batch C1 (Class X)', className: 'Class X', averageMarks: 84.5, highestMarks: 99 },
      { batchName: 'Morning Batch A', className: 'Class X', averageMarks: 77.2, highestMarks: 94 },
    ],
    distribution: [
      { label: 'Distinction (≥90%)', count: 142, percentage: 26.2, color: '#13866B' },
      { label: 'First Class (75-89%)', count: 236, percentage: 43.5, color: '#527DA8' },
      { label: 'Second Class (60-74%)', count: 118, percentage: 21.8, color: '#C58A32' },
      { label: 'Needs Attention (<60%)', count: 46, percentage: 8.5, color: '#C43D4B' },
    ],
    studentsAtRisk: [
      { id: 'adm-risk-01', name: 'Rohan Tripathi', studentCode: 'FND-2025-1092', batchName: 'Batch P1', averageScore: 52.4, lastScore: 48, status: 'BELOW_60' },
      { id: 'adm-risk-02', name: 'Shreya Shukla', studentCode: 'FND-2025-1155', batchName: 'Batch M2', averageScore: 54.0, lastScore: 49, status: 'BELOW_60' },
      { id: 'adm-risk-03', name: 'Gaurav Tewari', studentCode: 'FND-2025-1215', batchName: 'Morning Batch A', averageScore: 55.5, lastScore: 51, status: 'BELOW_60' },
    ],
    examComparisons: [
      { examId: 'adm-ex-01', examName: 'Unit Assessment #1', date: 'July 2026', averageScore: 75.2, highestScore: 96, lowestScore: 42 },
      { examId: 'adm-ex-02', examName: 'Mid-Term Simulation', date: 'August 2026', averageScore: 78.4, highestScore: 98, lowestScore: 45 },
      { examId: 'adm-ex-03', examName: 'Board Simulation #8', date: 'September 2026', averageScore: 81.2, highestScore: 99, lowestScore: 48 },
    ],
  },
};

// --- MOCK ADMIN DASHBOARD PAYLOAD ---
export const MOCK_ADMIN_DASHBOARD: AdminDashboardData = {
  metrics: {
    activeStudents: 542,
    activeFaculty: 24,
    overallAttendanceToday: 91.8,
    feeCollectionProgress: 88.5,
  },
  branchOverviews: [
    {
      branchName: 'Triveni Nagar Flagship',
      studentCount: 310,
      facultyCount: 14,
      attendanceRate: 93.4,
    },
    {
      branchName: 'Faizullaganj Branch',
      studentCount: 142,
      facultyCount: 6,
      attendanceRate: 89.6,
    },
    {
      branchName: 'Aliganj Extension',
      studentCount: 90,
      facultyCount: 4,
      attendanceRate: 91.1,
    },
  ],
  recentSystemActivity: [
    {
      id: 'act-01',
      activity: 'Batch P1 Attendance logged by Manish K. Verma',
      timestamp: '10 mins ago',
      actor: 'Manish K. Verma',
    },
    {
      id: 'act-02',
      activity: 'New admission confirmed: ICSE Class X (Triveni Nagar)',
      timestamp: '35 mins ago',
      actor: 'Admissions Office',
    },
    {
      id: 'act-03',
      activity: 'Notice published: Pre-Board Mock Series Schedule',
      timestamp: '2 hours ago',
      actor: 'Academic Cell',
    },
  ],
  analytics: DEV_FIXTURE_ADMIN_ANALYTICS,
};
