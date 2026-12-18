import React from 'react';
import { Pressable, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { frame, pressFeedback, DashboardIcon, IconTile } from '../../dashboard/components/DashboardFrame';

export function Heading({ children, icon }: { children: string; icon?: DashboardIcon }) {
  return (
    <View style={frame.row}>
      {icon && <IconTile icon={icon} />}
      <Text accessibilityRole="header" variant="h2" weight="700" style={frame.grow}>
        {children}
      </Text>
    </View>
  );
}
export function ResultAction({
  label,
  onPress,
  active,
  icon,
  disabled,
  description,
}: {
  label: string;
  onPress: () => void;
  active?: boolean;
  icon?: DashboardIcon;
  disabled?: boolean;
  description?: string;
}) {
  const ink = active ? c.light : c.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={description || label}
      accessibilityState={{ disabled, selected: active }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        frame.row,
        {
          minHeight: shape.touch,
          maxWidth: '100%',
          alignSelf: 'flex-start',
          borderRadius: shape.tile,
          borderWidth: 1,
          borderColor: active ? c.graphite : c.rule,
          backgroundColor: active ? c.graphite : c.plot,
          paddingHorizontal: 12,
        },
        disabled ? { opacity: 0.6 } : pressFeedback({ pressed }),
      ]}
    >
      {icon && <Ionicons name={icon} color={ink} size={17} />}
      <Text weight="600" variant="bodySmall" style={{ color: ink, flexShrink: 1 }}>
        {label}
      </Text>
    </Pressable>
  );
}
