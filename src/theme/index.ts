import type { ColorSchemeName, TextStyle, ViewStyle } from 'react-native';

import { cardSurfaceOrder, createTypeStyle, tokens, type StatusTone, type TypographyStyleName } from './tokens';

type AppColors = typeof tokens.color;

const darkColors: AppColors = {
  action: {
    primaryBg: '#FF9C84',
    primaryBgPressed: '#FF815F',
    primaryFg: '#102033',
    secondaryBg: '#18344A',
    secondaryFg: '#F4FAFF',
  },
  border: {
    subtle: '#2A4760',
    strong: '#5D7FA0',
    focus: '#58C9FF',
    selected: '#F4FAFF',
  },
  brand: {
    coral: '#FF9C84',
    mint: '#67D4A8',
    navy: '#EAF4FF',
    sky: '#58C9FF',
    sun: '#FFD66F',
  },
  icon: {
    accent: '#58C9FF',
    inverse: '#102033',
    primary: '#F4FAFF',
  },
  interaction: {
    disabledOverlay: 'rgba(5, 10, 17, 0.22)',
    focusRing: 'rgba(88, 201, 255, 0.32)',
    pressedOverlay: 'rgba(5, 10, 17, 0.14)',
  },
  status: {
    error: {
      bg: '#4D231F',
      border: '#FF8F83',
      fg: '#FFD5D1',
    },
    info: {
      bg: '#12354B',
      border: '#6ECDF7',
      fg: '#D8F3FF',
    },
    success: {
      bg: '#16372E',
      border: '#6FD7A4',
      fg: '#D7FFF0',
    },
    warning: {
      bg: '#433114',
      border: '#FFD66F',
      fg: '#FFF2C7',
    },
  },
  surface: {
    canvas: '#132133',
    cardCoral: '#45271F',
    cardMint: '#17362F',
    cardSky: '#173547',
    cardSun: '#443516',
    detail: '#162235',
    overlay: 'rgba(5, 10, 17, 0.42)',
    page: '#0D1724',
    tooltip: '#F4FAFF',
  },
  text: {
    disabled: '#6F859A',
    inverse: '#102033',
    primary: '#F4FAFF',
    secondary: '#D3E3F5',
    tertiary: '#9DB4CC',
  },
};

export type AppTheme = {
  breakpoint: typeof tokens.breakpoint;
  colors: {
    action: AppColors['action'];
    border: AppColors['border'];
    brand: AppColors['brand'];
    icon: AppColors['icon'];
    interaction: AppColors['interaction'];
    status: AppColors['status'];
    surface: AppColors['surface'];
    text: AppColors['text'];
  };
  component: typeof tokens.component;
  grid: typeof tokens.grid;
  meta: typeof tokens.meta;
  mode: 'dark' | 'light';
  motion: typeof tokens.motion;
  radius: typeof tokens.radius;
  shadow: typeof tokens.shadow;
  size: typeof tokens.size;
  spacing: typeof tokens.spacing;
  typography: typeof tokens.typography;
};

const baseTheme = {
  breakpoint: tokens.breakpoint,
  component: tokens.component,
  grid: tokens.grid,
  meta: tokens.meta,
  motion: tokens.motion,
  radius: tokens.radius,
  shadow: tokens.shadow,
  size: tokens.size,
  spacing: tokens.spacing,
  typography: tokens.typography,
};

const lightTheme: AppTheme = {
  ...baseTheme,
  colors: tokens.color,
  mode: 'light',
};

const darkTheme: AppTheme = {
  ...baseTheme,
  colors: darkColors,
  mode: 'dark',
};

export function getTheme(colorScheme: ColorSchemeName): AppTheme {
  return colorScheme === 'dark' ? darkTheme : lightTheme;
}

export function getGridMetrics(theme: AppTheme, screenWidth: number) {
  const clampedWidth = Math.min(screenWidth, theme.meta.contentMaxWidth);

  if (clampedWidth < theme.breakpoint.standard) {
    return {
      columnGap: theme.grid.columnGap.compact,
      columns: theme.grid.columns.compact,
      rowGap: theme.grid.rowGap.compact,
      screenPadding: theme.grid.screenPadding.compact,
      size: 'compact' as const,
    };
  }

  if (clampedWidth >= theme.breakpoint.wide) {
    return {
      columnGap: theme.grid.columnGap.wide,
      columns: theme.grid.columns.wide,
      rowGap: theme.grid.rowGap.wide,
      screenPadding: theme.grid.screenPadding.wide,
      size: 'wide' as const,
    };
  }

  return {
    columnGap: theme.grid.columnGap.standard,
    columns: theme.grid.columns.standard,
    rowGap: theme.grid.rowGap.standard,
    screenPadding: theme.grid.screenPadding.standard,
    size: 'standard' as const,
  };
}

export function getContentWidth(theme: AppTheme, screenWidth: number, screenPadding: number) {
  return Math.min(screenWidth, theme.meta.contentMaxWidth) - screenPadding * 2;
}

export function getCardSurfaceColor(theme: AppTheme, index: number) {
  return theme.colors.surface[cardSurfaceOrder[index % cardSurfaceOrder.length]];
}

export function getStatusPalette(theme: AppTheme, tone: StatusTone) {
  return theme.colors.status[tone];
}

export function getTypographyStyle(
  theme: AppTheme,
  name: TypographyStyleName,
  color = theme.colors.text.primary
): TextStyle {
  return {
    ...createTypeStyle(name),
    color,
  };
}

export function getShadowStyle(theme: AppTheme, kind: 'card' | 'floating'): ViewStyle {
  const shadow = theme.shadow[kind];

  return {
    elevation: kind === 'floating' ? 10 : 6,
    shadowColor: shadow.color,
    shadowOffset: {
      height: shadow.offsetY,
      width: shadow.offsetX,
    },
    shadowOpacity: shadow.opacity,
    shadowRadius: shadow.blur / 2,
  };
}

export function getFocusHaloStyle(theme: AppTheme, radius: number, visible: boolean): ViewStyle {
  const inset = theme.spacing['2xs'];

  return {
    backgroundColor: theme.colors.interaction.focusRing,
    borderRadius: radius + inset,
    bottom: -inset,
    left: -inset,
    opacity: visible ? 1 : 0,
    position: 'absolute',
    right: -inset,
    top: -inset,
  };
}
