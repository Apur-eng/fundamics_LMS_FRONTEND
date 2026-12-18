# Fundamics LMS redesign plan

## Architecture and data boundaries

The checkout is an Expo SDK 52 application targeting iOS, Android and web. The entry point loads Ionicons before rendering React Navigation. React 18, React Native 0.76, React Native Web and TypeScript are the production foundation. Tamagui is installed, while most screens use native primitives, StyleSheet and the local theme. The Astryx playground has its own palette. Astryx's dashboard and side-navigation patterns can be expressed using these existing native components across all three targets.

| Area | Ownership and behavior |
| --- | --- |
| `src/app/providers` | Safe areas, Tamagui, light/dark theme, toasts and auth context. Screens and feature hooks own loading, selection, refresh and errors. |
| `src/app/navigation` | Native stacks and bottom tabs. Root waits for session hydration, then selects the public stack, student stack, teacher tabs or restricted-role screen. Admin tabs exist separately. |
| `src/services`, `src/types` | Typed frontend models and backend DTOs. The client attaches bearer tokens, handles unauthorized responses and uses the configured API base. Auth handles login, profile lookup, registration, verification, recovery, refresh and logout. Storage uses SecureStore where available and browser storage on web. |
| `src/features` | Role dashboards compose feature-specific panels. Attendance, results, study resources, profile and notices own their screens. Several module index files export placeholders. |
| `src/components`, `src/theme` | Shared text, buttons, inputs, list items, headers, avatars, sheets, skeletons and feedback. Native chart components draw attendance summaries, month bars, day history, marks progression, comparisons and score distributions. |
| `docs`, `tests`, `backend_openapi.json` | Contract references, architecture decisions and Node regression checks. Many tests inspect source strings. Rendered navigation and touch behavior require separate checks. |

## Route and interaction audit

| Page or destination | Current workflow | Redesign strategy |
| --- | --- | --- |
| Splash / PortalSelect | Hydrate session and choose student or teacher access | Keep role choice explicit and preserve the loading transition. |
| Login / TeacherLogin / TeacherOnboarding | Credential entry by portal and guidance for provisioned faculty accounts | Retain portal-specific errors, recovery links and return destinations. |
| Register / ApplicationStatus | Submit a student application, verify email and check approval | Group fields by task and give each pending or rejected state a clear next action. |
| ForgotPassword / ResetPassword | Request recovery and submit a token with a new password | Preserve deep links, validation and password visibility controls where present. |
| AccessRestricted / DesignSystem | Sign out of a restricted session or explore a public component catalog | Keep production role gates intact. Isolate prototype review from live APIs. |
| Student home | Open profile, attendance, grades, materials and notices from a vertical feed of summaries and charts | Lead with the latest result and attendance exceptions. Group detailed trends under their corresponding module. |
| Student attendance | Browse monthly attendance and inspect a day alongside summary totals | Align period and denominator across chart, calendar and list. Distinguish missing records from absence. |
| Student results | Inspect score history, open a result detail sheet and view or download result documents | Use subject and exam labels, earned/possible marks and a legible trend. Keep protected document retrieval in the service. |
| Study Material | Search notes, filter by subject and view/download attachments | Keep search and selection visible above a compact resource list with download feedback. |
| Notices | Filter categories, open notice details and update read status | Present sender, date and read state in a scannable list. Inspect feature-specific exports when wiring role tabs. |
| Student profile | Read own profile, change password and sign out | Bring existing self-scoped attendance trends, exam history and subject-level results into a summary. Show missing subject data explicitly. Keep sensitive identity and account actions separate. |
| Teacher overview | Review schedule, tasks and batch attendance/marks analytics | Prioritize incomplete attendance and batch selection once provenance is clear. Some task presses are inert. The teacher service combines attendance summary with fixture metrics, schedule, tasks and analytics. |
| Teacher attendance / batches / assessments / notices | Attendance aliases the student self-service attendance screen. Batches and assessments render empty states. The notice tab opens the shared reader. | Verify role-specific attendance scope before designing a register. Retain existing readers and placeholders until supported write operations are established. |
| Admin overview | Refresh institution totals, compare cohorts, review branch operations and recent activity | Build an adaptive workspace, compact totals, actionable attendance/marks review, searchable branch rows and grouped activity. Keep all existing analytic views reachable. |
| Admin directory / fees / broadcasts | Directory and fees are placeholders. Notifications index re-exports the notice reader | Keep route identities. Defer directory search, individual student access and fee workflows until data access and permissions are established. |
| Assignments / legacy index screens | Feature files and compatibility names exist outside the current student tab set | Preserve existing callers. Register new destinations only with product approval. |

## API coverage

Student home combines `/student/me/attendance/summary`, `/student/me/results` and `/student/me/notes`. The attendance page also requests day records for the selected month. Study resources and result documents use authenticated file access. Notices load from `/notices`. Registration gets available classes and batches through the academic service, which also contains institutional fallback options. The teacher dashboard reads `/teacher/me/attendance/summary`. Admin directory counts come from `/admin/students` and `/admin/teachers`. These calls live behind the existing service layer.

## Findings driving the prototype

- Admin access is intentionally restricted by the root navigator and covered by tests. A development-only review route can exercise the existing screen with the repository fixture, independent of login and backend availability.
- In live mode the admin service only requests student and faculty lists for counts. Either count can independently fall back to a fixture. Attendance, fees, branches, activity and institute analytics already come from fixtures. The screen must disclose this boundary. Directory payloads and individual student identifiers do not belong in review fixtures or screenshots.
- All three navigators reserve the bottom edge even on desktop. The admin screen stretches mobile cards across the viewport. Separate role navigation from a bounded reading area and keep narrow-screen navigation within thumb reach.
- Hard-coded campus and department subtitles imply facts beyond the response. Fixed class/batch pills and substring matches can confuse Class X with XI or XII. Scope filters to the comparisons they actually affect.
- Dense card borders, uppercase micro-labels, color-only cues and small touch targets compete with chart labels. Native font scaling, keyboard access on web, meaningful labels and a readable text alternative for charts are acceptance criteria.

## Design system

Use the existing institutional navy for structure, teal for focus and progress, neutral canvas and surface tokens for depth, and semantic warning/danger tokens paired with text. Respect both theme modes. Use system typography for dependable rendering and tabular figures for comparable values. Use the existing hero, section, body and caption scales and the 4/8 spacing rhythm. Reserve shadows for transient overlays. Use modest radii for panels and controls, with hairline separators between records.

Use the existing buttons and inputs for actions and search. Label fields explicitly and keep validation near the field. Tables become stacked labeled rows at narrow widths. Badges carry counts. Use existing sheets for drill-down and confirmation. Dropdowns need a selected value and keyboard dismissal. Tooltips supplement accessible button names. Reuse skeletons for first load, retain content during refresh, and give empty/search/error states distinct recovery actions. Charts share units, sample scope and a text summary. Prefer native press/selection feedback and avoid automatic decorative movement.

## Milestones and risks

1. **Prototype for review.** Apply a shared responsive navigation treatment across role tabs. Rework only the admin dashboard content. Use a development preview with existing fixtures, clear sample labeling and no admin network calls. Verify at phone and desktop widths, including navigation, cohort selection and empty search.
2. **After design approval.** Adapt student and teacher dashboards. Reconcile teacher fixture provenance before presenting operational tasks. Preserve profile links and tab/stack back behavior.
3. **Academic workflows.** Improve attendance, results, profile, study resources and notices using their existing self-scoped requests. Check attachment handling, large type, chart labels and screen-reader order on native devices.
4. **Remaining modules.** Inventory authorized data and actions before implementing directory, fees, attendance editing or exam management. Require explicit approval for backend or role changes.

Key risks are accidental role expansion, stale fixture fallbacks, disclosure of student records, mobile-only chart measurements, deep-link regressions and pre-existing uncommitted changes. Verify with TypeScript, the Node test suite, Expo web export and viewport checks. There is no configured lint script in this checkout. Native device and authenticated integration testing remain separate from fixture-based browser review.

## Reviewing the prototype

Run `npm run web` and open `/admin-preview` on the Expo development server in a signed-out browser. Operations shows the branch search and activity feed. Review analytics opens attendance and academic comparisons. Class and batch selectors affect the comparison rows. The preview shows aggregate follow-up counts and uses existing sample records. The production navigator continues to enforce its role restrictions.
