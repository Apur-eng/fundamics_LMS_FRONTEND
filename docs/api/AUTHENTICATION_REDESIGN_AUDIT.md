# FUNDAMICS LMS — Authentication and UI/UX Redesign Audit

**Document Version:** 1.0.0  
**Audit Date:** October 30, 2026  
**Auditor:** Principal Full-Stack & System Architect  
**Specification:** React Native (Expo SDK 52) / FastAPI (SQLAlchemy AsyncIO, PostgreSQL, JWT HS256)  
**Frontend Repository:** `d:\fundamics\fundamics_lms_frontend`  
**Backend Repository:** `D:\fundamics_backend`  
**Target Environments:** Local Dev (`127.0.0.1:8000`), Expo Web (`localhost:8081`), Mobile App (iOS / Android)

---

## 1. Executive Summary & Git State

* **Frontend Repository:** `d:\fundamics\fundamics_lms_frontend` (`https://github.com/Apur-eng/fundamics_LMS_FRONTEND.git`)
  * **Branch:** `main` (synchronized with `origin/main`)
  * **Working Tree:** Clean (all files preserved, no uncommitted changes)
  * **Active Test Suite:** 48 passing unit/contract tests (`node --test "tests/*.test.js"`, 0 failures)
  * **Type Checking:** 0 TypeScript compilation errors (`tsc --noEmit`)
* **Backend Repository:** `D:\fundamics_backend` (`https://github.com/Apur-eng/fundamics_LMS_BACKEND.git`)
  * **Branch:** `main` (synchronized with `origin/main`)
  * **Working Tree:** Clean

---

## 2. Relevant Frontend Architecture & Responsibilities

| File Path | Architecture Layer | Core Responsibilities |
| :--- | :--- | :--- |
| `App.tsx` | Application Root | Wraps root provider hierarchy: `SafeAreaProvider`, `ThemeProvider`, `ToastProvider`, `StateProvider` (`AuthProvider`), and mounts `RootNavigator`. |
| `src/app/providers/AuthContext.tsx` | Auth State Management | Manages reactive session state (`isAuthenticated`, `user`, `userRole`, `isLoading`, `error`, `isHydrating`). Hydrates session from storage on boot. Registers the 401 unauthorized automatic logout listener on `apiClient`. Exposes `login()`, `logout()`, `switchRole()`, and `clearError()`. |
| `src/app/navigation/RootNavigator.tsx` | Root Navigation | Evaluates `isAuthenticated` and `isHydrating`. Configures deep link URL mapping (`reset-password`, `forgot-password`, `login`, `register`, `status`). Currently renders `<AuthNavigator />` when unauthenticated and `<StudentNavigator />` when authenticated. |
| `src/app/navigation/AuthNavigator.tsx` | Auth Stack Navigation | Defines native stack routing for: `Splash`, `Login`, `Register`, `ApplicationStatus`, `ForgotPassword`, and `ResetPassword`. |
| `src/app/navigation/StudentNavigator.tsx` | Student Navigation | Bottom tab navigation with 5 destinations (`Home`, `Attendance`, `Study Material`, `Results`, `Notices`), plus push stack destinations for `StudentProfile`, `StudentAttendance`, and `StudentStudyMaterial`. |
| `src/app/navigation/TeacherNavigator.tsx` | Teacher Navigation | Pre-scaffolded bottom tab navigation with 5 destinations: `TeacherDashboardTab`, `TeacherAttendanceTab`, `TeacherClassesTab`, `TeacherExamsTab`, and `TeacherNotificationsTab`. |
| `src/features/auth/screens/SplashScreen.tsx` | Auth Screen | Mounts official `fundamics_brand.png` banner (aspect ratio 2.0). Transitions to `Login` after 1500ms or renders standalone during hydration. |
| `src/features/auth/screens/LoginScreen.tsx` | Auth Screen | Student-specific login form. Validates inputs, handles backend status responses (`PENDING_VERIFICATION`, `PENDING_APPROVAL`, `REJECTED`), embeds deep links to `ForgotPassword`, `Register`, and `ApplicationStatus`. |
| `src/features/auth/screens/RegisterScreen.tsx` | Registration Wizard | 5-step student registration wizard: (1) Student Identity, (2) Parent/Guardian, (3) Academic Course & Batch, (4) Residential Address, (5) Review & Consent. Integrates live class and batch catalogs from `academicService`. Submits payload to `POST /api/v1/auth/register/student` on Step 5. |
| `src/features/auth/screens/ApplicationStatusScreen.tsx` | Auth & Status Screen | Allows applicants to query their real admission status. Handles verification token submission via `POST /api/v1/auth/verify-email`, link resend via `POST /api/v1/auth/resend-verification`, and displays approved Student ID card. |
| `src/features/auth/screens/ForgotPasswordScreen.tsx` | Password Recovery | Validates registered email format, dispatches request to `POST /api/v1/auth/forgot-password`, and guides user to token entry. |
| `src/features/auth/screens/ResetPasswordScreen.tsx` | Password Recovery | Accepts reset token and new password (min 8, max 128 chars), validates password matching, and submits to `POST /api/v1/auth/reset-password`. |
| `src/features/profile/screens/StudentProfileScreen.tsx` | Student Profile | Displays student hero identity, academic enrollment summary, contact information, password change modal via `POST /api/v1/auth/change-password`, academic helpdesk details, and sign out CTA. |
| `src/services/api/apiClient.ts` | Network Core | Centralized fetch wrapper with timeout control (12s), base URL normalization (handles Android loopback `10.0.2.2`), bearer token injection, automated 401 handling, error normalization (`ApiError`), and health checks. |
| `src/services/api/authService.ts` | Domain Service | Encapsulates all backend auth endpoints: `login`, `getProfile`, `refreshSession`, `logout`, `requestPasswordReset`, `resetPassword`, `registerStudent`, `verifyEmail`, `resendVerification`, `checkApplicationStatus`, and `changePassword`. |
| `src/services/api/studentService.ts` | Domain Service | Queries `/student/me/attendance/summary`, `/student/me/results`, `/student/me/notes`, and aggregates dashboard data models. |
| `src/services/api/academicService.ts` | Domain Service | Queries classes and batches from `/academic/classes` and `/academic/batches` with fallback to verified institutional PostgreSQL catalog. |
| `src/services/storage/storageService.ts` | Secure Storage | Abstracts `expo-secure-store` with fallbacks for web (`window.localStorage`) and SSR (`memoryStore`). Manages tokens and session records. |
| `src/theme/colors.ts` | Design Tokens | Authoritative institutional color palette: Deep Navy (`#142B45`), Emerald Green (`#168575`), Academic Gold (`#C5A15A`), and Off-White neutral backgrounds (`#F5F7FA`, `#FFFFFF`). |

---

## 3. Confirmed Backend Authentication Capabilities

Inspection of `D:\fundamics_backend` (specifically `src/api/v1/auth.py`, `src/api/v1/admin/users.py`, `src/api/v1/biometric.py`, and `src/models/user.py`) confirms the following operational matrix:

| Operation | Status | Method & Path | Request Schema | Response Schema | Auth Requirement | Backend Source File |
| :--- | :---: | :--- | :--- | :--- | :---: | :--- |
| **1. Student Login** | **Implemented & Verified** | `POST /api/v1/auth/login` | `LoginRequest`<br>`{ email, password, device_info }` | `TokenResponse`<br>`{ access_token, refresh_token, token_type, expires_in_seconds }` | Public (Rate-limited: 5 req/min, 1.5s debounce) | `src/api/v1/auth.py` |
| **2. Student Self-Registration** | **Implemented & Verified** | `POST /api/v1/auth/register/student` | `StudentSelfRegisterRequest`<br>`{ name, email, phone, password, class_id, batch_id }` | `MessageResponse`<br>`{ success, message }` | Public (Creates user in `PENDING_VERIFICATION` status with auto student code) | `src/api/v1/auth.py` |
| **3. Teacher Login** | **Implemented & Verified** | `POST /api/v1/auth/login` | `LoginRequest`<br>`{ email, password, device_info }` | `TokenResponse`<br>`{ access_token, refresh_token, token_type, expires_in_seconds }` | Public. Backend checks user table; if `role == "TEACHER"`, returns token. Profile query confirms teacher code. | `src/api/v1/auth.py` |
| **4. Teacher Self-Registration** | **Missing** | *None* | *None* | *None* | N/A (Only Admin creation exists: `POST /api/v1/admin/teachers`) | `src/api/v1/admin/users.py` |
| **5. Teacher Approval Workflow** | **Missing** | *None* | *None* | *None* | N/A (Approval endpoints in `/admin/users/...` handle *Student* registrations only) | `src/api/v1/admin/users.py` |
| **6. Role-Based Access Control (RBAC)** | **Implemented & Verified** | Multiple endpoints via dependencies | Token Header | HTTP `403 Forbidden` if role mismatch | Bearer Token (`require_admin`, `require_teacher`, `require_student`) | `src/core/permissions.py` |
| **7. Teacher Profile Retrieval** | **Implemented & Verified** | `GET /api/v1/auth/me` & `GET /api/v1/teacher/me/attendance/summary` | None | `UserProfileResponse`<br>`{ id, name, email, phone, role, status, teacher_id, teacher_code }` | Bearer Token (`require_teacher` / `get_current_user`) | `src/api/v1/auth.py`, `src/api/v1/biometric.py` |
| **8. Teacher Password Recovery** | **Implemented & Verified** | `POST /api/v1/auth/forgot-password` & `POST /api/v1/auth/reset-password` | `{ email }` / `{ token, new_password }` | `MessageResponse` | Public (Role-agnostic; operates on any registered email in `users` table) | `src/api/v1/auth.py` |
| **9. Teacher Logout / Invalidation** | **Implemented & Verified** | `POST /api/v1/auth/logout` | None | `{"success": true, "message": "Logged out successfully"}` | Optional Bearer Token (Revokes `AuthSession` in PostgreSQL) | `src/api/v1/auth.py` |

---

## 4. Teacher Authentication and Approval Gaps

### What Is Confirmed and Operational
1. **Teacher Sign In:** Teachers authenticate via the exact same backend endpoint as students (`POST /api/v1/auth/login`).
2. **Teacher Identity Resolution:** Calling `GET /api/v1/auth/me` with a teacher's JWT returns:
   ```json
   {
     "id": "uuid-...",
     "name": "Manish K. Verma",
     "email": "manish.verma@fundamics.in",
     "phone": "7800001288",
     "role": "TEACHER",
     "status": "ACTIVE",
     "student_id": null,
     "teacher_id": "uuid-...",
     "student_code": null,
     "teacher_code": "TCH-2025-001"
   }
   ```
3. **Teacher Role Enforcement:** Endpoints in `src/api/v1/biometric.py` (`/teacher/me/attendance/summary`, `/teacher/me/attendance/records`) strictly verify `role == "TEACHER"` and reject students with HTTP `403 FORBIDDEN`.
4. **Password Recovery & Password Change:** Teachers can reset their forgotten password via email tokens or change their password while logged in via `/auth/change-password`.

### What Is Missing (Backend Gaps)
1. **No Public Teacher Self-Registration Endpoint:**
   - The backend has `POST /api/v1/auth/register/student` for students, but **no** `POST /api/v1/auth/register/teacher` or `POST /api/v1/teacher/apply`.
   - In the backend architecture, teachers are enrolled exclusively by administrators via `POST /api/v1/admin/teachers` (`CreateTeacherRequest` requiring admin JWT).
2. **No Teacher Approval Workflow or Queue:**
   - The admin router endpoints (`/admin/users/pending-registrations`, `/admin/users/{user_id}/approve`, `/admin/users/{user_id}/reject`) exclusively operate on Student registrations. There is no database entity or queue for pending teacher applications.
3. **Frontend Root Routing Restriction:**
   - In `RootNavigator.tsx`, the app unconditionally renders `<StudentNavigator />` whenever `isAuthenticated` is true, ignoring `userRole`. Even though `TeacherNavigator.tsx` is fully coded in the repository, a logged-in teacher is currently sent to the Student Navigator.

---

## 5. Existing API Pipeline Traces

### Pipeline A: Authentication & Session Trace

```mermaid
sequenceDiagram
    autonumber
    actor User as Student / Teacher
    participant UI as LoginScreen
    participant Context as AuthContext
    participant Service as authService
    participant Client as apiClient
    participant Storage as storageService
    participant Backend as FastAPI Backend (/api/v1)
    participant Nav as RootNavigator

    User->>UI: Enters email/identifier & password -> Clicks "Sign In"
    UI->>Context: login({ identifier, password, selectedRole })
    Context->>Service: login(credentials)
    Service->>Client: post('/auth/login', { email, password, device_info })
    Client->>Backend: HTTP POST /api/v1/auth/login
    Backend-->>Client: 200 OK: { access_token, refresh_token, token_type: "bearer" }
    Client->>Client: setToken(access_token)
    Service->>Client: get('/auth/me') with Bearer Token
    Client->>Backend: HTTP GET /api/v1/auth/me
    Backend-->>Client: 200 OK: UserProfileResponse (role, student_code / teacher_code)
    Service->>Storage: setAuthToken(access_token)
    Service->>Storage: setUserSession(user)
    Service->>Storage: setItem(refreshToken)
    Service-->>Context: return { success: true, data: { user, token } }
    Context->>Context: setAuthState({ isAuthenticated: true, user })
    Context-->>Nav: Triggers re-render (isAuthenticated: true)
    Nav->>User: Mounts Portal Navigator
```

### Pipeline B: Five-Step Student Registration Trace

```mermaid
flowchart TD
    Step1["Step 1: Student Identity\n- Name, Email, Phone, Password\n- Validated in memory\n- No API call"]
    Step2["Step 2: Parent / Guardian\n- Parent Name, Relationship, Phone\n- Validated in memory\n- No API call"]
    Step3["Step 3: Academic Course & Batch\n- Loads /academic/classes & /academic/batches\n- User selects Class & Batch\n- No submit API call"]
    Step4["Step 4: Address Information\n- Street, City, State, 6-digit PIN\n- Validated in memory\n- No API call"]
    Step5["Step 5: Review & Consent\n- Review all entered fields\n- Check mandatory consent checkbox"]
    Submit["User clicks 'Submit Application'"]
    Backend["POST /api/v1/auth/register/student\nPayload: { name, email, phone, password, class_id, batch_id }"]
    Result["Account created with status: PENDING_VERIFICATION\nConfirmation screen displayed\nDirects to ApplicationStatusScreen"]

    Step1 -->|Next| Step2
    Step2 -->|Next| Step3
    Step3 -->|Next| Step4
    Step4 -->|Next| Step5
    Step5 --> Submit
    Submit --> Backend
    Backend --> Result
```

* **Important Note:** In the current 5-step registration flow, parent details and address details are collected for institutional record keeping in the UI model, while the actual backend submission payload transmits:
  ```json
  {
    "name": "Aryan Srivastava",
    "email": "aryan@example.com",
    "phone": "9876543210",
    "password": "SecurePassword123!",
    "class_id": "19a9272b-bc31-41eb-be47-e0c7bb06c0cd",
    "batch_id": "df719a08-d9c7-4c98-a244-faa015400601"
  }
  ```
* The API request is submitted **exclusively upon clicking "Submit Application" in Step 5**.

---

## 6. Branding Assets & Reusable Design Components

### Official Brand Assets Verified on Disk

```
assets/
├── fundamics_brand.png      (1,126,965 bytes, 1774 x 887, Aspect Ratio 2.0)
│   --> Official Horizontal Wordmark with Wings. Used in SplashScreen.
├── fundamics_logo.png       (1,126,850 bytes)
│   --> Official Fundamics Brand Mark. Used in StudentProfileHeader.
├── icon.png & adaptive-icon.png (159,660 bytes)
│   --> Official App Icon.
├── splash.png               (223,552 bytes)
└── favicon.png              (10,239 bytes)
```

> [!IMPORTANT]
> Official brand marks **already exist** in `assets/fundamics_brand.png` and `assets/fundamics_logo.png`. Under no circumstances should arbitrary icons or generic educational marks replace the official logo.

### Design Tokens & Institutional Palette

| Token Name | Hex Code | Visual Semantic Role |
| :--- | :--- | :--- |
| **Deep Navy (`colors.primary` / `navy`)** | `#142B45` | Primary brand canvas, navigation headers, primary buttons, structural text |
| **Navy Deep (`colors.navyDeep`)** | `#0D1B2A` | Deepest institutional contrast, elevated overlays |
| **Emerald Green (`colors.accent` / `emerald`)** | `#168575` | Academic rigor, verified status, active tab indicator, success actions |
| **Emerald Light Container** | `#E7F4F0` | Subtle background for verified tags, success callouts, active pills |
| **Warm Gold (`colors.distinction` / `warmGold`)** | `#C5A15A` | Academic honors, distinction scorecards, ranker badges |
| **Warm Gold Container** | `rgba(197, 161, 90, 0.12)` | Subtle highlight for academic milestones and notice badges |
| **Soft Background (`colors.background`)** | `#F5F7FA` | Off-white, soft neutral canvas appropriate for long study sessions |
| **Card Surface (`colors.surface`)** | `#FFFFFF` | Crisp white card surfaces with subtle structural borders (`#E4E9F0`) |
| **Surface Variant (`colors.surfaceVariant`)** | `#EDF1F5` | Secondary surface for input fills, inactive pills, and table headers |

---

## 7. Static, Mock, and Fallback Data Identified

1. **`USE_MOCK_API` Toggle (`src/services/api/apiClient.ts`):** Controlled by `process.env.EXPO_PUBLIC_USE_MOCK === 'true'`. Currently `false` in `.env`.
2. **`MOCK_TEACHER_USER` & `MOCK_ADMIN_USER` (`src/services/api/mockData.ts`):** Used only when `USE_MOCK_API=true` or during manual testing. In live mode, `authService.login()` contacts the real backend.
3. **Academic Classes & Batches Fallback (`src/services/api/academicService.ts`):**
   - Matches genuine PostgreSQL database UUIDs:
     - Class 10 Science: `19a9272b-bc31-41eb-be47-e0c7bb06c0cd`
     - Morning Batch A: `df719a08-d9c7-4c98-a244-faa015400601`
     - Class XII Science: `65bc73ea-e64a-4a0f-9e93-1c62216683e3`
   - Registration succeeds against PostgreSQL even if listing endpoints are unreachable.
4. **Student Academic Profile Fields (`src/features/profile/screens/StudentProfileScreen.tsx`):**
   - `studentName`, `studentEmail`, `studentCode`, and `accountStatus` are fetched dynamically from `GET /api/v1/auth/me`.
   - `classOrDept` ('Enrolled Scholar') and `branchName` ('Triveni Nagar (Flagship Campus)') are session fallbacks.
   - Curriculum Board ('CBSE / ISC / ICSE') is hardcoded in the UI.
   - Academic Helpdesk contact number (`+91 76170 18888`) is a static institutional label.
5. **Student Dashboard Day-Wise Logs (`DEV_FIXTURE_SEPTEMBER_ATTENDANCE`):**
   - Fallback day-wise grid used while `GET /api/v1/student/me/attendance/logs` is queried.
6. **Student Dashboard Upcoming Classes (`upcomingClasses` in `MOCK_STUDENT_DASHBOARD`):**
   - Timetable classes are static fixtures until backend timetable scheduling is introduced.

---

## 8. Student Profile Dependency Audit

| Feature / Field | Supported in Frontend UI? | Supported by Current Backend? | Backend Endpoint & Method | Safe Action in Redesign |
| :--- | :---: | :---: | :--- | :--- |
| **Editing Student Name** | No (Read-only) | **Yes** | `PATCH /api/v1/auth/me`<br>`UpdateProfileRequest` `{ name?: str }` | Can safely be made editable via modal/inline sheet. |
| **Updating Registered Mobile** | No (Read-only) | **Yes** | `PATCH /api/v1/auth/me`<br>`UpdateProfileRequest` `{ phone?: str }` | Can safely be made editable via modal/inline sheet. |
| **Updating Registered Email** | No (Read-only) | **No** | *Forbidden* by backend schema (`extra="forbid"`) | **Must remain read-only**. Email is account identifier. |
| **Changing Password** | **Yes** (Modal) | **Yes** | `POST /api/v1/auth/change-password` | Retain & visually polish existing modal. |
| **Viewing Academic Enrollment** | **Yes** (Card) | **Partial** (`student_code` from `/auth/me`) | `GET /api/v1/auth/me` | Retain display; load class name from session. |
| **Accessing Academic Helpdesk** | **Yes** (Card) | Static | Institutional contact display | Retain institutional phone & address link. |
| **Notification Preferences** | No | **No** | *No backend endpoint exists* | **Do not add UI toggles** without backend persistence. |

---

## 9. Recommended Implementation Sequence

### Phase A: Portal Role Selection Architecture
* Introduce a clean portal entry mechanism (e.g. `PortalSelectScreen` or segmented tab in `AuthNavigator`).
* Provide two distinct paths:
  1. **Student Academic Portal** (leads to redesigned student login & registration).
  2. **Faculty / Teacher Portal** (leads to teacher authentication).
* Update `RootNavigator.tsx` to inspect `userRole`:
  - If `role === 'STUDENT'`, render `<StudentNavigator />`.
  - If `role === 'TEACHER'`, render `<TeacherNavigator />`.

### Phase B: Redesigned Student Login Screen
* Replace the generic header icon (`school-outline`) with the authentic `assets/fundamics_brand.png` or `assets/fundamics_logo.png`.
* Adopt the refreshed institutional color tokens: Deep Navy (`#142B45`), Emerald Green (`#168575`), and Soft Neutral Background (`#F5F7FA`).
* Preserve the existing error handling, status banners (`PENDING_VERIFICATION`, `PENDING_APPROVAL`, `REJECTED`), and deep link paths (`ForgotPassword`, `Register`, `ApplicationStatus`).

### Phase C: Teacher Authentication Experience
* Connect to confirmed backend capabilities:
  - Email + Password login via `POST /api/v1/auth/login`.
  - Profile retrieval via `GET /api/v1/auth/me` (verifying `role === "TEACHER"`).
  - Password recovery via `POST /api/v1/auth/forgot-password` and `POST /api/v1/auth/reset-password`.
* Connect successful teacher authentication to `TeacherNavigator.tsx`.

### Phase D: Teacher Registration & Onboarding Strategy
* **Backend Reality:** There is no self-registration endpoint for teachers.
* **Safe Implementation:**
  - Create a "Teacher Onboarding / Faculty Assistance" screen that explains the institutional onboarding protocol.
  - Inform faculty that teaching accounts are provisioned directly by the Academic Directorate / Lucknow Campus Administration.
  - Provide an official contact channel or inquiry form to the campus office (`+91 7617018888`, `faculty@fundamics.in`).

### Phase E: Redesigned Student Profile Screen
* Retain the existing tested `authService.getProfile()` and `authService.changePassword()` API pipelines.
* Wire the supported `PATCH /api/v1/auth/me` endpoint to enable editing of the student's **Name** and **Mobile Number**.
* Strictly keep the registered **Email** and **Student ID** read-only.
* Refactor visual cards using the deep navy, emerald, and gold design system.

### Phase F: Redesigned Five-Step Student Registration Flow
* Refactor the 5-step registration wizard UI with enhanced stepper indicators, cleaner cards, and responsive input spacing.
* Preserve the existing step-by-step validation logic and the Step 5 submission payload contract (`POST /api/v1/auth/register/student`).
* Preserve the dynamic class and batch loading via `academicService`.

### Phase G: Automated Regression Testing
* Execute the full Node.js test runner (`npm test`) and TypeScript verification (`npm run typecheck`).
* Update or extend test contracts to cover teacher authentication and portal selection.

---

## 10. Required Regression Tests

1. **Authentication API Contract Tests:**
   - Verify `POST /api/v1/auth/login` payload mapping with email and password.
   - Verify `GET /api/v1/auth/me` profile resolution for both `STUDENT` and `TEACHER` roles.
   - Verify token persistence in `storageService` and Bearer token injection in `apiClient`.
2. **Registration Workflow Tests (`tests/student_registration_workflow.test.js`):**
   - Multi-step validation for Steps 1 through 5.
   - Prevention of premature API submission before Step 5 consent.
   - Verification that PostgreSQL class and batch UUIDs remain intact.
3. **Password Recovery Tests (`tests/password_recovery_contract.test.js`):**
   - Verification of `POST /api/v1/auth/forgot-password` and `POST /api/v1/auth/reset-password`.
   - Length constraint validation (8–128 characters) and password matching checks.
4. **Visual Polish & Navigation Tests (`tests/visual_polish_phase1.test.js` & `student_app_redesign_verification.test.js`):**
   - Palette token compliance (`#142B45`, `#168575`, `#C5A15A`, `#F5F7FA`).
   - 5-tab student navigation structure.
   - 5-tab teacher navigation structure.
5. **Role Separation Verification:**
   - Confirm that student accounts cannot access teacher tab routes.
   - Confirm that teacher accounts navigate to `TeacherNavigator` with attendance and circulars.

---

## 11. Risks and Unresolved Questions

1. **Test Assertion Conflict on Role Selector:**
   - Existing test `tests/student_registration_workflow.test.js` line 61 explicitly asserts that `LoginScreen.tsx` must NOT contain a `ROLES` selector or teacher role option in the student login screen.
   - *Resolution Strategy:* Teacher login must be implemented via a dedicated `TeacherLoginScreen` reached through a Portal Selection screen or by updating the test contract in coordination with the design requirement.
2. **Teacher Self-Registration Gaps on Backend:**
   - The backend currently has **no public endpoint** for teacher registration and **no admin approval queue** for teachers.
   - *Risk:* If the UI implements a full multi-step teacher registration form without a backend endpoint, it would have to submit to a mock or throw 404s.
   - *Resolution:* Implement teacher portal entry as an administrative credential login, with an institutional "Request Faculty Credentials" contact path until backend endpoints are delivered.
3. **Missing Profile Data in `/auth/me`:**
   - The backend `UserProfileResponse` DTO includes `student_code` and `teacher_code`, but does not join the `class_name` or `branch_name`.
   - *Resolution:* Maintain the existing client-side derivation from the active session or query `academicService` to resolve class names gracefully.
4. **Expo SecureStore Availability on Web:**
   - `expo-secure-store` is native-only (iOS Keychain / Android Keystore). The existing fallback to `localStorage` in `storageService.ts` works well for web development and must be preserved.

