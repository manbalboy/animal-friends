import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppTheme } from '../../theme';

type ScreenFrameProps = {
  background?: 'detail' | 'page';
  children: ReactNode;
  horizontalPadding: number;
  theme: AppTheme;
};

const TOP_BLOB_SIZE = 220;
const TOP_BLOB_RIGHT = -70;
const TOP_BLOB_TOP = -90;
const BOTTOM_BLOB_SIZE = 260;
const BOTTOM_BLOB_BOTTOM = -120;
const BOTTOM_BLOB_LEFT = -80;

export function getScreenFrameDecorationMetrics(theme: AppTheme, screenWidth: number) {
  const clampedWidth = Math.min(screenWidth, theme.meta.contentMaxWidth);
  const decorationScale = clampedWidth < theme.breakpoint.standard ? 0.8 : 1;

  return {
    bottom: {
      bottom: Math.round(BOTTOM_BLOB_BOTTOM * decorationScale),
      height: Math.round(BOTTOM_BLOB_SIZE * decorationScale),
      left: Math.round(BOTTOM_BLOB_LEFT * decorationScale),
      width: Math.round(BOTTOM_BLOB_SIZE * decorationScale),
    },
    top: {
      height: Math.round(TOP_BLOB_SIZE * decorationScale),
      right: Math.round(TOP_BLOB_RIGHT * decorationScale),
      top: Math.round(TOP_BLOB_TOP * decorationScale),
      width: Math.round(TOP_BLOB_SIZE * decorationScale),
    },
  };
}

export function ScreenFrame({
  background = 'page',
  children,
  horizontalPadding,
  theme,
}: ScreenFrameProps) {
  const { width } = useWindowDimensions();
  const decoration = getScreenFrameDecorationMetrics(theme, width);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.surface[background] }]}>
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      >
        <View
          style={[
            styles.blob,
            styles.blobTop,
            {
              backgroundColor: theme.colors.brand.sun,
              height: decoration.top.height,
              opacity: theme.mode === 'dark' ? 0.12 : 0.18,
              right: decoration.top.right,
              top: decoration.top.top,
              width: decoration.top.width,
            },
          ]}
        />
        <View
          style={[
            styles.blob,
            styles.blobBottom,
            {
              backgroundColor: theme.colors.brand.sky,
              bottom: decoration.bottom.bottom,
              height: decoration.bottom.height,
              left: decoration.bottom.left,
              opacity: theme.mode === 'dark' ? 0.1 : 0.16,
              width: decoration.bottom.width,
            },
          ]}
        />
      </View>
      <View
        style={[
          styles.content,
          {
            maxWidth: theme.meta.contentMaxWidth,
            paddingHorizontal: horizontalPadding,
          },
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  blob: {
    borderRadius: 999,
    position: 'absolute',
  },
  blobBottom: {
    bottom: BOTTOM_BLOB_BOTTOM,
    height: BOTTOM_BLOB_SIZE,
    left: BOTTOM_BLOB_LEFT,
    width: BOTTOM_BLOB_SIZE,
  },
  blobTop: {
    height: TOP_BLOB_SIZE,
    right: TOP_BLOB_RIGHT,
    top: TOP_BLOB_TOP,
    width: TOP_BLOB_SIZE,
  },
  content: {
    alignSelf: 'center',
    flex: 1,
    position: 'relative',
    width: '100%',
  },
  safeArea: {
    flex: 1,
  },
});
