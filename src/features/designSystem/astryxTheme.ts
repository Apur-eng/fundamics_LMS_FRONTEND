// Astryx by Meta - Design System Token Definition & Theme Configurations
// Aligned with official @astryxdesign/core v0.7.16 specifications and theme.template.ts

export type AstryxThemeSlug =
  | 'neutral'
  | 'butter'
  | 'chocolate'
  | 'gothic'
  | 'matcha'
  | 'stone'
  | 'y2k';

export interface AstryxColorTokens {
  accent: string;
  onAccent: string;
  page: string;
  surface: string;
  surfaceElevated: string;
  surfaceVariant: string;
  border: string;
  borderEmphasized: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  success: string;
  successMuted: string;
  warning: string;
  warningMuted: string;
  danger: string;
  dangerMuted: string;
  info: string;
  infoMuted: string;
}

export interface AstryxThemeDef {
  slug: AstryxThemeSlug;
  displayName: string;
  description: string;
  light: AstryxColorTokens;
  dark: AstryxColorTokens;
}

export const ASTRYX_THEMES: Record<AstryxThemeSlug, AstryxThemeDef> = {
  neutral: {
    slug: 'neutral',
    displayName: 'Neutral (Default)',
    description: 'Restrained warm grays. Minimal and quiet, so the content stays the focus.',
    light: {
      accent: '#0064E0',
      onAccent: '#FFFFFF',
      page: '#F4F5F7',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      surfaceVariant: '#EAEDF1',
      border: '#DDE2E8',
      borderEmphasized: '#BAC3CE',
      textPrimary: '#14181F',
      textSecondary: '#5C6573',
      textMuted: '#8E99A8',
      success: '#107C41',
      successMuted: '#E7F5ED',
      warning: '#B7791F',
      warningMuted: '#FEF3C7',
      danger: '#C42B1C',
      dangerMuted: '#FEE2E2',
      info: '#0064E0',
      infoMuted: '#E0EEFF',
    },
    dark: {
      accent: '#3399FF',
      onAccent: '#0A1A2F',
      page: '#111317',
      surface: '#1A1D24',
      surfaceElevated: '#232731',
      surfaceVariant: '#2A303C',
      border: '#373E4D',
      borderEmphasized: '#4E576B',
      textPrimary: '#F1F4F8',
      textSecondary: '#A3ADC0',
      textMuted: '#6E788A',
      success: '#27A65D',
      successMuted: '#123320',
      warning: '#F59E0B',
      warningMuted: '#382B13',
      danger: '#E8453C',
      dangerMuted: '#3D1716',
      info: '#3399FF',
      infoMuted: '#102B4D',
    },
  },
  butter: {
    slug: 'butter',
    displayName: 'Butter',
    description: 'Warm, creamy yellows with a friendly blue accent. Playful and inviting.',
    light: {
      accent: '#2B6CB0',
      onAccent: '#FFFFFF',
      page: '#FDFCF7',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFDF5',
      surfaceVariant: '#F7F3E3',
      border: '#E8E1C8',
      borderEmphasized: '#D4C9A2',
      textPrimary: '#2D2817',
      textSecondary: '#6B6247',
      textMuted: '#9C9172',
      success: '#2E7D32',
      successMuted: '#EDF7ED',
      warning: '#D97706',
      warningMuted: '#FEF9C3',
      danger: '#C53030',
      dangerMuted: '#FFF5F5',
      info: '#2B6CB0',
      infoMuted: '#EBF8FF',
    },
    dark: {
      accent: '#63B3ED',
      onAccent: '#1A202C',
      page: '#181611',
      surface: '#232018',
      surfaceElevated: '#2E2B21',
      surfaceVariant: '#3A3629',
      border: '#4D4735',
      borderEmphasized: '#696148',
      textPrimary: '#F7F4EA',
      textSecondary: '#C7BFAB',
      textMuted: '#8F8772',
      success: '#48BB78',
      successMuted: '#1C3322',
      warning: '#F6E05E',
      warningMuted: '#383214',
      danger: '#F56565',
      dangerMuted: '#3D1E1E',
      info: '#63B3ED',
      infoMuted: '#1A365D',
    },
  },
  chocolate: {
    slug: 'chocolate',
    displayName: 'Chocolate',
    description: 'Rich brown palette with warm editorial styling and amber undertones.',
    light: {
      accent: '#8B4513',
      onAccent: '#FFFFFF',
      page: '#FAF6F0',
      surface: '#FFFFFF',
      surfaceElevated: '#FCF9F5',
      surfaceVariant: '#EFE7DA',
      border: '#DDCFBA',
      borderEmphasized: '#C2AE91',
      textPrimary: '#2B1E12',
      textSecondary: '#6B543E',
      textMuted: '#99816B',
      success: '#2E7D32',
      successMuted: '#EBF5EB',
      warning: '#B45309',
      warningMuted: '#FEF3C7',
      danger: '#9B2C2C',
      dangerMuted: '#FDF2F2',
      info: '#8B4513',
      infoMuted: '#F4ECE4',
    },
    dark: {
      accent: '#D29B68',
      onAccent: '#21160C',
      page: '#16120E',
      surface: '#221B15',
      surfaceElevated: '#2D241D',
      surfaceVariant: '#3A2E25',
      border: '#4D3E32',
      borderEmphasized: '#695544',
      textPrimary: '#F6EEE7',
      textSecondary: '#C5B5A5',
      textMuted: '#8B7B6B',
      success: '#48BB78',
      successMuted: '#182C1E',
      warning: '#FBBF24',
      warningMuted: '#3A290E',
      danger: '#E53E3E',
      dangerMuted: '#3A1818',
      info: '#D29B68',
      infoMuted: '#352416',
    },
  },
  gothic: {
    slug: 'gothic',
    displayName: 'Gothic',
    description: 'Deep blue-grays and high-contrast dramatic editorial surfaces.',
    light: {
      accent: '#1E293B',
      onAccent: '#FFFFFF',
      page: '#F1F5F9',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      surfaceVariant: '#E2E8F0',
      border: '#CBD5E1',
      borderEmphasized: '#94A3B8',
      textPrimary: '#0F172A',
      textSecondary: '#475569',
      textMuted: '#64748B',
      success: '#059669',
      successMuted: '#ECFDF5',
      warning: '#D97706',
      warningMuted: '#FFFBEB',
      danger: '#DC2626',
      dangerMuted: '#FEF2F2',
      info: '#2563EB',
      infoMuted: '#EFF6FF',
    },
    dark: {
      accent: '#94A3B8',
      onAccent: '#0F172A',
      page: '#0B0F17',
      surface: '#131924',
      surfaceElevated: '#1E2536',
      surfaceVariant: '#263045',
      border: '#334155',
      borderEmphasized: '#475569',
      textPrimary: '#F8FAFC',
      textSecondary: '#CBD5E1',
      textMuted: '#94A3B8',
      success: '#10B981',
      successMuted: '#064E3B',
      warning: '#F59E0B',
      warningMuted: '#451A03',
      danger: '#EF4444',
      dangerMuted: '#450A0A',
      info: '#60A5FA',
      infoMuted: '#1E3A8A',
    },
  },
  matcha: {
    slug: 'matcha',
    displayName: 'Matcha',
    description: 'Earthy greens with calm, organic wellness-focused hues.',
    light: {
      accent: '#2F6A4F',
      onAccent: '#FFFFFF',
      page: '#F5F8F6',
      surface: '#FFFFFF',
      surfaceElevated: '#FAFDFB',
      surfaceVariant: '#E7EFEA',
      border: '#D0DEC9',
      borderEmphasized: '#A8C2A0',
      textPrimary: '#1A2920',
      textSecondary: '#475C4F',
      textMuted: '#718779',
      success: '#2F6A4F',
      successMuted: '#EBF4EF',
      warning: '#C07D1E',
      warningMuted: '#FDF6E2',
      danger: '#B93838',
      dangerMuted: '#FBEBEB',
      info: '#31728C',
      infoMuted: '#EDF6F9',
    },
    dark: {
      accent: '#68B991',
      onAccent: '#0C1C14',
      page: '#0D1410',
      surface: '#15211A',
      surfaceElevated: '#1D2D23',
      surfaceVariant: '#26392D',
      border: '#354E3F',
      borderEmphasized: '#4B6B56',
      textPrimary: '#F0F6F2',
      textSecondary: '#B2C7B9',
      textMuted: '#7A9182',
      success: '#68B991',
      successMuted: '#122B1E',
      warning: '#F3B755',
      warningMuted: '#382508',
      danger: '#E56B6B',
      dangerMuted: '#3B1717',
      info: '#66B2CF',
      infoMuted: '#122D39',
    },
  },
  stone: {
    slug: 'stone',
    displayName: 'Stone',
    description: 'Warm stone and slate, understated and handcrafted.',
    light: {
      accent: '#57534E',
      onAccent: '#FFFFFF',
      page: '#F5F5F4',
      surface: '#FFFFFF',
      surfaceElevated: '#FAFAF9',
      surfaceVariant: '#E7E5E4',
      border: '#D6D3D1',
      borderEmphasized: '#A8A29E',
      textPrimary: '#1C1917',
      textSecondary: '#57534E',
      textMuted: '#78716C',
      success: '#15803D',
      successMuted: '#DCFCE7',
      warning: '#B45309',
      warningMuted: '#FEF3C7',
      danger: '#B91C1C',
      dangerMuted: '#FEE2E2',
      info: '#0284C7',
      infoMuted: '#E0F2FE',
    },
    dark: {
      accent: '#A8A29E',
      onAccent: '#1C1917',
      page: '#121110',
      surface: '#1C1917',
      surfaceElevated: '#292524',
      surfaceVariant: '#35312E',
      border: '#44403C',
      borderEmphasized: '#57534E',
      textPrimary: '#F5F5F4',
      textSecondary: '#D6D3D1',
      textMuted: '#A8A29E',
      success: '#22C55E',
      successMuted: '#14532D',
      warning: '#F59E0B',
      warningMuted: '#78350F',
      danger: '#EF4444',
      dangerMuted: '#7F1D1D',
      info: '#38BDF8',
      infoMuted: '#0C4A6E',
    },
  },
  y2k: {
    slug: 'y2k',
    displayName: 'Y2K',
    description: 'Hot pinks, electric blues and playful retro contrast.',
    light: {
      accent: '#E11D48',
      onAccent: '#FFFFFF',
      page: '#FDF2F8',
      surface: '#FFFFFF',
      surfaceElevated: '#FFF',
      surfaceVariant: '#FCE7F3',
      border: '#FBCFE8',
      borderEmphasized: '#F472B6',
      textPrimary: '#18181B',
      textSecondary: '#4C0519',
      textMuted: '#9D174D',
      success: '#10B981',
      successMuted: '#D1FAE5',
      warning: '#F59E0B',
      warningMuted: '#FEF3C7',
      danger: '#E11D48',
      dangerMuted: '#FFE4E6',
      info: '#06B6D4',
      infoMuted: '#CFFAFE',
    },
    dark: {
      accent: '#FB7185',
      onAccent: '#4C0519',
      page: '#13040C',
      surface: '#200715',
      surfaceElevated: '#2D0A1E',
      surfaceVariant: '#3C0D28',
      border: '#5C143E',
      borderEmphasized: '#831843',
      textPrimary: '#FFF1F2',
      textSecondary: '#FECDD3',
      textMuted: '#FDA4AF',
      success: '#34D399',
      successMuted: '#064E3B',
      warning: '#FBBF24',
      warningMuted: '#451A03',
      danger: '#FB7185',
      dangerMuted: '#4C0519',
      info: '#22D3EE',
      infoMuted: '#164E63',
    },
  },
};

// Astryx Spacing Tokens (Scale ratio based on 4px unit)
export const ASTRYX_SPACING = {
  '0': 0,
  '0.5': 2,
  '1': 4,
  '2': 8,
  '3': 12,
  '4': 16,
  '5': 20,
  '6': 24,
  '8': 32,
  '10': 40,
  '12': 48,
  '16': 64,
};

// Astryx Radius Scale (base: 4, multiplier: 1)
export const ASTRYX_RADIUS = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

// Astryx Typography Scale (base: 14/16, geometric 1.2x)
export const ASTRYX_TYPOGRAPHY = {
  displayHero: { size: 40, lineHeight: 48, weight: '800' as const },
  displayTitle: { size: 32, lineHeight: 40, weight: '700' as const },
  h1: { size: 26, lineHeight: 34, weight: '700' as const },
  h2: { size: 22, lineHeight: 28, weight: '700' as const },
  h3: { size: 18, lineHeight: 24, weight: '600' as const },
  h4: { size: 16, lineHeight: 22, weight: '600' as const },
  h5: { size: 14, lineHeight: 20, weight: '600' as const },
  h6: { size: 12, lineHeight: 18, weight: '600' as const },
  bodyLarge: { size: 16, lineHeight: 24, weight: '400' as const },
  body: { size: 14, lineHeight: 20, weight: '400' as const },
  bodySmall: { size: 12, lineHeight: 16, weight: '400' as const },
  caption: { size: 11, lineHeight: 14, weight: '500' as const },
  label: { size: 12, lineHeight: 16, weight: '600' as const },
  code: { size: 13, lineHeight: 18, weight: '500' as const },
};

// Categorical Data Viz Palette (56 colors / ramps)
export const ASTRYX_DATA_PALETTE = [
  '#0064E0', // Blue
  '#00A389', // Teal
  '#D83B01', // Orange
  '#9B51E0', // Purple
  '#107C41', // Green
  '#E11D48', // Pink
  '#D97706', // Yellow
  '#4B5563', // Gray
];

export type AstryxPlaygroundCategory =
  | 'overview'
  | 'tokens'
  | 'buttons'
  | 'inputs'
  | 'badges'
  | 'cards'
  | 'navigation'
  | 'data'
  | 'feedback'
  | 'finservkart';

export const ASTRYX_CATEGORIES: Array<{
  id: AstryxPlaygroundCategory;
  name: string;
  icon: string;
  count: number;
  description: string;
}> = [
  {
    id: 'overview',
    name: 'Overview & Architecture',
    icon: 'cube-outline',
    count: 174,
    description: 'Astryx by Meta v0.7.16 spec, conventions, and runtime controls',
  },
  {
    id: 'tokens',
    name: 'Design Tokens',
    icon: 'color-palette-outline',
    count: 42,
    description: 'Semantic colors, typography scale, spacing, border radii, shadows',
  },
  {
    id: 'buttons',
    name: 'Buttons & Actions',
    icon: 'radio-button-on-outline',
    count: 6,
    description: 'Button, ButtonGroup, IconButton, ToggleButton, Loading & States',
  },
  {
    id: 'inputs',
    name: 'Inputs & Form Controls',
    icon: 'create-outline',
    count: 12,
    description: 'TextInput, NumberInput, TextArea, Checkbox, Switch, RadioList, Field',
  },
  {
    id: 'badges',
    name: 'Badges & Indicators',
    icon: 'pricetag-outline',
    count: 8,
    description: 'Count Badges, StatusDot, Tokens, Kbd keyboard shortcuts',
  },
  {
    id: 'cards',
    name: 'Cards & Containers',
    icon: 'albums-outline',
    count: 7,
    description: 'Card, ClickableCard, SelectableCard, Section, Elevations',
  },
  {
    id: 'navigation',
    name: 'Navigation & Wayfinding',
    icon: 'compass-outline',
    count: 9,
    description: 'TopNav, SideNav, Breadcrumbs, SegmentedControl, TabList',
  },
  {
    id: 'data',
    name: 'Data Display & Tables',
    icon: 'grid-outline',
    count: 11,
    description: 'Dense Data Table, Rows, Cells, SelectionToolbar, MetadataList',
  },
  {
    id: 'feedback',
    name: 'Feedback & Overlays',
    icon: 'chatbubbles-outline',
    count: 10,
    description: 'Banner, Toast, EmptyState, Skeleton, Dialog, AlertDialog',
  },
  {
    id: 'finservkart',
    name: 'Finservkart Module Preview',
    icon: 'wallet-outline',
    count: 4,
    description: 'Loan Application, KYC Status, Agent Commission, Credit Score',
  },
];
