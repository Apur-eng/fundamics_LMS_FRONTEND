const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Fundamics LMS — Academic Analytics & Graphical Representation Verification', async (t) => {
  const rootDir = path.resolve(__dirname, '..');

  await t.test('1. Core Pure-React-Native Chart Components Exist and Export Cleanly', () => {
    const chartsIndex = fs.readFileSync(
      path.join(rootDir, 'src/components/charts/index.ts'),
      'utf8'
    );

    assert.ok(chartsIndex.includes('CircularProgressChart'), 'Must export CircularProgressChart');
    assert.ok(chartsIndex.includes('MonthlyAttendanceBarChart'), 'Must export MonthlyAttendanceBarChart');
    assert.ok(chartsIndex.includes('MarksProgressionLineChart'), 'Must export MarksProgressionLineChart');
    assert.ok(chartsIndex.includes('MarksComparisonBarChart'), 'Must export MarksComparisonBarChart');
    assert.ok(chartsIndex.includes('DistributionBarChart'), 'Must export DistributionBarChart');
    assert.ok(chartsIndex.includes('DayWiseAttendanceHistory'), 'Must export DayWiseAttendanceHistory');

    // Confirm that charts use pure React Native and no unlinked native binaries
    const circularChart = fs.readFileSync(
      path.join(rootDir, 'src/components/charts/CircularProgressChart.tsx'),
      'utf8'
    );
    assert.ok(!circularChart.includes('react-native-svg'), 'Must not require unlinked native SVG dependencies');
    assert.ok(circularChart.includes('Ionicons'), 'Must use vector icons for visual indicators');
  });

  await t.test('2. Student home preserves the approved student dashboard order', () => {
    const home = fs.readFileSync(path.join(rootDir, 'src/features/dashboard/screens/StudentDashboardScreen.tsx'), 'utf8');
    const sections = ['<StudentDashboardHero', '<DashboardNoticePreview', '<AttendanceOverview', '<AttendanceActivity', '<StudentScoreHistory', '<RecentExaminations'];
    let position = -1;
    for (const section of sections) {
      const next = home.indexOf(section);
      assert.ok(next > position, section + ' should follow the previous section');
      position = next;
    }
    assert.ok(!home.includes('studyResources') && !home.includes('StudentQuickMetrics'));
  });

  await t.test('3. Attendance history uses month-scoped records and exposes daily detail', () => {
    const history = fs.readFileSync(path.join(rootDir, 'src/features/dashboard/components/StudentAttendanceHistory.tsx'), 'utf8');
    for (const feature of ['getDailyAttendance(key, refresh)', 'monthlyAttendanceHistory', 'selected.presentDays', 'selected.absentDays', 'daily?.records.map', 'Daily attendance calendar']) {
      assert.ok(history.includes(feature), feature);
    }
  });

  await t.test('4. Score history exposes dated scores, marks and the selected assessment', () => {
    const scores = fs.readFileSync(path.join(rootDir, 'src/features/dashboard/components/StudentScoreHistory.tsx'), 'utf8');
    for (const feature of ['coords.length > 1', 'selectedPoint.percentage', 'selectedPoint.maxScore', 'highestScore', 'onPress={() => select(']) {
      assert.ok(scores.includes(feature), feature);
    }
  });

  await t.test('5. Teacher Portal Batch Analytics: Cohort Selector, Daily Trends & Risk Identification', () => {
    const teacherDash = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/screens/TeacherDashboardScreen.tsx'),
      'utf8'
    );
    const teacherCard = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/TeacherBatchAnalyticsCard.tsx'),
      'utf8'
    );

    assert.ok(teacherDash.includes('FacultyOverview'));
    const pages = fs.readFileSync(path.join(rootDir, 'src/features/teacher/FacultyPages.tsx'), 'utf8');
    assert.ok(pages.includes('<Today day=') && pages.includes('<Monthly rows='));
    assert.ok(!pages.includes('MOCK_TEACHER_DASHBOARD') && !pages.includes('TeacherBatchAnalyticsCard'));

    // Cohort Selector
    assert.ok(teacherCard.includes('SELECT ASSIGNED BATCH'), 'Must provide batch selector UI');
    assert.ok(teacherCard.includes('selectedBatchId'), 'Must maintain selected batch state');

    // Attendance & Examination Sub-Views
    assert.ok(teacherCard.includes('Attendance Insights'), 'Must provide Attendance Insights tab');
    assert.ok(teacherCard.includes('Examination & Marks'), 'Must provide Examination & Marks tab');

    // Analytics Components
    assert.ok(teacherCard.includes('CircularProgressChart'), 'Must display batch attendance circular progress');
    assert.ok(teacherCard.includes('dailyTrendRow'), 'Must render daily attendance trends (Mon-Sat)');
    assert.ok(teacherCard.includes('DistributionBarChart'), 'Must render cohort score distribution');
    assert.ok(teacherCard.includes('MarksProgressionLineChart'), 'Must render batch marks progression');
    assert.ok(teacherCard.includes('lowAttendanceStudents'), 'Must flag low attendance students (<75%)');
    assert.ok(teacherCard.includes('studentsAtRisk'), 'Must flag at-risk students (<60% or declining)');
  });

  await t.test('6. Admin Portal Institutional Analytics: Cross-Campus Filters, Distribution & Risk Tracking', () => {
    const adminDash = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/screens/AdminDashboardScreen.tsx'),
      'utf8'
    );
    const adminCard = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/AdminInstitutionalAnalyticsCard.tsx'),
      'utf8'
    );

    // Admin Dashboard Mounts Institutional Analytics
    assert.ok(adminDash.includes('AdminInstitutionalAnalyticsCard'), 'Admin dashboard must mount AdminInstitutionalAnalyticsCard');
    assert.ok(adminDash.includes('attendance={analytics.attendance}'), 'Must pass attendance analytics');
    assert.ok(adminDash.includes('examination={analytics.examination}'), 'Must pass examination analytics');

    // Filter Controls
    assert.ok(adminCard.includes('FILTER BY CLASS'), 'Must provide class filter controls');
    assert.ok(adminCard.includes('FILTER BY BATCH'), 'Must provide batch filter controls');

    // Analytics Presentation
    assert.ok(adminCard.includes('BATCH-WISE ATTENDANCE COMPARISON'), 'Must compare attendance across batches');
    assert.ok(adminCard.includes('INSTITUTION-WIDE SCORE DISTRIBUTION'), 'Must render institutional distribution');
    assert.ok(adminCard.includes('BATCH-WISE AVERAGE MARKS COMPARISON'), 'Must compare average marks across batches');
    assert.ok(adminCard.includes('STUDENTS BELOW ATTENDANCE THRESHOLD'), 'Must identify low attendance students');
    assert.ok(adminCard.includes('FLAGGED STUDENTS REQUIRING ATTENTION'), 'Must flag at-risk students institution-wide');
  });
});


test('published scores retain their unweighted average and only dated evaluations enter the graph', () => {
  const ts = require('typescript');
  const vm = require('node:vm');
  const source = fs.readFileSync(require.resolve('../src/services/api/studentService.ts'), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
  const context = { exports: {}, require: () => ({}) };
  vm.runInNewContext(compiled.outputText, context);
  const { computePerformanceMetrics } = context.exports;
  const first = { exam_id: 'one', exam_name: 'First', exam_date: '2026-01-04', total_max_marks: 20, total_marks_obtained: 15.5, overall_percentage: 77.5 };
  const second = { ...first, exam_id: 'two', total_max_marks: 50, total_marks_obtained: 45, overall_percentage: 90 };
  const undated = { ...first, exam_date: '', total_marks_obtained: 0, overall_percentage: 0 };
  const invalid = [{ ...first, total_marks_obtained: null }, { ...first, total_max_marks: 0 }, { ...first, overall_percentage: NaN }];
  const metrics = computePerformanceMetrics([first, second, undated, ...invalid]);
  assert.equal(metrics.testsCompleted, 3);
  assert.equal(metrics.averageScore, 55.8);
  assert.equal(metrics.highestScore, 90);
  assert.deepEqual(Array.from(metrics.trendPoints, point => point.id), ['one', 'two']);
  assert.equal(metrics.trendPoints[0].score, 15.5);
  assert.equal(computePerformanceMetrics(invalid).testsCompleted, 0);
  assert.equal(computePerformanceMetrics([undated, first]).deltaTrend, 0);
  assert.equal(computePerformanceMetrics(Array(100).fill(first)).trendPoints.length, 5);
});
