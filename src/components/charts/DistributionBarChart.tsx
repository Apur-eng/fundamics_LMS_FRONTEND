import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { Text } from '../common/Text';

export interface DistributionSegment {
  label: string; // e.g. "Distinction (>=90%)"
  count: number;
  percentage: number;
  color: string;
}

export interface DistributionBarChartProps {
  segments: DistributionSegment[];
  totalStudents?: number;
}

export const DistributionBarChart: React.FC<DistributionBarChartProps> = ({
  segments = [],
  totalStudents,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  const total = totalStudents || segments.reduce((sum, s) => sum + s.count, 0) || 1;

  return (
    <View style={styles.container}>
      {/* Multi-Segment Proportion Bar */}
      <View style={[styles.barTrack, { backgroundColor: colors.borderLight, borderRadius: borderRadius.full }]}>
        {segments.map((seg, idx) => {
          const widthPct = Math.max(2, Math.round((seg.count / total) * 100));
          return (
            <View
              key={seg.label || `seg-${idx}`}
              style={[
                styles.segmentFill,
                {
                  width: `${widthPct}%`,
                  backgroundColor: seg.color,
                },
              ]}
            />
          );
        })}
      </View>

      {/* Legend & Count Breakdown */}
      <View style={[styles.legendGrid, { marginTop: spacing.sm }]}>
        {segments.map((seg, idx) => (
          <View key={seg.label || `legend-${idx}`} style={styles.legendRow}>
            <View style={[styles.legendSquare, { backgroundColor: seg.color, borderRadius: 3 }]} />
            <Text variant="caption" color="secondary" style={styles.legendText}>
              {seg.label}:{' '}
              <Text variant="caption" color="primary" weight="700">
                {seg.count} ({Math.round((seg.count / total) * 100)}%)
              </Text>
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  barTrack: {
    height: 12,
    flexDirection: 'row',
    width: '100%',
    overflow: 'hidden',
  },
  segmentFill: {
    height: '100%',
  },
  legendGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendSquare: {
    width: 8,
    height: 8,
    marginRight: 6,
  },
  legendText: {
    fontSize: 11,
  },
});

