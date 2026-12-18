const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Fundamics LMS — Dashboard Ionicons Font Loading and Import Verification', async (t) => {
  const rootDir = path.resolve(__dirname, '..');

  await t.test('1. Root-level font preloading in App.tsx', () => {
    const appSrc = fs.readFileSync(path.join(rootDir, 'App.tsx'), 'utf8');

    // useFonts hook and Ionicons font asset imported
    assert.ok(appSrc.includes("import { useFonts } from 'expo-font'"), 'App.tsx must import useFonts from expo-font');
    assert.ok(appSrc.includes("import Ionicons from '@expo/vector-icons/Ionicons'"), 'App.tsx must import Ionicons from @expo/vector-icons/Ionicons');
    assert.ok(appSrc.includes('...Ionicons.font'), 'App.tsx must spread Ionicons.font into useFonts');

    // Startup flow & splash guard
    assert.ok(appSrc.includes('!fontsLoaded && !fontError'), 'App.tsx must hold on splash until fonts are ready or errored');
    assert.ok(appSrc.includes('<SplashScreen standalone />'), 'App.tsx must render standalone splash during font loading');
    assert.ok(appSrc.includes('fontError'), 'App.tsx must explicitly handle fontError so the app does not hang blank');
  });

  await t.test('2. Direct Ionicons subpath imports in affected dashboard components', () => {
    const performanceCardSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/StudentPerformanceCard.tsx'),
      'utf8'
    );
    const recentActivityCardSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/StudentRecentActivityCard.tsx'),
      'utf8'
    );
    const attendanceCardSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/StudentAttendanceSummaryCard.tsx'),
      'utf8'
    );
    const profileHeaderSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/StudentProfileHeader.tsx'),
      'utf8'
    );
    const dashboardScreenSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/DashboardFrame.tsx'),
      'utf8'
    );

    assert.ok(
      performanceCardSrc.includes("import Ionicons from '@expo/vector-icons/Ionicons'"),
      'StudentPerformanceCard must use direct Ionicons import'
    );
    assert.ok(
      recentActivityCardSrc.includes("import Ionicons from '@expo/vector-icons/Ionicons'"),
      'StudentRecentActivityCard must use direct Ionicons import'
    );
    assert.ok(
      attendanceCardSrc.includes("import Ionicons from '@expo/vector-icons/Ionicons'"),
      'StudentAttendanceSummaryCard must use direct Ionicons import'
    );
    assert.ok(
      profileHeaderSrc.includes("import Ionicons from '@expo/vector-icons/Ionicons'"),
      'StudentProfileHeader must use direct Ionicons import'
    );
    assert.ok(
      dashboardScreenSrc.includes("import Ionicons from '@expo/vector-icons/Ionicons'"),
      'DashboardFrame must use direct Ionicons import'
    );
  });

  await t.test('3. Verification of icon names in installed Ionicons glyph map', () => {
    const glyphMap = require(path.join(
      rootDir,
      'node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/Ionicons.json'
    ));

    const verifiedIcons = [
      'ribbon-outline',
      'trending-up',
      'trending-down',
      'time-outline',
      'library-outline',
      'notifications-outline',
      'chevron-forward',
      'calendar-outline',
      'cloud-offline-outline',
    ];

    for (const icon of verifiedIcons) {
      assert.ok(
        icon in glyphMap,
        `Icon "${icon}" must exist in the official Ionicons glyph map`
      );
    }
  });

  await t.test('4. Preservation of container styling tokens for dashboard icons', () => {
    const performanceCardSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/StudentPerformanceCard.tsx'),
      'utf8'
    );
    const recentActivityCardSrc = fs.readFileSync(
      path.join(rootDir, 'src/features/dashboard/components/StudentRecentActivityCard.tsx'),
      'utf8'
    );

    // Pale blue wrapper token
    assert.ok(
      performanceCardSrc.includes('colors.iconBlueBg'),
      'StudentPerformanceCard must preserve iconBlueBg token'
    );
    assert.ok(
      recentActivityCardSrc.includes('colors.iconBlueBg'),
      'StudentRecentActivityCard must preserve iconBlueBg token'
    );

    // Pale amber wrapper token
    assert.ok(
      recentActivityCardSrc.includes('colors.iconAmberBg'),
      'StudentRecentActivityCard must preserve iconAmberBg token'
    );
  });
});

