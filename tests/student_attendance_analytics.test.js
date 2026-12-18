const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../src/features/attendance/attendanceAnalytics.ts'), 'utf8');
const moduleContext = { exports: {} };
vm.runInNewContext(ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, moduleContext);
const { period, dayStatus, recovery, monthOffset, shiftDay } = moduleContext.exports;

test('weighted dated sessions span months and use the overall late and excused rules', () => {
  const logs = {
    '2026-11': { records: [{ date: '2026-11-30', status: 'PRESENT', sessionCount: 4 }] },
    '2026-12': { records: ['ABSENT', 'LATE', 'EXCUSED', 'OFF'].map(status => ({ date: '2026-12-01', status })) },
  };
  const result = period(logs, '2026-11-30', '2026-12-01');
  assert.equal(result.total, 7);
  assert.equal(result.attended, 5);
  assert.equal(result.rate.toFixed(1), '71.4');
  assert.equal(period(logs, '2026-12-02', '2026-12-05').rate, undefined);
  assert.equal(period({}, '2026-12-01', '2026-12-01').state, 'Loading');
  assert.equal(period({ '2026-12': null }, '2026-12-01', '2026-12-01').state, 'Unavailable');
  assert.equal(monthOffset('2026-01', -1), '2025-12');
  assert.equal(shiftDay('2024-03-01', -1), '2024-02-29');
});

test('recovery requires reconcilable counts, an attainable target and a known denominator', () => {
  const summary = { total_working_days: 7, present_days: 4, absent_days: 2, late_days: 1, excused_days: 0, attendance_percentage: 71.43 };
  assert.equal(recovery(summary, 75), 1);
  assert.equal(recovery(summary, 70), 0);
  for (const target of [undefined, 0, 100]) assert.equal(recovery(summary, target), undefined);
  for (const change of [{ excused_days: 1 }, { attendance_percentage: 70 }, { total_working_days: 0 }])
    assert.equal(recovery({ ...summary, ...change }, 75), undefined);
});

test('daily indicators distinguish mixed sessions, missing dates and published closures', () => {
  assert.equal(dayStatus([], '2026-12-06', '2026-12-07'), 'Unrecorded');
  assert.equal(dayStatus([], '2026-12-08', '2026-12-07'), 'Upcoming');
  assert.equal(dayStatus([{ status: 'OFF' }], '2026-12-08', '2026-12-07'), 'No class');
  assert.equal(dayStatus([{ status: 'PRESENT' }, { status: 'LATE' }], '2026-12-06', '2026-12-07'), 'Mixed');
});
