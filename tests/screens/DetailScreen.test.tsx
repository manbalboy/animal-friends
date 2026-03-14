import { fireEvent, render, screen } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { getAnimalById } from '../../src/data/localAnimalRepository';
import {
  DetailScreen,
  getDetailScreenLayoutMetrics,
  getDetailScreenReplayState,
} from '../../src/screens/DetailScreen';
import { getTheme } from '../../src/theme';

jest.mock('../../src/components/feedback/SoundHalo', () => {
  const { Text } = require('react-native');

  return {
    SoundHalo: ({ active }: { active: boolean }) => (
      <Text testID="sound-halo">{active ? 'playing' : 'idle'}</Text>
    ),
  };
});

jest.mock('react-i18next', () => ({
  useTranslation: () => {
    return {
      t: (key: string) => key,
      i18n: {
        changeLanguage: () => new Promise(() => {}),
      },
    };
  },
  initReactI18next: {
    type: '3rdParty',
    init: () => {},
  }
}));

const theme = getTheme('light');
const dog = getAnimalById('dog');

describe('DetailScreen', () => {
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

  it('WOW 포인트를 유지하면서 뒤로가기와 재생 액션을 연결한다', () => {
    expect(dog).not.toBeNull();

    const onBack = jest.fn();
    const onReplay = jest.fn();

    render(
      <DetailScreen
        animal={dog!}
        isPlaying={false}
        isPreparingPlayback={false}
        notice={{ message: 'animal.dog.sound', tone: 'success' }}
        onBack={onBack}
        onReplay={onReplay}
        theme={theme}
      />
    );

    expect(screen.getByTestId('sound-halo')).toHaveTextContent('idle');
    expect(screen.getByRole('button', { name: 'ui.replay' }).props.accessibilityHint).toBe(
      'ui.replayHint'
    );
    expect(screen.queryByText('ui.replayHelperError')).toBeNull();

    // The component internally has accessibilityLabel={t('ui.back', 'ui.back')}
    // The mock makes it return 'ui.back'
    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));
    fireEvent.press(screen.getByRole('button', { name: 'ui.replay' }));

    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onReplay).toHaveBeenCalledWith(dog);
  });

  it.each([
    [
      'compact',
      288,
      {
        contentPaddingTop: theme.spacing.md,
        footerPaddingBottom: theme.spacing['3xl'],
        heroSize: theme.size.heroImageMin,
        screenPaddingTop: theme.spacing.xs,
        stackGap: theme.spacing.lg,
      },
    ],
    [
      'standard',
      328,
      {
        contentPaddingTop: theme.spacing.lg,
        footerPaddingBottom: theme.spacing['4xl'],
        heroSize: 256,
        screenPaddingTop: theme.spacing.sm,
        stackGap: theme.spacing.xl,
      },
    ],
    [
      'wide',
      350,
      {
        contentPaddingTop: theme.spacing.lg,
        footerPaddingBottom: theme.spacing['4xl'],
        heroSize: 280,
        screenPaddingTop: theme.spacing.sm,
        stackGap: theme.spacing.xl,
      },
    ],
  ])('%s 폭 메트릭을 토큰 규칙에 맞게 계산한다', (gridSize, contentWidth, expected) => {
    expect(
      getDetailScreenLayoutMetrics(theme, gridSize as 'compact' | 'standard' | 'wide', contentWidth)
    ).toMatchObject(expected);
  });

  it.each([
    [
      'idle',
      { isPlaying: false, isPreparingPlayback: false, noticeTone: 'success' as const },
      {
        isReplayLocked: false,
        replayHelperText: undefined,
        replayHint: 'ui.replayHint',
        replayLabel: 'ui.replay',
      },
    ],
    [
      'preparing',
      { isPlaying: false, isPreparingPlayback: true, noticeTone: 'info' as const },
      {
        isReplayLocked: true,
        replayHelperText: 'ui.replayHelperPreparing',
        replayHint: 'ui.replayHintPreparing',
        replayLabel: 'ui.replayLocked',
      },
    ],
    [
      'playing',
      { isPlaying: true, isPreparingPlayback: false, noticeTone: 'success' as const },
      {
        isReplayLocked: true,
        replayHelperText: 'ui.replayHelperPlaying',
        replayHint: 'ui.replayHint',
        replayLabel: 'ui.replayLocked',
      },
    ],
    [
      'error recovery',
      { isPlaying: false, isPreparingPlayback: false, noticeTone: 'error' as const },
      {
        isReplayLocked: false,
        replayHelperText: 'ui.replayHelperError',
        replayHint: 'ui.replayHint',
        replayLabel: 'ui.replay',
      },
    ],
  ])('%s 상태의 CTA copy를 정확히 계산한다', (_state, input, expected) => {
    const mockT = (key: string) => key;
    expect(
      getDetailScreenReplayState('animal.dog.name', input.noticeTone, input.isPreparingPlayback, input.isPlaying, mockT as any)
    ).toMatchObject(expected);
  });

  it('재생 준비 중에는 CTA를 잠그고 안내 문구를 보여준다', () => {
    render(
      <DetailScreen
        animal={dog!}
        isPlaying={false}
        isPreparingPlayback
        notice={{ message: '소리를 들어봐!', tone: 'info' }}
        onBack={jest.fn()}
        onReplay={jest.fn()}
        theme={theme}
      />
    );

    const button = screen.getByRole('button', { name: 'ui.replayLocked' });

    expect(screen.getByTestId('sound-halo')).toHaveTextContent('playing');
    expect(button.props.accessibilityState).toMatchObject({
      busy: true,
      disabled: true,
    });
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();
  });

  it('재생 중에는 다크 모드 hero 배경과 다시 누르기 안내를 유지한다', () => {
    const darkTheme = getTheme('dark');

    render(
      <DetailScreen
        animal={dog!}
        isPlaying
        isPreparingPlayback={false}
        notice={{ message: 'animal.dog.sound', tone: 'success' }}
        onBack={jest.fn()}
        onReplay={jest.fn()}
        theme={darkTheme}
      />
    );

    const button = screen.getByRole('button', { name: 'ui.replayLocked' });
    const heroImage = screen.getByLabelText('animal.dog.name 그림');

    expect(screen.getByTestId('sound-halo')).toHaveTextContent('playing');
    expect(button.props.accessibilityHint).toBe('ui.replayHint. ui.replayHelperPlaying');
    expect(screen.getByText('ui.replayHelperPlaying')).toBeOnTheScreen();
    expect(heroImage).toHaveStyle({
      backgroundColor: darkTheme.colors.surface.canvas,
    });
  });

  it('재생 오류 이후에는 다시 시도할 수 있는 짧은 복구 안내를 제공한다', () => {
    render(
      <DetailScreen
        animal={dog!}
        isPlaying={false}
        isPreparingPlayback={false}
        notice={{ message: 'ui.errorTitle', tone: 'error' }}
        onBack={jest.fn()}
        onReplay={jest.fn()}
        theme={theme}
      />
    );

    const button = screen.getByRole('button', { name: 'ui.replay' });

    expect(screen.getByText('ui.replayHelperError')).toBeOnTheScreen();
    expect(button.props.accessibilityHint).toBe('ui.replayHint. ui.replayHelperError');
  });
});
