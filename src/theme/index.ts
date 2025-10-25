/**
 * PhotoLab RAW - Design System
 * Color tokens, typography, spacing, and shadows
 */

import {Theme, ColorTokens, TypographyTokens, SpacingTokens, ShadowTokens} from '@types';

// ============================================================================
// Color Tokens
// ============================================================================

export const lightColors: ColorTokens = {
  // Semantic colors - Light mode
  background: '#FFFFFF',
  surface: '#F5F5F7',
  surfaceVariant: '#E5E5EA',
  primary: '#007AFF',
  primaryVariant: '#0051D5',
  secondary: '#5856D6',
  accent: '#FF9500',
  text: '#000000',
  textSecondary: '#3C3C43',
  textDisabled: '#999999',
  border: '#C7C7CC',
  divider: '#E5E5EA',
  error: '#FF3B30',
  warning: '#FF9500',
  success: '#34C759',
  info: '#007AFF',
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.4)',
  scrim: 'rgba(0, 0, 0, 0.25)',
};

export const darkColors: ColorTokens = {
  // Semantic colors - Dark mode
  background: '#000000',
  surface: '#1C1C1E',
  surfaceVariant: '#2C2C2E',
  primary: '#0A84FF',
  primaryVariant: '#409CFF',
  secondary: '#5E5CE6',
  accent: '#FF9F0A',
  text: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textDisabled: '#666666',
  border: '#38383A',
  divider: '#2C2C2E',
  error: '#FF453A',
  warning: '#FF9F0A',
  success: '#32D74B',
  info: '#0A84FF',
  // Overlay
  overlay: 'rgba(255, 255, 255, 0.15)',
  scrim: 'rgba(255, 255, 255, 0.1)',
};

// ============================================================================
// Typography Tokens (SF Pro)
// ============================================================================

export const typography: TypographyTokens = {
  largeTitle: {
    fontFamily: 'SF Pro Display',
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 41,
    letterSpacing: 0.37,
  },
  title1: {
    fontFamily: 'SF Pro Display',
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    letterSpacing: 0.36,
  },
  title2: {
    fontFamily: 'SF Pro Display',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: 0.35,
  },
  title3: {
    fontFamily: 'SF Pro Display',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 25,
    letterSpacing: 0.38,
  },
  headline: {
    fontFamily: 'SF Pro Text',
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 22,
    letterSpacing: -0.41,
  },
  body: {
    fontFamily: 'SF Pro Text',
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 22,
    letterSpacing: -0.41,
  },
  callout: {
    fontFamily: 'SF Pro Text',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 21,
    letterSpacing: -0.32,
  },
  subheadline: {
    fontFamily: 'SF Pro Text',
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 20,
    letterSpacing: -0.24,
  },
  footnote: {
    fontFamily: 'SF Pro Text',
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    letterSpacing: -0.08,
  },
  caption1: {
    fontFamily: 'SF Pro Text',
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0,
  },
  caption2: {
    fontFamily: 'SF Pro Text',
    fontSize: 11,
    fontWeight: '400',
    lineHeight: 13,
    letterSpacing: 0.07,
  },
};

// ============================================================================
// Spacing Tokens (8pt grid)
// ============================================================================

export const spacing: SpacingTokens = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// ============================================================================
// Shadow Tokens
// ============================================================================

export const shadows: ShadowTokens = {
  small: {
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  large: {
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
};

// ============================================================================
// Theme Objects
// ============================================================================

export const lightTheme: Theme = {
  colors: lightColors,
  typography,
  spacing,
  shadows,
};

export const darkTheme: Theme = {
  colors: darkColors,
  typography,
  spacing,
  shadows,
};

// ============================================================================
// Animation Constants
// ============================================================================

export const ANIMATION_CONFIGS = {
  // Spring presets
  spring: {
    gentle: {stiffness: 180, damping: 20},
    default: {stiffness: 240, damping: 18},
    snappy: {stiffness: 320, damping: 14},
  },
  // Timing presets
  timing: {
    fast: {duration: 220},
    default: {duration: 260},
    slow: {duration: 360},
  },
  // Common transforms
  pressScale: {from: 1, to: 0.96},
  hoverScale: {from: 1, to: 1.06},
  liftTranslate: {from: 0, to: -8},
  fadeIn: {from: 0, to: 1},
  fadeOut: {from: 1, to: 0},
};

// ============================================================================
// Layout Constants
// ============================================================================

export const LAYOUT = {
  // Safe area insets (typical iOS values)
  safeAreaTop: 47,
  safeAreaBottom: 34,
  // Hit targets
  minTouchTarget: 44,
  // Border radius
  radiusSmall: 8,
  radiusMedium: 12,
  radiusLarge: 16,
  radiusXLarge: 24,
  // Grid
  gridColumns: 3,
  gridGap: 2,
  // Editor
  editorToolbarHeight: 88,
  editorHistogramHeight: 120,
  // Thumbnails
  thumbnailSize: 80,
  thumbnailLarge: 120,
};

// ============================================================================
// Z-Index Constants
// ============================================================================

export const Z_INDEX = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  modalBackdrop: 1300,
  modal: 1400,
  popover: 1500,
  tooltip: 1600,
  notification: 1700,
};

export default lightTheme;
