import { act, renderHook } from '@testing-library/react-native';

import * as localAnimalRepository from '../../src/data/localAnimalRepository';
import type { Animal } from '../../src/types/animal';
import { useAnimalExperience, type PlaybackController } from '../../src/viewmodels/useAnimalExperience';
import { createDeferred, flushMicrotasks } from '../support/appTestHarness';

function createPlaybackController(): PlaybackController {
  return {
    start: jest.fn(),
    stop: jest.fn(),
  };
}

function createAnimal(overrides: Partial<Animal> = {}): Animal {
  return {
    emoji: '🐻',
    id: 'bear',
    name: '곰',
    soundText: '어흥',
    voiceText: '곰',
    ...overrides,
  };
}

describe('useAnimalExperience', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('동물 선택 후 재생 트리거와 상태 전이를 순서대로 실행한다', () => {
    jest.useFakeTimers();

    const playbackController = createPlaybackController();
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    expect(playbackController.stop).toHaveBeenCalledTimes(1);
    expect(result.current.selectedAnimal?.id).toBe(dog.id);
    expect(result.current.notice).toEqual({ message: 'ui.playPrompt', tone: 'info' });

    act(() => {
      jest.advanceTimersByTime(140);
    });

    expect(playbackController.start).toHaveBeenCalledWith(dog);
    expect(result.current.isPlaying).toBe(true);
    expect(result.current.notice).toEqual({ message: dog.soundText, tone: 'success' });

    act(() => {
      jest.advanceTimersByTime(900);
    });

    expect(result.current.notice).toEqual({ message: dog.voiceText, tone: 'info' });

    act(() => {
      jest.advanceTimersByTime(900);
    });

    expect(result.current.isPlaying).toBe(false);
    expect(result.current.notice).toEqual({ message: 'ui.detailNotice', tone: 'info' });
  });

  it('상세를 닫으면 재생을 중단하고 메인 상태로 복구한다', () => {
    jest.useFakeTimers();

    const playbackController = createPlaybackController();
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    act(() => {
      jest.advanceTimersByTime(140);
    });

    expect(result.current.isPlaying).toBe(true);

    act(() => {
      result.current.closeDetail();
    });

    expect(playbackController.stop).toHaveBeenCalledTimes(3);
    expect(result.current.selectedAnimal).toBeNull();
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(result.current.notice).toEqual({ message: '', tone: 'info' });
  });

  it('상세를 닫은 뒤 이전 재생 요청이 늦게 실패해도 메인 안내를 유지한다', async () => {
    jest.useFakeTimers();

    const playbackStart = createDeferred<void>();
    const playbackController: PlaybackController = {
      start: jest.fn().mockImplementation(() => playbackStart.promise),
      stop: jest.fn(),
    };
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    act(() => {
      jest.advanceTimersByTime(140);
    });

    expect(playbackController.start).toHaveBeenCalledWith(dog);

    act(() => {
      result.current.closeDetail();
    });

    expect(result.current.selectedAnimal).toBeNull();
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });

    await act(async () => {
      playbackStart.reject(new Error('late play failed'));
      await flushMicrotasks();
    });

    expect(result.current.selectedAnimal).toBeNull();
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });
  });

  it('목록을 다시 불러오는 동안 이전 재생 요청이 늦게 실패해도 목록 안내를 오염시키지 않는다', async () => {
    jest.useFakeTimers();

    const playbackStart = createDeferred<void>();
    const playbackController: PlaybackController = {
      start: jest.fn().mockImplementation(() => playbackStart.promise),
      stop: jest.fn(),
    };
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    act(() => {
      jest.advanceTimersByTime(140);
    });

    act(() => {
      result.current.reloadAnimals();
    });

    expect(result.current.selectedAnimal).toBeNull();
    expect(result.current.collectionState).toBe('loading');
    expect(result.current.notice).toEqual({ message: 'ui.loading', tone: 'info' });

    await act(async () => {
      playbackStart.reject(new Error('late failure during reload'));
      await flushMicrotasks();
    });

    expect(result.current.selectedAnimal).toBeNull();
    expect(result.current.collectionState).toBe('ready');
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });
  });

  it('재생 중 다시 듣기를 누르면 이전 타이머를 정리하고 최신 재생 타이밍만 유지한다', () => {
    jest.useFakeTimers();

    const playbackController = createPlaybackController();
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    act(() => {
      jest.advanceTimersByTime(140);
    });

    act(() => {
      jest.advanceTimersByTime(500);
      result.current.replayAnimal(dog);
    });

    expect(playbackController.start).toHaveBeenCalledTimes(2);
    expect(playbackController.stop).toHaveBeenCalledTimes(3);
    expect(result.current.notice).toEqual({ message: dog.soundText, tone: 'success' });

    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(result.current.notice).toEqual({ message: dog.soundText, tone: 'success' });

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current.notice).toEqual({ message: dog.voiceText, tone: 'info' });
  });

  it('재생 시작이 실패하면 에러 안내를 남기고 재생 상태를 해제한다', async () => {
    jest.useFakeTimers();

    const playbackController: PlaybackController = {
      start: jest.fn().mockRejectedValue(new Error('boom')),
      stop: jest.fn(),
    };
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    await act(async () => {
      jest.advanceTimersByTime(140);
      await Promise.resolve();
    });

    expect(playbackController.start).toHaveBeenCalledWith(dog);
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.notice).toEqual({ message: 'ui.playbackError', tone: 'error' });

    act(() => {
      jest.advanceTimersByTime(1800);
    });

    expect(result.current.notice).toEqual({ message: 'ui.playbackError', tone: 'error' });
  });

  it('재생 시작이 동기 예외를 던져도 에러 안내를 남기고 재생 상태를 해제한다', async () => {
    jest.useFakeTimers();

    const playbackController: PlaybackController = {
      start: jest.fn(() => {
        throw new Error('sync boom');
      }),
      stop: jest.fn(),
    };
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    await act(async () => {
      jest.advanceTimersByTime(140);
      await Promise.resolve();
    });

    expect(playbackController.start).toHaveBeenCalledWith(dog);
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.notice).toEqual({ message: 'ui.playbackError', tone: 'error' });
  });

  it('재생 중단이 실패해도 상세 진입 안내를 유지한다', async () => {
    const playbackController: PlaybackController = {
      start: jest.fn(),
      stop: jest.fn().mockRejectedValue(new Error('stop failed')),
    };
    const { result } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    await act(async () => {
      result.current.openAnimal(dog);
      await Promise.resolve();
    });

    expect(playbackController.stop).toHaveBeenCalledTimes(1);
    expect(result.current.selectedAnimal?.id).toBe(dog.id);
    expect(result.current.notice).toEqual({ message: 'ui.playPrompt', tone: 'info' });
  });

  it('언마운트되면 진행 중인 재생을 정리한다', () => {
    jest.useFakeTimers();

    const playbackController = createPlaybackController();
    const { result, unmount } = renderHook(() => useAnimalExperience(playbackController));
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    act(() => {
      jest.advanceTimersByTime(140);
    });

    act(() => {
      unmount();
    });

    expect(playbackController.stop).toHaveBeenCalledTimes(3);
  });

  it('비동기 로더를 쓰면 초기 로딩 상태를 거쳐 목록을 준비한다', async () => {
    const deferred = createDeferred<Animal[]>();
    const playbackController = createPlaybackController();
    const animalLoader = jest.fn(() => deferred.promise);
    const { result } = renderHook(() => useAnimalExperience(playbackController, animalLoader));

    expect(result.current.collectionState).toBe('loading');
    expect(result.current.notice).toEqual({ message: 'ui.loading', tone: 'info' });

    await act(async () => {
      deferred.resolve([
        {
          emoji: '🐶',
          id: 'dog',
          name: 'animal.dog.name',
          soundText: '멍멍',
          voiceText: 'animal.dog.name',
        },
      ]);
      await Promise.resolve();
    });

    expect(result.current.collectionState).toBe('ready');
    expect(result.current.animals).toHaveLength(1);
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });
  });

  it('기본 로더가 즉시 배열을 돌려주지 않으면 loading 상태로 시작한다', () => {
    const playbackController = createPlaybackController();
    const pendingAnimals = new Promise<Animal[]>(() => undefined);
    const getAnimalsSpy = jest
      .spyOn(localAnimalRepository, 'getAnimals')
      .mockImplementation(() => pendingAnimals as unknown as Animal[]);

    try {
      const { result, unmount } = renderHook(() => useAnimalExperience(playbackController));

      expect(result.current.collectionState).toBe('loading');
      expect(result.current.animals).toEqual([]);
      expect(result.current.notice).toEqual({ message: 'ui.loading', tone: 'info' });

      act(() => {
        unmount();
      });
    } finally {
      getAnimalsSpy.mockRestore();
    }
  });

  it('기본 로더가 초기 렌더에서 예외를 던지면 error 상태로 시작한다', () => {
    const playbackController = createPlaybackController();
    const getAnimalsSpy = jest.spyOn(localAnimalRepository, 'getAnimals').mockImplementation(() => {
      throw new Error('initial load failed');
    });

    try {
      const { result, unmount } = renderHook(() => useAnimalExperience(playbackController));

      expect(result.current.collectionState).toBe('error');
      expect(result.current.animals).toEqual([]);
      expect(result.current.notice).toEqual({ message: 'ui.errorNotice', tone: 'error' });

      act(() => {
        unmount();
      });
    } finally {
      getAnimalsSpy.mockRestore();
    }
  });

  it('기본 로더가 초기 렌더에서 빈 배열을 돌려주면 empty 상태로 시작한다', () => {
    const playbackController = createPlaybackController();
    const getAnimalsSpy = jest.spyOn(localAnimalRepository, 'getAnimals').mockImplementation(() => []);

    try {
      const { result, unmount } = renderHook(() => useAnimalExperience(playbackController));

      expect(result.current.collectionState).toBe('empty');
      expect(result.current.animals).toEqual([]);
      expect(result.current.notice).toEqual({ message: 'ui.empty', tone: 'warning' });

      act(() => {
        unmount();
      });
    } finally {
      getAnimalsSpy.mockRestore();
    }
  });

  it('비동기 로더가 빈 배열을 반환하면 empty 상태와 안내를 보여준다', async () => {
    const playbackController = createPlaybackController();
    const animalLoader = jest.fn().mockResolvedValue([]);
    const { result } = renderHook(() => useAnimalExperience(playbackController, animalLoader));

    expect(result.current.collectionState).toBe('loading');
    expect(result.current.notice).toEqual({ message: 'ui.loading', tone: 'info' });

    await act(async () => {
      await flushMicrotasks();
    });

    expect(result.current.collectionState).toBe('empty');
    expect(result.current.animals).toEqual([]);
    expect(result.current.notice).toEqual({ message: 'ui.empty', tone: 'warning' });
  });

  it('로드 실패 후 다시 시도하면 목록 상태를 복구한다', async () => {
    const playbackController = createPlaybackController();
    const animalLoader = jest.fn<Promise<Animal[]>, []>();
    animalLoader.mockRejectedValueOnce(new Error('load failed'));
    animalLoader.mockResolvedValueOnce([
      {
        emoji: '🐱',
        id: 'cat',
        name: 'animal.cat.name',
        soundText: '야옹',
        voiceText: 'animal.cat.name',
      },
    ]);
    const { result } = renderHook(() => useAnimalExperience(playbackController, animalLoader));

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(result.current.collectionState).toBe('error');
    expect(result.current.notice).toEqual({ message: 'ui.errorNotice', tone: 'error' });

    await act(async () => {
      result.current.reloadAnimals();
      await flushMicrotasks();
    });

    expect(result.current.collectionState).toBe('ready');
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });
    expect(result.current.animals[0].id).toBe('cat');
  });

  it('이전 로더 요청이 취소된 뒤 실패해도 현재 상태를 덮어쓰지 않는다', async () => {
    const firstLoad = createDeferred<Animal[]>();
    const secondLoad = createDeferred<Animal[]>();
    const playbackController = createPlaybackController();
    const firstLoader = jest.fn(() => firstLoad.promise);
    const secondLoader = jest.fn(() => secondLoad.promise);
    const { result, rerender } = renderHook<
      ReturnType<typeof useAnimalExperience>,
      { animalLoader: () => Animal[] | Promise<Animal[]> }
    >(({ animalLoader }) => useAnimalExperience(playbackController, animalLoader), {
      initialProps: {
        animalLoader: firstLoader,
      },
    });

    rerender({ animalLoader: secondLoader });

    await act(async () => {
      firstLoad.reject(new Error('stale load failed'));
      await flushMicrotasks();
    });

    expect(result.current.collectionState).toBe('loading');
    expect(result.current.notice).toEqual({ message: 'ui.loading', tone: 'info' });

    await act(async () => {
      secondLoad.resolve([createAnimal()]);
      await flushMicrotasks();
    });

    expect(result.current.collectionState).toBe('ready');
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });
    expect(result.current.animals[0].id).toBe('bear');
  });

  it('목록이 준비되기 전에는 상세 진입과 다시 듣기를 무시한다', () => {
    const playbackController = createPlaybackController();
    const animalLoader = jest.fn(() => createDeferred<Animal[]>().promise);
    const pendingAnimal = createAnimal();
    const { result } = renderHook(() => useAnimalExperience(playbackController, animalLoader));

    act(() => {
      result.current.openAnimal(pendingAnimal);
      result.current.replayAnimal(pendingAnimal);
    });

    expect(result.current.collectionState).toBe('loading');
    expect(result.current.selectedAnimal).toBeNull();
    expect(result.current.isPlaying).toBe(false);
    expect(playbackController.start).not.toHaveBeenCalled();
    expect(playbackController.stop).toHaveBeenCalledTimes(1);
    expect(result.current.notice).toEqual({ message: 'ui.loading', tone: 'info' });
  });

  it('기본 no-op 재생기에서도 자동 재생과 상세 복귀를 안전하게 처리한다', () => {
    jest.useFakeTimers();

    const { result } = renderHook(() => useAnimalExperience());
    const dog = result.current.animals[0];

    act(() => {
      result.current.openAnimal(dog);
    });

    expect(result.current.selectedAnimal?.id).toBe(dog.id);
    expect(result.current.isPreparingPlayback).toBe(true);

    act(() => {
      jest.advanceTimersByTime(140);
    });

    expect(result.current.isPlaying).toBe(true);
    expect(result.current.notice).toEqual({ message: dog.soundText, tone: 'success' });

    act(() => {
      result.current.closeDetail();
      jest.advanceTimersByTime(2000);
    });

    expect(result.current.selectedAnimal).toBeNull();
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.notice).toEqual({ message: '', tone: 'info' });
  });

  it('로딩 시작과 언마운트 정리 중 stop 실패를 삼키고 상태를 유지한다', async () => {
    const playbackController: PlaybackController = {
      start: jest.fn(),
      stop: jest.fn().mockRejectedValue(new Error('stop failed')),
    };
    const animalLoader = jest.fn(() => createDeferred<Animal[]>().promise);
    const { result, unmount } = renderHook(() => useAnimalExperience(playbackController, animalLoader));

    await act(async () => {
      await Promise.resolve();
    });

    expect(playbackController.stop).toHaveBeenCalledTimes(1);
    expect(result.current.collectionState).toBe('loading');
    expect(result.current.notice).toEqual({ message: 'ui.loading', tone: 'info' });

    await act(async () => {
      unmount();
      await Promise.resolve();
    });

    expect(playbackController.stop).toHaveBeenCalledTimes(2);
  });
});
