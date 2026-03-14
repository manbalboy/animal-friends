import { render } from '@testing-library/react-native';
import { Animated } from 'react-native';

import { SoundHalo } from '../../src/components/feedback/SoundHalo';
import { getTheme } from '../../src/theme';

const theme = getTheme('light');

function createAnimationMock() {
  return {
    reset: jest.fn(),
    start: jest.fn(),
    stop: jest.fn(),
  } as unknown as Animated.CompositeAnimation;
}

describe('SoundHalo', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('활성화되면 200ms 이내 응답과 WOW 토큰 기반 애니메이션을 시작한다', () => {
    const timingSpy = jest.spyOn(Animated, 'timing').mockImplementation(() => createAnimationMock());
    const sequenceSpy = jest.spyOn(Animated, 'sequence').mockImplementation(() => createAnimationMock());
    const parallelSpy = jest.spyOn(Animated, 'parallel').mockImplementation(() => createAnimationMock());

    render(<SoundHalo active theme={theme} />);

    const timingConfigs = timingSpy.mock.calls.map(([, config]) => config);

    expect(timingConfigs).toEqual([
      expect.objectContaining({
        duration: Math.min(theme.motion.duration.normal, theme.component.soundHalo.responseStartMs),
        toValue: 1,
        useNativeDriver: true,
      }),
      expect.objectContaining({
        duration: theme.motion.duration.emphasis,
        toValue: 0.4,
        useNativeDriver: true,
      }),
      expect.objectContaining({
        duration: Math.min(theme.motion.duration.normal, theme.component.soundHalo.responseStartMs),
        toValue: 0.28,
        useNativeDriver: true,
      }),
      expect.objectContaining({
        duration: theme.motion.duration.emphasis,
        toValue: 0,
        useNativeDriver: true,
      }),
    ]);
    expect(sequenceSpy).toHaveBeenCalledTimes(2);
    expect(parallelSpy).toHaveBeenCalledTimes(1);
  });

  it('비활성 상태에서는 빠른 reset 애니메이션으로 halo를 정리한다', () => {
    const timingSpy = jest.spyOn(Animated, 'timing').mockImplementation(() => createAnimationMock());
    const parallelSpy = jest.spyOn(Animated, 'parallel').mockImplementation(() => createAnimationMock());

    render(<SoundHalo active={false} theme={theme} />);

    const timingConfigs = timingSpy.mock.calls.map(([, config]) => config);

    expect(timingConfigs).toEqual([
      expect.objectContaining({
        duration: theme.motion.duration.fast,
        toValue: 0,
        useNativeDriver: true,
      }),
      expect.objectContaining({
        duration: theme.motion.duration.fast,
        toValue: 0,
        useNativeDriver: true,
      }),
    ]);
    expect(parallelSpy).toHaveBeenCalledTimes(1);
  });
});
