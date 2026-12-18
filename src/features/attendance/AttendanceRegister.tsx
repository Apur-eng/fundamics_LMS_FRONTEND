import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../components/common/Text';
import { dashboardColors as c } from '../../theme/studentDashboard';
import { DayAttendanceRecord } from '../../types/dashboard';
import { dayStatus, label, Logs, monthOffset, shiftDay } from './attendanceAnalytics';
import { Choice, Title } from './AttendanceInsights';
import { frame } from '../dashboard/components/DashboardFrame';

const styles: Record<string, readonly [keyof typeof Ionicons.glyphMap, string, string]> = {
  Present: ['checkmark', c.graphite, c.light],
  Absent: ['close', c.absent, c.absentInk],
  Late: ['time-outline', c.slate, c.light],
  Excused: ['information-circle-outline', c.neutral, c.ink],
  'No class': ['remove', c.neutral, c.ink],
  Mixed: ['layers-outline', c.mineral, c.ink],
  Unrecorded: ['ellipse-outline', c.canvas, c.slate],
  Upcoming: ['ellipsis-horizontal', c.examination, c.slate],
  Unavailable: ['help-outline', c.notice, c.slate],
  Loading: ['ellipsis-horizontal', c.notice, c.slate],
  Unknown: ['help-outline', c.neutral, c.ink],
};
function status(logs: Logs, key: string, today: string) {
  const log = logs[key.slice(0, 7)];
  if (!log && key > today) return 'Upcoming';
  return log
    ? dayStatus(
        log.records.filter((r) => r.date === key),
        key,
        today,
      )
    : log === null
      ? 'Unavailable'
      : 'Loading';
}
function DayTile({
  date,
  today,
  logs,
  selected,
  onPress,
  compact,
}: {
  date: string;
  today: string;
  logs: Logs;
  selected: boolean;
  onPress: () => void;
  compact?: boolean;
}) {
  const name = status(logs, date, today),
    [icon, bg, ink] = styles[name];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={date + ', ' + name + (date === today ? ', today' : '')}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: compact ? 44 : 68,
        width: compact ? '100%' : 50,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        opacity: pressed ? 0.7 : 1,
        backgroundColor: bg,
        borderWidth: selected || date === today ? 2 : 1,
        borderColor: selected ? c.graph : date === today ? c.rule : name === 'Unrecorded' ? c.neutral : bg,
      })}
    >
      {!compact && (
        <Text variant="caption" weight="700" style={{ color: ink }}>
          {label(date, { weekday: 'short' })}
        </Text>
      )}
      <Text variant="caption" weight={date === today ? '700' : '500'} style={{ color: ink }}>
        {compact ? Number(date.slice(-2)) : label(date, { day: 'numeric', month: 'short' })}
      </Text>
      <Ionicons name={icon} size={14} color={ink} />
    </Pressable>
  );
}
function DayDetails({ date, today, logs }: { date: string; today: string; logs: Logs }) {
  const records = logs[date.slice(0, 7)]?.records.filter((r) => r.date === date) ?? [];
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ padding: 10, gap: 4, backgroundColor: c.plot, borderRadius: 10 }}
    >
      <Text weight="700">
        {label(date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })} ·{' '}
        {status(logs, date, today)}
      </Text>
      {records
        .filter((r) => records.length > 1 || r.remarks || (r.sessionCount ?? 1) > 1)
        .map((r, i) => (
          <Text key={i} variant="bodySmall">
            {dayStatus([r], date, today)}
            {r.sessionCount && r.sessionCount > 1 ? ' · ' + r.sessionCount + ' sessions' : ''}
            {r.remarks ? ' · ' + r.remarks : ''}
          </Text>
        ))}
    </View>
  );
}
export function RecentDays({ logs, today }: { logs: Logs; today: string }) {
  const [length, setLength] = useState(10),
    [menu, setMenu] = useState(false),
    [selected, select] = useState('');
  const strip = useRef<ScrollView>(null);
  const days = Array.from({ length }, (_, i) => shiftDay(today, i - length + 1));
  const legend = [...new Set(days.map((d) => status(logs, d, today)))];
  return (
    <View style={{ gap: 8 }}>
      <View style={frame.row}>
        <View style={frame.grow}>
          <Title>Recent Attendance</Title>
        </View>
        <Choice name={'Last ' + length + ' days ▾'} onPress={() => setMenu(!menu)} />
      </View>
      {menu && (
        <View style={frame.row}>
          {[7, 10, 14].map((n) => (
            <Choice
              key={n}
              name={n + ' days'}
              selected={length === n}
              onPress={() => {
                setLength(n);
                setMenu(false);
                select('');
              }}
            />
          ))}
        </View>
      )}
      <ScrollView
        ref={strip}
        horizontal
        showsHorizontalScrollIndicator={false}
        onContentSizeChange={() => strip.current?.scrollToEnd({ animated: false })}
        contentContainerStyle={{ gap: 5 }}
      >
        {days.map((d) => (
          <DayTile
            key={d}
            date={d}
            logs={logs}
            today={today}
            selected={d === selected}
            onPress={() => select(d === selected ? '' : d)}
          />
        ))}
      </ScrollView>
      <View style={[frame.row, { flexWrap: 'wrap' }]}>
        {legend.map((s) => (
          <View key={s} style={frame.row}>
            <Ionicons name={styles[s][0]} size={13} color={c.slate} />
            <Text variant="caption">{s}</Text>
          </View>
        ))}
      </View>
      {!!selected && <DayDetails date={selected} logs={logs} today={today} />}
    </View>
  );
}
export function Register({
  month,
  changeMonth,
  logs,
  today,
}: {
  month: string;
  changeMonth: (m: string) => void;
  logs: Logs;
  today: string;
}) {
  const [selected, select] = useState(''),
    [filter, setFilter] = useState('All'),
    [limit, setLimit] = useState(15),
    [filters, showFilters] = useState(false);
  useEffect(() => {
    select('');
    setLimit(15);
  }, [month]);
  const first = month + '-01',
    offset = (new Date(first + 'T12:00:00Z').getUTCDay() + 6) % 7;
  const last = shiftDay(monthOffset(month, 1) + '-01', -1);
  const cells = Math.ceil((offset + Number(last.slice(-2))) / 7) * 7;
  const log = logs[month];
  const records = (log?.records ?? [])
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((r) => filter === 'All' || dayStatus([r], r.date, today) === filter);
  const options = [
    ...new Set([
      'All',
      'Present',
      'Absent',
      'Late',
      ...(log?.records ?? []).map((r) => dayStatus([r], r.date, today)),
    ]),
  ];
  const empty =
    log === null
      ? 'Attendance records unavailable.'
      : !log
        ? 'Loading records…'
        : 'No attendance recorded for this period.';
  return (
    <View style={{ gap: 20 }}>
      <View style={{ gap: 8 }}>
        <Title>Attendance Calendar</Title>
        <View style={frame.row}>
          <Choice name="‹ Earlier" onPress={() => changeMonth(monthOffset(month, -1))} />
          <Text align="center" weight="700" style={frame.grow}>
            {label(month, { month: 'long', year: 'numeric' })}
          </Text>
          {month < today.slice(0, 7) ? (
            <Choice name="Later ›" onPress={() => changeMonth(monthOffset(month, 1))} />
          ) : (
            <View style={{ width: 52 }} />
          )}
        </View>
        <View style={{ flexDirection: 'row' }}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((s) => (
            <Text key={s} variant="caption" align="center" style={frame.grow}>
              {s}
            </Text>
          ))}
        </View>
        {Array.from({ length: cells / 7 }, (_, w) => (
          <View key={w} style={{ flexDirection: 'row', gap: 3 }}>
            {Array.from({ length: 7 }, (_, i) => {
              const d = shiftDay(first, w * 7 + i - offset);
              return (
                <View style={frame.grow} key={d}>
                  {d.startsWith(month) && (
                    <DayTile
                      compact
                      date={d}
                      logs={logs}
                      today={today}
                      selected={selected === d}
                      onPress={() => select(d === selected ? '' : d)}
                    />
                  )}
                </View>
              );
            })}
          </View>
        ))}
        {!log?.records.length && (
          <Text variant="bodySmall" color="secondary">
            {empty}
          </Text>
        )}
        {!!selected && selected.startsWith(month) && <DayDetails date={selected} logs={logs} today={today} />}
      </View>
      <View style={{ gap: 6 }}>
        <View style={frame.row}>
          <View style={frame.grow}>
            <Title>Attendance History</Title>
          </View>
          <Choice name={filter + ' ▾'} onPress={() => showFilters(!filters)} />
        </View>
        {filters && (
          <View style={[frame.row, { flexWrap: 'wrap' }]}>
            {options.map((s) => (
              <Choice
                key={s}
                name={s}
                selected={filter === s}
                onPress={() => {
                  setFilter(s);
                  setLimit(15);
                  showFilters(false);
                }}
              />
            ))}
          </View>
        )}
        {records.slice(0, limit).map((r: DayAttendanceRecord, i) => {
          const s = dayStatus([r], r.date, today);
          return (
            <View
              key={r.date + i}
              style={[frame.row, { backgroundColor: c.examination, borderRadius: 9, padding: 10 }]}
            >
              <Ionicons name={styles[s][0]} size={17} color={c.slate} />
              <View style={frame.grow}>
                <Text weight="600">
                  {label(r.date, { weekday: 'short', day: 'numeric', month: 'short' })}
                </Text>
                {!!r.remarks && <Text variant="bodySmall">{r.remarks}</Text>}
              </View>
              <Text variant="bodySmall">
                {s}
                {(r.sessionCount ?? 1) > 1 ? ' × ' + r.sessionCount : ''}
              </Text>
            </View>
          );
        })}
        {!records.length && (
          <Text variant="bodySmall" color="secondary">
            {log?.records.length ? 'No matching records.' : empty}
          </Text>
        )}
        {records.length > limit && <Choice name="Show more records" onPress={() => setLimit(limit + 15)} />}
      </View>
    </View>
  );
}
