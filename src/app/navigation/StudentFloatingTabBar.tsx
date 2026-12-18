import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  LayoutChangeEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text as RNText,
  View,
  useWindowDimensions,
} from 'react-native';
import { BottomTabBarHeightCallbackContext, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { getLabel } from '@react-navigation/elements';
import { CommonActions, useLinkBuilder } from '@react-navigation/native';
import { dashboardColors as c } from '../../theme/studentDashboard';
import { fontFamilies, typography } from '../../theme/typography';
import { useReducedMotion } from '../../theme/useReducedMotion';

export interface FloatingTabMetrics {
  horizontalMargin: number;
  barHeight: number;
  pillPaddingX: number;
  pillPaddingY: number;
  activeRadius: number;
  iconSize: number;
  labelFontSize: number;
  labelLineHeight: number;
  itemGap: number;
  letterSpacing: number;
}

/**
 * Responsive metrics tuned across 320px, 360px, 379px, 390px and 430px+ mobile viewports.
 * Ensures all 5 full labels ("Home", "Attendance", "Materials", "Results", "Notices")
 * fit on one line without truncation, wrapping, or overlapping icons.
 */
export function getFloatingTabMetrics(width: number): FloatingTabMetrics {
  if (width < 360) {
    return {
      horizontalMargin: 12,
      barHeight: 72,
      pillPaddingX: 3,
      pillPaddingY: 5,
      activeRadius: 17,
      iconSize: 20,
      labelFontSize: 10,
      labelLineHeight: 12,
      itemGap: 3,
      letterSpacing: -0.1,
    };
  }

  if (width < 390) {
    return {
      horizontalMargin: width >= 375 ? 14 : 12,
      barHeight: 70,
      pillPaddingX: 6,
      pillPaddingY: 6,
      activeRadius: 18,
      iconSize: 21,
      labelFontSize: 10.5,
      labelLineHeight: 14,
      itemGap: 4,
      letterSpacing: 0,
    };
  }

  return {
    horizontalMargin: width >= 412 ? 16 : 15,
    barHeight: 72,
    pillPaddingX: width >= 412 ? 8 : 7,
    pillPaddingY: 6,
    activeRadius: 18,
    iconSize: 22,
    labelFontSize: width >= 412 ? 12 : 11,
    labelLineHeight: 15,
    itemGap: 4,
    letterSpacing: 0,
  };
}

const ACTIVE_NAVY_BG = c.activeTab;
const ACTIVE_FG = c.light;
const TRANSITION_DURATION_MS = 220;

export const StudentFloatingTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
  insets,
}) => {
  const overlaysContent = ['StudentDashboardTab', 'StudentAttendanceTab'].includes(state.routes[state.index].name);
  const { width } = useWindowDimensions();
  const { buildHref } = useLinkBuilder();
  const reducedMotion = useReducedMotion();
  const onHeightChange = useContext(BottomTabBarHeightCallbackContext);

  const [isKeyboardShown, setIsKeyboardShown] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);

  const focusedRoute = state.routes[state.index];
  const focusedOptions = descriptors[focusedRoute.key]?.options ?? {};
  const metrics = getFloatingTabMetrics(width);

  useEffect(() => {
    const onShow = () => setIsKeyboardShown(true);
    const onHide = () => setIsKeyboardShown(false);
    const subs = Platform.OS === 'ios'
      ? [Keyboard.addListener('keyboardWillShow', onShow), Keyboard.addListener('keyboardWillHide', onHide)]
      : [Keyboard.addListener('keyboardDidShow', onShow), Keyboard.addListener('keyboardDidHide', onHide)];
    return () => subs.forEach((s) => s.remove());
  }, []);

  const routeCount = Math.max(state.routes.length, 1);
  const tabWidth = trackWidth > 0 ? trackWidth / routeCount : 0;

  const indicatorX = useRef(new Animated.Value(0)).current;
  const prevIndexRef = useRef(state.index);
  const prevTabWidthRef = useRef(0);

  useEffect(() => {
    if (tabWidth <= 0) return;
    const targetX = state.index * tabWidth;
    const widthChanged = prevTabWidthRef.current !== tabWidth;
    const indexChanged = prevIndexRef.current !== state.index;

    prevTabWidthRef.current = tabWidth;
    prevIndexRef.current = state.index;

    if (widthChanged || !indexChanged || reducedMotion) {
      indicatorX.stopAnimation();
      indicatorX.setValue(targetX);
      return;
    }

    const anim = Animated.timing(indicatorX, {
      toValue: targetX,
      duration: TRANSITION_DURATION_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    });
    anim.start();
    return () => anim.stop();
  }, [indicatorX, reducedMotion, state.index, tabWidth]);

  if (focusedOptions.tabBarHideOnKeyboard && isKeyboardShown && Platform.OS !== 'web') {
    return null;
  }

  const sidePaddingLeft = Math.max(metrics.horizontalMargin, insets.left);
  const sidePaddingRight = Math.max(metrics.horizontalMargin, insets.right);
  const bottomPadding = insets.bottom > 0 ? insets.bottom + 8 : 12;

  const handleOuterLayout = (event: LayoutChangeEvent) => {
    onHeightChange?.(event.nativeEvent.layout.height);
  };

  const handleTrackLayout = (event: LayoutChangeEvent) => {
    const measured = event.nativeEvent.layout.width;
    if (Math.abs(measured - trackWidth) > 0.5) {
      setTrackWidth(measured);
    }
  };

  return (
    <View
      onLayout={handleOuterLayout}
      style={[
        styles.outerBackdrop,
        {
          backgroundColor: 'transparent',
          ...(overlaysContent ? { position: 'absolute', left: 0, right: 0, bottom: 0 } : {}),
          pointerEvents: 'box-none',
          paddingLeft: sidePaddingLeft,
          paddingRight: sidePaddingRight,
          paddingBottom: bottomPadding,
        },
      ]}
    >
      <View
        style={[
          styles.pillContainer,
          pillShadow,
          {
            height: metrics.barHeight,
            borderRadius: metrics.barHeight / 2,
            backgroundColor: c.light,
            paddingHorizontal: metrics.pillPaddingX,
            paddingVertical: metrics.pillPaddingY,

          },
        ]}
      >
        <View
          role="tablist"
          onLayout={handleTrackLayout}
          style={styles.tabRow}
        >
          {tabWidth > 0 && (
            <Animated.View
              style={[
                styles.activeIndicator,
                {
                  pointerEvents: 'none',
                  width: tabWidth,
                  borderRadius: metrics.activeRadius,
                  backgroundColor: ACTIVE_NAVY_BG,
                  transform: [{ translateX: indicatorX }],
                },
              ]}
            />
          )}

          {state.routes.map((route, index) => {
            const isFocused = index === state.index;
            const { options } = descriptors[route.key];

            const labelText =
              typeof options.tabBarLabel === 'string'
                ? options.tabBarLabel
                : getLabel({ label: undefined, title: options.title }, route.name);

            const href = Platform.OS === 'web' ? buildHref(route.name, route.params) : undefined;

            const onPress = (e?: any) => {
              if (Platform.OS === 'web' && href != null && e) {
                const hasModifierKey = Boolean(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
                const isLeftClick = e.button == null || e.button === 0;
                const isSelfTarget = !e.currentTarget?.target || e.currentTarget.target === '_self';
                if (!hasModifierKey && isLeftClick && isSelfTarget) {
                  e.preventDefault?.();
                } else {
                  return;
                }
              }

              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.dispatch({
                  ...CommonActions.navigate(route.name, route.params),
                  target: state.key,
                });
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            const tintColor = isFocused ? ACTIVE_FG : c.slate;

            const accessibilityLabel =
              options.tabBarAccessibilityLabel !== undefined
                ? options.tabBarAccessibilityLabel
                : `${labelText} tab`;

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                onLongPress={onLongPress}
                accessibilityRole="tab"
                accessibilityState={{ selected: isFocused }}
                aria-selected={isFocused}
                accessibilityLabel={accessibilityLabel}
                testID={options.tabBarButtonTestID}
                {...(href ? ({ href } as object) : {})}
                style={({ pressed }) => [
                  styles.tabButton,
                  {
                    gap: metrics.itemGap,
                    borderRadius: metrics.activeRadius,
                    backgroundColor:
                      tabWidth <= 0 && isFocused ? ACTIVE_NAVY_BG : 'transparent',
                    opacity: pressed ? (isFocused ? 0.92 : 0.68) : 1,
                  },
                ]}
              >
                <View style={styles.iconSlot}>
                  {options.tabBarIcon?.({
                    focused: isFocused,
                    color: tintColor,
                    size: metrics.iconSize,
                  })}
                </View>

                <RNText
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                  maxFontSizeMultiplier={1.15}
                  style={[
                    typography.caption,
                    styles.tabLabel,
                    {
                      color: tintColor,
                      fontSize: metrics.labelFontSize,
                      lineHeight: metrics.labelLineHeight,
                      fontFamily: fontFamilies.medium,
                      fontWeight: Platform.OS === 'web' ? (isFocused ? '600' : '500') : 'normal',
                      letterSpacing: metrics.letterSpacing,
                    },
                  ]}
                >
                  {labelText}
                </RNText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const pillShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
  },
  android: {
    elevation: 6,
  },
  web: {
    boxShadow: '0 6px 20px rgba(15, 23, 42, 0.08), 0 1px 4px rgba(15, 23, 42, 0.04)',
  } as object,
  default: {},
});

const styles = StyleSheet.create({
  outerBackdrop: {
    paddingTop: 8,
    width: '100%',
  },
  pillContainer: {
    width: '100%',
    maxWidth: 540,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  tabRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
  },
  tabButton: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 0,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer', userSelect: 'none' } as object) : {}),
  },
  iconSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    textAlign: 'center',
    includeFontPadding: false,
  },
});
