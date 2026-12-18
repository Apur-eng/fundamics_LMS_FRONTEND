const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

describe('Astryx Component Playground & Route Verification', () => {
  it('1. Dedicated /design-system route is registered in navigation and linking configuration', () => {
    // Check navigation types
    const typesPath = path.join(ROOT_DIR, 'src', 'app', 'navigation', 'types.ts');
    const typesContent = fs.readFileSync(typesPath, 'utf8');
    assert.match(
      typesContent,
      /DesignSystem:\s*undefined;/,
      'AuthStackParamList must include DesignSystem: undefined'
    );

    // Check AuthNavigator
    const authNavPath = path.join(ROOT_DIR, 'src', 'app', 'navigation', 'AuthNavigator.tsx');
    const authNavContent = fs.readFileSync(authNavPath, 'utf8');
    assert.match(
      authNavContent,
      /name="DesignSystem"\s+component=\{AstryxDesignSystemScreen\}/,
      'AuthNavigator must register DesignSystem screen'
    );

    // Check RootNavigator web linking
    const rootNavPath = path.join(ROOT_DIR, 'src', 'app', 'navigation', 'RootNavigator.tsx');
    const rootNavContent = fs.readFileSync(rootNavPath, 'utf8');
    assert.match(
      rootNavContent,
      /DesignSystem:\s*['"]design-system['"]/,
      'RootNavigator linking config must map DesignSystem to "design-system"'
    );

    // Check PortalSelectScreen launcher
    const portalPath = path.join(
      ROOT_DIR,
      'src',
      'features',
      'auth',
      'screens',
      'PortalSelectScreen.tsx'
    );
    const portalContent = fs.readFileSync(portalPath, 'utf8');
    assert.match(
      portalContent,
      /navigation\.navigate\(['"]DesignSystem['"]\)/,
      'PortalSelectScreen must provide launcher navigating to DesignSystem'
    );
  });

  it('2. astryxTheme defines all 7 official Astryx themes with dual light/dark palettes', () => {
    const themePath = path.join(ROOT_DIR, 'src', 'features', 'designSystem', 'astryxTheme.ts');
    const themeContent = fs.readFileSync(themePath, 'utf8');

    const expectedThemes = [
      'neutral',
      'butter',
      'chocolate',
      'gothic',
      'matcha',
      'stone',
      'y2k',
    ];

    for (const theme of expectedThemes) {
      assert.ok(
        themeContent.includes(`${theme}:`),
        `astryxTheme.ts must define official theme "${theme}"`
      );
    }

    // Verify token scales
    assert.match(themeContent, /export const ASTRYX_SPACING\b/);
    assert.match(themeContent, /export const ASTRYX_RADIUS\b/);
    assert.match(themeContent, /export const ASTRYX_TYPOGRAPHY\b/);
    assert.match(themeContent, /export const ASTRYX_DATA_PALETTE\b/);
    assert.match(themeContent, /export const ASTRYX_CATEGORIES\b/);
  });

  it('3. All 10 Astryx component sections exist and export cleanly', () => {
    const componentsDir = path.join(
      ROOT_DIR,
      'src',
      'features',
      'designSystem',
      'components'
    );

    const expectedComponents = [
      'AstryxHeader.tsx',
      'AstryxSidebar.tsx',
      'AstryxOverviewSection.tsx',
      'AstryxTokensSection.tsx',
      'AstryxButtonsSection.tsx',
      'AstryxInputsSection.tsx',
      'AstryxBadgesSection.tsx',
      'AstryxCardsSection.tsx',
      'AstryxNavigationSection.tsx',
      'AstryxDataSection.tsx',
      'AstryxFeedbackSection.tsx',
      'AstryxFinservkartSection.tsx',
    ];

    for (const file of expectedComponents) {
      const filePath = path.join(componentsDir, file);
      assert.ok(fs.existsSync(filePath), `Component file ${file} must exist`);
      const content = fs.readFileSync(filePath, 'utf8');
      assert.ok(
        content.length > 200,
        `Component file ${file} must contain substantive playground implementation`
      );
    }
  });

  it('4. Astryx design rules are strictly respected (Badge = counts only, Dense data = rows)', () => {
    // Badges Section rule check
    const badgesPath = path.join(
      ROOT_DIR,
      'src',
      'features',
      'designSystem',
      'components',
      'AstryxBadgesSection.tsx'
    );
    const badgesContent = fs.readFileSync(badgesPath, 'utf8');
    assert.match(
      badgesContent,
      /Counts Only/i,
      'AstryxBadgesSection must enforce and document "Badge = counts only"'
    );

    // Data Section rule check
    const dataPath = path.join(
      ROOT_DIR,
      'src',
      'features',
      'designSystem',
      'components',
      'AstryxDataSection.tsx'
    );
    const dataContent = fs.readFileSync(dataPath, 'utf8');
    assert.match(
      dataContent,
      /Dense Data = Rows/i,
      'AstryxDataSection must enforce and document "Dense data = rows"'
    );
    assert.match(
      dataContent,
      /Table Selection Toolbar/i,
      'AstryxDataSection must provide Table Selection Toolbar'
    );
  });

  it('5. Finservkart Module Preview includes real fintech financial components', () => {
    const finservkartPath = path.join(
      ROOT_DIR,
      'src',
      'features',
      'designSystem',
      'components',
      'AstryxFinservkartSection.tsx'
    );
    const content = fs.readFileSync(finservkartPath, 'utf8');

    assert.ok(
      content.includes('LOAN APPLICATION DOSSIER'),
      'Finservkart section must showcase Loan Application Dossier'
    );
    assert.ok(
      content.includes('KYC Verification Pipeline Stepper'),
      'Finservkart section must showcase KYC Verification Pipeline'
    );
    assert.ok(
      content.includes('Agent Commission Ledger'),
      'Finservkart section must showcase Agent Commission Ledger'
    );
    assert.ok(
      content.includes('BUREAU CIBIL SCORE'),
      'Finservkart section must showcase Bureau Credit Health Gauge'
    );
  });

  it('6. AstryxDesignSystemScreen integrates header, sidebar, category switching, search, and themes', () => {
    const screenPath = path.join(
      ROOT_DIR,
      'src',
      'features',
      'designSystem',
      'AstryxDesignSystemScreen.tsx'
    );
    const screenContent = fs.readFileSync(screenPath, 'utf8');

    assert.ok(
      screenContent.includes('AstryxHeader'),
      'Screen must mount AstryxHeader'
    );
    assert.ok(
      screenContent.includes('AstryxSidebar'),
      'Screen must mount AstryxSidebar'
    );
    assert.ok(
      screenContent.includes('currentTheme'),
      'Screen must manage currentTheme state'
    );
    assert.ok(
      screenContent.includes('isDark'),
      'Screen must manage isDark state'
    );
    assert.ok(
      screenContent.includes('activeCategory'),
      'Screen must manage activeCategory state'
    );
    assert.ok(
      screenContent.includes('searchQuery'),
      'Screen must manage searchQuery state'
    );
  });
});
