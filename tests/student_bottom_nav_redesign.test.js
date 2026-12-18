const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Fundamics LMS — Student Floating Bottom Tab Navigation Redesign', async (t) => {
  const rootDir = path.resolve(__dirname, '..');
  const navSrc = fs.readFileSync(path.join(rootDir, 'src/app/navigation/StudentNavigator.tsx'), 'utf8');
  const barSrc = fs.readFileSync(path.join(rootDir, 'src/app/navigation/StudentFloatingTabBar.tsx'), 'utf8');

  await t.test('1. Preserves all 5 existing destinations and exact non-truncated labels', () => {
    for (const route of [
      'StudentDashboardTab',
      'StudentAttendanceTab',
      'StudentStudyMaterialTab',
      'StudentResultsTab',
      'StudentNotificationsTab',
    ]) {
      assert.ok(navSrc.includes(route), `Route ${route} must be preserved`);
    }

    for (const label of ["tabBarLabel: 'Home'", "tabBarLabel: 'Attendance'", "tabBarLabel: 'Materials'", "tabBarLabel: 'Results'", "tabBarLabel: 'Notices'"]) {
      assert.ok(navSrc.includes(label), `Exact label ${label} must exist`);
    }

    // Never rename Attendance to Days or Materials to Library
    assert.ok(!navSrc.includes("'Days'"), "Must not rename Attendance to 'Days'");
    assert.ok(!navSrc.includes("'Library'"), "Must not rename Materials to 'Library'");
  });

  await t.test('2. Filled icons when active and outline icons when inactive exist in Ionicons glyph map', () => {
    const glyphMap = require(path.join(
      rootDir,
      'node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/Ionicons.json'
    ));

    const iconPairs = [
      ['home', 'home-outline'],
      ['calendar', 'calendar-outline'],
      ['book', 'book-outline'],
      ['stats-chart', 'stats-chart-outline'],
      ['notifications', 'notifications-outline'],
    ];

    for (const [filled, outline] of iconPairs) {
      assert.ok(filled in glyphMap, `Filled icon ${filled} must exist in Ionicons`);
      assert.ok(outline in glyphMap, `Outline icon ${outline} must exist in Ionicons`);
      assert.ok(navSrc.includes(`'${filled}'`), `Navigator must use filled icon ${filled}`);
      assert.ok(navSrc.includes(`'${outline}'`), `Navigator must use outline icon ${outline}`);
    }
  });

  await t.test('3. Floating pill container and #172433 active tab styling specs', () => {
    const tokens = fs.readFileSync(path.join(rootDir, 'src/theme/studentDashboard.ts'), 'utf8');
    assert.ok(tokens.includes("activeTab: '#172433'") && barSrc.includes('ACTIVE_NAVY_BG = c.activeTab'), 'Active tab must use #172433');
    assert.ok(barSrc.includes('ACTIVE_FG = c.light') && tokens.includes("light: '#FFFFFF'"), 'Active foreground must be #FFFFFF');
    assert.ok(barSrc.includes('backgroundColor: c.light'), 'Light mode pill background must be white');
    assert.ok(barSrc.includes('borderRadius: metrics.barHeight / 2'), 'Outer container must have fully rounded pill corners');
    assert.ok(barSrc.includes('insets.bottom'), 'Safe-area bottom inset must be handled');
    assert.ok(barSrc.includes('insets.left') && barSrc.includes('insets.right'), 'Safe-area horizontal insets must be handled');
  });

  await t.test('4. Subtle 200-250ms transition and reduced-motion support without bounce or gradients', () => {
    assert.ok(barSrc.includes('TRANSITION_DURATION_MS = 220'), 'Transition duration must be 200-250ms');
    assert.ok(barSrc.includes('useReducedMotion'), 'Must respect reduced-motion preference');
    assert.ok(!barSrc.includes('Animated.spring'), 'Must not use bouncing spring animations');
    assert.ok(!barSrc.includes('LinearGradient'), 'Must not introduce gradients');
  });

  await t.test('5. Responsive metrics fit all target mobile viewports (320, 360, 379, 390, 430)', () => {
    const ts = require('typescript');
    const vm = require('node:vm');
    const moduleSource = ts.transpileModule(barSrc, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;
    const context = { exports: {}, require: (id) => id === 'react-native' ? {
      Platform: { OS: 'web', select: () => ({}) }, StyleSheet: { create: value => value },
    } : { dashboardColors: {} } };
    vm.runInNewContext(moduleSource, context);
    for (const width of [320, 360, 375, 379, 390, 414, 430, 768, 1280]) {
      const metrics = context.exports.getFloatingTabMetrics(width);
      assert.ok(metrics.horizontalMargin >= 12 && metrics.horizontalMargin <= 16);
      assert.ok(metrics.barHeight >= 64 && metrics.barHeight <= 74);
      assert.ok(metrics.activeRadius >= 16 && metrics.activeRadius <= 20);
      const innerWidth = Math.min(540, width - 2 * metrics.horizontalMargin) - 2 * metrics.pillPaddingX;
      assert.ok(innerWidth / 5 >= 44);
    }
  });
});
