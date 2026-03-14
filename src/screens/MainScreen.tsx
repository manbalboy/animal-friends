import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';

import { AnimalCard } from '../components/cards/AnimalCard';
import { FeedbackState } from '../components/feedback/FeedbackState';
import { StatusNotice } from '../components/feedback/StatusNotice';
import { ScreenFrame } from '../components/layout/ScreenFrame';
import { getCardSurfaceColor, getContentWidth, getGridMetrics, getTypographyStyle, getShadowStyle, type AppTheme } from '../theme';
import type { Animal } from '../types/animal';
import {
  getCollectionFeedbackContent,
  type CollectionState,
  type NoticeState,
} from '../viewmodels/animalExperienceContent';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';

export type MainContentState = CollectionState;
type GridSize = 'compact' | 'standard' | 'wide';

type MainScreenProps = {
  animals: Animal[];
  contentState?: MainContentState;
  notice: NoticeState;
  onSelect: (animal: Animal) => void;
  onRetry?: () => void;
  theme: AppTheme;
};

export function getMainScreenLayoutMetrics(theme: AppTheme, gridSize: GridSize) {
  const isCompact = gridSize === 'compact';
  const isWide = gridSize === 'wide';

  return {
    brandBadgeSize: isCompact
      ? theme.spacing['4xl']
      : theme.size.touchMin - theme.spacing['2xs'] * 2,
    headerGap: isCompact ? theme.spacing.sm : theme.spacing.md,
    listPaddingBottom: isCompact ? theme.spacing.sm : theme.spacing.md,
    screenPaddingTop: isCompact ? theme.spacing.md : theme.spacing.lg,
    sectionGap: isCompact ? theme.spacing.lg : isWide ? theme.spacing['2xl'] : theme.spacing.xl,
  };
}

export function getMainScreenDisplayState(contentState: MainContentState, noticeMessage: string, t: TFunction) {
  const shouldShowFeedback = contentState !== 'ready';

  return {
    currentFeedback: shouldShowFeedback ? getCollectionFeedbackContent(contentState, t) : null,
    shouldShowFeedback,
    shouldShowNotice: !shouldShowFeedback && Boolean(noticeMessage),
  };
}

export function MainScreen({
  animals,
  contentState = 'ready',
  notice,
  onSelect,
  onRetry,
  theme,
}: MainScreenProps) {
  const [isLangMenuOpen, setLangMenuOpen] = useState(false);
  const { width } = useWindowDimensions();
  const grid = getGridMetrics(theme, width);
  const contentWidth = getContentWidth(theme, width, grid.screenPadding);
  const layout = getMainScreenLayoutMetrics(theme, grid.size);
  const guideMaxWidth = Math.min(contentWidth, theme.meta.contentMaxWidth - theme.spacing['5xl']);
  const cardWidth = Math.max(
    theme.size.cardMinWidth,
    Math.floor((contentWidth - grid.columnGap * (grid.columns - 1)) / grid.columns)
  );
  const { t, i18n } = useTranslation();
  const { currentFeedback, shouldShowFeedback, shouldShowNotice } = getMainScreenDisplayState(contentState, notice.message, t);

  const langs = [
    { code: 'ko', flag: '🇰🇷' },
    { code: 'en', flag: '🇺🇸' },
    { code: 'ja', flag: '🇯🇵' },
    { code: 'zh', flag: '🇨🇳' },
  ];

  return (
    <ScreenFrame horizontalPadding={grid.screenPadding} theme={theme}>
      <View
        style={{
          flex: 1,
          justifyContent: shouldShowFeedback ? 'center' : 'flex-start',
          paddingBottom: shouldShowFeedback
            ? theme.spacing['2xl']
            : theme.spacing['5xl'] + theme.component.feedback.minHeight + theme.component.feedback.floatingOffsetBottom,
          paddingTop: shouldShowFeedback ? 0 : layout.screenPaddingTop,
          rowGap: shouldShowFeedback ? 0 : layout.sectionGap,
        }}
      >
        {!shouldShowFeedback ? (
          <View
            style={{
              maxWidth: guideMaxWidth,
              rowGap: layout.headerGap,
              width: '100%',
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: theme.spacing.sm,
                  flex: 1,
                }}
              >
                <View
                  accessibilityElementsHidden
                  importantForAccessibility="no-hide-descendants"
                  style={{
                    alignItems: 'center',
                    backgroundColor: theme.colors.brand.sun,
                    borderRadius: theme.radius.full,
                    height: layout.brandBadgeSize,
                    justifyContent: 'center',
                    width: layout.brandBadgeSize,
                  }}
                >
                  <Text
                    style={{
                      fontSize: theme.typography.styles.title.fontSize,
                      lineHeight: theme.typography.styles.title.lineHeight,
                    }}
                  >
                    🐾
                  </Text>
                </View>
                <Text
                  accessibilityRole="header"
                  style={[
                    getTypographyStyle(theme, 'display'),
                    {
                      color: theme.colors.text.primary,
                      flexShrink: 1,
                    },
                  ]}
                >
                  {t('animalFriends', '동물 친구들')}
                </Text>
              </View>

              <View style={{ position: 'relative', zIndex: 10 }}>
                <TouchableOpacity
                  onPress={() => setLangMenuOpen(!isLangMenuOpen)}
                  accessibilityRole="button"
                  style={{ flexDirection: 'row', alignItems: 'center', padding: 4 }}
                >
                  <Text style={{ fontSize: 24 }}>
                    {langs.find(l => l.code === i18n.language)?.flag || '🇰🇷'}
                  </Text>
                  <Text style={{ fontSize: 16, marginLeft: 4, color: theme.colors.text.secondary }}>▼</Text>
                </TouchableOpacity>

                {isLangMenuOpen && (
                  <View
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      backgroundColor: theme.colors.surface.detail,
                      borderRadius: theme.radius.sm,
                      padding: 4,
                      ...getShadowStyle(theme, 'floating'),
                    }}
                  >
                    {langs.map(({ code, flag }) => (
                      <TouchableOpacity
                        key={code}
                        onPress={() => {
                          i18n.changeLanguage(code);
                          setLangMenuOpen(false);
                        }}
                        style={{ paddingVertical: 8, paddingHorizontal: 12 }}
                      >
                        <Text style={{ fontSize: 24, opacity: i18n.language === code ? 1 : 0.4 }}>{flag}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>
            
            <Text
              numberOfLines={2}
              style={[
                getTypographyStyle(theme, 'body', theme.colors.text.secondary),
                {
                  maxWidth: guideMaxWidth,
                },
              ]}
            >
              {t('clickToHear', '동물을 눌러 소리를 들어봐!')}
            </Text>
          </View>
        ) : null}

        {shouldShowFeedback && currentFeedback ? (
          <FeedbackState
            actionHint={currentFeedback.actionHint}
            actionLabel={currentFeedback.actionLabel}
            description={currentFeedback.description}
            emoji={currentFeedback.emoji}
            onAction={onRetry}
            theme={theme}
            title={currentFeedback.title}
            tone={currentFeedback.tone}
          />
        ) : (
          <ScrollView
            bounces={false}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: layout.listPaddingBottom,
              rowGap: layout.sectionGap,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View
              accessibilityLabel="동물 카드 목록"
              accessibilityRole="list"
              style={{
                columnGap: grid.columnGap,
                flexDirection: 'row',
                flexWrap: 'wrap',
                rowGap: grid.rowGap,
              }}
            >
              {animals.map((animal, index) => (
                <AnimalCard
                  animal={animal}
                  key={animal.id}
                  onPress={onSelect}
                  surfaceColor={getCardSurfaceColor(theme, index)}
                  theme={theme}
                  width={cardWidth}
                />
              ))}
            </View>
          </ScrollView>
        )}
      </View>
      {shouldShowNotice ? <StatusNotice message={notice.message} theme={theme} tone={notice.tone} /> : null}
    </ScreenFrame>
  );
}
