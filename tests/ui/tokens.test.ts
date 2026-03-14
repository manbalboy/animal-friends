import { getFocusHaloStyle, getStatusPalette, getTheme } from '../../src/theme';
import { tokens } from '../../src/theme/tokens';

function hexToRgb(hex: string) {
  const normalized = hex.replace('#', '');

  return [0, 2, 4].map((offset) => parseInt(normalized.slice(offset, offset + 2), 16) / 255);
}

function toLinearChannel(channel: number) {
  return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function getRelativeLuminance(hex: string) {
  const [red, green, blue] = hexToRgb(hex).map(toLinearChannel);

  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

function getContrastRatio(foreground: string, background: string) {
  const foregroundLuminance = getRelativeLuminance(foreground);
  const backgroundLuminance = getRelativeLuminance(background);
  const [light, dark] =
    foregroundLuminance > backgroundLuminance
      ? [foregroundLuminance, backgroundLuminance]
      : [backgroundLuminance, foregroundLuminance];

  return (light + 0.05) / (dark + 0.05);
}

describe('design tokens', () => {
  it('유아용 최소 터치 영역과 타이포그래피 규칙을 만족한다', () => {
    expect(tokens.size.touchMin).toBeGreaterThanOrEqual(64);
    expect(tokens.size.buttonHeight).toBe(72);
    expect(tokens.typography.styles.cardLabel.fontSize).toBeGreaterThanOrEqual(24);
    expect(tokens.typography.styles.body.fontSize).toBeGreaterThanOrEqual(24);
    expect(tokens.typography.styles.button.fontSize).toBeGreaterThanOrEqual(24);
  });

  it('상태 색상이 semantic palette로 노출된다', () => {
    const theme = getTheme('light');

    expect(getStatusPalette(theme, 'success')).toEqual(tokens.color.status.success);
    expect(getStatusPalette(theme, 'warning')).toEqual(tokens.color.status.warning);
    expect(getStatusPalette(theme, 'error')).toEqual(tokens.color.status.error);
    expect(getStatusPalette(theme, 'info')).toEqual(tokens.color.status.info);
  });

  it('라이트/다크 모드 모두 토큰 기반 semantic theme와 focus halo를 제공한다', () => {
    const lightTheme = getTheme('light');
    const darkTheme = getTheme('dark');

    expect(lightTheme.mode).toBe('light');
    expect(lightTheme.colors.surface.page).toBe(tokens.color.surface.page);
    expect(darkTheme.mode).toBe('dark');
    expect(darkTheme.colors.surface.page).not.toBe(tokens.color.surface.page);
    expect(getFocusHaloStyle(darkTheme, darkTheme.radius.lg, true)).toMatchObject({
      backgroundColor: darkTheme.colors.interaction.focusRing,
      opacity: 1,
    });
  });

  it('텍스트와 상태색이 라이트/다크 모드 모두 대비 기준을 만족한다', () => {
    const lightTheme = getTheme('light');
    const darkTheme = getTheme('dark');

    expect(getContrastRatio(tokens.color.text.primary, tokens.color.surface.page)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(tokens.color.text.secondary, tokens.color.surface.page)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(tokens.color.action.primaryFg, tokens.color.action.primaryBg)).toBeGreaterThanOrEqual(3);
    expect(getContrastRatio(tokens.color.action.primaryFg, tokens.color.action.primaryBgPressed)).toBeGreaterThanOrEqual(3);

    expect(getContrastRatio(darkTheme.colors.text.primary, darkTheme.colors.surface.page)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(darkTheme.colors.text.secondary, darkTheme.colors.surface.page)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(darkTheme.colors.action.primaryFg, darkTheme.colors.action.primaryBg)).toBeGreaterThanOrEqual(3);
    expect(getContrastRatio(darkTheme.colors.action.primaryFg, darkTheme.colors.action.primaryBgPressed)).toBeGreaterThanOrEqual(3);

    expect(getContrastRatio(tokens.color.status.info.fg, tokens.color.status.info.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(tokens.color.status.warning.fg, tokens.color.status.warning.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(tokens.color.status.error.fg, tokens.color.status.error.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(tokens.color.status.success.fg, tokens.color.status.success.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(darkTheme.colors.status.info.fg, darkTheme.colors.status.info.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(darkTheme.colors.status.warning.fg, darkTheme.colors.status.warning.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(darkTheme.colors.status.error.fg, darkTheme.colors.status.error.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(darkTheme.colors.status.success.fg, darkTheme.colors.status.success.bg)).toBeGreaterThanOrEqual(4.5);
  });
});
