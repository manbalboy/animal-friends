import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import type { AppTheme } from '../../theme';
import { getFocusHaloStyle, getTypographyStyle } from '../../theme';

type SecondaryButtonProps = {
  accessibilityHint?: string;
  disabled?: boolean;
  disabledReason?: string;
  helperText?: string;
  icon?: string;
  label: string;
  loading?: boolean;
  onPress: () => void;
  theme: AppTheme;
};

export function SecondaryButton({
  accessibilityHint,
  disabled = false,
  disabledReason,
  helperText,
  icon = '📺',
  label,
  loading = false,
  onPress,
  theme,
}: SecondaryButtonProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isDisabled = disabled || loading;
  const supportText = loading ? helperText : disabled ? disabledReason ?? helperText : helperText;
  const resolvedAccessibilityHint = [accessibilityHint, supportText].filter(Boolean).join('. ') || undefined;
  const labelColor = disabled ? theme.colors.text.disabled : theme.colors.action.secondaryFg;

  return (
    <View
      style={{
        rowGap: theme.spacing.xs,
        width: '100%',
      }}
    >
      <Pressable
        accessibilityHint={resolvedAccessibilityHint}
        accessibilityLabel={label}
        accessibilityRole="button"
        accessibilityState={{
          busy: loading,
          disabled: isDisabled,
        }}
        disabled={isDisabled}
        onBlur={() => setIsFocused(false)}
        onFocus={() => setIsFocused(true)}
        onPress={onPress}
        style={({ pressed }) => [
          {
            alignItems: 'center',
            backgroundColor: disabled
              ? theme.colors.action.secondaryBg
              : loading || pressed
                ? theme.colors.action.secondaryBg  // Hover state is handled by overlay
                : theme.colors.action.secondaryBg,
            borderColor: isFocused ? theme.colors.border.focus : disabled ? theme.colors.border.subtle : theme.colors.border.subtle,
            borderRadius: theme.radius.xl,
            borderWidth: isFocused ? theme.component.button.focusBorderWidth : 1,
            flexDirection: 'row',
            gap: theme.component.button.iconGap,
            height: theme.size.buttonHeight,
            justifyContent: 'center',
            minHeight: theme.size.buttonHeight,
            minWidth: theme.size.touchMin,
            overflow: 'visible',
            paddingHorizontal: theme.component.button.horizontalPadding,
            position: 'relative',
            transform: [{ scale: pressed && !isDisabled ? theme.motion.scale.press : 1 }],
            width: '100%',
          },
        ]}
      >
        {({ pressed }) => (
          <>
            <View pointerEvents="none" style={getFocusHaloStyle(theme, theme.radius.xl, isFocused)} />
            <View
              pointerEvents="none"
              style={[
                StyleSheet.absoluteFillObject,
                {
                  backgroundColor: theme.colors.interaction.disabledOverlay,
                  borderRadius: theme.radius.xl,
                  opacity: disabled ? 1 : 0,
                },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                StyleSheet.absoluteFillObject,
                {
                  backgroundColor: theme.colors.interaction.pressedOverlay,
                  borderRadius: theme.radius.xl,
                  opacity: pressed && !isDisabled ? 1 : 0,
                },
              ]}
            />
            {loading ? (
              <ActivityIndicator color={theme.colors.action.secondaryFg} size="small" />
            ) : (
              <Text
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={[getTypographyStyle(theme, 'button', labelColor)]}
              >
                {icon}
              </Text>
            )}
            <Text
              style={[getTypographyStyle(theme, 'button', labelColor)]}
            >
              {label}
            </Text>
          </>
        )}
      </Pressable>
      {supportText ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[
            getTypographyStyle(theme, 'helper', theme.colors.text.secondary),
            {
              textAlign: 'center',
            },
          ]}
        >
          {supportText}
        </Text>
      ) : null}
    </View>
  );
}
