import * as Speech from 'expo-speech';
import { SystemPlaybackController } from '../../src/controllers/SystemPlaybackController';
import type { Animal } from '../../src/types/animal';
import i18n from '../../src/locales/i18n';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(),
}));

jest.mock('../../src/locales/i18n', () => ({
  language: 'ko',
}));

describe('SystemPlaybackController', () => {
  let controller: SystemPlaybackController;
  let mockAnimal: Animal;

  beforeEach(() => {
    controller = new SystemPlaybackController();
    mockAnimal = {
      id: 'dog',
      name: 'animal.dog.name',
      emoji: '🐶',
      soundText: '멍멍',
      voiceText: 'animal.dog.name',
      videos: [],
    };

    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('start', () => {
    it('speaks the sound text immediately', async () => {
      await controller.start(mockAnimal);

      expect(Speech.speak).toHaveBeenCalledWith('멍멍', { language: 'ko' });
    });

    it('schedules speech.speak to read voice text after 1000ms', async () => {
      await controller.start(mockAnimal);
      
      // Should have only spoken sound text so far
      expect(Speech.speak).toHaveBeenCalledTimes(1);

      jest.advanceTimersByTime(1000);

      expect(Speech.speak).toHaveBeenCalledTimes(2);
      expect(Speech.speak).toHaveBeenLastCalledWith('animal.dog.name', { language: 'ko' });
    });

    it('stops any previously playing sound before starting the new one', async () => {
      const stopSpy = jest.spyOn(controller, 'stop');

      await controller.start(mockAnimal);

      expect(stopSpy).toHaveBeenCalled();
    });
  });

  describe('stop', () => {
    it('cancels the speech schedule if stopped before speech triggers', async () => {
      await controller.start(mockAnimal);

      // Stop before 1000ms
      jest.advanceTimersByTime(500);
      await controller.stop();
      jest.advanceTimersByTime(500);

      // Should only have spoken the soundText
      expect(Speech.speak).toHaveBeenCalledTimes(1);
    });

    it('stops current speech', async () => {
      await controller.stop();
      expect(Speech.stop).toHaveBeenCalled();
    });
  });
});

