const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

test('student reads share requests, expire, refresh explicitly and reset at session boundaries', async () => {
  const source = fs.readFileSync(require.resolve('../src/services/api/apiClient.ts'), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
  } });
  let now = 0;
  const context = { exports: {}, process: { env: {} }, Date: { now: () => now },
    require: name => {
      assert.equal(name, 'react-native');
      return { Platform: { OS: 'web' } };
    } };
  vm.runInNewContext(compiled.outputText, context);
  const { apiClient } = context.exports;
  let calls = 0;
  apiClient.get = async () => ({ data: ++calls });
  apiClient.setToken('first');
  const endpoint = '/student/me/results';
  const initial = apiClient.getStudentRead(endpoint);
  assert.equal(apiClient.getStudentRead(endpoint), initial);
  await initial;
  assert.equal((await apiClient.getStudentRead(endpoint)).data, 1);
  assert.equal((await apiClient.getStudentRead(endpoint, true)).data, 2);
  now += 31_000;
  assert.equal((await apiClient.getStudentRead(endpoint)).data, 3);
  apiClient.setToken(null);
  apiClient.setToken('second');
  assert.equal((await apiClient.getStudentRead(endpoint)).data, 4);
  apiClient.get = async () => { throw new Error('offline'); };
  await assert.rejects(apiClient.getStudentRead(endpoint, true), /offline/);
  apiClient.get = async () => ({ data: ++calls });
  assert.equal((await apiClient.getStudentRead(endpoint)).data, 5);
});
