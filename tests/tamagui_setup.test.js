const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Fundamics LMS — Tamagui Design System Initialization Verification', async (t) => {
  const rootDir = path.resolve(__dirname, '..');

  await t.test('1. Tamagui packages are present in dependencies', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));

    assert.ok(pkg.dependencies.tamagui, 'package.json must contain tamagui');
    assert.ok(pkg.dependencies['@tamagui/config'], 'package.json must contain @tamagui/config');
  });

  await t.test('2. tamagui.config.ts exists and configures createTamagui', () => {
    const configPath = path.join(rootDir, 'tamagui.config.ts');
    assert.ok(fs.existsSync(configPath), 'tamagui.config.ts must exist at project root');

    const configContent = fs.readFileSync(configPath, 'utf8');
    assert.ok(configContent.includes("from 'tamagui'"), 'Must import from tamagui');
    assert.ok(configContent.includes("from '@tamagui/config'"), 'Must import config preset');
    assert.ok(configContent.includes('createTamagui('), 'Must invoke createTamagui');
    assert.ok(configContent.includes('export const tamaguiConfig'), 'Must export tamaguiConfig');
  });

  await t.test('3. StateProvider wraps component tree in TamaguiProvider', () => {
    const stateProviderPath = path.join(rootDir, 'src/app/providers/StateProvider.tsx');
    const stateProviderContent = fs.readFileSync(stateProviderPath, 'utf8');

    assert.ok(stateProviderContent.includes("import { TamaguiProvider } from 'tamagui'"), 'Must import TamaguiProvider');
    assert.ok(stateProviderContent.includes('tamaguiConfig'), 'Must import tamaguiConfig');
    assert.ok(stateProviderContent.includes('<TamaguiProvider config={tamaguiConfig}'), 'Must wrap tree in TamaguiProvider');
  });

  await t.test('4. Tamagui runtime config evaluates successfully', () => {
    const { config } = require('@tamagui/config');
    const { createTamagui } = require('tamagui');

    const appConfig = createTamagui(config);
    assert.ok(appConfig, 'Tamagui config must evaluate to a truthy object');
    assert.ok(appConfig.themes, 'Tamagui config must define themes');
    assert.ok(appConfig.tokens, 'Tamagui config must define tokens');
  });
});

