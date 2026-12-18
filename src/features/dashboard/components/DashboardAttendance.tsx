import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { spacing } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { DayAttendanceRecord, MonthlyAttendanceSummary, StudentDashboardData } from '../../../types/dashboard';
import { studentService } from '../../../services/api/studentService';
import { AttendanceRing } from './StudentHomeElements';
import { DashboardIcon, frame, pressFeedback, SectionTitle } from './DashboardFrame';

export function AttendanceOverview({ attendance, unavailable, viewDetails }: {
  attendance: StudentDashboardData['attendance']; unavailable: boolean; viewDetails: () => void;
}) {
  const { width, fontScale } = useWindowDimensions();
  const stacked = width / fontScale < 310;
  const rate = attendance?.totalDays && Number.isFinite(attendance.percentage) ? attendance.percentage : undefined;
  const warning = rate !== undefined && attendance?.status === 'WARNING';
  const stats = [
    ['Present', attendance?.presentDays, 'checkmark'], ['Absent', attendance?.absentDays, 'close'],
    ...(attendance?.lateDays ? [['Late', attendance.lateDays, 'time-outline'] as const] : []),
    ...(attendance?.excusedDays ? [['Excused', attendance.excusedDays, 'information-circle-outline'] as const] : []),
    ['Total', attendance?.totalDays, 'calendar-outline'],
  ] as const;
  return <LinearGradient colors={[c.graphite, c.graphiteDeep]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
    style={{ padding: spacing.lg, borderRadius: shape.feature, gap: spacing.md }}>
    <SectionTitle title="Attendance" subtitle="Attendance overview" dark icon="calendar-outline" action="View details" onPress={viewDetails} />
    <View style={[frame.row, { gap: spacing.md }, stacked && { flexDirection: 'column', alignItems: 'stretch' }]}>
      <View style={{ alignItems: 'center', width: !stacked && width >= 500 ? '36%' : undefined }}>
        <AttendanceRing feature size={width < 360 ? 108 : 124} percent={rate} color={warning ? c.coral : c.lightMuted} externalLabel={fontScale > 1.35} />
        {fontScale > 1.35 && <Text style={frame.light}>{rate === undefined ? '—' : rate + '%'} Attendance</Text>}
      </View>
      <View style={[!stacked && frame.grow, !stacked && { borderLeftWidth: StyleSheet.hairlineWidth, borderColor: c.graphiteIcon, paddingLeft: spacing.md }]}>
        {stats.map(([label, value, icon], index) => <View key={label} style={[frame.row, styles.stat, index < stats.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderColor: c.graphiteIcon }]}>
          <View style={[styles.statIcon, { backgroundColor: label === 'Absent' && value ? c.warningSurface : c.graphiteIcon }]}><Ionicons name={icon} color={c.light} size={13} /></View>
          <Text variant="bodySmall" style={[frame.light, frame.grow]}>{label}</Text>
          <Text variant="bodySmall" weight="700" style={frame.light}>{value ?? '—'}{value != null && width / fontScale >= 375 ? value === 1 ? ' day' : ' days' : ''}</Text>
        </View>)}
        {warning && <View style={[frame.row, styles.warning]}><Ionicons name="alert-circle-outline" size={15} color={c.warningText} />
          <Text variant="caption" weight="600" style={[frame.grow, { color: c.warningText }]}>Below minimum attendance</Text></View>}
      </View>
    </View>
    {!!attendance?.lateDays && <Text variant="caption" style={frame.pale}>Late days count toward attendance.</Text>}
    {rate === undefined && <Text variant="bodySmall" style={frame.pale}>{unavailable ? 'Attendance summary unavailable.' : 'No attendance recorded yet.'}</Text>}
  </LinearGradient>;
}

function dateKey(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
const indicators = {
  PRESENT: ['Present', 'checkmark', c.graphite, c.light], ABSENT: ['Absent', 'close', c.absent, c.absentInk],
  OFF: ['No class', 'remove', c.neutral, c.ink], HOLIDAY: ['No class', 'remove', c.neutral, c.ink],
  LATE: ['Late', 'time-outline', c.graphiteIcon, c.light], EXCUSED: ['Excused', 'information-circle-outline', c.neutral, c.ink],
  UNKNOWN: ['Unrecorded', 'ellipse-outline', c.examination, c.slate], FUTURE: ['Upcoming', 'ellipsis-horizontal', c.examination, c.slate],
} as const satisfies Record<string, readonly [string, DashboardIcon, string, string]>;

export function AttendanceActivity({ supplied, refreshVersion }: { supplied?: MonthlyAttendanceSummary; refreshVersion: number }) {
  const [previous, setPrevious] = useState(false);
  const [menu, setMenu] = useState(false);
  const [retry, setRetry] = useState(0);
  const [response, setResponse] = useState<{ key: string; records: DayAttendanceRecord[]; failed: boolean }>();
  const { width, fontScale } = useWindowDimensions();
  const today = new Date();
  const todayKey = dateKey(today);
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (today.getDay() + 6) % 7 - (previous ? 7 : 0));
  const days = Array.from({ length: 7 }, (_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
  const months = [...new Set(days.map(dateKey).filter(key => key <= todayKey).map(key => key.slice(0, 7)))].join(',');
  const requestKey = [months, refreshVersion, retry].join('/');
  const priorRefresh = useRef({ refreshVersion, retry });
  useEffect(() => {
    let active = true;
    const force = priorRefresh.current.refreshVersion !== refreshVersion || priorRefresh.current.retry !== retry;
    priorRefresh.current = { refreshVersion, retry };
    Promise.allSettled(months.split(',').map(key => key === supplied?.monthKey ? Promise.resolve(supplied) :
      studentService.getDailyAttendance(key, force))).then(responses => {
      if (active) setResponse({ key: requestKey, failed: responses.some(result => result.status === 'rejected'),
        records: responses.flatMap(result => result.status === 'fulfilled' ? result.value.records : []) });
    });
    return () => { active = false; };
  }, [months, supplied, requestKey, refreshVersion, retry]);
  const active = response?.key === requestKey ? response : undefined;
  const records = new Map(active?.records.map(r => [r.date, r.status]));
  const tiles = days.map(date => {
    const key = dateKey(date);
    const status = records.get(key);
    return { date, key, entry: key > todayKey ? indicators.FUTURE : status && indicators[status] || indicators.UNKNOWN };
  });
  const legend = [...new Map(tiles.map(tile => [tile.entry[0], tile.entry])).values()];
  const sideLegend = width / fontScale >= 620;
  const period = previous ? 'Last week' : 'This week';
  return <View style={{ gap: spacing.xs }}>
    <View style={frame.row}><Text accessibilityRole="header" variant="h2" weight="700" style={frame.grow}>Attendance Activity</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={'Attendance period, ' + period} accessibilityState={{ expanded: menu }} onPress={() => setMenu(!menu)} style={({ pressed }) => [frame.control, frame.row, pressFeedback({ pressed })]}>
        <Text variant="bodySmall" weight="600">{period}</Text><Ionicons name={menu ? 'chevron-up' : 'chevron-down'} size={15} color={c.ink} />
      </Pressable>
    </View>
    {menu && <View style={[frame.row, { justifyContent: 'flex-end' }]}>{['This week', 'Last week'].map((label, index) =>
      <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected: period === label }} onPress={() => { setPrevious(index === 1); setMenu(false); }}
        style={[frame.control, { paddingHorizontal: spacing.md, backgroundColor: c.notice, borderRadius: shape.tile }]}><Text variant="bodySmall">{label}</Text></Pressable>)}</View>}
    <View style={sideLegend && [frame.row, { alignItems: 'center' }]}>
      <View style={[frame.row, sideLegend && frame.grow, { alignItems: 'stretch', flexWrap: 'wrap', gap: spacing.xs }]}>
        {tiles.map(({ key, date, entry: [label, icon, backgroundColor, color] }) => <View key={key} accessible accessibilityLabel={date.toDateString() + ', ' + (active ? label : 'Loading')}
          style={[styles.day, { backgroundColor }, width / fontScale < 315 && { flexBasis: '21%' }]}>
          <Text variant="caption" weight="700" style={{ color }}>{date.toLocaleDateString('en-IN', { weekday: 'short' })}</Text>
          <Text variant="caption" style={{ color }}>{width / fontScale >= 500 ? date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : date.getDate()}</Text><Ionicons name={icon} size={16} color={label === 'Absent' ? c.light : color} />
        </View>)}
      </View>
      <View style={[frame.row, { flexWrap: 'wrap', marginTop: spacing.sm }, sideLegend && styles.sideLegend]}>
        {active ? legend.map(([label, icon]) => <View key={label} style={[frame.row, { gap: spacing.xs }]}><Ionicons name={icon} size={13} color={label === 'Absent' ? c.warningSurface : c.slate} /><Text variant="caption" style={{ color: c.slate }}>{label}</Text></View>) :
          <Text variant="caption" color="secondary">Loading weekly records…</Text>}
      </View>
    </View>
    {active?.failed && <Pressable accessibilityRole="button" onPress={() => setRetry(n => n + 1)} style={[frame.control, { alignSelf: 'flex-start' }]}><Text variant="bodySmall">Weekly records unavailable · Retry</Text></Pressable>}
  </View>;
}
const styles = StyleSheet.create({
  sideLegend: { alignItems: 'flex-start', flexDirection: 'column', gap: spacing.xxs, borderLeftWidth: 1, borderColor: c.rule, paddingLeft: spacing.sm },
  stat: { minHeight: 32, gap: spacing.xs, paddingVertical: spacing.xs },
  statIcon: { width: 20, height: 20, borderRadius: 5, alignItems: 'center', justifyContent: 'center' },
  warning: { marginTop: spacing.xs, paddingVertical: spacing.xs, paddingHorizontal: spacing.sm, gap: spacing.xs, backgroundColor: c.warningSurface, borderRadius: shape.tile },
  day: { flexGrow: 1, flexBasis: 0, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.sm, gap: spacing.xxs, borderRadius: shape.tile },
});
