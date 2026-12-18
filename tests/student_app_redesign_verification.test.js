const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Fundamics LMS — Professional Student App Redesign Verification', async (t) => {
  const rootDir = path.resolve(__dirname, '..');

  await t.test('1. Fundamics product palette', () => {
    const colorsFile = fs.readFileSync(path.join(rootDir, 'src/theme/colors.ts'), 'utf8');

    // Primary Deep Navy
    for (const token of ["indigo: '#6366F1'", "deepIndigo: '#4338CA'", "canvas: '#F6F7FB'", "ink: '#171B35'",
      "lavender: '#F1EEFF'", "line: '#E5E7EB'", "rose: '#F43F5E'", "emerald: '#10B981'", "amber: '#F59E0B'"]) {
      assert.ok(colorsFile.includes(token), token);
    }
    assert.ok(colorsFile.includes('primary: productPalette.deepIndigo'));
  });

  await t.test('2. Main Navigation Reorganization (Exactly 5 Destinations)', () => {
    const navFile = fs.readFileSync(
      path.join(rootDir, 'src/app/navigation/StudentNavigator.tsx'),
      'utf8'
    );

    // Exactly 5 primary bottom tab destinations
    assert.ok(navFile.includes('StudentDashboardTab'), 'Home tab must exist');
    assert.ok(navFile.includes('StudentAttendanceTab'), 'Attendance tab must exist');
    assert.ok(navFile.includes('StudentStudyMaterialTab'), 'Study Material tab must exist');
    assert.ok(navFile.includes('StudentResultsTab'), 'Results tab must exist');
    assert.ok(navFile.includes('StudentNotificationsTab'), 'Notices tab must exist');

    // Classes and Homework must NOT be bottom tab destinations
    assert.ok(!navFile.includes('<Tab.Screen\n        name="StudentClassesTab"'), 'Classes tab must be removed from bottom tabs');
    assert.ok(!navFile.includes('<Tab.Screen\n        name="StudentAssignmentsTab"'), 'Homework tab must be removed from bottom tabs');

    // Profile screen must be registered in the student stack
    assert.ok(navFile.includes('name="StudentProfile"'), 'StudentProfile must be in the stack');
  });

  await t.test('3. Home Dashboard Visual Hierarchy & Restrained Components', () => {
    const dashboardFile = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/screens/StudentDashboardScreen.tsx'),
      'utf8'
    );

    for (const feature of ['<StudentDashboardHero', '<AttendanceActivity', '<StudentScoreHistory', '<RecentExaminations']) {
      assert.ok(dashboardFile.includes(feature), feature);
    }

    // Attendance Overview links to Attendance tab
    assert.ok(
      dashboardFile.includes("open('StudentAttendanceTab')"),
      'Attendance card must link to StudentAttendanceTab'
    );

    // Profile header links to Profile screen
    assert.ok(
      dashboardFile.includes("open('StudentProfile')"),
      'Profile header must link to StudentProfile'
    );
  });

  await t.test('4. Attendance Screen Dedicated Presentation & Backend Contract', () => {
    const attendanceFile = fs.readFileSync(
      path.join(rootDir, 'src/features/attendance/screens/StudentAttendanceScreen.tsx'),
      'utf8'
    );

    assert.ok(attendanceFile.includes('Attendance'), 'Screen title must be Attendance');
    assert.ok(attendanceFile.includes('Attendance rate'), 'Prominent verified rate section');
    assert.ok(attendanceFile.includes('Daily history'), 'Chronological daily session log');
    assert.ok(attendanceFile.includes('studentService.getAttendanceSummary(refresh)'), 'Must call getAttendanceSummary');
    assert.ok(attendanceFile.includes('studentService.getDailyAttendance('), 'Must call getDailyAttendance');
  });

  await t.test('5. Study Material Screen & Note Download Integration', () => {
    const studyFile = fs.readFileSync(
      path.join(rootDir, 'src/features/studyMaterial/screens/StudentStudyMaterialScreen.tsx'),
      'utf8'
    );

    assert.ok(studyFile.includes('Study Material'), 'Must display Study Material title');
    assert.ok(studyFile.includes('searchQuery'), 'Must support search filtering');
    assert.ok(studyFile.includes('availableSubjects'), 'Must support subject filter chips');
    assert.ok(studyFile.includes('studentService.getStudentNotes(refresh)'), 'Must query backend notes');
    assert.ok(studyFile.includes('studentService.downloadNoteFile('), 'Must support downloading notes');
    assert.ok(studyFile.includes('studentService.viewNoteFile('), 'Must support previewing notes');
  });

  await t.test('6. Dedicated Profile Screen & Change Password API', () => {
    const profileFile = fs.readFileSync(
      path.join(rootDir, 'src/features/profile/screens/StudentProfileScreen.tsx'),
      'utf8'
    );

    assert.ok(profileFile.includes('Student Account'), 'Must display Student Account title');
    assert.ok(profileFile.includes('Enrollment'), 'Must display academic info');
    assert.ok(profileFile.includes('Contact details'), 'Must display contact info');
    assert.ok(profileFile.includes('Change Password'), 'Must support Change Password');
    assert.ok(profileFile.includes('Sign Out of Student Account'), 'Must support Sign Out');

    const authServiceFile = fs.readFileSync(
      path.join(rootDir, 'src/services/api/authService.ts'),
      'utf8'
    );
    assert.ok(authServiceFile.includes("'/auth/change-password'"), 'Must call backend /auth/change-password');
    assert.ok(authServiceFile.includes("'/auth/me'"), 'Must call backend /auth/me');
  });

  await t.test('7. Results Screen Presentation', () => {
    const resultsFile = fs.readFileSync(
      path.join(rootDir, 'src/features/results/screens/StudentResultsScreen.tsx'),
      'utf8'
    );

    assert.ok(resultsFile.includes('Results'), 'Title must be Results');
    assert.ok(resultsFile.includes('StudentResultDocumentsCard'), 'Must mount StudentResultDocumentsCard');
    assert.ok(resultsFile.includes('<AssessmentHistory'), 'Must display test history');
    assert.ok(resultsFile.includes('<ResultsOverview'), 'Must show overview and adaptive trend');
  });
});
