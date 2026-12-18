const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');

function load(file, imports = {}) {
  const source = fs.readFileSync(require.resolve(file), 'utf8');
  const scope = { exports: {}, require: name => imports[name] || {} };
  vm.runInNewContext(ts.transpileModule(source, {compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
  }}).outputText, scope);
  return scope.exports;
}
const service = load('../src/services/api/studentService.ts');
const { academicRecord, trendFor, previousComparable } = load('../src/features/results/resultAnalytics.ts',
  { '../../services/api/studentService': service });
const exam = (id, score, max, date) => ({
  exam_id:id,exam_name:id,exam_date:date,total_marks_obtained:score,total_max_marks:max,
  overall_percentage:max ? 100*score/max : 0,results:[],
});

test('overall average gives each evaluated exam equal weight and undated scores stay off the chart', () => {
  const a=exam('a',5,10,'2026-11-01'), b=exam('b',100,100,'2026-11-02'), undated=exam('c',0,50,null);
  const model=academicRecord([a,b,a,undated,exam('pending',0,0,'2026-12-01')]);
  assert.equal(model.exams.length,4);
  assert.equal(model.metrics.testsCompleted,3);
  assert.equal(model.metrics.averageScore,50);
  assert.equal(model.lowest,0);
  assert.equal(model.change,50);
  assert.equal(trendFor(model,'').length,2);
  assert.equal(model.breakdown.length,0);
  assert.equal(academicRecord([b]).change,undefined);
  assert.equal(academicRecord([a,{...b,exam_date:a.exam_date}]).change,undefined);
});

test('subject scope uses published subject marks and only compares exams with matching subjects', () => {
  const a=exam('a',75,100,'2026-11-01'),b=exam('b',80,100,'2026-11-02');
  a.results=[{subject_id:'m',subject_name:'Math',marks_obtained:5,max_marks:10}];
  b.results=[{subject_id:'m',subject_name:'Math',marks_obtained:80,max_marks:100}];
  const record=academicRecord([a,b]);
  assert.equal(record.breakdown[0].score,85);
  assert.equal(record.breakdown[0].max,110);
  assert.deepEqual(Array.from(trendFor(record,'m'), p => p.percentage),[50,80]);
  assert.equal(previousComparable(record,b).exam_id,'a');
  assert.equal(previousComparable(record,{...b,results:[]}),undefined);
});
