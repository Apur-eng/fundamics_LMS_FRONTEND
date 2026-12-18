import { shadows as surfaceElevation } from '../../theme/shadows';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../theme';
import { Text } from '../common/Text';
import { Badge } from '../common/Badge';

export interface CircularProgressChartProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  threshold?: number;
  totalDays?: number;
  presentDays?: number;
  absentDays?: number;
  showMetrics?: boolean;
  onPress?: () => void;
}

export const CircularProgressChart: React.FC<CircularProgressChartProps> = ({
  percentage,
  size = 148,
  strokeWidth = 12,
  label = 'Overall Attendance',
  threshold = 75,
  totalDays,
  presentDays,
  absentDays,
  showMetrics = true,
  onPress,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  const clampedPct = Math.max(0, Math.min(100, Math.round(percentage * 10) / 10));
  const isBelowThreshold = clampedPct < threshold;
  const isExemplary = clampedPct >= 90;

  // Color selection based on institution standards
  const ringColor = isBelowThreshold
    ? colors.warning
    : isExemplary
    ? colors.iconEmerald
    : colors.iconBlue;

  const statusLabel = isExemplary
    ? 'Exemplary'
    : isBelowThreshold
    ? 'Below 75%'
    : 'Compliant';

  const statusVariant = isExemplary
    ? 'accent'
    : isBelowThreshold
    ? 'warning'
    : 'neutral';

  // Semicircle rotation calculation
  const rightDegrees = Math.min(clampedPct / 50, 1) * 180;
  const leftDegrees = Math.max(0, (clampedPct - 50) / 50) * 180;

  const innerSize = size - strokeWidth * 2;

  const content = (
    <View style={styles.outerContainer}>
      <View style={[styles.circleContainer, { width: size, height: size }]}>
        {/* Background Track Ring */}
        <View
          style={[
            styles.trackRing,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderWidth: strokeWidth,
              borderColor: colors.borderLight,
            },
          ]}
        />

        {/* Right Half Arc */}
        <View style={[styles.halfCircleWrapper, { width: size, height: size }]}>
          <View
            style={[
              styles.halfCircle,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                borderWidth: strokeWidth,
                borderColor: ringColor,
                borderLeftColor: 'transparent',
                borderBottomColor: 'transparent',
                transform: [{ rotate: `${rightDegrees - 45}deg` }],
              },
            ]}
          />
        </View>

        {/* Left Half Arc (Active when > 50%) */}
        {clampedPct > 50 && (
          <View
            style={[
              styles.halfCircleWrapper,
              {
                width: size,
                height: size,
                transform: [{ rotate: '180deg' }],
              },
            ]}
          >
            <View
              style={[
                styles.halfCircle,
                {
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  borderWidth: strokeWidth,
                  borderColor: ringColor,
                  borderLeftColor: 'transparent',
                  borderBottomColor: 'transparent',
                  transform: [{ rotate: `${leftDegrees - 45}deg` }],
                },
              ]}
            />
          </View>
        )}

        {/* Inner Mask & Content */}
        <View
          style={[
            styles.innerCircle,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
              backgroundColor: colors.surface,
            },
          ]}
        >
          <Text
            variant="h2"
            weight="800"
            style={[styles.percentageText, { color: colors.navy }]}
          >
            {clampedPct.toFixed(1)}%
          </Text>
          <Text
            variant="caption"
            color="secondary"
            align="center"
            style={styles.labelCaption}
          >
            {label}
          </Text>
          <Badge
            label={statusLabel}
            variant={statusVariant as any}
            size="sm"
            style={{ marginTop: 4 }}
          />
        </View>
      </View>

      {/* Metrics Row (Working Days, Present, Absent) */}
      {showMetrics && (
        <View style={[styles.metricsRow, { marginTop: spacing.md }]}>
          {totalDays !== undefined && (
            <View style={[styles.metricChip, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.sm }]}>
              <Text variant="caption" color="secondary" weight="600">
                Working Days
              </Text>
              <Text variant="body" color="primary" weight="700" style={{ marginTop: 2 }}>
                {totalDays}
              </Text>
            </View>
          )}

          {presentDays !== undefined && (
            <View style={[styles.metricChip, { backgroundColor: colors.iconEmeraldBg, borderRadius: borderRadius.sm }]}>
              <View style={styles.metricLabelRow}>
                <View style={[styles.indicatorDot, { backgroundColor: colors.iconEmerald }]} />
                <Text variant="caption" style={{ color: colors.iconEmerald }} weight="700">
                  Present
                </Text>
              </View>
              <Text variant="body" style={{ color: colors.iconEmerald, marginTop: 2 }} weight="800">
                {presentDays}
              </Text>
            </View>
          )}

          {absentDays !== undefined && (
            <View style={[styles.metricChip, { backgroundColor: colors.dangerContainer, borderRadius: borderRadius.sm }]}>
              <View style={styles.metricLabelRow}>
                <View style={[styles.indicatorDot, { backgroundColor: colors.danger }]} />
                <Text variant="caption" color="danger" weight="700">
                  Absent
                </Text>
              </View>
              <Text variant="body" color="danger" weight="800" style={{ marginTop: 2 }}>
                {absentDays}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* Low-Attendance Warning Indicator */}
      {isBelowThreshold && (
        <View
          style={[
            styles.warningNotice,
            {
              backgroundColor: colors.warningContainer,
              borderColor: colors.warning,
              borderRadius: borderRadius.sm,
              marginTop: spacing.sm,
            },
          ]}
        >
          <Ionicons name="warning-outline" size={16} color={colors.warning} style={{ marginRight: 6 }} />
          <Text variant="caption" color="primary" weight="600" style={{ flex: 1, lineHeight: 16 }}>
            Attendance is below the institutional 75% threshold required for examination eligibility.
          </Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  outerContainer: {
    alignItems: 'center',
    width: '100%',
  },
  circleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  trackRing: {
    position: 'absolute',
  },
  halfCircleWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  halfCircle: {
    position: 'absolute',
  },
  innerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    ...surfaceElevation.sm,
  },
  percentageText: {
    fontSize: 24,
    lineHeight: 28,
  },
  labelCaption: {
    fontSize: 10,
    lineHeight: 12,
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    gap: 8,
  },
  metricChip: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  metricLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  warningNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    width: '100%',
  },
});

