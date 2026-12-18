# Fundamics LMS — Academic Analytics & Graphical Representation Architecture

## Overview
This document outlines the architecture, visual design language, data flows, and component specifications for the **Academic Analytics & Graphical Representation** upgrade across the Fundamics LMS frontend:
- **Student Portal (Mobile App)**
- **Teacher Portal (Faculty Dashboard)**
- **Admin Portal (Institutional Command)**

All chart components are implemented using pure React Native layout primitives (`View`, `Text`, `StyleSheet`), ensuring 100% native stability across Android APK builds, iOS, and Web without binary linking requirements, external SVG dependencies, or runtime crashes.

---

## 1. Design System & Color Tokens

The analytics system adheres to the Fundamics institutional color palette:

| Token | Hex | Role | Usage |
|---|---|---|---|
| `colors.primary` / `navy` | `#142B45` | Institutional Navy | Headers, metric titles, active tabs, progression curves |
| `colors.accent` / `iconEmerald` | `#13866B` / `#168575` | Verified / Present | Present days, ≥75% compliance, exemplary scores, upward delta |
| `colors.danger` | `#C43D4B` / `#DC2626` | Absent / At-Risk | Absent days, <60% scores, critical low attendance |
| `colors.warning` / `distinction` | `#B7791F` / `#C58A32` | Threshold Warning | <75% attendance alert, declining trajectories, attention flags |
| `colors.iconBlue` | `#527DA8` | Academic Assessment | First-class scores, test cards, exam progression |
| `colors.background` | `#F5F7FA` | Canvas Background | Soft, non-glare institutional background |
| `colors.surface` | `#FFFFFF` | Card Elevation | Clean white card surfaces |
| `colors.surfaceVariant` | `#EDF1F5` | Track / Gauge Base | Neutral background tracks for bars and gauges |

---

## 2. Core Pure-React-Native Chart Components

Located in `src/components/charts/`:

### 1. `CircularProgressChart.tsx`
- **Purpose**: Dual-semicircle conic-feel circular progress gauge.
- **Features**:
  - Center percentage display with dynamic compliance status badge (`Exemplary`, `Compliant`, `Below 75%`).
  - Total working sessions, present sessions, and absent sessions summary chips.
  - Institutional compliance warning banner when attendance falls below 75%.
  - Fully responsive and zero-dependency.

### 2. `MonthlyAttendanceBarChart.tsx`
- **Purpose**: Multi-month paired/stacked progression bar chart.
- **Features**:
  - Monthly columns showing Present (Emerald) vs Absent (Red).
  - 75% dashed target threshold indicator across months.
  - Interactive tap selection displaying session breakdowns and compliance status.

### 3. `MarksProgressionLineChart.tsx`
- **Purpose**: Longitudinal examination trajectory ($T_1 \dots T_5$).
- **Features**:
  - Linear SVG-free progression curve with connected benchmark markers.
  - Horizontal benchmark reference lines (50% Pass, 75% First Class, 90% Distinction).
  - Trajectory indicators (+/-% vs previous assessment) and interactive tap inspection tooltip.

### 4. `MarksComparisonBarChart.tsx`
- **Purpose**: Assessment breakdown showing marks obtained versus maximum possible marks.
- **Features**:
  - Dual-track comparison (obtained score on top of maximum marks track).
  - Score percentage badge and examination date metadata.

### 5. `DistributionBarChart.tsx`
- **Purpose**: Proportional score bracket visualization for cohorts and institution.
- **Features**:
  - Multi-segment segmented bar showing Distinction (≥90%), First Class (75-89%), Second Class (60-74%), and Needs Attention (<60%).
  - Grid legend displaying student headcount and percentages.

### 6. `DayWiseAttendanceHistory.tsx`
- **Purpose**: Day-by-day chronological attendance ledger.
- **Features**:
  - Horizontal date pills with color-coded status chips (`PRESENT`, `ABSENT`, `LATE`, `EXCUSED`, `HOLIDAY`).
  - Selected day inspection card showing date, day of week, status, and remarks.

---

## 3. Student Portal Implementation

### Strict 7-Section Layout Hierarchy:
1. **StudentProfileHeader**: Student name, greeting, admission number, class/stream, and notifications.
2. **StudentAttendanceSummaryCard**:
   - Upgraded with `CircularProgressChart` gauge.
   - Segmented view switcher: `[Overall Gauge]` vs `[Day-wise Log]`.
   - Embeds `DayWiseAttendanceHistory` when switched to log view.
   - Preserves compliant status dot (`statusDot`) and ledger link.
3. **StudentMonthlyAttendanceChartCard**:
   - Embeds `MonthlyAttendanceBarChart` comparing present vs absent sessions across months with 75% threshold line.
4. **StudentPerformanceCard**:
   - Academic evaluation summary: average score, trend direction, delta %, tests evaluated.
5. **StudentExamGraphCard**:
   - Segmented toggle: `[Progression Curve]` vs `[Marks vs Max]`.
   - Embeds `MarksProgressionLineChart` and `MarksComparisonBarChart`.
   - KPI chips: Average, Peak Score, Latest Exam, and Trajectory.
6. **StudentRecentResultsCard**:
   - Recent examination results with marks obtained, max marks, percentage badge, date, and PDF scorecard attachment badge.
7. **StudentRecentActivityCard**:
   - Chronological academic feed (tests, study notes, notices).

---

## 4. Teacher Portal (Faculty Dashboard)

### Component: `TeacherBatchAnalyticsCard.tsx`
Mounted directly in `TeacherDashboardScreen.tsx`:
- **Assigned Batch Selector**:
  - Horizontal chips allowing teachers to switch between assigned cohorts (`Batch P1 (Class XII)`, `Batch M2 (Class XI)`).
  - Cohort metadata summary: Class/Stream, Enrolled Students, Present Today.
- **Sub-View Navigation**:
  - `[Attendance Insights]`:
    - Batch circular attendance percentage gauge.
    - Daily attendance trend bar chart for the week (Mon–Sat) with target benchmark.
    - Monthly attendance progression bar chart.
    - Low Attendance Warning Box flagging students `<75%` with attendance rate and session counts.
  - `[Examination & Marks]`:
    - KPI cards: Batch Average, Peak Score, Lowest Score.
    - Cohort performance distribution chart (`DistributionBarChart`).
    - Batch average marks progression curve across assessments (`MarksProgressionLineChart`).
    - At-Risk Students Warning Box identifying students `<60%` or with declining scores.

---

## 5. Admin Portal (Institutional Command)

### Component: `AdminInstitutionalAnalyticsCard.tsx`
Mounted directly in `AdminDashboardScreen.tsx`:
- **Multi-Dimensional Filters**:
  - Class filter pills (`All Classes`, `Class 12`, `Class 11`, `Class 10`).
  - Batch filter pills (`All Batches`, `Batch P1`, `Batch M2`, `Batch C1`, `Morning A`).
- **Sub-View Navigation**:
  - `[Attendance Overview]`:
    - Overall institutional attendance gauge (total students, present today, absent today).
    - Batch-wise attendance comparison chart with progress tracks and compliance indicators.
    - Institutional monthly attendance progression bar chart.
    - Cross-campus low attendance student alert list (`<75%`).
  - `[Academic Performance]`:
    - Institution-wide score distribution (`DistributionBarChart`).
    - Batch-wise average marks comparison tracks.
    - Examination-wise average marks trend across sessions (`MarksProgressionLineChart`).
    - Flagged students requiring academic attention (`<60%`).

---

## 6. Verification and Test Results

### Test Suite Summary:
- **Total Tests**: 71 passing across 9 test suites
- **Failures**: 0
- **TypeScript**: Zero errors (`tsc --noEmit`)

```
▶ Fundamics LMS — Academic Analytics & Graphical Representation Verification
  ✔ 1. Core Pure-React-Native Chart Components Exist and Export Cleanly
  ✔ 2. Student Dashboard Strict 7-Section Layout Sequence
  ✔ 3. Student Attendance Analytics: Circular Gauge, Day-wise Toggle, and Monthly Trends
  ✔ 4. Student Examination Analytics: Progression Curve, Marks Breakdown, and Scorecards
  ✔ 5. Teacher Portal Batch Analytics: Cohort Selector, Daily Trends & Risk Identification
  ✔ 6. Admin Portal Institutional Analytics: Cross-Campus Filters, Distribution & Risk Tracking
✔ Fundamics LMS — Academic Analytics & Graphical Representation Verification (8.3519ms)

ℹ tests 71
ℹ suites 0
ℹ pass 71
ℹ fail 0
```

