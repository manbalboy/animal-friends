import { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';

import type { AppTheme } from '../../theme';

type SoundHaloProps = {
  active: boolean;
  theme: AppTheme;
};

export function SoundHalo({ active, theme }: SoundHaloProps) {
  const pulse = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const haloTokens = theme.component.soundHalo;
  const responseDuration = Math.min(theme.motion.duration.normal, haloTokens.responseStartMs);

  useEffect(() => {
    if (!active) {
      const resetAnimation = Animated.parallel([
        Animated.timing(pulse, {
          duration: theme.motion.duration.fast,
          toValue: 0,
          useNativeDriver: true,
        }),
        Animated.timing(fade, {
          duration: theme.motion.duration.fast,
          toValue: 0,
          useNativeDriver: true,
        }),
      ]);

      resetAnimation.start();

      return () => {
        resetAnimation.stop();
      };
    }

    pulse.setValue(0);
    fade.setValue(1);

    const haloAnimation = Animated.parallel([
      Animated.sequence([
        Animated.timing(pulse, {
          duration: responseDuration,
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          duration: theme.motion.duration.emphasis,
          toValue: 0.4,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.timing(fade, {
          duration: responseDuration,
          toValue: 0.28,
          useNativeDriver: true,
        }),
        Animated.timing(fade, {
          duration: theme.motion.duration.emphasis,
          toValue: 0,
          useNativeDriver: true,
        }),
      ]),
    ]);

    haloAnimation.start();

    return () => {
      haloAnimation.stop();
    };
  }, [active, fade, haloTokens.responseStartMs, pulse, responseDuration, theme.motion.duration.emphasis, theme.motion.duration.fast]);

  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.absoluteFill,
          {
            backgroundColor: theme.colors.brand.sun,
            borderRadius: theme.radius.full,
            opacity: fade.interpolate({
              inputRange: [0, 1],
              outputRange: [0, haloTokens.sunOpacityMax],
            }),
            transform: [
              {
                scale: pulse.interpolate({
                  inputRange: [0, 1],
                  outputRange: [haloTokens.innerScaleStart, theme.motion.scale.wowPulse],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.absoluteFill,
          {
            backgroundColor: theme.colors.brand.sky,
            borderRadius: theme.radius.full,
            bottom: -haloTokens.outerRingInset,
            left: -haloTokens.outerRingInset,
            opacity: fade.interpolate({
              inputRange: [0, 1],
              outputRange: [0, haloTokens.skyOpacityMax],
            }),
            right: -haloTokens.outerRingInset,
            top: -haloTokens.outerRingInset,
            transform: [
              {
                scale: pulse.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, theme.motion.scale.wowPulse + haloTokens.outerScaleBoost],
                }),
              },
            ],
          },
        ]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  absoluteFill: {
    ...StyleSheet.absoluteFillObject,
  },
});
