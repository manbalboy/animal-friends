import { act, fireEvent, render, screen } from '@testing-library/react-native';

import App from '../../App';
import { getAnimals } from '../../src/data/localAnimalRepository';
import type { PlaybackController } from '../../src/viewmodels/useAnimalExperience';
import { createDeferred, flushMicrotasks, mockAppEnvironment } from '../support/appTestHarness';

describe('core flow regression', () => {
  beforeEach(() => {
    mockAppEnvironment();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('비동기 로딩 이후 자동 재생을 시작하고 뒤로가기 시 stale 상태 없이 메인으로 복귀한다', async () => {
    jest.useFakeTimers();

    const animals = getAnimals();
    const deferredAnimals = createDeferred<typeof animals>();
    const playbackController: PlaybackController = {
      start: jest.fn().mockResolvedValue(undefined),
      stop: jest.fn().mockResolvedValue(undefined),
    };
    const animalLoader = jest.fn(() => deferredAnimals.promise);

    render(<App animalLoader={animalLoader} playbackController={playbackController} />);

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();
    expect(screen.UNSAFE_getByProps({ accessibilityRole: 'summary' })).toBeTruthy();

    await act(async () => {
      deferredAnimals.resolve(animals);
      await flushMicrotasks();
    });

    expect(screen.getAllByRole('button')).toHaveLength(10);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    expect(screen.getByRole('header', { name: 'animal.dog.name' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks(1);
    });

    expect(playbackController.start).toHaveBeenCalledWith(animals[0]);
    expect(screen.getByText('animal.dog.soundText')).toBeOnTheScreen();

    const stopCallsBeforeBack = (playbackController.stop as jest.Mock).mock.calls.length;

    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));

    expect((playbackController.stop as jest.Mock).mock.calls.length).toBeGreaterThan(stopCallsBeforeBack);
    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getByText('clickToHear')).toBeOnTheScreen();

    await act(async () => {
      jest.advanceTimersByTime(2000);
      await flushMicrotasks(1);
    });

    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getAllByLabelText('ui.card')[0]).toBeOnTheScreen();
    expect(screen.queryByText('animal.dog.soundText')).toBeNull();
    expect(screen.queryByText('ui.replayHelperPlaying')).toBeNull();
  });

  it('상세 진입 직후 바로 뒤로가도 대기 중이던 자동 재생 타이머가 메인 화면을 오염시키지 않는다', async () => {
    jest.useFakeTimers();

    const animals = getAnimals();
    const dog = animals[0];
    const playbackController: PlaybackController = {
      start: jest.fn().mockResolvedValue(undefined),
      stop: jest.fn().mockResolvedValue(undefined),
    };

    render(<App playbackController={playbackController} />);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    expect(screen.getByRole('header', { name: 'animal.dog.name' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();

    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));

    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getByText('clickToHear')).toBeOnTheScreen();

    await act(async () => {
      jest.advanceTimersByTime(2000);
      await flushMicrotasks(1);
    });

    expect(playbackController.start).not.toHaveBeenCalled();
    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getAllByLabelText('ui.card')[0]).toBeOnTheScreen();
    expect(screen.queryByText('animal.dog.soundText')).toBeNull();

    expect(screen.queryByText('ui.replayHelperPlaying')).toBeNull();
  });

  it('다른 동물을 연속 탐색해도 이전 재생 타이머와 notice가 새 상세 화면에 섞이지 않는다', async () => {
    jest.useFakeTimers();

    const animals = getAnimals();
    const dog = animals[0];
    const cat = animals[1];
    const playbackController: PlaybackController = {
      start: jest.fn().mockResolvedValue(undefined),
      stop: jest.fn().mockResolvedValue(undefined),
    };

    render(<App playbackController={playbackController} />);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks(1);
    });

    expect(screen.getByText('animal.dog.soundText')).toBeOnTheScreen();
    expect(playbackController.start).toHaveBeenCalledWith(dog);

    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));
    fireEvent.press(screen.getAllByLabelText('ui.card')[1]);

    expect(screen.getByRole('header', { name: 'animal.cat.name' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks(1);
    });

    expect(screen.getByText('animal.cat.soundText')).toBeOnTheScreen();
    expect(screen.queryByText('animal.dog.soundText')).toBeNull();
    expect(playbackController.start).toHaveBeenLastCalledWith(cat);

    act(() => {
      jest.advanceTimersByTime(900);
    });

    expect(screen.getByText('animal.cat.name')).toBeOnTheScreen();
    expect(screen.queryByText('animal.dog.name')).toBeNull();
  });

  it('이전 동물 재생의 지연 실패가 새 상세 화면의 준비 안내를 덮어쓰지 않는다', async () => {
    jest.useFakeTimers();

    const animals = getAnimals();
    const dog = animals[0];
    const cat = animals[1];
    const firstPlayback = createDeferred<void>();
    const playbackController: PlaybackController = {
      start: jest
        .fn<Promise<void>, [Parameters<PlaybackController['start']>[0]]>()
        .mockImplementationOnce(() => firstPlayback.promise)
        .mockResolvedValueOnce(undefined),
      stop: jest.fn().mockResolvedValue(undefined),
    };

    render(<App playbackController={playbackController} />);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks(1);
    });

    expect(playbackController.start).toHaveBeenNthCalledWith(1, dog);

    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));
    fireEvent.press(screen.getAllByLabelText('ui.card')[1]);

    expect(screen.getByRole('header', { name: 'animal.cat.name' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();

    await act(async () => {
      firstPlayback.reject(new Error('late dog failure'));
      await flushMicrotasks();
    });

    expect(screen.getByRole('header', { name: cat.name })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();
    expect(screen.queryByText('ui.error.title')).toBeNull();

    await act(async () => {
      jest.advanceTimersByTime(140);
      await flushMicrotasks(1);
    });

    expect(playbackController.start).toHaveBeenNthCalledWith(2, cat);
    expect(screen.getByText(`${cat.soundText}`)).toBeOnTheScreen();
    expect(screen.queryByText(`${dog.soundText}`)).toBeNull();
  });
});
