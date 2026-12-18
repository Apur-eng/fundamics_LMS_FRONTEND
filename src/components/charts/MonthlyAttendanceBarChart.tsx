import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../theme';
import { Text } from '../common/Text';
import { Badge } from '../common/Badge';

export interface MonthlyBarData {
  monthKey: string; // e.g. "2026-05"
  monthName: string; // e.g. "May", "Jun", "Sep"
  presentDays: number;
  absentDays: number;
  totalDays: number;
  percentage: number;
}

export interface MonthlyAttendanceBarChartProps {
  data: MonthlyBarData[];
  threshold?: number;
  onSelectMonth?: (month: MonthlyBarData) => void;
  selectedMonthKey?: string;
}

export const MonthlyAttendanceBarChart: React.FC<MonthlyAttendanceBarChartProps> = ({
  data = [],
  threshold = 75,
  onSelectMonth,
  selectedMonthKey,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  const [activeItem, setActiveItem] = useState<MonthlyBarData | null>(() => {
    if (selectedMonthKey) {
      return data.find((d) => d.monthKey === selectedMonthKey) || data[data.length - 1] || null;
    }
    return data[data.length - 1] || null;
  });

  const handleBarPress = (item: MonthlyBarData) => {
    setActiveItem(item);
    if (onSelectMonth) {
      onSelectMonth(item);
    }
  };

  const chartHeight = 150;

  if (!data || data.length === 0) {
    return (
      <View style={[styles.emptyContainer, { padding: spacing.lg }]}>
        <Ionicons name="bar-chart-outline" size={32} color={colors.textMuted} />
        <Text variant="caption" color="secondary" style={{ marginTop: 6 }}>
          No monthly attendance records available.
        </Text>
      </View>
    );
  }

  // Maximum days across all months to normalize bar height
  const maxDays = Math.max(...data.map((d) => Math.max(d.totalDays, d.presentDays + d.absentDays, 1)), 26);

  return (
    <View style={styles.container}>
      {/* Chart Interactive Detail Tooltip Card */}
      {activeItem && (
        <View
          style={[
            styles.tooltipCard,
            {
              backgroundColor: colors.surfaceVariant,
              borderColor: colors.border,
              borderRadius: borderRadius.md,
              padding: spacing.sm,
              marginBottom: spacing.md,
            },
          ]}
        >
          <View style={styles.tooltipHeader}>
            <View style={styles.tooltipMonthRow}>
              <Ionicons name="calendar-outline" size={14} color={colors.primary} />
              <Text variant="subtitle" color="primary" weight="700" style={{ marginLeft: 5 }}>
                {activeItem.monthName} Attendance
              </Text>
            </View>
            <Badge
              label={`${activeItem.percentage.toFixed(1)}%`}
              variant={activeItem.percentage >= 90 ? 'accent' : activeItem.percentage < threshold ? 'warning' : 'neutral'}
              size="sm"
            />
          </View>

          <View style={styles.tooltipStatsRow}>
            <View style={styles.tooltipStatItem}>
              <Text variant="caption" color="secondary">
                Total Days:
              </Text>
              <Text variant="bodySmall" color="primary" weight="700" style={{ marginLeft: 4 }}>
                {activeItem.totalDays}
              </Text>
            </View>
            <View style={styles.tooltipStatItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.iconEmerald }]} />
              <Text variant="caption" style={{ color: colors.iconEmerald }}>
                Present:
              </Text>
              <Text variant="bodySmall" style={{ color: colors.iconEmerald, marginLeft: 4 }} weight="700">
                {activeItem.presentDays}
              </Text>
            </View>
            <View style={styles.tooltipStatItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.danger }]} />
              <Text variant="caption" color="danger">
                Absent:
              </Text>
              <Text variant="bodySmall" color="danger" weight="700" style={{ marginLeft: 4 }}>
                {activeItem.absentDays}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Main Bar Chart Frame */}
      <View style={[styles.chartFrame, { height: chartHeight }]}>
        {/* Horizontal Guide Lines */}
        <View style={[styles.gridLine, { bottom: '25%', borderColor: colors.borderLight }]} />
        <View style={[styles.gridLine, { bottom: '50%', borderColor: colors.borderLight }]} />
        <View style={[styles.gridLine, { bottom: '75%', borderColor: colors.borderLight }]} />
        <View style={[styles.gridLine, { bottom: '100%', borderColor: colors.borderLight }]} />

        {/* 75% Threshold Indicator Line */}
        <View
          style={[
            styles.thresholdLine,
            {
              bottom: `${threshold}%`,
              borderColor: colors.warning,
            },
          ]}
        >
          <View style={[styles.thresholdBadge, { backgroundColor: colors.warningContainer }]}>
            <Text variant="caption" style={{ fontSize: 9, color: colors.warning }} weight="700">
              75% Min
            </Text>
          </View>
        </View>

        {/* Bars Container */}
        <View style={styles.barsRow}>
          {data.map((item) => {
            const isSelected = activeItem?.monthKey === item.monthKey;
            const isLow = item.percentage < threshold;

            // Heights as percentage of chartHeight
            const presentHeight = Math.max(4, Math.round((item.presentDays / maxDays) * (chartHeight - 30)));
            const absentHeight = Math.max(
              item.absentDays > 0 ? 4 : 0,
              Math.round((item.absentDays / maxDays) * (chartHeight - 30))
            );

            return (
              <TouchableOpacity
                key={item.monthKey}
                onPress={() => handleBarPress(item)}
                activeOpacity={0.7}
                style={[
                  styles.barColumn,
                  isSelected && {
                    backgroundColor: colors.surfaceVariant,
                    borderRadius: borderRadius.sm,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`${item.monthName}: ${item.percentage}% attendance`}
              >
                {/* Percentage label on top of bar */}
                <Text
                  variant="caption"
                  weight="700"
                  style={{
                    fontSize: 10,
                    marginBottom: 4,
                    color: isLow ? colors.warning : isSelected ? colors.primary : colors.textSecondary,
                  }}
                >
                  {Math.round(item.percentage)}%
                </Text>

                {/* Paired Present & Absent Bars */}
                <View style={styles.barPair}>
                  {/* Present Bar (Green) */}
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: presentHeight,
                        backgroundColor: isLow ? colors.warning : colors.iconEmerald,
                        borderTopLeftRadius: 3,
                        borderTopRightRadius: 3,
                      },
                    ]}
                  />

                  {/* Absent Bar (Red) */}
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: absentHeight,
                        backgroundColor: colors.danger,
                        borderTopLeftRadius: 3,
                        borderTopRightRadius: 3,
                        opacity: 0.85,
                      },
                    ]}
                  />
                </View>

                {/* Month Name Below Bar */}
                <Text
                  variant="caption"
                  weight={isSelected ? '700' : '500'}
                  color={isSelected ? 'primary' : 'secondary'}
                  style={{ marginTop: 6, fontSize: 11 }}
                >
                  {item.monthName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Legend */}
      <View style={[styles.legendRow, { marginTop: spacing.md }]}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.iconEmerald }]} />
          <Text variant="caption" color="secondary">
            Present Days
          </Text>
        </View>

        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.danger }]} />
          <Text variant="caption" color="secondary">
            Absent Days
          </Text>
        </View>

        <View style={styles.legendItem}>
          <View style={[styles.legendDash, { backgroundColor: colors.warning }]} />
          <Text variant="caption" color="secondary">
            75% Threshold
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tooltipCard: {
    borderWidth: 1,
  },
  tooltipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tooltipMonthRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tooltipStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  tooltipStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartFrame: {
    width: '100%',
    position: 'relative',
    justifyContent: 'flex-end',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
  },
  thresholdLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderBottomWidth: 1.5,
    borderStyle: 'solid',
    zIndex: 2,
  },
  thresholdBadge: {
    position: 'absolute',
    right: 0,
    top: -14,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
  },
  barsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    width: '100%',
    height: '100%',
    zIndex: 3,
  },
  barColumn: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
    paddingHorizontal: 2,
    paddingBottom: 2,
  },
  barPair: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  barFill: {
    width: 10,
    minHeight: 2,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  legendDash: {
    width: 14,
    height: 3,
    borderRadius: 1.5,
    marginRight: 5,
  },
});

