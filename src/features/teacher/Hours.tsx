import React, { useState, useRef } from 'react';
import { View, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { Text } from '../../components/common/Text';
import { Reveal } from '../../components/common/Motion';
import { dashboardColors as c } from '../../theme/studentDashboard';
import { frame, pressFeedback } from '../dashboard/components/DashboardFrame';
import { Choice, Title } from '../attendance/AttendanceInsights';
import { label, shiftDay, monthOffset } from '../attendance/attendanceAnalytics';
import { Day, dateText, minutes, duration, time, totals, weekStart, status, titles } from './biometrics';

export const panel = { padding: 16, gap: 10, borderRadius: 20, backgroundColor: c.plot };
export const wrap = { ...frame.row, flexWrap: 'wrap' as const };
function Times({ day }: { day?: Day }) {
  return (
    <View style={wrap}>
      {[
        ['Check-in', time(day?.check_in_at)],
        ['Check-out', time(day?.check_out_at)],
      ].map(([key, value]) => (
        <View key={key} style={{ flexGrow: 1, flexBasis: 100 }}>
          <Text variant="caption" style={frame.pale}>
            {key}
          </Text>
          <Text variant="h3" weight="700" style={frame.light}>
            {value}
          </Text>
        </View>
      ))}
    </View>
  );
}
export function Today({ day }: { day?: Day }) {
  return (
    <View style={[panel, { flexGrow: 1, backgroundColor: c.graphite, justifyContent: 'space-between' }]}>
      <View style={wrap}>
        <Text weight="700" variant="h3" style={frame.light}>
          Today's Attendance
        </Text>
        <Text
          variant="bodySmall"
          style={[frame.pale, { backgroundColor: c.graphiteIcon, borderRadius: 8, padding: 6 }]}
        >
          {status(day)}
        </Text>
      </View>
      <View>
        <Text variant="metricHero" weight="700" style={frame.light}>
          {duration(minutes(day))}
        </Text>
        <Text variant="bodySmall" style={frame.pale}>
          Recorded working hours
        </Text>
      </View>
      <View style={{ height: 1, backgroundColor: c.graphiteIcon }} />
      <Times day={day} />
    </View>
  );
}
export function Monthly({ rows, month, detail }: { rows: Day[]; month: string; detail: boolean }) {
  const m = totals(rows);
  return (
    <View style={[panel, { backgroundColor: c.mineral, flexGrow: 1 }]}>
      <Text variant="h3" weight="700">
        {detail ? 'Monthly overview' : label(month, { month: 'long', year: 'numeric' })}
      </Text>
      <View>
        <Text variant="metricHero" weight="700">
          {duration(m.total)}
        </Text>
        <Text variant="bodySmall">Recorded working hours</Text>
      </View>
      <View style={[wrap, { borderTopWidth: 1, borderColor: c.rule, paddingTop: 8 }]}>
        {[
          ['Present', m.present],
          ['Absent', m.absent],
          ['Half days', m.half],
          ['Incomplete', m.incomplete],
          ['For review', m.review],
        ].map(([key, val], i) =>
          i < 3 || val ? (
            <View key={key} style={{ flexGrow: 1, flexBasis: 66 }}>
              <Text variant="caption">{key}</Text>
              <Text variant="h2" weight="700">
                {rows.length ? val : '—'}
              </Text>
            </View>
          ) : null,
        )}
      </View>
      {!rows.length && <Text variant="bodySmall">No records for this month.</Text>}
      {!!m.incomplete && <Text variant="caption">Totals exclude incomplete or conflicting records.</Text>}
    </View>
  );
}
export function Summaries({ rows, today }: { rows: Day[]; today: string }) {
  const start = weekStart(today);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {[start, today.slice(0, 7) + '-01'].map((from, i) => {
        const days = rows.filter((r) => r.date >= from && r.date <= today);
        const m = totals(days);
        return (
          <View
            key={i}
            style={[
              panel,
              { flexBasis: 134, flexGrow: 1, padding: 12, gap: 5, backgroundColor: i ? c.notice : c.plot },
            ]}
          >
            <Text weight="700">{i ? 'This Month' : 'This Week'}</Text>
            <Text variant="h2" weight="700">
              {days.length ? duration(m.total) : 'No records'}
            </Text>
            <Text variant="bodySmall" style={frame.muted}>
              {days.length
                ? m.present + ' present · ' + duration(m.average) + ' daily avg.'
                : i
                  ? 'Month to date'
                  : 'Monday to date'}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
function Detail({ date, day, today }: { date: string; day?: Day; today: string }) {
  return (
    <Reveal>
      <View style={[panel, { backgroundColor: c.graphite, borderRadius: 12 }]}>
        <Text weight="700" style={frame.light}>
          {dateText(date)} · {date > today && !day ? 'Upcoming' : status(day)}
        </Text>
        {day && (
          <>
            <Times day={day} />
            <Text style={frame.light}>Recorded hours · {duration(minutes(day))}</Text>
          </>
        )}
      </View>
    </Reveal>
  );
}
export function HoursChart({ rows, end }: { rows: Day[]; end: string }) {
  const chart = useRef<ScrollView>(null);
  const [length, setLength] = useState(7);
  const [selected, select] = useState('');
  const dates = Array.from({ length }, (_, i) => shiftDay(end, i - length + 1));
  const values = dates.map((d) => minutes(rows.find((r) => r.date === d)));
  const top = Math.max(4, Math.ceil(Math.max(...values.map((n) => n ?? 0)) / 240) * 4);
  const [width, setWidth] = useState(0);
  return (
    <View style={panel}>
      <View style={[wrap, { justifyContent: 'space-between' }]}>
        <Title>Working hours</Title>
        <View style={frame.row}>
          {[7, 14].map((n) => (
            <Choice
              key={n}
              selected={length === n}
              name={n + ' days'}
              onPress={() => {
                setLength(n);
                select('');
              }}
            />
          ))}
        </View>
      </View>
      <Text variant="bodySmall" style={frame.muted}>
        {dateText(dates[0])} – {dateText(end)}
      </Text>
      {dates.some((d) => rows.some((r) => r.date === d)) ? (
        <View style={{ flexDirection: 'row' }}>
          <View style={{ height: 154, justifyContent: 'space-between', width: 36 }}>
            {[4, 3, 2, 1, 0].map((i) => (
              <Text key={i} variant="caption">
                {(top * i) / 4}h
              </Text>
            ))}
          </View>
          <ScrollView
            horizontal
            ref={chart}
            onContentSizeChange={() => chart.current?.scrollToEnd({ animated: false })}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
            showsHorizontalScrollIndicator={false}
          >
            <View style={{ width: Math.max(width, length * 52), flexDirection: 'row', paddingTop: 7 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View
                  key={i}
                  style={{
                    position: 'absolute',
                    top: 7 + 35 * i,
                    left: 0,
                    right: 0,
                    height: 1,
                    backgroundColor: c.chartGrid,
                  }}
                />
              ))}
              {dates.map((d, i) => (
                <Pressable
                  key={d}
                  accessibilityRole="button"
                  accessibilityLabel={
                    dateText(d) +
                    ', ' +
                    (values[i] === undefined ? 'Duration unavailable' : duration(values[i]))
                  }
                  accessibilityState={{ selected: selected === d }}
                  onPress={() => select(selected === d ? '' : d)}
                  style={{ flex: 1, alignItems: 'center' }}
                >
                  <View
                    style={{ height: 140, width: '58%', justifyContent: 'flex-end', alignItems: 'center' }}
                  >
                    {values[i] === undefined ? (
                      <Text>—</Text>
                    ) : values[i] === 0 ? (
                      <Text variant="caption">0h</Text>
                    ) : (
                      <View
                        style={{
                          height: (140 * values[i]!) / (top * 60),
                          width: '100%',
                          borderTopLeftRadius: 5,
                          borderTopRightRadius: 5,
                          backgroundColor: d === selected ? c.graphite : c.graph,
                        }}
                      />
                    )}
                  </View>
                  <Text variant="caption" weight="600">
                    {label(d, { day: 'numeric', month: 'short' })}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      ) : (
        <Text variant="bodySmall">No completed biometric intervals in this period.</Text>
      )}
      {!!selected && <Detail date={selected} day={rows.find((r) => r.date === selected)} today={end} />}
    </View>
  );
}
export function Register({ rows, today }: { rows: Day[]; today: string }) {
  const wide = useWindowDimensions().width >= 940;
  const [selected, select] = useState('');
  const columns = ['Date', 'Check-in', 'Check-out', 'Hours', 'Status'];
  return (
    <View style={{ gap: 6 }}>
      {wide && !!rows.length && (
        <View style={[frame.row, { paddingHorizontal: 12 }]}>
          {columns.map((col) => (
            <Text key={col} variant="caption" weight="700" style={frame.grow}>
              {col}
            </Text>
          ))}
        </View>
      )}
      {rows.map((row) =>
        wide ? (
          <View
            key={row.date}
            style={[frame.row, { padding: 12, backgroundColor: c.examination, borderRadius: 10 }]}
          >
            {[
              dateText(row.date),
              time(row.check_in_at),
              time(row.check_out_at),
              duration(minutes(row)),
              status(row),
            ].map((v, i) => (
              <Text key={i} variant="bodySmall" weight={i === 3 ? '700' : '500'} style={frame.grow}>
                {v}
              </Text>
            ))}
          </View>
        ) : (
          <View key={row.date}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: selected === row.date }}
              onPress={() => select(selected === row.date ? '' : row.date)}
              style={({ pressed }) => [
                frame.row,
                { padding: 12, borderRadius: 12, backgroundColor: c.examination },
                pressFeedback({ pressed }),
              ]}
            >
              <View style={frame.grow}>
                <Text weight="600">{dateText(row.date)}</Text>
                <Text variant="caption">{status(row)}</Text>
              </View>
              <Text weight="700">
                {duration(minutes(row))} {selected === row.date ? '−' : '+'}
              </Text>
            </Pressable>
            {selected === row.date && <Detail day={row} date={row.date} today={today} />}
          </View>
        ),
      )}
      {!rows.length && (
        <Text variant="bodySmall" style={frame.muted}>
          No matching attendance records.
        </Text>
      )}
    </View>
  );
}
export function Calendar({ month, rows, today }: { month: string; rows: Day[]; today: string }) {
  const [chosen, choose] = useState('');
  const [range, setRange] = useState<string[]>([]);
  const [filter, setFilter] = useState('');
  const first = month + '-01',
    last = shiftDay(monthOffset(month, 1) + '-01', -1);
  const start = weekStart(first);
  const weeks = Math.ceil((Date.parse(last) - Date.parse(start) + 86400000) / 604800000);
  const marks: Record<string, string> = {
    PRESENT: 'P',
    ABSENT: 'A',
    HOLIDAY: '–',
    HALF_DAY: '½',
    REVIEW_REQUIRED: '?',
    INCOMPLETE: '!',
    CONFLICT: '!',
  };
  return (
    <View style={{ gap: 10 }}>
      <Title>Attendance calendar</Title>
      <Text variant="bodySmall">
        {label(month, { month: 'long', year: 'numeric' })} · Select a date to inspect its record.
      </Text>
      <View style={{ flexDirection: 'row' }}>
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
          <Text key={d} align="center" style={frame.grow} variant="caption">
            {d}
          </Text>
        ))}
      </View>
      {Array.from({ length: weeks }, (_, w) => (
        <View key={w} style={{ flexDirection: 'row', gap: 3 }}>
          {Array.from({ length: 7 }, (_, i) => {
            const d = shiftDay(start, w * 7 + i),
              r = rows.find((row) => row.date === d);
            const future = d > today && !r;
            return d.startsWith(month) ? (
              <Pressable
                key={d}
                accessibilityRole="button"
                accessibilityLabel={dateText(d) + ', ' + (future ? 'Upcoming' : status(r))}
                accessibilityState={{ selected: d === chosen }}
                onPress={() => choose(d)}
                style={[
                  frame.grow,
                  frame.control,
                  {
                    minWidth: 0,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: d === chosen ? c.graphite : c.neutral,
                    backgroundColor: r ? c.mineral : future ? c.notice : c.canvas,
                  },
                ]}
              >
                <Text variant="bodySmall" weight={d === today ? '700' : '500'}>
                  {Number(d.slice(-2))}
                </Text>
                <Text variant="caption">{future ? '…' : r ? marks[r.status] || '?' : '○'}</Text>
              </Pressable>
            ) : (
              <View key={d} style={frame.grow} />
            );
          })}
        </View>
      ))}
      <Text variant="caption" style={frame.muted}>
        ○ No record · … Upcoming{' '}
        {Array.from(new Set(rows.map((r) => r.status)))
          .map((s) => ' · ' + marks[s] + ' ' + titles[s])
          .join('')}
      </Text>
      {!!chosen && <Detail date={chosen} day={rows.find((r) => r.date === chosen)} today={today} />}
      <Title>Attendance register</Title>
      {!chosen && !!rows.length && (
        <Text variant="bodySmall" style={frame.muted}>
          Choose a start and end date in the calendar to filter this month.
        </Text>
      )}
      <View style={wrap}>
        {!!chosen && chosen <= today && (
          <Choice
            name={range.length === 1 ? 'End on ' + chosen : 'Start on ' + chosen}
            onPress={() => setRange(range.length === 1 ? [range[0], chosen].sort() : [chosen])}
          />
        )}
        {!!range.length && <Choice name="Clear dates" onPress={() => setRange([])} />}
      </View>
      {!!range.length && (
        <Text variant="bodySmall">
          {range[0]} – {range[1] || last}
        </Text>
      )}
      <View style={wrap}>
        {['', ...new Set(rows.map((r) => r.status))].map((s) => (
          <Choice
            key={s}
            name={titles[s] || 'All statuses'}
            selected={s === filter}
            onPress={() => setFilter(s)}
          />
        ))}
      </View>
      <Register
        today={today}
        rows={rows.filter(
          (r) =>
            (!filter || filter === r.status) && r.date >= (range[0] || first) && r.date <= (range[1] || last),
        )}
      />
    </View>
  );
}
