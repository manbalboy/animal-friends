import { Text, View } from 'react-native';

import type { AppTheme } from '../../theme';
import { getShadowStyle, getStatusPalette, getTypographyStyle } from '../../theme';
import type { StatusTone } from '../../theme/tokens';
import { getStatusAnnouncementLabel } from './statusAccessibility';

type StatusNoticeProps = {
  message: string;
  theme: AppTheme;
  tone: StatusTone;
};

const statusIconMap: Record<StatusTone, string> = {
  error: '☁️',
  info: '💡',
  success: '✨',
  warning: '⚠️',
};

export function StatusNotice({ message, theme, tone }: StatusNoticeProps) {
  if (!message) {
    return null;
  }

  const isUrgent = tone === 'error' || tone === 'warning';
  const palette = getStatusPalette(theme, tone);
  const badgeSize = Math.max(theme.spacing['2xl'], theme.typography.styles.helper.lineHeight + theme.spacing.xs);
  const announcementRole = isUrgent ? 'alert' : 'summary';

  return (
    <View
      pointerEvents="box-none"
      style={{
        bottom: theme.component.feedback.floatingOffsetBottom,
        left: 0,
        position: 'absolute',
        right: 0,
      }}
    >
      <View
        accessible
        accessibilityLabel={getStatusAnnouncementLabel(tone, message)}
        accessibilityLiveRegion="polite"
        accessibilityRole={announcementRole}
        style={[
          getShadowStyle(theme, 'floating'),
          {
            alignItems: 'center',
            backgroundColor: palette.bg,
            borderColor: palette.border,
            borderRadius: theme.radius.lg,
            borderWidth: 2,
            flexDirection: 'row',
            gap: theme.spacing.sm,
            minHeight: theme.component.feedback.minHeight,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
          },
        ]}
      >
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{
            alignItems: 'center',
            backgroundColor: palette.border,
            borderRadius: theme.radius.full,
            height: badgeSize,
            justifyContent: 'center',
            width: badgeSize,
          }}
        >
          <Text
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[getTypographyStyle(theme, 'helper', palette.fg)]}
          >
            {statusIconMap[tone]}
          </Text>
        </View>
        <Text
          style={[
            getTypographyStyle(theme, 'body', palette.fg),
            {
              flex: 1,
            },
          ]}
        >
          {message}
        </Text>
      </View>
    </View>
  );
}
