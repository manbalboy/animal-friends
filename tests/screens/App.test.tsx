import { act, fireEvent, render, screen } from '@testing-library/react-native';

import App from '../../App';
import { getAnimals } from '../../src/data/localAnimalRepository';
import { flushMicrotasks, mockAppEnvironment } from '../support/appTestHarness';

describe('App flow', () => {
  beforeEach(() => {
    mockAppEnvironment();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('메인에서 상세로 전환하고 재생 흐름과 뒤로가기를 유지한다', () => {
    jest.useFakeTimers();

    render(<App />);

    fireEvent.press(screen.getAllByLabelText('ui.card')[0]);

    expect(screen.queryByText('animalFriends')).toBeNull();
    expect(screen.getByRole('header', { name: 'animal.dog.name' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();

    act(() => {
      jest.advanceTimersByTime(140);
    });

    expect(screen.getByText('animal.dog.soundText')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();

    act(() => {
      jest.advanceTimersByTime(1800);
    });

    expect(screen.getByRole('button', { name: 'ui.replay' })).toBeOnTheScreen();

    fireEvent.press(screen.getByRole('button', { name: 'ui.replay' }));
    expect(screen.getByRole('button', { name: 'ui.replayLocked' })).toBeOnTheScreen();

    fireEvent.press(screen.getByRole('button', { name: 'ui.back' }));

    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getByText('clickToHear')).toBeOnTheScreen();
  });

  it('빈 상태에서 ui.retryLabel로 목록을 회복한다', async () => {
    const animalLoader = jest
      .fn()
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce(getAnimals());

    render(<App animalLoader={animalLoader} />);

    await act(async () => {
      await flushMicrotasks();
    });

    const retryButton = screen.getByRole('button', { name: 'ui.retryLabel' });

    expect(screen.getByRole('header', { name: 'ui.emptyTitle' })).toBeOnTheScreen();
    expect(screen.getByText('ui.emptyDesc')).toBeOnTheScreen();
    expect(retryButton.props.accessibilityHint).toBe('ui.emptyHint');

    fireEvent.press(retryButton);

    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toBeOnTheScreen();

    await act(async () => {
      await flushMicrotasks();
    });

    expect(animalLoader).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('header', { name: 'animalFriends' })).toBeOnTheScreen();
    expect(screen.getAllByLabelText('ui.card')[0]).toBeOnTheScreen();
  });
});
