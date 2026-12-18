import { studentPalette } from './colors';

export const dashboardColors = {
  canvas: studentPalette.paper, hero: '#101827',
  arc: '#22364A', graphite: '#252F3D', graphiteDeep: '#1B2532', graphiteIcon: '#475462',
  track: '#596573', light: '#FFFFFF', lightMuted: '#C7D0DC', activeTab: '#172433',
  ink: '#111827', slate: '#46545F', notice: '#E5E8ED', examination: '#E8EBEF', neutral: '#DCE1E7',
  mineral: '#B8C4C9', plot: '#E4EAED', rule: '#A3B0B8', mineralInk: '#18232D',
  threshold: '#526680', chartGrid: '#CBD5DB', mineralTeal: '#729A90',
  graph: '#008F70', graphLabel: '#086652', coral: '#DA7070', absent: '#C96363',
  warningSurface: '#743F45', warningText: '#FFF4F3', absentInk: '#221114',
} as const;

export const dashboardShape = {
  readingWidth: 760, sheet: 30, feature: 22, row: 13, tile: 9, touch: 44,
} as const;
