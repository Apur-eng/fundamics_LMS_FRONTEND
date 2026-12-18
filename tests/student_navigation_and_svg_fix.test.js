const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Fundamics LMS — Student Web Navigation & Animated SVG Compatibility Fixes', async (t) => {
  const rootDir = path.resolve(__dirname, '..');
  const rootNavSrc = fs.readFileSync(path.join(rootDir, 'src/app/navigation/RootNavigator.tsx'), 'utf8');
  const studentNavSrc = fs.readFileSync(path.join(rootDir, 'src/app/navigation/StudentNavigator.tsx'), 'utf8');
  const tabBarSrc = fs.readFileSync(path.join(rootDir, 'src/app/navigation/StudentFloatingTabBar.tsx'), 'utf8');
  const elementsSrc = fs.readFileSync(path.join(rootDir, 'src/features/dashboard/components/StudentHomeElements.tsx'), 'utf8');

  await t.test('1. RootNavigator defines role-scoped linking & NavigationContainer key', () => {
    assert.ok(rootNavSrc.includes('key={authScope}'), 'NavigationContainer must re-key on auth role transitions');
    for (const routePath of [
      "StudentAttendanceTab: 'attendance'",
      "StudentStudyMaterialTab: 'materials'",
      "StudentResultsTab: 'results'",
      "StudentNotificationsTab: 'notices'",
      "StudentProfile: 'profile'",
    ]) {
      assert.ok(rootNavSrc.includes(routePath), `Student linking must map ${routePath}`);
    }
  });

  await t.test('2. StudentFloatingTabBar prevents full-page reload on web anchor clicks', () => {
    assert.ok(tabBarSrc.includes('e.preventDefault?.()'), 'Web anchor left-click must call preventDefault before SPA navigation');
    assert.ok(tabBarSrc.includes("pointerEvents: 'none'"), 'Active indicator must use style.pointerEvents instead of deprecated prop');
    assert.ok(!tabBarSrc.includes('pointerEvents="none"'), 'Must not pass deprecated pointerEvents JSX prop');
  });

  await t.test('3. StudentNavigator supports browser history & safe back fallback', () => {
    assert.ok(studentNavSrc.includes('backBehavior="history"'), 'Student Tab.Navigator must preserve tab history for browser back/forward');
    assert.ok(studentNavSrc.includes('navigation.canGoBack()'), 'Stack screen back wrappers must fallback when directly loaded');
  });

  await t.test('4. AttendanceRing strips collapsable on web before SVG Circle DOM rendering', () => {
    assert.ok(elementsSrc.includes('SvgCircleWeb'), 'Web Circle wrapper must exist to intercept Animated props');
    assert.ok(elementsSrc.includes('collapsable: _collapsable'), 'Web Circle wrapper must omit collapsable before forwarding to react-native-svg Circle');
    assert.ok(elementsSrc.includes("Platform.OS === 'web' ? SvgCircleWeb : Circle"), 'Native platforms must continue using native Animated Circle');
  });

  await t.test('5. Linking state resolution round-trips all Student routes cleanly', () => {
    const { getStateFromPath, getPathFromState } = require(path.join(rootDir, 'node_modules/@react-navigation/core'));
    const studentConfig = {
      initialRouteName: 'StudentTabs',
      screens: {
        StudentTabs: {
          path: '',
          initialRouteName: 'StudentDashboardTab',
          screens: {
            StudentDashboardTab: '',
            StudentAttendanceTab: 'attendance',
            StudentStudyMaterialTab: 'materials',
            StudentResultsTab: 'results',
            StudentNotificationsTab: 'notices',
          },
        },
        StudentProfile: 'profile',
        StudentAttendance: 'attendance-register',
        StudentStudyMaterial: 'study-materials',
      },
    };

    for (const expectedPath of ['/', '/attendance', '/materials', '/results', '/notices', '/profile']) {
      const state = getStateFromPath(expectedPath, studentConfig);
      assert.ok(state, `Path ${expectedPath} must resolve to valid navigation state`);
      assert.equal(getPathFromState(state, studentConfig), expectedPath, `State for ${expectedPath} must serialize cleanly`);
    }
  });
});
