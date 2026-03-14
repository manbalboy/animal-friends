import { useState } from 'react';
import { Linking, Text, useWindowDimensions, View, Modal, Pressable } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { BackButton } from '../components/actions/BackButton';
import { PrimaryButton } from '../components/actions/PrimaryButton';
import { SecondaryButton } from '../components/actions/SecondaryButton';
import { SoundHalo } from '../components/feedback/SoundHalo';
import { StatusNotice } from '../components/feedback/StatusNotice';
import { ScreenFrame } from '../components/layout/ScreenFrame';
import { getContentWidth, getGridMetrics, getShadowStyle, getTypographyStyle, type AppTheme } from '../theme';
import type { Animal } from '../types/animal';
import type { NoticeState } from '../viewmodels/animalExperienceContent';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';

type GridSize = 'compact' | 'standard' | 'wide';

type DetailScreenProps = {
  animal: Animal;
  isPreparingPlayback: boolean;
  isPlaying: boolean;
  notice: NoticeState;
  onBack: () => void;
  onReplay: (animal: Animal) => void;
  theme: AppTheme;
};

export function getDetailScreenLayoutMetrics(theme: AppTheme, gridSize: GridSize, contentWidth: number) {
  const isCompact = gridSize === 'compact';
  const heroWidthRatio = isCompact ? 0.74 : gridSize === 'wide' ? 0.8 : 0.78;

  return {
    contentPaddingTop: isCompact ? theme.spacing.md : theme.spacing.lg,
    footerPaddingBottom: isCompact ? theme.spacing['3xl'] : theme.spacing['4xl'],
    heroSize: Math.max(theme.size.heroImageMin, Math.min(Math.round(contentWidth * heroWidthRatio), 320)),
    screenPaddingTop: isCompact ? theme.spacing.xs : theme.spacing.sm,
    stackGap: isCompact ? theme.spacing.lg : theme.spacing.xl,
  };
}

export function getDetailScreenReplayState(
  animalName: string,
  noticeTone: NoticeState['tone'],
  isPreparingPlayback: boolean,
  isPlaying: boolean,
  t: TFunction
) {
  const isReplayLocked = isPreparingPlayback || isPlaying;
  const replayLabel = isReplayLocked ? t('ui.replayLocked', '듣는 중이야') : t('ui.replay', '소리 듣기');
  const replayHint = isPreparingPlayback 
    ? t('ui.replayHintPreparing', '소리를 준비하고 있습니다') 
    : t('ui.replayHint', '{{animalName}} 소리를 다시 재생합니다', { animalName });
  const showErrorRecoveryHint = noticeTone === 'error' && !isReplayLocked;
  const replayHelperText = isPreparingPlayback
    ? t('ui.replayHelperPreparing', '곧 소리를 들려줄게.')
    : isPlaying
      ? t('ui.replayHelperPlaying', '끝나면 다시 눌러줘.')
      : showErrorRecoveryHint
        ? t('ui.replayHelperError', '한 번 더 눌러줘.')
        : undefined;

  return {
    isReplayLocked,
    replayHelperText,
    replayHint,
    replayLabel,
  };
}

export function DetailScreen({
  animal,
  isPreparingPlayback,
  isPlaying,
  notice,
  onBack,
  onReplay,
  theme,
}: DetailScreenProps) {
  const { width } = useWindowDimensions();
  const grid = getGridMetrics(theme, width);
  const contentWidth = getContentWidth(theme, width, grid.screenPadding);
  const layout = getDetailScreenLayoutMetrics(theme, grid.size, contentWidth);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const { t } = useTranslation();
  
  const { isReplayLocked, replayHelperText, replayHint, replayLabel } = getDetailScreenReplayState(
    animal.name,
    notice.tone,
    isPreparingPlayback,
    isPlaying,
    t
  );

  return (
    <ScreenFrame background="detail" horizontalPadding={grid.screenPadding} theme={theme}>
      <View
        style={{
          flex: 1,
          paddingBottom:
            theme.spacing['5xl'] + theme.component.feedback.minHeight + theme.component.feedback.floatingOffsetBottom,
          paddingTop: layout.screenPaddingTop,
        }}
      >
        <View
          style={{
            alignSelf: 'flex-start',
          }}
        >
          <BackButton onPress={onBack} theme={theme} />
        </View>

        <View
          style={{
            alignItems: 'center',
            flex: 1,
            justifyContent: 'space-between',
            paddingTop: layout.contentPaddingTop,
          }}
        >
          <View
            style={{
              alignItems: 'center',
              rowGap: layout.stackGap,
              width: '100%',
            }}
          >
            <View
              style={{
                alignItems: 'center',
                height: layout.heroSize,
                justifyContent: 'center',
                minHeight: theme.size.heroImageMin,
                minWidth: theme.size.heroImageMin,
                position: 'relative',
                width: layout.heroSize,
              }}
            >
              <SoundHalo active={isPreparingPlayback || isPlaying} theme={theme} />
              <View
                accessibilityLabel={`${animal.name} 그림`}
                accessibilityRole="image"
                accessible
                style={[
                  getShadowStyle(theme, 'floating'),
                  {
                    alignItems: 'center',
                    backgroundColor: theme.colors.surface.canvas,
                    borderColor: theme.colors.border.subtle,
                    borderRadius: theme.radius.full,
                    borderWidth: 2,
                    height: '100%',
                    justifyContent: 'center',
                    width: '100%',
                  },
                ]}
              >
                <Text
                  accessibilityElementsHidden
                  importantForAccessibility="no-hide-descendants"
                  style={{
                    fontSize: Math.min(140, Math.round(layout.heroSize * 0.46)),
                    lineHeight: Math.min(148, Math.round(layout.heroSize * 0.5)),
                  }}
                >
                  {animal.emoji}
                </Text>
              </View>
            </View>

            <Text
              accessibilityRole="header"
              style={[
                getTypographyStyle(theme, 'hero'),
                {
                  color: theme.colors.text.primary,
                  textAlign: 'center',
                },
              ]}
            >
              {animal.name}
            </Text>
          </View>

          <View
            style={{
              paddingBottom: layout.footerPaddingBottom,
              width: '100%',
            }}
          >
            <View style={{ gap: theme.spacing.md }}>
              <PrimaryButton
                accessibilityHint={replayHint}
                helperText={replayHelperText}
                label={replayLabel}
                loading={isReplayLocked}
                onPress={() => onReplay(animal)}
                theme={theme}
              />
              {animal.videos && animal.videos.length > 0 && (
                <SecondaryButton
                  icon="🍿"
                  label={t('ui.watchVideo', '{{animalName}} 영상 보기', { animalName: animal.name })}
                  onPress={() => {
                    const randomVideo = animal.videos![Math.floor(Math.random() * animal.videos!.length)];
                    setSelectedVideo(randomVideo);
                  }}
                  theme={theme}
                />
              )}
            </View>
          </View>
        </View>
      </View>
      <StatusNotice message={notice.message} theme={theme} tone={notice.tone} />
      
      <AnimalVideoModal 
        videoSource={selectedVideo} 
        onClose={() => setSelectedVideo(null)}
        t={t}
      />
    </ScreenFrame>
  );
}

function AnimalVideoModal({ videoSource, onClose, t }: { videoSource: any, onClose: () => void, t: any }) {
  const player = useVideoPlayer(videoSource, player => {
    player.play();
  });

  return (
    <Modal visible={!!videoSource} animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: 'black' }}>
        {videoSource && (
          <VideoView
            player={player}
            style={{ flex: 1 }}
          />
        )}
        <Pressable 
          style={{ position: 'absolute', top: 50, right: 20, padding: 15, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 25 }} 
          onPress={onClose}
        >
          <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>✕ {t('ui.close', '닫기')}</Text>
        </Pressable>
      </View>
    </Modal>
  );
}
