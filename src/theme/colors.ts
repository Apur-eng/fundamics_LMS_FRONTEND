/**
 * Fundemics Institutional Color Palette
 * Source of truth: PROJECT_STRUCTURE.md & Fundemics Brand System
 *
 * Light theme uses the Academic Blue palette (white + pale blue + institutional blue).
 * Dark theme preserves the original navy/emerald glassmorphism palette.
 */

export const brandPalette = {
  // Deep Navy - Primary Institutional Canvas & Identity
  navy900: '#060E18',
  navy800: '#0B192C', // Core Brand Primary
  navy700: '#14253E',
  navy600: '#1F3556',
  navy500: '#2E4C78',
  navy100: '#E8EDF5',
  navy50: '#F3F6FA',

  // Academic Blue Family (Light theme primary brand)
  academicBlue900: '#044269',
  academicBlue800: '#075B86',   // Deep academic blue — headers, primary text, active elements
  academicBlue700: '#087BAF',   // Vivid institutional blue — CTAs, links, icons
  academicBlue600: '#1A94CC',   // Mid-tone for progress fills
  academicBlue100: '#BEE3F4',   // Subtle border / divider
  academicBlue50:  '#E8F6FC',   // Pale-blue — section backgrounds, chips
  academicBlue25:  '#F5F9FC',   // Page background

  // Emerald - Academic Growth, Rigor, Verification
  emerald800: '#045A3F',
  emerald700: '#047857',
  emerald600: '#059669', // Core Accent
  emerald500: '#10B981',
  emerald100: '#D1FAE5',
  emerald50: '#ECFDF5',

  // Light theme semantic greens (attendance present)
  green800: '#0F6B4A',
  green700: '#15966A',   // Present day — success
  green100: '#D4F0E4',
  green50:  '#E7F7EF',

  // Light theme semantic reds (attendance absent)
  red700: '#B93040',
  red600: '#D94F55',     // Absent day — danger
  red100: '#F8D8DA',
  red50:  '#FDECEE',

  // Amber / Gold - Academic Excellence, Ranker Badges, Honors
  gold800: '#92400E',
  gold700: '#B45309',
  gold600: '#D97706', // Distinction Badge
  gold500: '#F59E0B',
  academicGold: '#C69A45', // Light theme academic gold
  gold100: '#FEF3C7',
  gold50: '#FFFBEB',

  // Semantic Status Colors
  crimson700: '#B91C1C',
  crimson600: '#DC2626',
  crimson100: '#FEE2E2',
  crimson50: '#FEF2F2',

  blue700: '#1D4ED8',
  blue600: '#2563EB',
  blue100: '#DBEAFE',
  blue50: '#EFF6FF',

  // Neutral Scales (Slate / Cool Grey)
  slate950: '#020617',
  slate900: '#0F172A',
  slate800: '#1E293B',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748B',
  slate400: '#94A3B8',
  slate300: '#CBD5E1',
  slate200: '#E2E8F0',
  slate100: '#F1F5F9',
  slate50: '#F8FAFC',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export interface ColorTheme {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  primaryContainer: string;
  onPrimary: string;

  accent: string;
  accentLight: string;
  accentDark: string;
  accentContainer: string;
  onAccent: string;

  distinction: string;
  distinctionContainer: string;
  onDistinction: string;

  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceVariant: string;

  border: string;
  borderLight: string;
  borderFocus: string;

  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  textInverseMuted: string;

  success: string;
  successContainer: string;
  onSuccess: string;

  warning: string;
  warningContainer: string;
  onWarning: string;

  danger: string;
  dangerContainer: string;
  onDanger: string;

  info: string;
  infoContainer: string;
  onInfo: string;

  overlay: string;

  // Dedicated Official Brand & Feature Accent Tokens
  navy: string;
  navyDeep: string;
  brandBlue: string;
  brandGreen: string;
  warmGold: string;
  teal: string;
  tealContainer: string;
  primaryBlue: string;
  emerald: string;
  emeraldContainer: string;
  violet: string;
  violetContainer: string;
  skyBlue: string;
  skyBlueContainer: string;
  amber: string;
  amberContainer: string;
  coral: string;
  coralContainer: string;
  navyContainer: string;

  surfaceMint: string;
  surfaceAmber: string;

  academicGold: string;
  academicGoldContainer: string;
  navyPrimary: string;
  navyElevated: string;
  divider: string;

  // Professional Academic Icon Palette Tokens
  iconNavy: string;
  iconEmerald: string;
  iconEmeraldBg: string;
  iconBlue: string;
  iconBlueBg: string;
  iconAmber: string;
  iconAmberBg: string;
  iconViolet: string;
  iconVioletBg: string;
  iconSlate: string;
  iconSlateBg: string;
}

export const studentPalette = {
  evergreen: '#105544', mint: '#C3EDDC', paper: '#F7F8F5', charcoal: '#192C27',
  muted: '#52655D', rule: '#D9E2DB', pale: '#E8F3ED', gold: '#906A29',
} as const;

export const productPalette = {
  indigo: '#6366F1',
  deepIndigo: '#4338CA',
  violet: '#A78BFA',
  lavender: '#F1EEFF',
  canvas: '#F6F7FB',
  surface: '#FFFFFF',
  ink: '#171B35',
  muted: '#64748B',
  line: '#E5E7EB',
  emerald: '#10B981',
  amber: '#F59E0B',
  rose: '#F43F5E',
  blue: '#38BDF8',
} as const;

export const lightThemeColors: ColorTheme = {
  // Primary — Deep Navy
  primary: productPalette.deepIndigo,
  primaryLight: productPalette.indigo,
  primaryDark: productPalette.deepIndigo,
  primaryContainer: productPalette.lavender,
  onPrimary: productPalette.surface,

  // Accent — Muted Teal
  accent: '#047857',
  accentLight: productPalette.emerald,
  accentDark: '#0F6357',
  accentContainer: '#E7F4F0',               // Light accent surface
  onAccent: '#FFFFFF',

  // Supporting — Muted Gold (sparingly for premium brand details)
  distinction: '#C5A15A',
  distinctionContainer: 'rgba(197, 161, 90, 0.12)',
  onDistinction: '#7A5F26',

  // Background — Soft Neutral
  background: productPalette.canvas,
  surface: productPalette.surface,
  surfaceElevated: productPalette.surface,
  surfaceVariant: productPalette.lavender,

  // Structural borders
  border: productPalette.line,
  borderLight: productPalette.line,
  borderFocus: productPalette.indigo,

  // Typography
  textPrimary: productPalette.ink,
  textSecondary: productPalette.muted,
  textMuted: productPalette.muted,
  textInverse: '#FFFFFF',
  textInverseMuted: '#CBD5E1',

  // Semantics & Status Conditions
  success: productPalette.emerald,
  successContainer: '#E7F4F0',               // Light teal surface
  onSuccess: '#0F6357',

  warning: productPalette.amber,
  warningContainer: 'rgba(183, 121, 31, 0.08)',
  onWarning: '#7B4F10',

  danger: productPalette.rose,
  dangerContainer: 'rgba(196, 61, 75, 0.08)',
  onDanger: '#8C222D',

  info: productPalette.blue,
  infoContainer: '#EDF1F5',
  onInfo: '#142B45',

  overlay: 'rgba(13, 27, 42, 0.45)',

  // Official Brand Tokens
  navy: productPalette.deepIndigo,
  navyDeep: '#28236B',
  brandBlue: productPalette.deepIndigo,
  brandGreen: '#168575',
  warmGold: productPalette.amber,
  teal: '#168575',
  tealContainer: '#E7F4F0',

  // Restrained Feature Accent Tokens (disciplined: no competing rainbow colors)
  primaryBlue: productPalette.deepIndigo,
  emerald: '#168575',
  emeraldContainer: '#E7F4F0',
  violet: productPalette.deepIndigo,
  violetContainer: productPalette.lavender,
  skyBlue: '#168575',
  skyBlueContainer: '#E7F4F0',
  amber: '#B7791F',
  amberContainer: 'rgba(183, 121, 31, 0.08)',
  coral: '#C43D4B',
  coralContainer: 'rgba(196, 61, 75, 0.08)',
  navyContainer: productPalette.lavender,
  surfaceMint: '#E7F4F0',
  surfaceAmber: 'rgba(197, 161, 90, 0.12)',

  academicGold: productPalette.amber,
  academicGoldContainer: 'rgba(197, 161, 90, 0.12)',
  navyPrimary: productPalette.deepIndigo,
  navyElevated: '#37308C',
  divider: productPalette.line,

  // Professional Academic Icon Palette Tokens
  iconNavy: productPalette.deepIndigo,
  iconEmerald: '#047857',
  iconEmeraldBg: '#E8F4EF',
  iconBlue: '#0369A1',
  iconBlueBg: '#EAF1F8',
  iconAmber: '#92400E',
  iconAmberBg: '#FBF2E3',
  iconViolet: productPalette.deepIndigo,
  iconVioletBg: productPalette.lavender,
  iconSlate: productPalette.muted,
  iconSlateBg: '#EDF1F5',
};

export const darkThemeColors: ColorTheme = {
  // Primary Navy & Indigo institutional base
  primary: '#A5B4FC',
  primaryLight: '#C7D2FE',
  primaryDark: '#101D38',
  primaryContainer: '#25244C',
  onPrimary: '#0B1220',

  // Emerald accents - Academic rigor, growth, verified status
  accent: '#38C995',
  accentLight: '#4FE0AC',
  accentDark: '#28A77B',
  accentContainer: 'rgba(56, 201, 149, 0.14)',
  onAccent: '#0B1220',

  // Academic Gold - Distinction, merit, honors
  distinction: '#D6B46A',
  distinctionContainer: 'rgba(214, 180, 106, 0.14)',
  onDistinction: '#0B1220',

  // Canvas Hierarchy
  background: '#0B1220', // Deep background
  surface: '#101D38', // Primary navy surface
  surfaceElevated: '#141F32', // Elevated surface
  surfaceVariant: '#17243B', // Subtle tertiary elevated

  // Structural lines & dividers
  border: '#29354A', // Divider
  borderLight: 'rgba(41, 53, 74, 0.65)',
  borderFocus: '#A5B4FC',

  // Typography
  textPrimary: '#F5F7FB', // Primary text
  textSecondary: '#A6B2C7', // Secondary text
  textMuted: '#6B7A94',
  textInverse: '#0B1220',
  textInverseMuted: '#A6B2C7',

  // Semantics
  success: '#15966A',
  successContainer: 'rgba(21, 150, 106, 0.15)',
  onSuccess: '#D1FAE5',

  warning: '#D99A2B',
  warningContainer: 'rgba(217, 154, 43, 0.15)',
  onWarning: '#FEF3C7',

  danger: '#F07878', // Absent / Warning state
  dangerContainer: 'rgba(240, 120, 120, 0.15)',
  onDanger: '#FEE2E2',

  info: '#4E88DE',
  infoContainer: 'rgba(78, 136, 222, 0.15)',
  onInfo: '#DBEAFE',

  overlay: 'rgba(11, 18, 32, 0.8)',

  // Official Brand Tokens (dark theme)
  navy: '#A5B4FC',
  navyDeep: '#28236B',
  brandBlue: '#142B45',
  brandGreen: '#168575',
  warmGold: '#C5A15A',
  teal: '#168575',
  tealContainer: 'rgba(22, 133, 117, 0.2)',

  primaryBlue: '#3478B8',
  emerald: '#15966A',
  emeraldContainer: 'rgba(21, 150, 106, 0.16)',
  violet: '#8E70DE',
  violetContainer: 'rgba(142, 112, 222, 0.16)',
  skyBlue: '#4E9AF2',
  skyBlueContainer: 'rgba(78, 154, 242, 0.16)',
  amber: '#D99A2B',
  amberContainer: 'rgba(217, 154, 43, 0.16)',
  coral: '#D96961',
  coralContainer: 'rgba(217, 105, 97, 0.16)',
  navyContainer: 'rgba(20, 43, 74, 0.25)',
  surfaceMint: 'rgba(56, 201, 149, 0.14)',
  surfaceAmber: 'rgba(214, 180, 106, 0.14)',

  // Dedicated Academic Tokens
  academicGold: '#D6B46A',
  academicGoldContainer: 'rgba(214, 180, 106, 0.14)',
  navyPrimary: '#101D38',
  navyElevated: '#141F32',
  divider: '#29354A',

  // Professional Academic Icon Palette Tokens
  iconNavy: '#8FAECE',
  iconEmerald: '#38C995',
  iconEmeraldBg: 'rgba(56, 201, 149, 0.14)',
  iconBlue: '#6C98C6',
  iconBlueBg: 'rgba(82, 125, 168, 0.16)',
  iconAmber: '#E0A348',
  iconAmberBg: 'rgba(197, 138, 50, 0.16)',
  iconViolet: '#C4B5FD',
  iconVioletBg: 'rgba(121, 105, 168, 0.16)',
  iconSlate: '#94A3B8',
  iconSlateBg: 'rgba(113, 128, 150, 0.16)',
};
