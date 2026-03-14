import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import * as ReactNative from 'react-native';

import { getAnimals } from '../../src/data/localAnimalRepository';
import { getMainScreenDisplayState, getMainScreenLayoutMetrics, MainScreen } from '../../src/screens/MainScreen';
import { getTheme } from '../../src/theme';

const theme = getTheme('light');

describe('MainScreen', () => {
  let useWindowDimensionsSpy: jest.SpyInstance;

  function setWindowWidth(width: number) {
    useWindowDimensionsSpy.mockReturnValue({
      fontScale: 1,
      height: 844,
      scale: 2,
      width,
    });
  }

  beforeEach(() => {
    useWindowDimensionsSpy = jest.spyOn(ReactNative, 'useWindowDimensions');
    setWindowWidth(390);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  function renderMainScreen(overrides?: Partial<ComponentProps<typeof MainScreen>>) {
    return render(
      <MainScreen
        animals={getAnimals()}
        notice={{ message: '', tone: 'info' }}
        onSelect={jest.fn()}
        theme={theme}
        {...overrides}
      />
    );
  }

  it('카드 그리드와 안내 문구를 렌더링하고 카드 선택을 전달한다', () => {
    const onSelect = jest.fn();

    renderMainScreen({ onSelect });

    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getByRole('header', { name: 'animalFriends' })).toHaveStyle({
      fontSize: theme.typography.styles.display.fontSize,
    });
    expect(screen.getByText('clickToHear')).toBeOnTheScreen();
    expect(screen.queryByText('ui.emptyTitle')).toBeNull();
    expect(screen.getAllByRole('button')).toHaveLength(10);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    expect(onSelect).toHaveBeenCalledWith(getAnimals()[0]);
  });

  it.each([
    [
      'compact',
      {
        brandBadgeSize: theme.spacing['4xl'],
        headerGap: theme.spacing.sm,
        listPaddingBottom: theme.spacing.sm,
        screenPaddingTop: theme.spacing.md,
        sectionGap: theme.spacing.lg,
      },
    ],
    [
      'standard',
      {
        brandBadgeSize: theme.size.touchMin - theme.spacing['2xs'] * 2,
        headerGap: theme.spacing.md,
        listPaddingBottom: theme.spacing.md,
        screenPaddingTop: theme.spacing.lg,
        sectionGap: theme.spacing.xl,
      },
    ],
    [
      'wide',
      {
        brandBadgeSize: theme.size.touchMin - theme.spacing['2xs'] * 2,
        headerGap: theme.spacing.md,
        listPaddingBottom: theme.spacing.md,
        screenPaddingTop: theme.spacing.lg,
        sectionGap: theme.spacing['2xl'],
      },
    ],
  ])('%s 폭 메트릭을 토큰 규칙에 맞게 계산한다', (gridSize, expected) => {
    expect(
      getMainScreenLayoutMetrics(theme, gridSize as 'compact' | 'standard' | 'wide')
    ).toMatchObject(expected);
  });

  it('ready 상태에서는 notice 메시지 유무에 따라 보조 안내 노출을 분리한다', () => {
    const mockT = (key: string) => key;
    expect(getMainScreenDisplayState('ready', '', mockT as any)).toMatchObject({
      currentFeedback: null,
      shouldShowFeedback: false,
      shouldShowNotice: false,
    });
    expect(getMainScreenDisplayState('ready', 'ui.emptyTitle', mockT as any)).toMatchObject({
      currentFeedback: null,
      shouldShowFeedback: false,
      shouldShowNotice: true,
    });
    expect(getMainScreenDisplayState('loading', 'ui.loadingTitle', mockT as any)).toMatchObject({
      shouldShowFeedback: true,
      shouldShowNotice: false,
    });
    expect(getMainScreenDisplayState('loading', 'ui.loadingTitle', mockT as any).currentFeedback).toMatchObject({
      description: 'ui.loadingDesc',
      title: 'ui.loadingTitle',
      tone: 'info',
    });
  });

  it('ready 상태에서 notice 메시지가 없으면 하단 notice를 숨긴다', () => {
    renderMainScreen({
      notice: { message: '', tone: 'info' },
    });

    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getByLabelText('동물 카드 목록')).toBeOnTheScreen();
    expect(screen.getAllByRole('button')).toHaveLength(10);
    expect(screen.queryByText('ui.emptyTitle')).toBeNull();
  });

  it('로딩 상태에서는 카드 대신 중앙 안내를 보여준다', () => {
    renderMainScreen({
      animals: [],
      contentState: 'loading',
      notice: { message: 'ui.loadingTitle', tone: 'info' },
    });

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.loadingDesc')).toBeOnTheScreen();
    expect(screen.queryByLabelText('동물 카드 목록')).toBeNull();
  });

  it('에러 상태에서는 재시도 액션을 보여준다', () => {
    const onRetry = jest.fn();

    renderMainScreen({
      animals: [],
      contentState: 'error',
      notice: { message: 'ui.errorTitle', tone: 'error' },
      onRetry,
    });

    const retryButton = screen.getByRole('button', { name: 'ui.retryLabel' });

    expect(retryButton.props.accessibilityHint).toBe('ui.errorHint');

    fireEvent.press(retryButton);

    expect(screen.getByRole('header', { name: 'ui.errorTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.errorDesc')).toBeOnTheScreen();
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('빈 상태에서는 준비 중 안내를 유지한다', () => {
    renderMainScreen({
      animals: [],
      contentState: 'empty',
      notice: { message: 'ui.emptyTitle', tone: 'warning' },
      onRetry: jest.fn(),
    });

    expect(screen.getByRole('header', { name: 'ui.emptyTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.emptyDesc')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.retryLabel' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.retryLabel' }).props.accessibilityHint).toBe(
      'ui.emptyHint'
    );
  });

  it.each([
    ['loading', { message: 'ui.loadingTitle', tone: 'info' as const }, 'ui.loadingTitle'],
    ['error', { message: 'ui.errorTitle', tone: 'error' as const }, 'ui.errorTitle'],
    ['empty', { message: 'ui.emptyTitle', tone: 'warning' as const }, 'ui.emptyTitle'],
  ])('피드백 상태 %s 에서는 중앙 안내만 유지하고 하단 notice 문구를 중복 렌더링하지 않는다', (contentState, notice, title) => {
    renderMainScreen({
      animals: [],
      contentState: contentState as ComponentProps<typeof MainScreen>['contentState'],
      notice,
      onRetry: jest.fn(),
    });

    expect(screen.getByRole('header', { name: title })).toBeOnTheScreen();
    expect(screen.queryByRole('header', { name: 'animalFriends' })).toBeNull();
    expect(screen.queryByText('clickToHear')).toBeNull();
    expect(screen.getAllByText(notice.message)).toHaveLength(1);
  });
});
