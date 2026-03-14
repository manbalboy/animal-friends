import { act, fireEvent, render, screen } from '@testing-library/react-native';

import App from '../../App';
import * as localAnimalRepository from '../../src/data/localAnimalRepository';
import type { Animal } from '../../src/types/animal';
import { createDeferred, flushMicrotasks, mockAppEnvironment } from '../support/appTestHarness';

jest.mock('react-i18next', () => ({
  initReactI18next: { init: jest.fn(), type: '3rdParty' },
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('user flow regression', () => {
  beforeEach(() => {
    mockAppEnvironment();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('로딩 이후 목록 진입부터 상세 재생과 복귀까지 핵심 흐름을 유지한다', async () => {
    jest.useFakeTimers();

    const animals = localAnimalRepository.getAnimals();
    const deferred = createDeferred<Animal[]>();

    jest
      .spyOn(localAnimalRepository, 'getAnimals')
      .mockImplementation(() => deferred.promise as unknown as Animal[]);

    render(<App />);

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.loadingDesc')).toHaveStyle({
      fontSize: 24,
    });

    await act(async () => {
      deferred.resolve(animals);
      await flushMicrotasks();
    });

    expect(screen.getAllByLabelText('ui.card')[0]).toBeOnTheScreen();
    expect(screen.getAllByRole('button')).toHaveLength(10);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    expect(screen.getByRole('header', { name: 'animal.dog.name' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();

    act(() => {
      jest.advanceTimersByTime(140);
    });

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

    fireEvent.press(screen.getByRole('button', { name: 'ui.replay' }));

    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();

    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));

    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getByText('clickToHear')).toBeOnTheScreen();
  });

  it('데이터 로드 실패 후 재시도로 메인 목록을 복구한다', async () => {
    const animals = localAnimalRepository.getAnimals();
    const getAnimalsSpy = jest.spyOn(localAnimalRepository, 'getAnimals');

    getAnimalsSpy.mockImplementationOnce(() => {
      throw new Error('load failed');
    });
    getAnimalsSpy.mockImplementation(() => animals);

    render(<App />);

    expect(screen.getByRole('header', { name: 'ui.errorTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.errorDesc')).toBeOnTheScreen();

    fireEvent.press(screen.getByRole('button', { name: 'ui.retryLabel' }));

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();

    await act(async () => {
      await flushMicrotasks();
    });

    expect(screen.getAllByLabelText('ui.card')[0]).toBeOnTheScreen();
    expect(screen.getByText('clickToHear')).toBeOnTheScreen();
  });
});
