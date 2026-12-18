import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { spacing, useTheme } from '../../theme';
import { Text } from '../common/Text';
import { PerformanceTrendPoint } from '../../types/dashboard';

export interface MarksProgressionLineChartProps {
  trendPoints: PerformanceTrendPoint[];
  averageScore?: number;
  highestScore?: number;
  deltaTrend?: number;
  trendDirection?: 'UP' | 'DOWN' | 'STABLE';
  onSelectPoint?: (point: PerformanceTrendPoint) => void;
}

export function MarksProgressionLineChart({ trendPoints, averageScore, highestScore, deltaTrend, trendDirection, onSelectPoint }: MarksProgressionLineChartProps) {
  const { colors, borderRadius } = useTheme();
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<string>();
  const current = trendPoints.find(point => point.id === selected) ?? trendPoints[trendPoints.length - 1];
  if (!current) return <Text color="secondary">No assessment history yet.</Text>;
  const height = spacing.massive * 2;
  const step = width / trendPoints.length;
  const coordinates = trendPoints.map((point, i) => ({
    x: step * (i + 0.5), y: height * (1 - Math.max(0, Math.min(100, point.percentage)) / 100),
  }));
  return <View style={{ padding: spacing.lg, backgroundColor: colors.surface, borderRadius: borderRadius.md, gap: spacing.sm }}>
    <Text variant="h3">Score progression</Text>
    <Text color="secondary" variant="bodySmall">{[averageScore === undefined ? '' : 'Average ' + averageScore + '%',
      highestScore === undefined ? '' : 'Best ' + highestScore + '%',
      deltaTrend ? (trendDirection === 'DOWN' ? '−' : '+') + deltaTrend + ' pts' : ''].filter(Boolean).join(' · ')}</Text>
    <View style={{ marginVertical: spacing.md, height }} onLayout={event => setWidth(event.nativeEvent.layout.width)}>
      {[0, 50, 100].map(level => <View key={level} style={{ position: 'absolute', left: 0, right: 0, top: height * (1 - level / 100), borderTopWidth: StyleSheet.hairlineWidth, borderColor: colors.border }} />)}
      {width > 0 && coordinates.map((point, i) => {
        if (!i) return null;
        const previous = coordinates[i - 1];
        const dx = point.x - previous.x;
        const dy = point.y - previous.y;
        const length = Math.hypot(dx, dy);
        return <View key={trendPoints[i].id} style={{ position: 'absolute', left: (previous.x + point.x - length) / 2,
          top: (previous.y + point.y) / 2, width: length, height: spacing.xxs, backgroundColor: colors.primary,
          transform: [{ rotate: Math.atan2(dy, dx) + 'rad' }] }} />;
      })}
      {width > 0 && trendPoints.map((point, i) => <Pressable key={point.id} accessibilityRole="button" accessibilityState={{ selected: current.id === point.id }}
        accessibilityLabel={point.testName + ', ' + point.percentage + '%'} onPress={() => { setSelected(point.id); onSelectPoint?.(point); }}
        style={{ position: 'absolute', left: step * i, width: step, height }}>
        <View style={{ position: 'absolute', left: step / 2 - spacing.xs, top: coordinates[i].y - spacing.xs,
          width: spacing.sm, height: spacing.sm, borderRadius: borderRadius.full, borderWidth: spacing.xxs, borderColor: colors.primary,
          backgroundColor: current.id === point.id ? colors.primary : colors.surface }} />
      </Pressable>)}
    </View>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text variant="caption" color="secondary">{trendPoints[0].date}</Text><Text variant="caption" color="secondary">{trendPoints[trendPoints.length - 1].date}</Text>
    </View>
    <Text weight="600">{current.testName} · {current.percentage}%</Text>
    <Text variant="bodySmall" color="secondary">{current.date} · {current.score} of {current.maxScore} marks</Text>
  </View>;
}
