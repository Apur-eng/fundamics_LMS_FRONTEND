const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function readPngHeader(filePath) {
  const buf = fs.readFileSync(filePath);
  const signature = buf.subarray(0, 8).toString('hex');
  assert.equal(signature, '89504e470d0a1a0a', `${filePath} must be a valid PNG file`);
  const ihdr = buf.subarray(12, 16).toString('ascii');
  assert.equal(ihdr, 'IHDR', `${filePath} must start with IHDR chunk`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bitDepth: buf.readUInt8(24),
    colorType: buf.readUInt8(25), // 2 = RGB opaque, 6 = RGBA with alpha
  };
}

test('Fundamics LMS — Expo Branding, App Icons, Favicon & PWA Verification', async (t) => {
  const rootDir = path.resolve(__dirname, '..');
  const appConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'app.json'), 'utf8')).expo;

  await t.test('1. Preserves core Expo, EAS, iOS, and Android identifiers', () => {
    assert.equal(appConfig.name, 'Fundamics LMS');
    assert.equal(appConfig.slug, 'apurv-singh');
    assert.equal(appConfig.ios.bundleIdentifier, 'com.fundamics.lms');
    assert.equal(appConfig.android.package, 'com.fundamics.lms');
    assert.equal(appConfig.extra.eas.projectId, '3c923ee7-e132-4276-a9c1-fe6963483605');
    assert.equal(appConfig.owner, 'apurvsingh21s-team');
  });

  await t.test('2. Native icon, Android adaptive foreground, and web favicon PNGs match platform specs', () => {
    const icon = readPngHeader(path.join(rootDir, appConfig.icon));
    assert.deepEqual({ width: icon.width, height: icon.height, colorType: icon.colorType }, { width: 1024, height: 1024, colorType: 2 }, 'iOS/base icon.png must be opaque 1024x1024 RGB');

    const adaptive = readPngHeader(path.join(rootDir, appConfig.android.adaptiveIcon.foregroundImage));
    assert.deepEqual({ width: adaptive.width, height: adaptive.height, colorType: adaptive.colorType }, { width: 1024, height: 1024, colorType: 6 }, 'Android adaptive foreground must be 1024x1024 RGBA with transparent background');

    const favicon = readPngHeader(path.join(rootDir, appConfig.web.favicon));
    assert.deepEqual({ width: favicon.width, height: favicon.height, colorType: favicon.colorType }, { width: 192, height: 192, colorType: 6 }, 'Web favicon.png must be 192x192 transparent RGBA');

    const splash = readPngHeader(path.join(rootDir, appConfig.splash.image));
    assert.equal(splash.width, 1024);
    assert.equal(splash.height, 1024);

    const symbol = readPngHeader(path.join(rootDir, 'assets/fundamics-symbol.png'));
    assert.deepEqual({ width: symbol.width, height: symbol.height, colorType: symbol.colorType }, { width: 512, height: 512, colorType: 6 });
  });

  await t.test('3. Web public/ HTML, favicon.ico, Apple touch icon, and PWA manifest are complete', () => {
    const ico = fs.readFileSync(path.join(rootDir, 'public/favicon.ico'));
    assert.equal(ico.readUInt16LE(0), 0);
    assert.equal(ico.readUInt16LE(2), 1, 'public/favicon.ico must have valid ICO header');
    assert.ok(ico.readUInt16LE(4) >= 3, 'public/favicon.ico must bundle 16/32/48 icons');

    const f32 = readPngHeader(path.join(rootDir, 'public/favicon-32x32.png'));
    assert.equal(f32.width, 32);
    assert.equal(f32.height, 32);

    const apple = readPngHeader(path.join(rootDir, 'public/apple-touch-icon.png'));
    assert.equal(apple.width, 180);
    assert.equal(apple.height, 180);

    const pwa192 = readPngHeader(path.join(rootDir, 'public/icon-192.png'));
    assert.equal(pwa192.width, 192);
    assert.equal(pwa192.height, 192);

    const pwa512 = readPngHeader(path.join(rootDir, 'public/icon-512.png'));
    assert.equal(pwa512.width, 512);
    assert.equal(pwa512.height, 512);

    const html = fs.readFileSync(path.join(rootDir, 'public/index.html'), 'utf8');
    for (const expectedTag of [
      'href="/favicon-32x32.png"',
      'href="/icon-192.png"',
      'href="/favicon.ico"',
      'href="/apple-touch-icon.png"',
      'href="/manifest.json"',
    ]) {
      assert.ok(html.includes(expectedTag), `public/index.html must include ${expectedTag}`);
    }

    const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'public/manifest.json'), 'utf8'));
    assert.equal(manifest.name, 'Fundamics LMS');
    assert.equal(manifest.icons.length, 2);
  });

  await t.test('4. In-app small branding emblems and Ionicons font preloading are properly wired', () => {
    const workspaceNav = fs.readFileSync(path.join(rootDir, 'src/app/navigation/WorkspaceNavigation.tsx'), 'utf8');
    const profileHeader = fs.readFileSync(path.join(rootDir, 'src/features/dashboard/components/StudentProfileHeader.tsx'), 'utf8');
    const appSrc = fs.readFileSync(path.join(rootDir, 'App.tsx'), 'utf8');

    assert.ok(workspaceNav.includes('fundamics-symbol.png'), 'Desktop rail icon must use transparent symbol-only emblem');
    assert.ok(profileHeader.includes('fundamics-symbol.png'), 'StudentProfileHeader small emblem must use symbol-only emblem');
    assert.ok(appSrc.includes('...Ionicons.font'), 'App.tsx must preload Ionicons font');
  });
});
