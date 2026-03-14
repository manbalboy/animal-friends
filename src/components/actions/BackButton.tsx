import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTranslation } from 'react-i18next';
import type { AppTheme } from '../../theme';
import { getFocusHaloStyle, getTypographyStyle } from '../../theme';

type BackButtonProps = {
  onPress: () => void;
  theme: AppTheme;
};

export function BackButton({ onPress, theme }: BackButtonProps) {
  const [isFocused, setIsFocused] = useState(false);
  const { t } = useTranslation();

  return (
    <Pressable
      accessibilityHint={t('ui.backHint', '목록 화면으로 돌아갑니다')}
      accessibilityLabel={t('ui.back', '뒤로 가기')}
      accessibilityRole="button"
      testID="back-button"
      onBlur={() => setIsFocused(false)}
      onFocus={() => setIsFocused(true)}
      onPress={onPress}
      style={({ pressed }) => [
        {
          alignItems: 'center',
          backgroundColor: theme.colors.action.secondaryBg,
          borderColor: isFocused ? theme.colors.border.focus : theme.colors.border.subtle,
          borderRadius: theme.radius.full,
          borderWidth: isFocused ? theme.component.button.focusBorderWidth : 1,
          height: theme.size.iconButton,
          justifyContent: 'center',
          minHeight: theme.size.iconButton,
          minWidth: theme.size.iconButton,
          overflow: 'visible',
          position: 'relative',
          transform: [{ scale: pressed ? theme.motion.scale.press : 1 }],
          width: theme.size.iconButton,
        },
      ]}
    >
      {({ pressed }) => (
        <>
          <View pointerEvents="none" style={getFocusHaloStyle(theme, theme.radius.full, isFocused)} />
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFillObject,
              {
                backgroundColor: theme.colors.interaction.pressedOverlay,
                borderRadius: theme.radius.full,
                opacity: pressed ? 1 : 0,
              },
            ]}
          />
          <Text
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[
              getTypographyStyle(theme, 'button', theme.colors.action.secondaryFg),
              styles.arrow,
            ]}
          >
            ←
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  arrow: {
    marginTop: -2,
  },
});
