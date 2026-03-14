import { Text, View } from 'react-native';

import type { AppTheme } from '../../theme';
import { getShadowStyle, getStatusPalette, getTypographyStyle } from '../../theme';
import type { StatusTone } from '../../theme/tokens';
import { PrimaryButton } from '../actions/PrimaryButton';
import { getStatusAnnouncementLabel } from './statusAccessibility';

type FeedbackStateProps = {
  actionLabel?: string;
  actionHint?: string;
  description: string;
  emoji: string;
  onAction?: () => void;
  theme: AppTheme;
  title: string;
  tone: StatusTone;
};

export function FeedbackState({
  actionLabel,
  actionHint,
  description,
  emoji,
  onAction,
  theme,
  title,
  tone,
}: FeedbackStateProps) {
  const isUrgent = tone === 'error' || tone === 'warning';
  const palette = getStatusPalette(theme, tone);
  const showAction = Boolean(actionLabel && onAction);
  const announcementRole = isUrgent ? 'alert' : showAction ? undefined : 'summary';

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        width: '100%',
      }}
    >
      <View
        accessible
        accessibilityLabel={getStatusAnnouncementLabel(tone, `${title}. ${description}`)}
        accessibilityLiveRegion="polite"
        accessibilityRole={announcementRole}
        style={[
          getShadowStyle(theme, 'card'),
          {
            alignItems: 'center',
            backgroundColor: palette.bg,
            borderColor: palette.border,
            borderRadius: theme.radius.xl,
            borderWidth: 2,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing['2xl'],
            rowGap: theme.spacing.lg,
          },
        ]}
      >
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{
            alignItems: 'center',
            backgroundColor: theme.colors.surface.canvas,
            borderColor: palette.border,
            borderRadius: theme.radius.full,
            borderWidth: 2,
            height: theme.spacing['5xl'] + theme.spacing.sm,
            justifyContent: 'center',
            width: theme.spacing['5xl'] + theme.spacing.sm,
          }}
        >
          <Text
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={{
              fontSize: theme.typography.styles.title.fontSize,
              lineHeight: theme.typography.styles.title.lineHeight,
            }}
          >
            {emoji}
          </Text>
        </View>
        <View
          style={{
            alignItems: 'center',
            rowGap: theme.spacing.xs,
          }}
        >
          <Text
            accessibilityRole="header"
            style={[
              getTypographyStyle(theme, 'title', palette.fg),
              {
                textAlign: 'center',
              },
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              getTypographyStyle(theme, 'body', palette.fg),
              {
                maxWidth: theme.meta.contentMaxWidth - theme.spacing['5xl'] * 2,
                textAlign: 'center',
              },
            ]}
          >
            {description}
          </Text>
        </View>
        {showAction ? (
          <PrimaryButton
            accessibilityHint={actionHint ?? description}
            icon="↻"
            label={actionLabel!}
            onPress={onAction!}
            theme={theme}
          />
        ) : null}
      </View>
    </View>
  );
}
