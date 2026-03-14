import { render, screen } from '@testing-library/react-native';
import * as ReactNative from 'react-native';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { getAnimals } from '../../src/data/localAnimalRepository';
import { getScreenFrameDecorationMetrics, ScreenFrame } from '../../src/components/layout/ScreenFrame';
import { getGridMetrics, getTheme } from '../../src/theme';

const mockStatusBar = jest.fn();

jest.mock('expo-status-bar', () => ({
  StatusBar: (props: Record<string, unknown>) => {
    mockStatusBar(props);
    return null;
  },
}));

const theme = getTheme('light');

const widthCases = [
  { expectedCardWidth: 138, expectedColumns: 2, expectedGap: 12, expectedPadding: 16, width: 320 },
  { expectedCardWidth: 101, expectedColumns: 3, expectedGap: 12, expectedPadding: 16, width: 360 },
  { expectedCardWidth: 106, expectedColumns: 3, expectedGap: 16, expectedPadding: 20, width: 390 },
  { expectedCardWidth: 119, expectedColumns: 3, expectedGap: 16, expectedPadding: 20, width: 430 },
];

function calculateCardWidth(width: number) {
  const grid = getGridMetrics(theme, width);
  const contentWidth = Math.min(width, theme.meta.contentMaxWidth) - grid.screenPadding * 2;

  return {
    cardWidth: Math.max(
      theme.size.cardMinWidth,
      Math.floor((contentWidth - grid.columnGap * (grid.columns - 1)) / grid.columns)
    ),
    grid,
  };
}

function flattenStyle(style: unknown): Record<string, unknown> {
  return (StyleSheet.flatten(style) ?? {}) as Record<string, unknown>;
}

describe('layout regression', () => {
  beforeEach(() => {
    mockStatusBar.mockClear();
    jest.spyOn(ReactNative, 'useWindowDimensions').mockReturnValue({
      fontScale: 1,
      height: 844,
      scale: 2,
      width: 390,
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(widthCases)(
    '$width px 폭에서 카드 그리드 수치가 반응형 규칙을 유지한다',
    ({ expectedCardWidth, expectedColumns, expectedGap, expectedPadding, width }) => {
      const { cardWidth, grid } = calculateCardWidth(width);

      expect(getAnimals()).toHaveLength(10);
      expect(grid.columns).toBe(expectedColumns);
      expect(grid.columnGap).toBe(expectedGap);
      expect(grid.screenPadding).toBe(expectedPadding);
      expect(cardWidth).toBe(expectedCardWidth);
      expect(cardWidth).toBeGreaterThanOrEqual(theme.size.touchMin);
    }
  );

  it('ScreenFrame이 기본 page 배경, 장식 blob, 모바일 padding을 유지한다', () => {
    render(
      <ScreenFrame horizontalPadding={theme.grid.screenPadding.standard} theme={theme}>
        <Text>메인 콘텐츠</Text>
      </ScreenFrame>
    );

    const safeArea = screen.UNSAFE_getByType(SafeAreaView);
    const views = screen.UNSAFE_getAllByType(View);
    const contentView = views.find((view) => flattenStyle(view.props.style)?.maxWidth === theme.meta.contentMaxWidth);
    const sunBlob = views.find((view) => flattenStyle(view.props.style)?.backgroundColor === theme.colors.brand.sun);
    const skyBlob = views.find((view) => flattenStyle(view.props.style)?.backgroundColor === theme.colors.brand.sky);

    expect(screen.getByText('메인 콘텐츠')).toBeOnTheScreen();
    expect(flattenStyle(safeArea.props.style)).toMatchObject({
      backgroundColor: theme.colors.surface.page,
    });
    expect(contentView).toBeDefined();
    expect(flattenStyle(contentView?.props.style)).toMatchObject({
      maxWidth: theme.meta.contentMaxWidth,
      paddingHorizontal: theme.grid.screenPadding.standard,
    });
    expect(flattenStyle(sunBlob?.props.style)).toMatchObject({
      opacity: 0.18,
    });
    expect(flattenStyle(skyBlob?.props.style)).toMatchObject({
      opacity: 0.16,
    });
    expect(mockStatusBar.mock.calls.at(-1)?.[0]).toMatchObject({
      style: 'dark',
    });
  });

  it('ScreenFrame이 다크 모드 detail 배경과 축소된 blob 투명도를 적용한다', () => {
    const darkTheme = getTheme('dark');

    render(
      <ScreenFrame background="detail" horizontalPadding={darkTheme.grid.screenPadding.wide} theme={darkTheme}>
        <Text>상세 콘텐츠</Text>
      </ScreenFrame>
    );

    const safeArea = screen.UNSAFE_getByType(SafeAreaView);
    const views = screen.UNSAFE_getAllByType(View);
    const contentView = views.find((view) => flattenStyle(view.props.style)?.maxWidth === darkTheme.meta.contentMaxWidth);
    const sunBlob = views.find((view) => flattenStyle(view.props.style)?.backgroundColor === darkTheme.colors.brand.sun);
    const skyBlob = views.find((view) => flattenStyle(view.props.style)?.backgroundColor === darkTheme.colors.brand.sky);

    expect(screen.getByText('상세 콘텐츠')).toBeOnTheScreen();
    expect(flattenStyle(safeArea.props.style)).toMatchObject({
      backgroundColor: darkTheme.colors.surface.detail,
    });
    expect(flattenStyle(contentView?.props.style)).toMatchObject({
      paddingHorizontal: darkTheme.grid.screenPadding.wide,
    });
    expect(flattenStyle(sunBlob?.props.style)).toMatchObject({
      opacity: 0.12,
    });
    expect(flattenStyle(skyBlob?.props.style)).toMatchObject({
      opacity: 0.1,
    });
    expect(mockStatusBar.mock.calls.at(-1)?.[0]).toMatchObject({
      style: 'light',
    });
  });

  it('ScreenFrame이 compact 폭에서는 장식 blob 크기를 먼저 줄인다', () => {
    const decoration = getScreenFrameDecorationMetrics(theme, 320);

    expect(decoration.top).toMatchObject({
      height: 176,
      right: -56,
      top: -72,
      width: 176,
    });
    expect(decoration.bottom).toMatchObject({
      bottom: -96,
      height: 208,
      left: -64,
      width: 208,
    });
  });
});
