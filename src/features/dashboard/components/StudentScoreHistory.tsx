import React, { useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { Text } from '../../../components/common/Text';
import { Reveal } from '../../../components/common/Motion';
import { PerformanceMetrics, PerformanceTrendPoint } from '../../../types/dashboard';
import { spacing } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { frame, SectionTitle } from './DashboardFrame';

export function AcademicPerformanceChart({ points, expanded = false }: {
  points: (PerformanceTrendPoint & { subject?: string; fullDate?: string })[]; expanded?: boolean;
}) {
  const [width, setWidth] = useState(0);
  const [selected, select] = useState<string>();
  const { fontScale } = useWindowDimensions();
  const selectedPoint = points.find(p => p.id === selected);
  const low = Math.max(0, Math.min(80, Math.floor(Math.min(...points.map(p => p.percentage)) / 20) * 20));
  const left = Math.ceil(37 * fontScale);
  const chartWidth = Math.max(0, width - left);
  const step = chartWidth / points.length;
  const top = Math.ceil(24 * fontScale);
  const plotHeight = expanded ? 142 : 94;
  const bottom = top + plotHeight;
  const height = bottom + Math.ceil(26 * fontScale);
  const yFor = (percent: number) => bottom - (percent - low) / (100 - low) * (bottom - top);
  const coords = points.map((point, i) => ({ x: left + step * (i + 0.5), y: yFor(point.percentage) }));
  const line = coords.map(({ x, y }, i) => (i === 0 ? 'M ' : 'L ') + x + ' ' + y).join(' ');
  const sparse = step >= 48 * fontScale;
  return <Reveal><View onLayout={e => setWidth(e.nativeEvent.layout.width)} style={{ minHeight: height }}>
    {width > 0 && <View style={{ height }}>
      <View aria-hidden importantForAccessibility="no-hide-descendants"><Svg width={width} height={height}>
        {[0, 1, 2, 3, 4].map(i => <Line key={i} x1={left} x2={width} y1={top + i * plotHeight / 4} y2={top + i * plotHeight / 4}
          stroke={expanded ? c.chartGrid : c.rule} strokeOpacity={0.65} strokeWidth={0.75} strokeDasharray={i === 4 ? undefined : '3 3'} />)}
        {coords.length > 1 && <><Path d={line + ' L ' + coords[coords.length - 1].x + ' ' + bottom + ' L ' + coords[0].x + ' ' + bottom + ' Z'} fill={c.graph} fillOpacity={0.09} />
          <Path d={line} stroke={c.graph} strokeWidth={3} fill="none" strokeLinejoin="round" /></>}
        {coords.map((point, i) => <Circle key={points[i].id} cx={point.x} cy={point.y} r={points[i].id === selected ? 6 : 4.5} strokeWidth={2.5} stroke={c.graph} fill={c.light} />)}
      </Svg></View>
      {[0, 1, 2, 3, 4].map(i => <Text key={i} variant="caption" style={[styles.axis, { top: top + i * plotHeight / 4 - 8 * fontScale }]}>{100 - i * (100 - low) / 4}%</Text>)}
      {points.map((p, i) => {
        const showScore = sparse || p.id === (selectedPoint || points[points.length - 1]).id;
        return <Pressable key={p.id} accessibilityRole="button" accessibilityState={{ selected: p.id === selected }}
          accessibilityLabel={p.testName + ', ' + p.date + ', ' + p.percentage + ' percent. Show marks.'}
          onPress={() => select(p.id === selected ? undefined : p.id)}
          style={{ position: 'absolute', top: 0, bottom: 0, left: left + step * i, width: step, alignItems: 'center' }}>
          {showScore && step >= 34 * fontScale && <View style={[styles.tag, { top: coords[i].y - 24 * fontScale }]}>
            <Text variant="caption" weight="700" style={frame.light}>{p.percentage}%</Text></View>}
          {(sparse || (i === 0 || i === points.length - 1)) && <Text variant="caption" align="center" style={{ position: 'absolute', top: bottom + spacing.xs, color: c.slate }}>{p.date}</Text>}
        </Pressable>;
      })}
    </View>}
    {selectedPoint && <View accessibilityLiveRegion="polite" style={styles.detail}>
      <Text weight="700">{selectedPoint.testName}</Text>
      {!!selectedPoint.subject && <Text variant="bodySmall">{selectedPoint.subject}</Text>}
      <Text variant="bodySmall" color="secondary">{selectedPoint.date} · {selectedPoint.score} / {selectedPoint.maxScore} marks · {selectedPoint.percentage}%</Text>
    </View>}
  </View></Reveal>;
}

export function StudentScoreHistory({ metrics, unavailable, onViewAll }: {
  metrics?: PerformanceMetrics; unavailable: boolean; onViewAll: () => void;
}) {
  const count = metrics?.testsCompleted;
  const { width, fontScale } = useWindowDimensions();
  const compact = width / fontScale < 350;
  const stack = width / fontScale < 285;
  const stats = [
    ['Average score', count ? metrics!.averageScore + '%' : '—'],
    ['Highest score', count ? metrics!.highestScore + '%' : '—'],
    ['Assessments', count ?? '—'],
  ] as const;
  return <View style={styles.feature}>
    <View style={styles.summary}>
      <SectionTitle title="Academic Performance" subtitle="Assessment scores over time" icon="stats-chart-outline" action="All Results" onPress={onViewAll} />
      <View style={[frame.row, { alignItems: 'stretch', gap: 0 }, stack && { flexDirection: 'column' }]}>
        {stats.map(([label, value], i) => <View key={label} style={[{ flex: stack ? undefined : i === 2 && compact ? 1.24 : i ? 1 : 1.35, justifyContent: 'center' },
          i > 0 && { borderColor: c.rule, borderLeftWidth: stack ? 0 : 1, paddingLeft: stack ? 0 : spacing.sm }]}>
          {i > 0 && <Text variant="caption" style={{ color: c.mineralInk }}>{label}</Text>}
          <Text variant={i ? 'h1' : compact ? 'hero' : 'metricHero'} weight="700" style={{ color: c.mineralInk }}>{value}</Text>
          {i === 0 && <Text variant="bodySmall" style={{ color: c.slate }}>{label}</Text>}
        </View>)}
      </View>
    </View>
    <View style={styles.graph}>
      {metrics?.trendPoints.length ? <AcademicPerformanceChart points={metrics.trendPoints} /> :
        <Text variant="bodySmall" color="secondary">{unavailable ? 'Results are unavailable.' : count ? 'Dated scores will appear here when available.' : 'Your first published score will appear here.'}</Text>}
    </View>
  </View>;
}
const styles = StyleSheet.create({
  feature: { backgroundColor: c.mineral, borderRadius: shape.feature, overflow: 'hidden' },
  summary: { padding: spacing.lg, gap: spacing.lg },
  graph: { backgroundColor: c.plot, borderTopLeftRadius: shape.row, borderTopRightRadius: shape.row, padding: spacing.md },
  axis: { position: 'absolute', left: 0, color: c.slate },
  tag: { position: 'absolute', borderRadius: 5, backgroundColor: c.graphLabel, paddingHorizontal: spacing.xs },
  detail: { marginTop: spacing.sm, borderTopWidth: StyleSheet.hairlineWidth, borderColor: c.rule, paddingTop: spacing.sm },
});
