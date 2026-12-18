# Fundamics frontend redesign

The approved student dashboard is documented in [DESIGN_PROGRESS.md](DESIGN_PROGRESS.md) and [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). The student-home entries below describe the earlier prototype.

## Inventory and ownership

| Workspace | Screens and actions |
| --- | --- |
| Public | Splash, workspace selection, student and faculty sign-in, faculty onboarding, five-step admission application and confirmation, application status with verification and approval states, forgot password and token reset |
| Restricted | Access restriction and sign-out |
| Student | Home, attendance calendar and daily records, results and scorecard sheet, material library with preview/download, notice inbox and detail sheet, profile and password sheet |
| Faculty | Overview, batch analytics, attendance, batches, examinations and notices. Attendance and notices share their existing screen implementations. Batches and examinations are placeholders. |
| Admin | Existing overview, analytics, directory and fees placeholders, broadcasts. Production access remains restricted. The existing development preview is isolated from admin services. |
| Component catalog | Existing Astryx playground and theme/category controls |
| Compatibility | Legacy class, assignment, attendance and study-material exports retain their existing destinations. |

The app uses Expo 52, React Native 0.76, React Navigation stacks and tabs, context providers and typed service adapters. The working tree contained earlier redesign work before this phase. The API client, session hydration and role routing remain the integration boundaries.

## Implementation log

- Inspected navigation, screen compositions, shared UI, themes, authentication, services, tests and the existing redesign plan.
- Established the indigo/lavender palette, semantic status colors and bundled Plus Jakarta Sans in three weights. The font is local on all platforms.

## Delivered

| Area | Implementation |
| --- | --- |
| Public workspace | Role selection now offers two concise entrances, with admissions and onboarding below. At desktop widths a persistent navigation column holds the official brand and public destinations. Login, registration, recovery and status use a constrained reading/form width. The five registration stages show segmented progress. |
| Student home | Attendance and average score occupy adjacent surfaces in the first viewport. Result history and class updates share a responsive grid. Mobile keeps a single reading order, four quick actions, profile access and notices. |
| Attendance | The rate, threshold and present/absent totals share a compact summary. Month comparison loads on demand. Desktop places the calendar beside its day inspector and record list. |
| Results | The assessment overview and history share a responsive workspace. A native chart plots actual scores against a consistent percentage scale, with selectable points. The detail sheet lists published subject marks when present. Scorecard previews and downloads retain their authenticated handlers. |
| Library and notices | The library sorts materials by publication time and moves its search and subject controls into a desktop pane. The inbox puts priority notices first, shows unread counts for the current filter, and applies category filters locally. |
| Profile | Identity, enrollment, contacts and account controls are grouped. Missing account, campus and email fields have explicit unavailable states. |
| Faculty | Overview prioritizes sessions and deadlines, links to the registered attendance, examination, batch and notice destinations, retains analytics and identifies existing sample-backed sections. |
| Admin | Branch search and rows take the main column. Follow-up, analytics access and activity occupy the secondary column. Directory and fee destinations preserve their existing module availability. |
| Shared components | Plus Jakarta Sans regular, semibold and bold load through Expo Font. The design uses deep indigo for identity/actions, lavender for selected surfaces and a neutral canvas. Emerald identifies attendance, amber highlights warnings, and rose identifies errors. Shared elevation uses native or web styles. Motion preferences govern entry feedback, chart progress, loaders, toast animation and public stack transitions. Bottom sheets become bounded dialogs on larger screens. |
| Playground | Existing theme controls and category navigation are retained. The header and active theme summary wrap on small screens. |

## Validation and limits

- TypeScript passed with `npm run typecheck`. All 83 Node tests passed. Updated visual assertions reflect the new palette and headings. The package has no lint script or configured linter.
- Expo exported production bundles for Android, iOS and web with mock mode disabled. The three bundled font weights loaded in Chrome.
- Tested rendered layouts in Chrome at **320, 360, 375, 390, 430, 768, 1024 and 1440** CSS pixels. Splash and its automatic transition, portal selection, both sign-in screens, faculty onboarding, registration entry, application-status lookup, password recovery and reset entry, and the component catalog default view had no document-level horizontal overflow. Fixed a catalog overflow found during this pass. Desktop login inputs stayed within the 568-unit form frame.
- Tested the existing development admin preview at the same eight widths, including operations, attendance and examination analytics, directory, fees and the broadcast placeholder. This result describes the isolated preview only.
- Tested student sign-in required-field feedback without submitting credentials. Accessed application status through the in-app link because the Expo dev server reserves a direct request to `/status` for Metro health.
- The reported sign-in HTTP 503 remains a separate infrastructure issue. No authenticated student, faculty or admin session was available for this review. The protected home, attendance, results/detail and document flows, library, notice inbox/detail, profile/password change, restricted-role screen, faculty pages and production admin behavior lack signed-in visual verification. No substitute session was created.
- The registration screen's class and batch lookup requests failed in the browser. Later admission, verification, recovery-success and other server-dependent states were not exercised against a working backend. The existing teacher/admin data services still supply samples for some metrics. No new datasets were added.
- The browser still emits a deprecated `pointerEvents` warning. The installed React Navigation tab implementation passes that legacy prop. Application-owned legacy shadow declarations were consolidated. Expo bundled both native targets. Physical device behavior, screen-reader traversal and a full contrast audit remain unverified.

## Files modified in this phase

- **.** ? `App.tsx`, `REDESIGN_PROGRESS.md`
- **assets/fonts** ? `LICENSE_FONT`, `PlusJakartaSans_400Regular.ttf`, `PlusJakartaSans_600SemiBold.ttf`, `PlusJakartaSans_700Bold.ttf`
- **src/app/navigation** ? `AuthNavigator.tsx`, `StudentNavigator.tsx`, `WorkspaceNavigation.tsx`
- **src/components/charts** ? `CircularProgressChart.tsx`, `MarksProgressionLineChart.tsx`
- **src/components/common** ? `Badge.tsx`, `ListItem.tsx`, `ModalSheet.tsx`, `Motion.tsx`, `Text.tsx`, `WorkspaceLayout.tsx`
- **src/components/feedback** ? `Skeleton.tsx`, `ToastContext.tsx`
- **src/components/forms** ? `Input.tsx`
- **src/features/attendance/screens** ? `StudentAttendanceScreen.tsx`
- **src/features/auth/screens** ? `AccessRestrictedScreen.tsx`, `ApplicationStatusScreen.tsx`, `ForgotPasswordScreen.tsx`, `LoginScreen.tsx`, `PortalSelectScreen.tsx`, `PublicWorkspace.tsx`, `RegisterScreen.tsx`, `ResetPasswordScreen.tsx`, `SplashScreen.tsx`, `TeacherLoginScreen.tsx`, `TeacherOnboardingScreen.tsx`
- **src/features/classes** ? `index.tsx`
- **src/features/dashboard/components** ? `StudentAcademicOverview.tsx`, `StudentAttendanceHistory.tsx`, `StudentAttendanceSummaryCard.tsx`, `StudentClassesCard.tsx`, `StudentCollapsingHeader.tsx`, `StudentExamGraphCard.tsx`, `StudentHomeElements.tsx`, `StudentMonthlyAttendanceChartCard.tsx`, `StudentNoticesCard.tsx`, `StudentPerformanceCard.tsx`, `StudentProfileHeader.tsx`, `StudentQuickMetrics.tsx`, `StudentRecentActivityCard.tsx`, `StudentRecentResultsCard.tsx`, `StudentStudyResourcesCard.tsx`, `TeacherBatchAnalyticsCard.tsx`
- **src/features/dashboard/screens** ? `AdminDashboardScreen.tsx`, `StudentDashboardScreen.tsx`, `TeacherDashboardScreen.tsx`
- **src/features/designSystem/components** ? `AstryxBadgesSection.tsx`, `AstryxFeedbackSection.tsx`, `AstryxHeader.tsx`, `AstryxInputsSection.tsx`, `AstryxNavigationSection.tsx`, `AstryxOverviewSection.tsx`, `AstryxTokensSection.tsx`
- **src/features/exams** ? `index.tsx`
- **src/features/fees** ? `index.tsx`
- **src/features/notifications/hooks** ? `useNotifications.ts`
- **src/features/notifications/screens** ? `NotificationsScreen.tsx`
- **src/features/profile/screens** ? `StudentProfileScreen.tsx`
- **src/features/results/components** ? `StudentResultDocumentsCard.tsx`, `TestResultDetailSheet.tsx`
- **src/features/results/screens** ? `StudentResultsScreen.tsx`
- **src/features/students** ? `index.tsx`
- **src/features/studyMaterial/screens** ? `StudentStudyMaterialScreen.tsx`
- **src/services/api** ? `notificationsService.ts`, `studentService.ts`
- **src/theme** ? `colors.ts`, `shadows.ts`, `typography.ts`, `useReducedMotion.ts`
- **src/types** ? `dashboard.ts`
- **tests** ? `portal_and_teacher_auth.test.js`, `results_pdf_contract.test.js`, `student_app_redesign_verification.test.js`, `visual_polish_phase1.test.js`
