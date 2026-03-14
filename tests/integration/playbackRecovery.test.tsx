import { act, fireEvent, render, screen } from '@testing-library/react-native';

import App from '../../App';
import { getTheme } from '../../src/theme';
import type { PlaybackController } from '../../src/viewmodels/useAnimalExperience';
import { flushMicrotasks, mockAppEnvironment } from '../support/appTestHarness';

const theme = getTheme('light');

describe('playback recovery regression', () => {
  beforeEach(() => {
    mockAppEnvironment();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('자동 재생 실패 뒤 다시 듣기로 상세 흐름을 복구한다', async () => {
    jest.useFakeTimers();

    const playbackController: PlaybackController = {
      start: jest
        .fn<Promise<void>, [Parameters<PlaybackController['start']>[0]]>()
        .mockRejectedValueOnce(new Error('first play failed'))
        .mockResolvedValueOnce(undefined),
      stop: jest.fn(),
    };

    render(<App playbackController={playbackController} />);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks(1);
    });

    const retryButton = screen.getByRole('button', { name: 'ui.replay' });

    expect(playbackController.start).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('header', { name: 'animal.dog.name' })).toBeOnTheScreen();
    expect(screen.getByText('ui.playbackError')).toBeOnTheScreen();
    expect(retryButton).toHaveStyle({
      height: theme.size.buttonHeight,
      minWidth: theme.size.touchMin,
    });

    fireEvent.press(retryButton);

    expect(playbackController.start).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('animal.dog.soundText')).toBeOnTheScreen();

    act(() => {
      jest.advanceTimersByTime(900);
    });

    expect(screen.getByText('animal.dog.name')).toBeOnTheScreen();

    act(() => {
      jest.advanceTimersByTime(900);
    });

    expect(screen.getByRole('button', { name: 'ui.replay' })).toBeOnTheScreen();
    expect(screen.queryByText('ui.replayHelperPlaying')).toBeNull();
  });
});
