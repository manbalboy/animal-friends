import { act, fireEvent, render, screen } from '@testing-library/react-native';

import App from '../../App';
import { getAnimals } from '../../src/data/localAnimalRepository';
import type { PlaybackController } from '../../src/viewmodels/useAnimalExperience';
import { createDeferred, flushMicrotasks, mockAppEnvironment } from '../support/appTestHarness';

describe('user flow regression hardening', () => {
  beforeEach(() => {
    mockAppEnvironment();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('상세 재생 오류를 본 뒤 메인으로 돌아와 다른 동물을 눌러도 이전 오류 notice가 이어지지 않는다', async () => {
    jest.useFakeTimers();

    const animals = getAnimals();
    const dog = animals[0];
    const cat = animals[1];
    const playbackController: PlaybackController = {
      start: jest
        .fn<Promise<void>, [Parameters<PlaybackController['start']>[0]]>()
        .mockRejectedValueOnce(new Error('dog playback failed'))
        .mockResolvedValueOnce(undefined),
      stop: jest.fn().mockResolvedValue(undefined),
    };

    render(<App playbackController={playbackController} />);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks();
    });

    expect(screen.getByRole('header', { name: 'animal.dog.name' })).toBeOnTheScreen();
    expect(screen.getByText('ui.playbackError')).toBeOnTheScreen();

    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));

    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getByText('clickToHear')).toBeOnTheScreen();
    expect(screen.queryByText('ui.errorTitle')).toBeNull();
    expect(screen.queryByText('ui.errorDesc')).toBeNull();

    fireEvent.press(screen.getAllByLabelText('ui.card')[1]);

    expect(screen.getByRole('header', { name: cat.name })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();
    expect(screen.queryByText('ui.errorTitle')).toBeNull();

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks();
    });

    expect(playbackController.start).toHaveBeenNthCalledWith(2, cat);
    expect(screen.getByText('animal.cat.soundText')).toBeOnTheScreen();
    expect(screen.queryByText('animal.dog.soundText')).toBeNull();
  });

  it('빈 상태 재시도 중에는 로딩 fallback만 남기고 이전 empty 화면과 카드 목록을 숨긴다', async () => {
    const animals = getAnimals();
    const deferredAnimals = createDeferred<typeof animals>();
    const animalLoader = jest
      .fn()
      .mockResolvedValueOnce([])
      .mockImplementationOnce(() => deferredAnimals.promise);

    render(<App animalLoader={animalLoader} />);

    await act(async () => {
      await flushMicrotasks();
    });

    expect(screen.getByRole('header', { name: 'ui.emptyTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.emptyDesc')).toBeOnTheScreen();
    expect(screen.getAllByRole('button')).toHaveLength(1);

    fireEvent.press(screen.getByRole('button', { name: 'ui.retryLabel' }));

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.loadingDesc')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'ui.retryLabel' })).toBeNull();
    expect(screen.queryByLabelText('ui.card')).toBeNull();
    expect(screen.queryByText('ui.emptyTitle')).toBeNull();
    expect(screen.queryByText('ui.emptyDesc')).toBeNull();

    await act(async () => {
      deferredAnimals.resolve(animals);
      await flushMicrotasks();
    });

    expect(animalLoader).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getAllByLabelText('ui.card')[0]).toBeOnTheScreen();
    expect(screen.queryByText('ui.loadingTitle!')).toBeNull();
  });
});
