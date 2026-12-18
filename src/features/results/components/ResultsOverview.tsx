import React, { useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Text } from '../../../components/common/Text';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { AcademicPerformanceChart } from '../../dashboard/components/StudentScoreHistory';
import { frame } from '../../dashboard/components/DashboardFrame';
import { AcademicRecord, trendFor } from '../resultAnalytics';
import { Heading, ResultAction } from './ResultsControls';

export function ResultsOverview({
  record,
  subjectId,
  choose,
}: {
  record: AcademicRecord;
  subjectId: string;
  choose: (id: string) => void;
}) {
  const [menu, setMenu] = useState(false);
  const [older, setOlder] = useState(0);
  const { width, fontScale } = useWindowDimensions();
  const pageSize = Math.max(
    1,
    Math.min(7, Math.floor((Math.min(width, shape.readingWidth) - 100) / (56 * fontScale))),
  );
  const points = trendFor(record, subjectId);
  const offset = Math.min(older, Math.max(0, points.length - pageSize));
  const end = points.length - offset;
  const shown = points.slice(Math.max(0, end - pageSize), end);
  const scope = record.breakdown.find((s) => s.id === subjectId)?.name;
  const { metrics, change } = record;
  const changeLabel = change === undefined ? '—' : (change > 0 ? '+' : '') + change + ' pp';
  const statistics = [
    ['Highest score', metrics.testsCompleted ? metrics.highestScore + '%' : '—'],
    ['Lowest score', record.lowest === undefined ? '—' : record.lowest + '%'],
    ['Assessments completed', String(metrics.testsCompleted)],
    ['Latest change', changeLabel],
  ];
  return (
    <View style={{ backgroundColor: c.mineral, borderRadius: shape.feature, overflow: 'hidden' }}>
      <View style={{ padding: 16, gap: 10 }}>
        <Heading>Academic Performance</Heading>
        <View style={frame.row}>
          <Text weight="700" style={{ fontSize: 44, lineHeight: 54, color: c.mineralInk }}>
            {metrics.testsCompleted ? metrics.averageScore + '%' : '—'}
          </Text>
          <Text variant="bodySmall" style={{ color: c.slate, flexShrink: 1 }}>
            Average score · all assessments
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            borderTopWidth: 1,
            borderColor: c.rule,
            paddingTop: 8,
            rowGap: 8,
          }}
        >
          {statistics.map(([label, value]) => (
            <View key={label} style={{ width: width / fontScale < 280 ? '100%' : '50%' }}>
              <Text variant="caption" style={{ color: c.slate }}>
                {label}
              </Text>
              <Text
                variant="h2"
                weight="700"
                style={{
                  color:
                    label === 'Latest change' && change
                      ? change > 0
                        ? c.graphLabel
                        : c.warningSurface
                      : c.mineralInk,
                }}
              >
                {value}
              </Text>
            </View>
          ))}
        </View>
        <Text variant="bodySmall" style={{ color: c.mineralInk }}>
          {change === undefined
            ? metrics.testsCompleted === 1
              ? 'First assessment recorded.'
              : metrics.testsCompleted
                ? 'A dated comparison is unavailable.'
                : 'No evaluated assessments yet.'
            : change === 0
              ? 'Your two latest scores are level.'
              : 'Your latest score ' +
                (change > 0 ? 'rose' : 'fell') +
                ' by ' +
                Math.abs(change) +
                ' percentage points.'}
        </Text>
      </View>
      <View
        style={{
          backgroundColor: c.plot,
          padding: 14,
          gap: 8,
          borderTopLeftRadius: shape.row,
          borderTopRightRadius: shape.row,
        }}
      >
        <Heading>Performance Trend</Heading>
        {!!record.breakdown.length && (
          <ResultAction
            label={scope || 'All subjects'}
            icon="options-outline"
            description="Choose trend subject"
            onPress={() => setMenu(!menu)}
          />
        )}
        {menu && (
          <View style={[frame.row, { flexWrap: 'wrap' }]}>
            {[{ id: '', name: 'All subjects' }, ...record.breakdown].map((s) => (
              <ResultAction
                key={s.id}
                label={s.name}
                active={s.id === subjectId}
                onPress={() => {
                  choose(s.id);
                  setMenu(false);
                  setOlder(0);
                }}
              />
            ))}
          </View>
        )}
        {shown.length ? (
          <AcademicPerformanceChart key={subjectId + ':' + shown[0].id} expanded points={shown} />
        ) : (
          <Text variant="bodySmall" color="secondary">
            Dated scores will appear here when published.
          </Text>
        )}
        {points.length > pageSize && (
          <View style={[frame.row, { flexWrap: 'wrap' }]}>
            <ResultAction
              label="Earlier"
              disabled={end <= pageSize}
              onPress={() => setOlder(offset + pageSize)}
            />
            <Text variant="caption">
              {end - shown.length + 1}–{end} of {points.length}
            </Text>
            <ResultAction
              label="Later"
              disabled={!offset}
              onPress={() => setOlder(Math.max(0, offset - pageSize))}
            />
          </View>
        )}
      </View>
    </View>
  );
}
