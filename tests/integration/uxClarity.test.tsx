import { act, fireEvent, render, screen } from '@testing-library/react-native';

import App from '../../App';
import { getAnimals } from '../../src/data/localAnimalRepository';
import type { PlaybackController } from '../../src/viewmodels/useAnimalExperience';
import { createDeferred, flushMicrotasks, mockAppEnvironment } from '../support/appTestHarness';

describe('test-ux-clarity', () => {
  beforeEach(() => {
    mockAppEnvironment();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('로딩 상태에서는 현재 화면을 중앙 fallback으로 대체하고 카드와 하단 notice를 숨긴다', () => {
    const deferredAnimals = createDeferred<ReturnType<typeof getAnimals>>();
    const animalLoader = jest.fn(() => deferredAnimals.promise);

    render(<App animalLoader={animalLoader} />);

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.loadingDesc')).toBeOnTheScreen();
    expect(screen.queryByRole('header', { name: 'animalFriends' })).toBeNull();
    expect(screen.queryByText('clickToHear')).toBeNull();
    expect(screen.queryByLabelText('동물 카드 목록')).toBeNull();
    expect(screen.queryByText('ui.loadingTitle!')).toBeNull();
  });

  it('로드 실패 후에는 회복형 에러 문구와 ui.retryLabel CTA를 보여준다', async () => {
    const animalLoader = jest.fn().mockRejectedValue(new Error('load failed'));

    render(<App animalLoader={animalLoader} />);

    await act(async () => {
      await flushMicrotasks();
    });

    const retryButton = screen.getByRole('button', { name: 'ui.retryLabel' });

    expect(screen.getByRole('header', { name: 'ui.errorTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.errorDesc')).toBeOnTheScreen();
    expect(screen.queryByText('다시 불러와 볼까?')).toBeNull();
    expect(retryButton.props.accessibilityHint).toBe('ui.errorHint');
  });

  it('빈 상태에서는 위협적이지 않은 안내를 유지하고 ui.retryLabel로 목록을 회복한다', async () => {
    const animalLoader = jest.fn().mockResolvedValueOnce([]).mockResolvedValueOnce(getAnimals());

    render(<App animalLoader={animalLoader} />);

    await act(async () => {
      await flushMicrotasks();
    });

    expect(screen.getByRole('header', { name: 'ui.emptyTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.emptyDesc')).toBeOnTheScreen();
    expect(screen.queryByText('ui.emptyTitle!')).toBeNull();

    fireEvent.press(screen.getByRole('button', { name: 'ui.retryLabel' }));

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();

    await act(async () => {
      await flushMicrotasks();
    });

    expect(animalLoader).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getAllByLabelText('ui.card')[0]).toBeOnTheScreen();
  });

  it('재생 실패 후에도 상세 화면에서 바로 다시 시도할 수 있는 짧은 안내를 유지한다', async () => {
    jest.useFakeTimers();

    const playbackController: PlaybackController = {
      start: jest.fn().mockRejectedValue(new Error('playback failed')),
      stop: jest.fn().mockResolvedValue(undefined),
    };

    render(<App playbackController={playbackController} />);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks();
    });

    const retryButton = screen.getByRole('button', { name: 'ui.replay' });

    expect(screen.getByRole('header', { name: 'animal.dog.name' })).toBeOnTheScreen();
    expect(screen.getByText('ui.playbackError')).toBeOnTheScreen();
    expect(retryButton.props.accessibilityHint).toBe('ui.replayHint. ui.replayHelperError');
    expect(retryButton.props.accessibilityState).toMatchObject({
      busy: false,
      disabled: false,
    });
  });
});
