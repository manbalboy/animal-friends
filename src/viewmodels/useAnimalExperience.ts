import { startTransition, useEffect, useEffectEvent, useRef, useState } from 'react';

import { getAnimals } from '../data/localAnimalRepository';
import type { Animal } from '../types/animal';
import { useTranslation } from 'react-i18next';
import {
  getCollectionErrorNotice,
  getCollectionLoadingNotice,
  getDetailNotice,
  getPlayPromptNotice,
  getPlaybackErrorNotice,
  createCollectionSnapshot,
  createPlaybackSoundNotice,
  createPlaybackUiState,
  createPlaybackVoiceNotice,
  getCollectionNotice,
  getPlaybackFlags,
  type CollectionState,
  type NoticeState,
  type PlaybackPhase,
  type PlaybackUiState,
} from './animalExperienceContent';

export type PlaybackController = {
  start: (animal: Animal) => void | Promise<void>;
  stop: () => void | Promise<void>;
};

export type AnimalLoader = () => Animal[] | Promise<Animal[]>;

const noopPlaybackController: PlaybackController = {
  start: () => undefined,
  stop: () => undefined,
};

function getInitialCollection(animalLoader: AnimalLoader) {
  if (animalLoader !== getAnimals) {
    return {
      animals: [],
      collectionState: 'loading' as CollectionState,
    };
  }

  try {
    const initialAnimals = animalLoader();

    if (!Array.isArray(initialAnimals)) {
      return {
        animals: [],
        collectionState: 'loading' as CollectionState,
      };
    }

    return createCollectionSnapshot(initialAnimals);
  } catch {
    return {
      animals: [],
      collectionState: 'error' as CollectionState,
    };
  }
}

function runPlaybackAction(action: () => void | Promise<void>) {
  try {
    return Promise.resolve(action());
  } catch (error) {
    return Promise.reject(error);
  }
}

export type AnimalExperience = {
  animals: Animal[];
  closeDetail: () => void;
  collectionState: CollectionState;
  isPlaying: boolean;
  isPreparingPlayback: boolean;
  notice: NoticeState;
  openAnimal: (animal: Animal) => void;
  reloadAnimals: () => void;
  replayAnimal: (animal: Animal) => void;
  selectedAnimal: Animal | null;
};

export function useAnimalExperience(
  playbackController: PlaybackController = noopPlaybackController,
  animalLoader: AnimalLoader = getAnimals
): AnimalExperience {
  const { t } = useTranslation();
  const initialCollectionRef = useRef(getInitialCollection(animalLoader));
  const [animals, setAnimals] = useState<Animal[]>(initialCollectionRef.current.animals);
  const [collectionState, setCollectionState] = useState<CollectionState>(
    initialCollectionRef.current.collectionState
  );
  const [selectedAnimalId, setSelectedAnimalId] = useState<string | null>(null);
  const [playbackState, setPlaybackState] = useState<PlaybackUiState>(
    createPlaybackUiState('idle', getCollectionNotice(initialCollectionRef.current.collectionState, t))
  );
  const [reloadCount, setReloadCount] = useState(0);
  const playbackRequestIdRef = useRef(0);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const selectedAnimal =
    collectionState === 'ready' ? animals.find((animal) => animal.id === selectedAnimalId) ?? null : null;

  const clearPlaybackTimers = useEffectEvent(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];
  });

  const markNextPlaybackRequest = () => {
    playbackRequestIdRef.current += 1;

    return playbackRequestIdRef.current;
  };

  const updatePlaybackState = useEffectEvent(
    (phase: PlaybackPhase, notice: NoticeState, activeAnimalId: string | null = null) => {
      setPlaybackState(createPlaybackUiState(phase, notice, activeAnimalId));
    }
  );

  const resetPlayback = useEffectEvent(() => {
    markNextPlaybackRequest();
    void runPlaybackAction(() => playbackController.stop()).catch(() => undefined);
    clearPlaybackTimers();
  });

  const handlePlaybackError = useEffectEvent((requestId: number) => {
    if (requestId !== playbackRequestIdRef.current) {
      return;
    }

    clearPlaybackTimers();
    updatePlaybackState('error', getPlaybackErrorNotice(t));
  });

  const stopPlayback = useEffectEvent((nextNotice: NoticeState, nextPhase: PlaybackPhase = 'idle') => {
    resetPlayback();
    updatePlaybackState(nextPhase, nextNotice);
  });

  const playSequence = useEffectEvent((animal: Animal) => {
    resetPlayback();
    const playbackRequestId = markNextPlaybackRequest();
    updatePlaybackState('playing', createPlaybackSoundNotice(animal, t), animal.id);
    void runPlaybackAction(() => playbackController.start(animal)).catch(() => {
      handlePlaybackError(playbackRequestId);
    });

    const voiceTimer = setTimeout(() => {
      updatePlaybackState('playing', createPlaybackVoiceNotice(animal, t), animal.id);
    }, 900);

    const doneTimer = setTimeout(() => {
      updatePlaybackState('idle', getDetailNotice(t));
    }, 1800);

    timersRef.current = [voiceTimer, doneTimer];
  });

  useEffect(() => {
    if (animalLoader === getAnimals && reloadCount === 0 && initialCollectionRef.current.collectionState !== 'loading') {
      return undefined;
    }

    let cancelled = false;

    resetPlayback();
    startTransition(() => {
      setSelectedAnimalId(null);
    });
    setCollectionState('loading');
    updatePlaybackState('idle', getCollectionLoadingNotice(t));

    void Promise.resolve()
      .then(() => animalLoader())
      .then((nextAnimals) => {
        if (cancelled) {
          return;
        }

        const nextSnapshot = createCollectionSnapshot(nextAnimals);

        setAnimals(nextSnapshot.animals);
        setCollectionState(nextSnapshot.collectionState);
        updatePlaybackState('idle', getCollectionNotice(nextSnapshot.collectionState, t));
      })
      .catch(() => {
        if (cancelled) {
          return;
        }

        setAnimals([]);
        setCollectionState('error');
        updatePlaybackState('idle', getCollectionErrorNotice(t));
      });

    return () => {
      cancelled = true;
    };
  }, [animalLoader, playbackController, reloadCount]);

  useEffect(() => {
    return () => {
      markNextPlaybackRequest();
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current = [];
      void runPlaybackAction(() => playbackController.stop()).catch(() => undefined);
    };
  }, [playbackController]);

  useEffect(() => {
    if (!selectedAnimal || collectionState !== 'ready') {
      return undefined;
    }

    updatePlaybackState('queued', getPlayPromptNotice(t));

    const autoPlayTimer = setTimeout(() => {
      playSequence(selectedAnimal);
    }, 140);

    return () => {
      clearTimeout(autoPlayTimer);
    };
  }, [collectionState, selectedAnimal?.id]);

  const openAnimal = (animal: Animal) => {
    if (collectionState !== 'ready') {
      return;
    }

    stopPlayback(getPlayPromptNotice(t), 'queued');
    startTransition(() => {
      setSelectedAnimalId(animal.id);
    });
  };

  const closeDetail = () => {
    stopPlayback(getCollectionNotice(collectionState, t));
    startTransition(() => {
      setSelectedAnimalId(null);
    });
  };

  const replayAnimal = (animal: Animal) => {
    if (collectionState !== 'ready') {
      return;
    }

    playSequence(animal);
  };

  const { isPlaying, isPreparingPlayback } = getPlaybackFlags(playbackState, selectedAnimal?.id ?? null);

  return {
    animals: animals.map(animal => ({
      ...animal,
      name: t(`animal.${animal.id}.name`),
      soundText: t(`animal.${animal.id}.soundText`),
      voiceText: t(`animal.${animal.id}.voiceText`),
    })),
    closeDetail,
    collectionState,
    isPlaying,
    isPreparingPlayback,
    notice: playbackState.notice,
    openAnimal,
    replayAnimal,
    reloadAnimals: () => setReloadCount((current) => current + 1),
    selectedAnimal: selectedAnimal ? {
      ...selectedAnimal,
      name: t(`animal.${selectedAnimal.id}.name`),
      soundText: t(`animal.${selectedAnimal.id}.soundText`),
      voiceText: t(`animal.${selectedAnimal.id}.voiceText`),
    } : null,
  };
}
