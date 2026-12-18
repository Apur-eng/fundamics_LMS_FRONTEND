import React from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { BottomTabBar, BottomTabBarProps, BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '../../components/common/Text';
import { spacing, useTheme } from '../../theme';

export const workspaceLayout = { railBreakpoint: 820, railWidth: 224, contentWidth: 1280, splitBreakpoint: 1100 };

export function useWorkspaceNavigation(role: string) {
  const { width } = useWindowDimensions();
  const wide = width >= workspaceLayout.railBreakpoint;
  const { colors, typography, borderRadius } = useTheme();
  const insets = useSafeAreaInsets();
  const screenOptions: BottomTabNavigationOptions = {
    headerShown: false,
    tabBarPosition: wide ? 'left' : 'bottom',
    tabBarLabelPosition: wide ? 'beside-icon' : 'below-icon',
    tabBarHideOnKeyboard: true,
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textSecondary,
    tabBarActiveBackgroundColor: wide ? colors.surfaceVariant : undefined,
    tabBarLabelStyle: { ...(wide ? typography.body : typography.caption), fontFamily: 'JakartaSemibold' },
    tabBarItemStyle: wide ? { minHeight: spacing.massive, borderRadius: borderRadius.sm } : undefined,
    tabBarStyle: wide
      ? { width: workspaceLayout.railWidth, minWidth: 0, paddingTop: spacing.lg, borderEndWidth: 0, backgroundColor: colors.surface }
      : { minHeight: spacing.massive + spacing.sm + insets.bottom, backgroundColor: colors.surface, borderTopColor: colors.border },
  };
  const tabBar = (props: BottomTabBarProps) => wide ? (
    <View style={{ backgroundColor: colors.surface, borderRightColor: colors.border, borderRightWidth: StyleSheet.hairlineWidth, paddingTop: insets.top }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.xl }}>
        <Image source={require('../../../assets/fundamics-symbol.png')} resizeMode="contain" style={{ width: spacing.huge, height: spacing.huge }} />
        <View>
          <Text variant="h3" weight="700">Fundamics</Text>
          <Text variant="bodySmall" color="secondary">{role} workspace</Text>
        </View>
      </View>
      <BottomTabBar {...props} insets={{ ...props.insets, top: 0 }} />
    </View>
  ) : <BottomTabBar {...props} />;
  return { screenOptions, tabBar };
}

