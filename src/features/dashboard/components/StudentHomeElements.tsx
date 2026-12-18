import React, { useEffect, useRef } from 'react';
import Svg, { Circle } from 'react-native-svg';
import { useReducedMotion } from '../../../theme/useReducedMotion';
import { Animated, Platform, Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { dashboardColors as d } from '../../../theme/studentDashboard';
import { spacing, useTheme } from '../../../theme';

export const homeTokens = {
  touch: 44, readingWidth: 1040,
};
type IconName = keyof typeof Ionicons.glyphMap;
export function Action({ label, icon, onPress, compact = false }: {
  label: string; icon?: IconName; onPress: () => void; compact?: boolean;
}) {
  const { colors } = useTheme();
  const color = colors.primary;
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
    style={({ pressed }) => [styles.action, { opacity: pressed ? 0.65 : 1, flexDirection: compact ? 'column' : 'row' }]}>
    {icon && <Ionicons name={icon} size={compact ? spacing.xxl : spacing.lg} color={color} />}
    <Text variant="bodySmall" weight="600" align="center" style={{ color }}>{label}</Text>
  </Pressable>;
}

export function Heading({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return <View style={styles.heading}>
    <Text variant="h2" weight="700" accessibilityRole="header" style={{ flex: 1 }}>{title}</Text>
    {action && onPress && <Action label={action} onPress={onPress} />}
  </View>;
}

export function RecordRow({ title, meta, value, onPress }: {
  title: string; meta?: string; value?: string; onPress: () => void;
}) {
  const { colors } = useTheme();
  return <Pressable accessibilityRole="button" onPress={onPress}
    style={({ pressed }) => [styles.row, { borderColor: colors.border, backgroundColor: pressed ? colors.surfaceVariant : 'transparent' }]}>
    <View style={{ flex: 1, gap: spacing.xs }}>
      <Text weight="600">{title}</Text>
      {!!meta && <Text color="secondary" variant="bodySmall">{meta}</Text>}
    </View>
    {value && <Text weight="700">{value}</Text>}
    <Ionicons name="chevron-forward" size={spacing.lg} color={colors.textSecondary} />
  </Pressable>;
}

// Animated.createAnimatedComponent injects `collapsable: false`, which react-native-svg
// forwards onto DOM <circle> elements on web. Strip it cleanly before rendering Circle.
const SvgCircleWeb = React.forwardRef<
  React.ComponentRef<typeof Circle>,
  React.ComponentProps<typeof Circle> & { collapsable?: boolean }
>(({ collapsable: _collapsable, ...props }, ref) => <Circle ref={ref} {...props} />);
SvgCircleWeb.displayName = 'SvgCircleWeb';

const AnimatedCircle = Animated.createAnimatedComponent(
  Platform.OS === 'web' ? SvgCircleWeb : Circle
);

export function AttendanceRing({ percent, color, size = 116, feature = false, externalLabel = false }: { percent?: number; color?: string; size?: number; feature?: boolean; externalLabel?: boolean }) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(0)).current;
  const circumference = 2 * Math.PI * 49;
  useEffect(() => {
    const target = Math.min(100, Math.max(0, percent ?? 0));
    if (reduced) { progress.setValue(target); return; }
    progress.setValue(0);
    const animation = Animated.timing(progress, { toValue: target, duration: 480, useNativeDriver: false });
    animation.start();
    return () => animation.stop();
  }, [percent, reduced, progress]);
  return <View accessible accessibilityLabel={percent === undefined ? 'No recorded attendance' : percent + '% attendance'}
    style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <Svg width={size} height={size} viewBox="0 0 112 112" style={StyleSheet.absoluteFill}>
      <Circle cx={56} cy={56} r={49} fill="none" stroke={feature ? d.track : colors.border} strokeWidth={9} />
      {!!percent && <AnimatedCircle cx={56} cy={56} r={49} fill="none" stroke={color || colors.iconEmerald}
        strokeWidth={9} strokeLinecap="round" rotation={-90} origin="56,56" strokeDasharray={[circumference,circumference]}
        strokeDashoffset={progress.interpolate({ inputRange: [0,100], outputRange: [circumference,0] })} />}
    </Svg>
    {!externalLabel && <><Text weight="700" style={feature && { color: d.light }} variant={size < 90 ? 'body' : feature ? 'h1' : 'h2'}>{percent === undefined ? '—' : percent + '%'}</Text>
      {feature && <Text variant="caption" style={{ color: d.lightMuted }}>Attendance</Text>}</>}
  </View>;
}
const styles = StyleSheet.create({
  action: { minHeight: homeTokens.touch, minWidth: homeTokens.touch, alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  heading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  row: { minHeight: homeTokens.touch, paddingVertical: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderTopWidth: StyleSheet.hairlineWidth },
});
