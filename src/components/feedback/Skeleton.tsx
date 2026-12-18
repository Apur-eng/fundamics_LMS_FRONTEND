import { useReducedMotion } from '../../theme/useReducedMotion';
import React, { useEffect, useRef } from 'react';
import { Platform, Animated, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../theme';

export interface SkeletonProps {
  width?: number | `${number}%` | 'auto';
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  borderRadius,
  style,
}) => {
  const { colors, borderRadius: defaultRadius } = useTheme();
  const opacityAnim = useRef(new Animated.Value(0.4)).current;

  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (reducedMotion) return;
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 0.85,
          duration: 800,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );
    animation.start();

    return () => animation.stop();
  }, [opacityAnim, reducedMotion]);

  const resolvedRadius = borderRadius !== undefined ? borderRadius : defaultRadius.sm;

  return (
    <Animated.View
      accessibilityRole="progressbar"
      accessibilityLabel="Loading content"
      style={[
        {
          width,
          height,
          borderRadius: resolvedRadius,
          backgroundColor: colors.surfaceVariant,
          opacity: opacityAnim,
        },
        style,
      ]}
    />
  );
};
