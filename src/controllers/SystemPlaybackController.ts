import * as Speech from 'expo-speech';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import type { Animal } from '../types/animal';
import type { PlaybackController } from '../viewmodels/useAnimalExperience';
import i18n from '../locales/i18n';

export class SystemPlaybackController implements PlaybackController {
  private voiceTimeout: ReturnType<typeof setTimeout> | null = null;
  private audioPlayer: AudioPlayer | null = null;

  async start(animal: Animal): Promise<void> {
    await this.stop();

    if (animal.audio) {
      try {
        this.audioPlayer = createAudioPlayer(animal.audio);
        this.audioPlayer.play();
      } catch (e) {
        console.error('Failed to play audio asset', e);
      }
    } else {
      try {
        Speech.speak(animal.soundText, { language: i18n.language });
      } catch (e) {
        console.error('Failed to speak soundText', e);
      }
    }
  }

  async stop(): Promise<void> {
    if (this.voiceTimeout) {
      clearTimeout(this.voiceTimeout);
      this.voiceTimeout = null;
    }
    
    if (this.audioPlayer) {
      this.audioPlayer.pause();
      this.audioPlayer.remove();
      this.audioPlayer = null;
    }

    Speech.stop();
  }
}

