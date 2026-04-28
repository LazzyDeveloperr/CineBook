/**
 * CineBook Theme - Dark mode design system
 * Colors, typography, spacing matching the Figma design
 */

export const COLORS = {
  // Primary palette
  primary: '#E50914',
  primaryDark: '#B20710',
  primaryLight: '#FF1A25',

  // Backgrounds
  background: '#0F0F0F',
  card: '#1C1C1C',
  cardLight: '#252525',
  surface: '#2A2A2A',
  surfaceLight: '#333333',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#B3B3B3',
  textMuted: '#808080',
  textDark: '#666666',

  // Accent
  accent: '#FFC107',
  accentGold: '#FFD700',

  // Seat colors
  seatAvailable: '#3A3A3A',
  seatSelected: '#E50914',
  seatBooked: '#1C1C1C',
  seatBorder: '#555555',

  // Status
  success: '#4CAF50',
  successLight: '#66BB6A',
  warning: '#FFC107',
  error: '#E50914',
  info: '#2196F3',

  // Misc
  border: '#2A2A2A',
  divider: '#1E1E1E',
  overlay: 'rgba(0, 0, 0, 0.7)',
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const FONTS = {
  bold: { fontWeight: '700' as const },
  semiBold: { fontWeight: '600' as const },
  medium: { fontWeight: '500' as const },
  regular: { fontWeight: '400' as const },
  light: { fontWeight: '300' as const },
};

export const SIZES = {
  // Font sizes
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 18,
  body: 16,
  body2: 14,
  caption: 12,
  small: 10,

  // Spacing
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,

  // Border radius
  radiusSm: 6,
  radius: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 20,
  radiusFull: 999,

  // Screen padding
  screenPadding: 16,
} as const;

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 8,
  },
} as const;
