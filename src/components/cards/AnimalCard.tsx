import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { AppTheme } from '../../theme';
import { getFocusHaloStyle, getShadowStyle, getTypographyStyle } from '../../theme';
import type { Animal } from '../../types/animal';
import { useTranslation } from 'react-i18next';

type AnimalCardProps = {
  animal: Animal;
  onPress: (animal: Animal) => void;
  selected?: boolean;
  surfaceColor: string;
  theme: AppTheme;
  width: number;
};

export function AnimalCard({
  animal,
  onPress,
  selected = false,
  surfaceColor,
  theme,
  width,
}: AnimalCardProps) {
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);
  const cardHeight = Math.max(theme.size.cardMinHeight, Math.round(width * 1.08));
  const imageBoxHeight = Math.max(theme.size.touchMin, Math.round(cardHeight * theme.component.card.imageRatio));
  const emojiSize = Math.max(
    theme.spacing['4xl'],
    Math.min(Math.round(imageBoxHeight * 0.72), theme.spacing['5xl'] + theme.spacing['4xl'])
  );

  return (
    <Pressable
      accessibilityHint={t('ui.cardHint', '{{animalName}} 상세 화면으로 이동해 소리를 듣습니다', { animalName: t(animal.name) })}
      accessibilityLabel={t('ui.card', '{{animalName}} 카드', { animalName: t(animal.name) })}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onBlur={() => setIsFocused(false)}
      onFocus={() => setIsFocused(true)}
      onPress={() => onPress(animal)}
      style={({ pressed }) => [
        getShadowStyle(theme, 'card'),
        {
          alignItems: 'center',
          backgroundColor: surfaceColor,
          borderColor: selected
            ? theme.colors.border.selected
            : isFocused
              ? theme.colors.border.focus
              : theme.colors.border.subtle,
          borderRadius: theme.radius.lg,
          borderWidth: selected ? theme.component.card.selectedBorderWidth : isFocused ? 2 : 1,
          height: cardHeight,
          justifyContent: 'space-between',
          minHeight: theme.size.touchMin,
          minWidth: theme.size.touchMin,
          overflow: 'visible',
          padding: theme.component.card.padding,
          position: 'relative',
          rowGap: theme.component.card.labelGap,
          transform: [{ scale: pressed ? theme.motion.scale.press : 1 }],
          width,
        },
      ]}
    >
      {({ pressed }) => (
        <>
          <View pointerEvents="none" style={getFocusHaloStyle(theme, theme.radius.lg, isFocused)} />
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFillObject,
              {
                backgroundColor: theme.colors.interaction.pressedOverlay,
                borderRadius: theme.radius.lg,
                opacity: pressed ? 1 : 0,
              },
            ]}
          />
          <View
            style={[
              styles.emojiBox,
              {
                height: imageBoxHeight,
                minHeight: theme.size.touchMin,
              },
            ]}
          >
            <Text
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={{
                fontSize: emojiSize,
                lineHeight: emojiSize + 4,
              }}
            >
              {animal.emoji}
            </Text>
          </View>
          <Text
            numberOfLines={1}
            style={[
              getTypographyStyle(theme, 'cardLabel'),
              {
                color: theme.colors.text.primary,
                width: '100%',
                textAlign: 'center',
              },
            ]}
          >
            {t(animal.name)}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  emojiBox: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    width: '100%',
  },
});
