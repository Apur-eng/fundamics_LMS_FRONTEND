import React from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Svg, { Line } from 'react-native-svg';
import { Skeleton } from '../../components/feedback/Skeleton';
import { Text } from '../../components/common/Text';
import { ProgressTrack, Reveal } from '../../components/common/Motion';
import { AttendanceRing } from '../dashboard/components/StudentHomeElements';
import { frame, IconTile } from '../dashboard/components/DashboardFrame';
import { dashboardColors as c } from '../../theme/studentDashboard';
import { BackendStudentAttendanceSummary } from '../../types/backend';
import { minimumAttendance as target } from '../../services/api/studentService';
import { label, Logs, period, Period, recovery } from './attendanceAnalytics';

export function Title({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" variant="h2" weight="700">
      {children}
    </Text>
  );
}
export function Choice({
  name,
  selected,
  onPress,
}: {
  name: string;
  selected?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 44,
        paddingHorizontal: 10,
        justifyContent: 'center',
        borderRadius: 10,
        backgroundColor: selected ? c.graphite : c.examination,
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Text variant="bodySmall" weight="600" style={{ color: selected ? c.light : c.ink }}>
        {name}
      </Text>
    </Pressable>
  );
}
export function Overall({ summary }: { summary?: BackendStudentAttendanceSummary | null }) {
  const { width, fontScale } = useWindowDimensions();
  const rate = summary?.total_working_days ? summary.attendance_percentage : undefined;
  const below = rate !== undefined && rate < target;
  const extra = summary && recovery(summary, target);
  const rows = [
    ['Present', summary?.present_days, 'checkmark'],
    ['Absent', summary?.absent_days, 'close'],
    ['Late', summary?.late_days, 'time-outline'],
    ...(summary?.excused_days
      ? [['Excused', summary.excused_days, 'information-circle-outline'] as const]
      : []),
    ['Total', summary?.total_working_days, 'calendar-outline'],
  ] as const;
  return (
    <View style={{ backgroundColor: c.graphiteDeep, borderRadius: 22, padding: 16, gap: 10 }}>
      <View
        style={[
          frame.row,
          { gap: 16 },
          width / fontScale < 300 && { flexDirection: 'column', alignItems: 'stretch' },
        ]}
      >
        <View style={{ alignItems: 'center' }}>
          <AttendanceRing
            feature
            percent={rate === undefined ? undefined : Number(rate.toFixed(1))}
            size={width < 360 ? 110 : 122}
            externalLabel={fontScale > 1.35}
            color={below ? c.coral : c.lightMuted}
          />
          {fontScale > 1.35 && <Text style={frame.light}>{rate ?? '—'}% Attendance</Text>}
        </View>
        <View style={{ flexGrow: 1, borderLeftWidth: 1, borderColor: c.graphiteIcon, paddingLeft: 12 }}>
          {rows.map(([name, value, icon]) => (
            <View key={name} style={[frame.row, { minHeight: 28 }]}>
              <Ionicons name={icon} size={15} color={c.lightMuted} />
              <Text variant="bodySmall" style={[frame.grow, frame.pale]}>
                {name}
              </Text>
              <Text weight="700" style={frame.light}>
                {value ?? '—'}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <Text
        variant="bodySmall"
        style={{
          color: below ? c.warningText : c.lightMuted,
          backgroundColor: below ? c.warningSurface : c.graphite,
          padding: 8,
          borderRadius: 8,
        }}
      >
        {rate === undefined
          ? summary === undefined
            ? 'Loading attendance…'
            : summary === null
              ? 'Attendance unavailable'
              : 'No sessions recorded'
          : below
            ? 'Below minimum attendance · ' + Number((target - rate).toFixed(1)) + ' pp below ' + target + '%'
            : 'Meets the ' + target + '% minimum'}
      </Text>
      {!!extra && (
        <Text
          variant="bodySmall"
          style={[frame.pale, { backgroundColor: c.graphite, padding: 8, borderRadius: 8 }]}
        >
          Attend {extra === 1 ? 'your next session' : 'all of your next ' + extra + ' sessions'} to reach{' '}
          {target}%.
        </Text>
      )}
    </View>
  );
}
export function PeriodCard({ name, current, previous }: { name: string; current: Period; previous: Period }) {
  const rate = current.rate;
  const delta =
    rate !== undefined && previous.rate !== undefined ? Number((rate - previous.rate).toFixed(1)) : undefined;
  return (
    <View
      style={{
        flexGrow: 1,
        flexBasis: 130,
        minHeight: current.state === 'Loading' ? 130 : undefined,
        padding: 14,
        gap: 5,
        borderRadius: 16,
        backgroundColor: name === 'This Week' ? c.mineral : c.plot,
      }}
    >
      <Text weight="700">{name}</Text>
      <Text variant={rate === undefined ? 'h4' : 'hero'} weight="700">
        {rate === undefined
          ? current.state === 'Ready'
            ? 'No records'
            : current.state
          : Number(rate.toFixed(1)) + '%'}
      </Text>
      {current.state === 'Loading' && <Skeleton width="75%" height={8} />}
      {rate !== undefined && (
        <>
          <Text variant="bodySmall">
            {current.attended} of {current.total} sessions
          </Text>
          <View style={{ height: 8 }}>
            <ProgressTrack value={rate} color={rate >= target ? c.graph : c.absent} />
          </View>
        </>
      )}
      {delta !== undefined && (
        <Text
          variant="caption"
          style={{ color: delta > 0 ? c.graphLabel : delta < 0 ? c.warningSurface : c.slate }}
        >
          {delta > 0 ? '↑ ' : delta < 0 ? '↓ ' : ''}
          {Math.abs(delta)} pp vs last {name === 'This Week' ? 'week' : 'month'} to date
        </Text>
      )}
    </View>
  );
}
export function Trend({
  months,
  logs,
  today,
  selected,
  select,
}: {
  months: string[];
  logs: Logs;
  today: string;
  selected?: string;
  select: (month: string) => void;
}) {
  const detail =
    selected && period(logs, selected + '-01', selected === today.slice(0, 7) ? today : selected + '-31');
  return (
    <View style={{ backgroundColor: c.plot, borderRadius: 20, padding: 14, gap: 8 }}>
      <View style={frame.row}>
        <IconTile icon="bar-chart-outline" background={c.slate} />
        <View style={frame.grow}>
          <Title>Monthly Attendance Trend</Title>
          <Text variant="bodySmall">Recorded sessions over six months</Text>
        </View>
      </View>
      <Text variant="caption" color="secondary">
        – – Minimum {target}%
      </Text>
      <Reveal>
        <View style={{ flexDirection: 'row', paddingTop: 10 }}>
          <View style={{ width: 35, height: 124, justifyContent: 'space-between' }}>
            {[100, 75, 50, 25, 0].map((n) => (
              <Text key={n} variant="caption">
                {n}%
              </Text>
            ))}
          </View>
          <View style={frame.grow}>
            <Svg width="100%" height={112} style={{ position: 'absolute', top: 6 }}>
              {[0, 25, 50, 75, 100].map((n) => (
                <Line
                  key={n}
                  x1="0"
                  x2="100%"
                  y1={112 * (1 - n / 100)}
                  y2={112 * (1 - n / 100)}
                  stroke={n === target ? c.threshold : c.chartGrid}
                  strokeDasharray={n === target ? '4 3' : undefined}
                />
              ))}
            </Svg>
            <View style={{ flexDirection: 'row' }}>
              {months.map((m) => {
                const stat = period(logs, m + '-01', m === today.slice(0, 7) ? today : m + '-31');
                const rate = stat.rate;
                const active = m === selected;
                return (
                  <Pressable
                    key={m}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={
                      label(m, { month: 'long', year: 'numeric' }) +
                      ', ' +
                      (rate === undefined
                        ? stat.state === 'Ready'
                          ? 'No records'
                          : stat.state
                        : rate.toFixed(1) + ' percent')
                    }
                    onPress={() => select(m)}
                    style={{ flex: 1, alignItems: 'center' }}
                  >
                    <View
                      style={{
                        height: 112,
                        marginTop: 6,
                        width: '65%',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                      }}
                    >
                      {rate === undefined ? (
                        <Text variant="caption">
                          {stat.state === 'Ready' ? '—' : stat.state === 'Loading' ? '…' : '?'}
                        </Text>
                      ) : (
                        <View
                          style={{
                            width: '100%',
                            height: (112 * rate) / 100,
                            borderTopLeftRadius: 4,
                            borderTopRightRadius: 4,
                            backgroundColor:
                              rate < target
                                ? active
                                  ? c.warningSurface
                                  : c.absent
                                : active
                                  ? c.graph
                                  : c.mineralTeal,
                          }}
                        />
                      )}
                    </View>
                    <Text variant="caption" weight={active ? '700' : '500'}>
                      {label(m, { month: 'short' })}
                    </Text>
                    {rate !== undefined && <Text variant="caption">{Math.round(rate)}%</Text>}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </Reveal>
      {!!detail && (
        <Text variant="bodySmall">
          {label(selected as string, { month: 'long', year: 'numeric' })} ·{' '}
          {detail.rate === undefined
            ? detail.state === 'Ready'
              ? 'No records'
              : detail.state
            : Number(detail.rate.toFixed(1)) +
              '% · ' +
              detail.counts.PRESENT +
              ' present · ' +
              detail.counts.ABSENT +
              ' absent · ' +
              detail.counts.LATE +
              ' late · ' +
              detail.counts.EXCUSED +
              ' excused · ' +
              detail.total +
              ' sessions'}
        </Text>
      )}
    </View>
  );
}
