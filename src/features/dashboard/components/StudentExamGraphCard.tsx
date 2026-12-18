import { shadows as surfaceElevation } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { MarksProgressionLineChart } from '../../../components/charts/MarksProgressionLineChart';
import { MarksComparisonBarChart, ExamComparisonItem } from '../../../components/charts/MarksComparisonBarChart';
import { RecentResultItem, PerformanceMetrics, PerformanceTrendPoint } from '../../../types/dashboard';

export interface StudentExamGraphCardProps {
  results: RecentResultItem[];
  metrics?: PerformanceMetrics;
  onViewAll?: () => void;
  onSelectResult?: (result: RecentResultItem) => void;
}

export const StudentExamGraphCard: React.FC<StudentExamGraphCardProps> = ({
  results = [],
  metrics,
  onViewAll,
  onSelectResult,
}) => {
  const { colors, spacing, borderRadius } = useTheme();
  const [viewMode, setViewMode] = useState<'LINE' | 'BAR'>('LINE');

  // Compute key summary statistics
  const averageScore = metrics?.averageScore ?? (
    results.length > 0
      ? results.reduce((acc, r) => acc + (r.score ?? 0), 0) / results.length
      : 0
  );

  const highestScore = metrics?.highestScore ?? (
    results.length > 0 ? Math.max(...results.map(r => r.score ?? 0)) : 0
  );

  const latestResult = results[0];
  const delta = metrics?.deltaTrend;
  const isUp = metrics?.trendDirection === 'UP';

  // Use metrics.trendPoints if available, else derive from results
  const progressionPoints: PerformanceTrendPoint[] = (metrics?.trendPoints && metrics.trendPoints.length > 0)
    ? metrics.trendPoints
    : [...results].reverse().map((r, idx) => ({
        id: r.id || `pt-${idx}`,
        label: `T${idx + 1}`,
        testName: r.testName,
        score: r.score,
        maxScore: r.maxScore || 100,
        percentage: r.maxScore > 0 ? (r.score / r.maxScore) * 100 : r.score,
        date: r.date,
      }));

  // Format data for comparison bar chart
  const comparisonItems: ExamComparisonItem[] = results.map(r => ({
    id: r.id,
    name: r.testName,
    score: r.score,
    maxScore: r.maxScore || 100,
    percentage: r.maxScore > 0 ? (r.score / r.maxScore) * 100 : r.score,
    date: r.date,
  }));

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
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.titleWithIcon}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: colors.iconBlueBg },
            ]}
          >
            <Ionicons name="trending-up-outline" size={17} color={colors.iconBlue} />
          </View>
          <View>
            <Text
              variant="caption"
              weight="700"
              style={[styles.sectionHeader, { color: colors.iconBlue }]}
            >
              EXAMINATION PROGRESSION GRAPH
            </Text>
            <Text variant="bodySmall" color="secondary" weight="500">
              Longitudinal Academic Trajectory
            </Text>
          </View>
        </View>

        {onViewAll && (
          <TouchableOpacity
            onPress={onViewAll}
            activeOpacity={0.7}
            style={styles.actionLink}
            accessibilityRole="button"
            accessibilityLabel="View full examination reports"
          >
            <Text variant="caption" color="primary" weight="700">
              Details →
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Summary KPI Badges Row */}
      <View style={styles.kpiRow}>
        <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
          <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Average</Text>
          <Text variant="body" weight="700" color="primary">
            {averageScore.toFixed(1)}%
          </Text>
        </View>

        <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
          <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Peak Score</Text>
          <Text variant="body" weight="700" style={{ color: colors.accent }}>
            {highestScore.toFixed(0)}%
          </Text>
        </View>

        <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
          <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Latest Exam</Text>
          <Text variant="body" weight="700" style={{ color: colors.navy }}>
            {latestResult ? `${latestResult.score.toFixed(0)}%` : '—'}
          </Text>
        </View>

        {delta !== undefined && delta > 0 && (
          <View
            style={[
              styles.kpiCard,
              {
                backgroundColor: isUp ? colors.accentContainer : colors.dangerContainer,
                borderRadius: borderRadius.xs,
              },
            ]}
          >
            <Text
              variant="caption"
              style={{
                fontSize: 10,
                color: isUp ? colors.accent : colors.danger,
                fontWeight: '600',
              }}
            >
              Trajectory
            </Text>
            <Text
              variant="caption"
              weight="800"
              style={{ color: isUp ? colors.accent : colors.danger, marginTop: 2 }}
            >
              {isUp ? `+${delta}%` : `-${delta}%`}
            </Text>
          </View>
        )}
      </View>

      {/* View Switcher: Line Progression vs Marks Breakdown */}
      <View
        style={[
          styles.toggleContainer,
          { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.toggleBtn,
            viewMode === 'LINE' && [
              styles.toggleBtnActive,
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          onPress={() => setViewMode('LINE')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="analytics-outline"
            size={13}
            color={viewMode === 'LINE' ? colors.navy : colors.textSecondary}
            style={{ marginRight: 4 }}
          />
          <Text
            variant="caption"
            weight={viewMode === 'LINE' ? '700' : '600'}
            style={{
              color: viewMode === 'LINE' ? colors.navy : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Progression Curve
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleBtn,
            viewMode === 'BAR' && [
              styles.toggleBtnActive,
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          onPress={() => setViewMode('BAR')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="podium-outline"
            size={13}
            color={viewMode === 'BAR' ? colors.navy : colors.textSecondary}
            style={{ marginRight: 4 }}
          />
          <Text
            variant="caption"
            weight={viewMode === 'BAR' ? '700' : '600'}
            style={{
              color: viewMode === 'BAR' ? colors.navy : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Marks vs Max
          </Text>
        </TouchableOpacity>
      </View>

      {/* Chart Section */}
      {viewMode === 'LINE' ? (
        <MarksProgressionLineChart
          trendPoints={progressionPoints}
          averageScore={averageScore}
          highestScore={highestScore}
          deltaTrend={delta}
          trendDirection={metrics?.trendDirection}
        />
      ) : (
        <MarksComparisonBarChart
          items={comparisonItems}
        />
      )}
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
    marginBottom: 10,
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
  kpiRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  kpiCard: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    padding: 3,
    marginBottom: 12,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleBtnActive: {
    ...surfaceElevation.sm,
  },
});
