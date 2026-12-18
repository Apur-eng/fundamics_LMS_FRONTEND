import React, { useEffect, useRef } from 'react';
import { Animated, Platform, View } from 'react-native';
import { spacing, useTheme } from '../../theme';
import { useReducedMotion } from '../../theme/useReducedMotion';

export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (reduced) { progress.setValue(1); return; }
    progress.setValue(0);
    const animation = Animated.timing(progress, { toValue: 1, duration: 160, useNativeDriver: Platform.OS !== 'web' });
    animation.start();
    return () => animation.stop();
  }, [reduced, progress]);
  return <Animated.View style={{ opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }),
    transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [spacing.xs, 0] }) }] }}>{children}</Animated.View>;
}

export function ProgressTrack({ value, color }: { value: number; color: string }) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const target = Math.max(0, Math.min(100, value));
  const progress = useRef(new Animated.Value(target)).current;
  useEffect(() => {
    if (reduced) { progress.setValue(target); return; }
    const animation = Animated.timing(progress, { toValue: target, duration: 180, useNativeDriver: false });
    animation.start();
    return () => animation.stop();
  }, [progress, reduced, target]);
  return <View style={{ flex: 1, height: spacing.sm, borderRadius: spacing.xs, backgroundColor: colors.surfaceVariant, overflow: 'hidden' }}>
    <Animated.View style={{ height: '100%', backgroundColor: color, width: progress.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }) }} />
  </View>;
}
