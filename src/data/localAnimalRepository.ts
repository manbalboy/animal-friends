import animals from './animals.json';

import type { Animal } from '../types/animal';

import { animalVideos } from './videoAssets';
import { animalAudios } from './audioAssets';

export function getAnimals(): Animal[] {
  return animals.map((animal) => ({
    ...animal,
    videos: animalVideos[animal.id] || [],
    audio: animalAudios[animal.id],
  })) as Animal[];
}

export function getAnimalById(id: string): Animal | null {
  return getAnimals().find((animal) => animal.id === id) ?? null;
}

