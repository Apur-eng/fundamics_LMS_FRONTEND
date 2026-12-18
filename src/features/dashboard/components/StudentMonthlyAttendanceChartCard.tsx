import { shadows as surfaceElevation } from '../../../theme/shadows';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { MonthlyAttendanceBarChart, MonthlyBarData } from '../../../components/charts/MonthlyAttendanceBarChart';

export interface StudentMonthlyAttendanceChartCardProps {
  history: MonthlyBarData[];
  onViewDetails?: () => void;
}

export const StudentMonthlyAttendanceChartCard: React.FC<StudentMonthlyAttendanceChartCardProps> = ({
  history = [],
  onViewDetails,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: borderRadius.md,
          padding: spacing.cardPadding,
          marginBottom: 14,
        },
      ]}
    >
      {/* Header Row */}
      <View style={styles.headerRow}>
        <View style={styles.titleWithIcon}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: colors.iconEmeraldBg },
            ]}
          >
            <Ionicons name="stats-chart-outline" size={17} color={colors.iconEmerald} />
          </View>
          <View>
            <Text
              variant="caption"
              weight="700"
              style={[styles.sectionHeader, { color: colors.iconEmerald }]}
            >
              MONTHLY ATTENDANCE
            </Text>
            <Text variant="bodySmall" color="secondary" weight="500">
              Present vs Absent Session Comparison
            </Text>
          </View>
        </View>

        {onViewDetails && (
          <TouchableOpacity
            onPress={onViewDetails}
            activeOpacity={0.7}
            style={styles.actionLink}
            accessibilityRole="button"
            accessibilityLabel="View full attendance analytics"
          >
            <Text variant="caption" color="primary" weight="700">
              History →
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Monthly Bar Chart */}
      <MonthlyAttendanceBarChart
        data={history}
        threshold={75}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    ...surfaceElevation.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionHeader: {
    letterSpacing: 0.8,
    fontSize: 11,
  },
  actionLink: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
});
