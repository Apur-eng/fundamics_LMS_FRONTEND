import { ViewStyle, Platform } from 'react-native';

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export const shadows: Record<'none' | 'sm' | 'md' | 'lg', ViewStyle> = {
  none: {},
  sm: {
    ...Platform.select({
      ios: {
        shadowColor: '#17324D',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 3,
      },
      android: {
        elevation: 1,
      },
      web: { boxShadow: '0 1px 3px rgba(17,24,39,0.06)' },
      default: {},
    }),
  },
  md: {
    ...Platform.select({
      ios: {
        shadowColor: '#17324D',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
      web: { boxShadow: '0 3px 8px rgba(17,24,39,0.08)' },
      default: {},
    }),
  },
  lg: {
    ...Platform.select({
      ios: {
        shadowColor: '#17324D',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
      web: { boxShadow: '0 8px 24px rgba(17,24,39,0.12)' },
      default: {},
    }),
  },
};
