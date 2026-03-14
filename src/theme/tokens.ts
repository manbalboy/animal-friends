import { Platform, type TextStyle } from 'react-native';

import designTokens from '../../_docs/DESIGN_TOKENS.json';

export const tokens = designTokens;

export type DesignTokens = typeof designTokens;
export type TypographyStyleName = keyof DesignTokens['typography']['styles'];
export type StatusTone = keyof DesignTokens['color']['status'];

export const cardSurfaceOrder = ['cardSky', 'cardMint', 'cardSun', 'cardCoral'] as const;

export const resolvedFontFamily = Platform.select({
  android: 'sans-serif',
  default: tokens.typography.fontFamily.fallback,
  ios: tokens.typography.fontFamily.fallback,
});

export function createTypeStyle(name: TypographyStyleName): TextStyle {
  const style = tokens.typography.styles[name];

  return {
    fontFamily: resolvedFontFamily,
    fontSize: style.fontSize,
    fontWeight: String(style.fontWeight) as TextStyle['fontWeight'],
    lineHeight: style.lineHeight,
  };
}

