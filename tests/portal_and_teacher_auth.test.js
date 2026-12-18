const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Fundamics LMS — Portal Selection, Teacher Authentication & Role Routing Tests', async (t) => {
  const rootDir = path.resolve(__dirname, '..');

  await t.test('1. Portal selection route accessibility and brand design tokens', () => {
    const portalSelectScreen = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/PortalSelectScreen.tsx'),
      'utf8'
    );
    const authNav = fs.readFileSync(
      path.join(rootDir, 'src/app/navigation/AuthNavigator.tsx'),
      'utf8'
    );
    const splashScreen = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/SplashScreen.tsx'),
      'utf8'
    );
    const authIndex = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/index.ts'),
      'utf8'
    );

    // Screen export & navigation registration
    assert.ok(authIndex.includes("export * from './screens/PortalSelectScreen'"), 'Must export PortalSelectScreen');
    assert.ok(authNav.includes('name="PortalSelect"'), 'AuthNavigator must register PortalSelect');
    assert.ok(splashScreen.includes("'PortalSelect'"), 'SplashScreen must transition to PortalSelect');

    // Navigation targets
    assert.ok(portalSelectScreen.includes("navigation.navigate('Login')"), 'Must link to Student Login');
    assert.ok(portalSelectScreen.includes("navigation.navigate('TeacherLogin')"), 'Must link to Teacher Login');

    // Branding & palette
    assert.ok(portalSelectScreen.includes('fundamics_brand.png'), 'Must display official Fundamics brand asset');
    assert.ok(portalSelectScreen.includes('colors.primary') || portalSelectScreen.includes('#142B45'), 'Must use institutional navy');
    assert.ok(portalSelectScreen.includes('colors.iconEmerald') || portalSelectScreen.includes('colors.accent') || portalSelectScreen.includes('#168575'), 'Must use emerald green');
    assert.ok(portalSelectScreen.includes('colors.primaryContainer'), 'Student portal uses the primary action surface');
    assert.ok(portalSelectScreen.includes('Student portal'));
    assert.ok(portalSelectScreen.includes('Faculty portal'));
  });

  await t.test('2. Student login preserves existing registration and password recovery routes', () => {
    const loginScreen = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/LoginScreen.tsx'),
      'utf8'
    );

    // Preserved navigation
    assert.ok(loginScreen.includes("navigation.navigate('Register')"), 'Must retain registration route');
    assert.ok(loginScreen.includes("navigation.navigate('ForgotPassword'"), 'Must retain forgot password route');
    assert.ok(loginScreen.includes("navigation.navigate('ApplicationStatus'"), 'Must retain application status route');
    assert.ok(loginScreen.includes("navigation.navigate('PortalSelect')"), 'Must allow switching back to Portal selection');

    // Preserved backend status handling
    assert.ok(loginScreen.includes('PENDING_VERIFICATION'), 'Must handle student unverified email status');
    assert.ok(loginScreen.includes('PENDING_APPROVAL'), 'Must handle student pending approval status');
    assert.ok(loginScreen.includes('REJECTED'), 'Must handle student rejected application status');
  });

  await t.test('3. Teacher login connects to the backend authentication pipeline', () => {
    const teacherLoginScreen = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/TeacherLoginScreen.tsx'),
      'utf8'
    );
    const authNav = fs.readFileSync(
      path.join(rootDir, 'src/app/navigation/AuthNavigator.tsx'),
      'utf8'
    );

    // Navigation registration
    assert.ok(authNav.includes('name="TeacherLogin"'), 'AuthNavigator must register TeacherLogin');

    // Authenticates through AuthContext login with selectedRole: TEACHER
    assert.ok(teacherLoginScreen.includes('login({'), 'Must call login with credentials');
    assert.ok(teacherLoginScreen.includes("selectedRole: 'TEACHER'"), "Must pass selectedRole: 'TEACHER'");

    // Input fields & toggles
    assert.ok(teacherLoginScreen.includes('keyboardType="email-address"'), 'Must have email input');
    assert.ok(teacherLoginScreen.includes('isPassword'), 'Must support password input field');

    // Actions
    assert.ok(teacherLoginScreen.includes("navigation.navigate('ForgotPassword'"), 'Must offer Forgot Password');
    assert.ok(teacherLoginScreen.includes("returnScreen: 'TeacherLogin'"), 'Must pass returnScreen to Forgot Password');
    assert.ok(teacherLoginScreen.includes("navigation.navigate('TeacherOnboarding')"), 'Must link to Faculty Onboarding guidance');
  });

  await t.test('4. Role validation succeeds for TEACHER and rejects mismatched roles', () => {
    const authServiceSrc = fs.readFileSync(
      path.join(rootDir, 'src/services/api/authService.ts'),
      'utf8'
    );

    // Profile verification
    assert.ok(authServiceSrc.includes("credentials.selectedRole === 'TEACHER'"), 'Must check selectedRole TEACHER');
    assert.ok(authServiceSrc.includes("profile.role !== 'TEACHER'"), 'Must detect non-teacher profile in teacher portal');
    assert.ok(authServiceSrc.includes('storageService.clearAuth()'), 'Must purge session and tokens on role mismatch');
    assert.ok(authServiceSrc.includes("'ROLE_MISMATCH'"), "Must throw ApiError with code 'ROLE_MISMATCH'");
  });

  await t.test('5. Student role receives an explicit mismatch error when attempting teacher login', () => {
    const authServiceSrc = fs.readFileSync(
      path.join(rootDir, 'src/services/api/authService.ts'),
      'utf8'
    );
    const teacherLoginSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/TeacherLoginScreen.tsx'),
      'utf8'
    );

    // authService error copy
    assert.ok(
      authServiceSrc.includes('This account is registered as a Student') ||
      authServiceSrc.includes('Student Academic Portal'),
      'authService must provide specific guidance when student signs in to faculty portal'
    );

    // TeacherLoginScreen handling
    assert.ok(teacherLoginSrc.includes('isRoleMismatch'), 'TeacherLoginScreen must track role mismatch state');
    assert.ok(teacherLoginSrc.includes("navigation.navigate('Login'"), 'TeacherLoginScreen must allow jumping directly to Student Portal');
  });

  await t.test('6. Teacher role receives an explicit mismatch error when attempting student login', () => {
    const authServiceSrc = fs.readFileSync(
      path.join(rootDir, 'src/services/api/authService.ts'),
      'utf8'
    );
    const loginSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/LoginScreen.tsx'),
      'utf8'
    );

    // authService error copy
    assert.ok(
      authServiceSrc.includes('Faculty member') ||
      authServiceSrc.includes('Teacher / Faculty Portal'),
      'authService must provide specific guidance when teacher signs in to student portal'
    );

    // LoginScreen handling
    assert.ok(loginSrc.includes('isFacultyAccount'), 'LoginScreen must track role mismatch state');
    assert.ok(loginSrc.includes("navigation.navigate('TeacherLogin'"), 'LoginScreen must allow jumping directly to Faculty Portal');
  });

  await t.test('7. Authenticated teacher session mounts TeacherNavigator', () => {
    const rootNavSrc = fs.readFileSync(
      path.join(rootDir, 'src/app/navigation/RootNavigator.tsx'),
      'utf8'
    );

    assert.ok(rootNavSrc.includes("userRole === 'TEACHER'"), 'RootNavigator must check userRole === TEACHER');
    assert.ok(rootNavSrc.includes('<TeacherNavigator />'), 'RootNavigator must render TeacherNavigator');
    assert.ok(rootNavSrc.includes("import { TeacherNavigator } from './TeacherNavigator'"), 'Must import TeacherNavigator');
  });

  await t.test('8. Authenticated student session mounts StudentNavigator', () => {
    const rootNavSrc = fs.readFileSync(
      path.join(rootDir, 'src/app/navigation/RootNavigator.tsx'),
      'utf8'
    );

    assert.ok(rootNavSrc.includes("userRole === 'STUDENT'"), 'RootNavigator must check userRole === STUDENT');
    assert.ok(rootNavSrc.includes('<StudentNavigator />'), 'RootNavigator must render StudentNavigator');
  });

  await t.test('9. Missing or unapproved accounts receive truthful messaging and admin restriction', () => {
    const onboardingSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/TeacherOnboardingScreen.tsx'),
      'utf8'
    );
    const restrictedSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/AccessRestrictedScreen.tsx'),
      'utf8'
    );
    const rootNavSrc = fs.readFileSync(
      path.join(rootDir, 'src/app/navigation/RootNavigator.tsx'),
      'utf8'
    );

    // Teacher onboarding explains no public self-registration
    assert.ok(onboardingSrc.includes('+91 7617018888'), 'Must provide academic directorate contact phone');
    assert.ok(onboardingSrc.includes('faculty@fundamics.in') || onboardingSrc.includes('admin@fundamics.in'), 'Must provide official support email');
    assert.ok(
      onboardingSrc.includes('provisioned') || onboardingSrc.includes('Faculty credentials are created'),
      'Must truthfully explain directorate provisioning'
    );

    // AccessRestrictedScreen for Admin or unsupported role
    assert.ok(rootNavSrc.includes('<AccessRestrictedScreen'), 'RootNavigator must route non-student/teacher roles to AccessRestrictedScreen');
    assert.ok(!rootNavSrc.includes('<AdminNavigator'), 'RootNavigator must NOT mount AdminNavigator directly');
    assert.ok(restrictedSrc.includes('logout'), 'AccessRestrictedScreen must provide sign out action');
  });

  await t.test('10. Password recovery remains functional across both portals', () => {
    const forgotSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/auth/screens/ForgotPasswordScreen.tsx'),
      'utf8'
    );
    const authServiceSrc = fs.readFileSync(
      path.join(rootDir, 'src/services/api/authService.ts'),
      'utf8'
    );

    // Return destination support
    assert.ok(forgotSrc.includes('route.params?.returnScreen'), 'Must read returnScreen param');
    assert.ok(forgotSrc.includes("returnScreen === 'TeacherLogin'"), 'Must handle TeacherLogin return destination');

    // Preserved API integration
    assert.ok(authServiceSrc.includes("'/auth/forgot-password'"), 'Must maintain forgot-password backend contract');
    assert.ok(authServiceSrc.includes("'/auth/reset-password'"), 'Must maintain reset-password backend contract');
    assert.ok(forgotSrc.includes("navigation.navigate('ResetPassword'"), 'Must link to ResetPasswordScreen');
  });
});
