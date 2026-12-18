import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../theme';
import { Text } from '../common/Text';
import { Badge } from '../common/Badge';

export interface ExamComparisonItem {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  percentage: number;
  date: string;
}

export interface MarksComparisonBarChartProps {
  items: ExamComparisonItem[];
  onSelectItem?: (item: ExamComparisonItem) => void;
}

export const MarksComparisonBarChart: React.FC<MarksComparisonBarChartProps> = ({
  items = [],
  onSelectItem,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  if (!items || items.length === 0) {
    return (
      <View style={[styles.emptyBox, { padding: spacing.md }]}>
        <Ionicons name="documents-outline" size={28} color={colors.textMuted} />
        <Text variant="caption" color="secondary" style={{ marginTop: 4 }}>
          No examination records available for comparison.
        </Text>
      </View>
    );
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    }
    return dateStr;
  };

  return (
    <View style={styles.container}>
      {items.map((item, idx) => {
        const clampedPct = Math.max(0, Math.min(100, item.percentage));
        const isDistinction = clampedPct >= 90;
        const isLow = clampedPct < 60;

        const fillColor = isDistinction
          ? colors.iconEmerald
          : isLow
          ? colors.danger
          : colors.primary;

        return (
          <TouchableOpacity
            key={item.id || `cmp-${idx}`}
            onPress={() => onSelectItem && onSelectItem(item)}
            activeOpacity={0.7}
            style={[
              styles.itemRow,
              idx < items.length - 1 && styles.borderBottom,
              { borderColor: colors.borderLight, paddingVertical: spacing.sm },
            ]}
          >
            {/* Header: Name and Date */}
            <View style={styles.headerLine}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text variant="bodySmall" color="primary" weight="700" numberOfLines={1}>
                  {item.name}
                </Text>
                <Text variant="caption" color="muted">
                  {formatDate(item.date)}
                </Text>
              </View>

              <View style={styles.scoreRow}>
                <Text variant="bodySmall" color="primary" weight="800">
                  {item.score}
                  <Text variant="caption" color="secondary" weight="500">
                    {' '}/ {item.maxScore}
                  </Text>
                </Text>
                <Badge
                  label={`${Math.round(clampedPct)}%`}
                  variant={isDistinction ? 'accent' : isLow ? 'danger' : 'neutral'}
                  size="sm"
                  style={{ marginLeft: 6 }}
                />
              </View>
            </View>

            {/* Progress Track: Marks Obtained vs Max Marks */}
            <View style={[styles.trackBg, { backgroundColor: colors.borderLight, borderRadius: borderRadius.full }]}>
              <View
                style={[
                  styles.trackFill,
                  {
                    width: `${clampedPct}%`,
                    backgroundColor: fillColor,
                    borderRadius: borderRadius.full,
                  },
                ]}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemRow: {
    width: '100%',
  },
  borderBottom: {
    borderBottomWidth: 1,
  },
  headerLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackBg: {
    height: 8,
    width: '100%',
    overflow: 'hidden',
  },
  trackFill: {
    height: '100%',
  },
});

