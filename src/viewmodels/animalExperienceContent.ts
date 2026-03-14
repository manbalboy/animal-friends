import type { StatusTone } from '../theme/tokens';
import type { Animal } from '../types/animal';
import type { TFunction } from 'i18next';

export type NoticeState = {
  message: string;
  tone: StatusTone;
};

export type CollectionState = 'empty' | 'error' | 'loading' | 'ready';
export type PlaybackPhase = 'error' | 'idle' | 'playing' | 'queued';

export type CollectionFeedbackContent = {
  actionHint?: string;
  actionLabel?: string;
  description: string;
  emoji: string;
  title: string;
  tone: StatusTone;
};

export type PlaybackUiState = {
  activeAnimalId: string | null;
  notice: NoticeState;
  phase: PlaybackPhase;
};

export const MAIN_NOTICE: NoticeState = {
  message: '',
  tone: 'info',
};

export const getCollectionLoadingNotice = (t: TFunction): NoticeState => ({
  message: t('ui.loading', '친구들을 찾고 있어!'),
  tone: 'info',
});

export const getCollectionEmptyNotice = (t: TFunction): NoticeState => ({
  message: t('ui.empty', '아직 준비 중이야!'),
  tone: 'warning',
});

export const getCollectionErrorNotice = (t: TFunction): NoticeState => ({
  message: t('ui.errorNotice', '다시 불러와 볼까?'),
  tone: 'error',
});

export const getPlayPromptNotice = (t: TFunction): NoticeState => ({
  message: t('ui.playPrompt', '소리를 들어봐!'),
  tone: 'info',
});

export const getDetailNotice = (t: TFunction): NoticeState => ({
  message: t('ui.detailNotice', '다시 눌러봐!'),
  tone: 'info',
});

export const getPlaybackErrorNotice = (t: TFunction): NoticeState => ({
  message: t('ui.playbackError', '소리를 못 들었어!'),
  tone: 'error',
});

export const getCollectionFeedbackContent = (
  contentState: Exclude<CollectionState, 'ready'>,
  t: TFunction
): CollectionFeedbackContent => {
  const content: Record<Exclude<CollectionState, 'ready'>, CollectionFeedbackContent> = {
    empty: {
      actionHint: t('ui.emptyHint', '다시 눌러서 동물 친구 목록을 다시 확인합니다'),
      actionLabel: t('ui.retryLabel', '다시 보기'),
      description: t('ui.emptyDesc', '동물 친구를 준비하고 있어.'),
      emoji: '🧺',
      title: t('ui.emptyTitle', '아직 준비 중이야'),
      tone: 'warning',
    },
    error: {
      actionHint: t('ui.errorHint', '다시 눌러서 동물 친구 목록을 다시 불러옵니다'),
      actionLabel: t('ui.retryLabel', '다시 보기'),
      description: t('ui.errorDesc', '한 번 더 불러와 볼까?'),
      emoji: '☁️',
      title: t('ui.errorTitle', '문제가 생겼어'),
      tone: 'error',
    },
    loading: {
      description: t('ui.loadingDesc', '잠깐만 기다려줘.'),
      emoji: '🐾',
      title: t('ui.loadingTitle', '친구들을 찾고 있어'),
      tone: 'info',
    },
  };
  return content[contentState];
};

export function createCollectionSnapshot(animals: Animal[]) {
  return {
    animals,
    collectionState: animals.length > 0 ? ('ready' as const) : ('empty' as const),
  };
}

export function createPlaybackUiState(
  phase: PlaybackPhase,
  notice: NoticeState,
  activeAnimalId: string | null = null
): PlaybackUiState {
  return {
    activeAnimalId,
    notice,
    phase,
  };
}

export function createPlaybackSoundNotice(animal: Animal, t: TFunction): NoticeState {
  return {
    message: t(`animal.${animal.id}.soundText`, `${animal.soundText}!`),
    tone: 'success',
  };
}

export function createPlaybackVoiceNotice(animal: Animal, t: TFunction): NoticeState {
  return {
    message: t(`animal.${animal.id}.voiceText`, `${animal.voiceText}!`),
    tone: 'info',
  };
}

export function getCollectionNotice(collectionState: CollectionState, t: TFunction) {
  switch (collectionState) {
    case 'empty':
      return getCollectionEmptyNotice(t);
    case 'error':
      return getCollectionErrorNotice(t);
    case 'loading':
      return getCollectionLoadingNotice(t);
    default:
      return MAIN_NOTICE;
  }
}

export function getPlaybackFlags(playbackState: PlaybackUiState, selectedAnimalId: string | null) {
  return {
    isPlaying:
      Boolean(selectedAnimalId) &&
      playbackState.phase === 'playing' &&
      playbackState.activeAnimalId === selectedAnimalId,
    isPreparingPlayback: Boolean(selectedAnimalId) && playbackState.phase === 'queued',
  };
}
