import { productPalette } from '../../../theme/colors';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '../../../components/common/Text';
import { MonthlyBarData } from '../../../components/charts/MonthlyAttendanceBarChart';
import { StudentDashboardData, MonthlyAttendanceSummary } from '../../../types/dashboard';
import { studentService } from '../../../services/api/studentService';
import { spacing, useTheme } from '../../../theme';
import { Action, homeTokens } from './StudentHomeElements';

function monthKey(date: Date) {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
}
function offsetMonth(key: string, offset: number) {
  const [year, month] = key.split('-').map(Number);
  return monthKey(new Date(year, month - 1 + offset, 1));
}
function monthLabel(key: string, short = false) {
  const date = new Date(key + '-01T12:00:00');
  return date.toLocaleDateString('en-IN', short ? { month: 'short' } : { month: 'long', year: 'numeric' });
}

export function StudentAttendanceHistory({ data, activeLog, refreshVersion = 0 }: { refreshVersion?: number; data?: StudentDashboardData; activeLog?: MonthlyAttendanceSummary }) {
  const { colors } = useTheme();
  const supplied = data?.dayWiseAttendance ?? activeLog;
  const suppliedMonths = data?.monthlyAttendanceHistory;
  const today = monthKey(new Date());
  const latest = suppliedMonths?.[suppliedMonths.length - 1]?.monthKey || today;
  const [end, setEnd] = useState(activeLog?.monthKey || latest);
  const [month, setMonth] = useState(supplied?.monthKey || latest);
  const [showDays, setShowDays] = useState(false);
  const [logs, setLogs] = useState<Record<string, MonthlyAttendanceSummary | null>>({});
  const [attempt, setAttempt] = useState(0);
  const previousRefresh = useRef(refreshVersion);
  const suppliedKey = supplied?.monthKey;
  const keys = [-2, -1, 0].map(offset => offsetMonth(end, offset));

  useEffect(() => {
    if (suppliedMonths) return;
    const refresh = previousRefresh.current !== refreshVersion;
    previousRefresh.current = refreshVersion;
    let active = true;
    setLogs({});
    // The contract exposes month-scoped logs. Request only the three visible months.
    for (const offset of [-2, -1, 0]) {
      const key = offsetMonth(end, offset);
      if (key === suppliedKey) continue;
      studentService.getDailyAttendance(key, refresh).then(record => {
        if (active) setLogs(previous => ({ ...previous, [key]: record }));
      }).catch(() => { if (active) setLogs(previous => ({ ...previous, [key]: null })); });
    }
    return () => { active = false; };
  }, [end, suppliedMonths, suppliedKey, refreshVersion, attempt]);

  function select(key: string) {
    setShowDays(false);
    setMonth(key);
  }
  function move(offset: number) {
    const key = offsetMonth(end, offset);
    select(key);
    setEnd(key);
  }
  function summaryFor(key: string): MonthlyBarData | undefined {
    const daily = supplied?.monthKey === key ? supplied : logs[key];
    return daily ? { ...daily, totalDays: daily.scheduledDays } : suppliedMonths?.find(item => item.monthKey === key);
  }
  const selected = summaryFor(month);
  const daily = supplied?.monthKey === month ? supplied : logs[month];
  const loading = !selected && !suppliedMonths && logs[month] === undefined;
  const firstWeekday = new Date(month + '-01T12:00:00').getDay();
  const [year, monthNumber] = month.split('-').map(Number);
  const monthLength = new Date(year, monthNumber, 0).getDate();
  const weekCount = Math.ceil((firstWeekday + monthLength) / 7);
  const daysByNumber = new Map(daily?.records.map(day => [day.dayNumber, day]));
  return <View style={{ gap: spacing.sm }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Action label="Earlier" onPress={() => move(-3)} />
      <Text align="center" color="secondary" variant="bodySmall" style={{ flex: 1 }}>Share of working days</Text>
      {end < latest ? <Action label="Later" onPress={() => move(3)} /> : <View style={{ width: homeTokens.touch }} />}
    </View>
    <View style={{ gap: spacing.xs }}>
      {keys.map(key => {
        const item = summaryFor(key);
        const percentage = item?.totalDays ? item.percentage : undefined;
        return <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected: key === month }}
          accessibilityLabel={monthLabel(key) + ', ' + (percentage === undefined ? 'no percentage available' : percentage + '%')}
          onPress={() => select(key)} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: homeTokens.touch,
            paddingHorizontal: spacing.sm, borderRadius: spacing.sm, backgroundColor: key === month ? colors.surfaceVariant : colors.surface }}>
          <Text variant="bodySmall" weight="600" style={{ minWidth: spacing.huge }}>{monthLabel(key, true)}</Text>
          <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.border, borderRadius: spacing.xs, height: spacing.sm, overflow: 'hidden' }}>
            {!!item?.totalDays && ([['presentDays', productPalette.emerald], ['absentDays', productPalette.rose]] as const).map(([field,color]) =>
              <View key={field} style={{ width: `${Math.max(0, Math.min(100, 100 * item[field] / item.totalDays))}%`, backgroundColor: color }} />)}
          </View>
          <Text variant="bodySmall" align="right" style={{ minWidth: spacing.massive }}>{percentage === undefined ? '—' : percentage + '%'}</Text>
        </Pressable>;
      })}
    </View>
    <View style={{ flexDirection: 'row', gap: spacing.lg }}>
      {([['Present', productPalette.emerald], ['Absent', productPalette.rose]] as const).map(([label, color]) => <View key={label} style={{ flexDirection: 'row', gap: spacing.xs, alignItems: 'center' }}><View style={{ width: 9, height: 9, borderRadius: 3, backgroundColor: color }} /><Text variant="caption">{label}</Text></View>)}
    </View>
    <Text weight="700">{monthLabel(month)}</Text>
    {selected?.totalDays ? <Text>{selected.presentDays} present · {selected.absentDays} absent · {selected.totalDays} scheduled</Text> :
      <Text color="secondary">{loading ? 'Loading attendance…' : logs[month] === null ? 'Attendance history is unavailable.' : 'No attendance recorded for this month.'}</Text>}
    {logs[month] === null && <Action label="Retry history" onPress={() => setAttempt(n => n + 1)} />}
    {!!daily?.records.length && <View accessibilityLabel="Daily attendance calendar">
      <View style={{ flexDirection: 'row' }}>{['Su','Mo','Tu','We','Th','Fr','Sa'].map(label => <Text variant="caption" align="center" style={{ flex: 1 }} key={label}>{label}</Text>)}</View>
      {Array.from({ length: weekCount }, (_, week) =>
        <View key={week} style={{ flexDirection: 'row' }}>{Array.from({length: 7}, (_, weekday) => {
          const day = week * 7 + weekday + 1 - firstWeekday;
          const record = daysByNumber.get(day);
          const visible = day > 0 && day <= monthLength;
          const bg = record?.status === 'PRESENT' ? colors.iconEmeraldBg : record?.status === 'ABSENT' ? colors.dangerContainer : record ? colors.iconAmberBg : undefined;
          return <View key={weekday} accessible={visible} accessibilityLabel={visible ? day + ' ' + monthLabel(month) + ', ' + (record?.status || 'unrecorded') : undefined}
            style={{ flex: 1, margin: 1, minHeight: spacing.xxl, borderRadius: spacing.xs, backgroundColor: bg, justifyContent: 'center' }}><Text variant="caption" align="center" color={record ? 'primary' : 'secondary'}>{visible ? day : ''}</Text></View>;
        })}</View>)}
    </View>}
    {!!daily?.records.length && <Action label={showDays ? 'Hide daily records' : 'Show daily records'} onPress={() => setShowDays(!showDays)} />}
    {showDays && daily?.records.map(item => <View key={item.date} style={{ paddingVertical: spacing.xs }}>
      <Text>{item.dayNumber} {monthLabel(month, true)} · {item.status.charAt(0) + item.status.slice(1).toLowerCase()}</Text>
      {!!item.remarks && <Text color="secondary">{item.remarks}</Text>}
    </View>)}
  </View>;
}
