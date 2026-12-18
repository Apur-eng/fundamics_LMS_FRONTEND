import React, { useEffect, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationProp, useIsFocused, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StudentStackParamList } from '../../../app/navigation/types';
import { useAuth } from '../../../app/providers/AuthContext';
import { Text } from '../../../components/common/Text';
import { studentService } from '../../../services/api/studentService';
import { spacing, StudentHomeTheme } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { BackendStudentAttendanceSummary } from '../../../types/backend';
import { frame, StudentHeroFrame } from '../../dashboard/components/DashboardFrame';
import { campusToday, Logs, monthOffset, period, shiftDay } from '../attendanceAnalytics';
import { Choice, Overall, PeriodCard, Trend } from '../AttendanceInsights';
import { RecentDays, Register } from '../AttendanceRegister';

export function StudentAttendanceScreen({ onBack }: { onBack?: () => void }) {
  const { user } = useAuth();
  return (
    <AttendancePage key={user?.id} name={user?.name ?? 'Student'} avatar={user?.avatarUrl} onBack={onBack} />
  );
}

function AttendancePage({ name, avatar, onBack }: { name: string; avatar?: string; onBack?: () => void }) {
  const navigation = useNavigation<NavigationProp<StudentStackParamList>>();
  const focused = useIsFocused();
  const safe = useSafeAreaInsets();
  const today = campusToday();
  const currentMonth = today.slice(0, 7);
  const months = useMemo(
    () => Array.from({ length: 6 }, (_, i) => monthOffset(currentMonth, i - 5)),
    [currentMonth],
  );
  const [month, setMonth] = useState(currentMonth);
  const [selected, setSelected] = useState('');
  const [summary, setSummary] = useState<BackendStudentAttendanceSummary | null>();
  const [logs, setLogs] = useState<Logs>({});
  const [revision, setRevision] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const olderMonth = months.includes(month) ? undefined : month;

  useEffect(() => {
    let active = true;
    const refresh = revision > 0;
    const reads = months.map(async (key) => {
      const data = await studentService.getDailyAttendance(key, refresh).catch(() => null);
      if (active) setLogs((previous) => ({ ...previous, [key]: data }));
    });
    reads.push(
      studentService.getAttendanceSummary(refresh).then(
        (value) => {
          if (active) setSummary(value);
        },
        () => {
          if (active) setSummary(null);
        },
      ),
    );
    Promise.all(reads).then(() => {
      if (active) setRefreshing(false);
    });
    return () => {
      active = false;
    };
  }, [months, revision]);

  useEffect(() => {
    if (!olderMonth) return;
    let active = true;
    studentService
      .getDailyAttendance(olderMonth, revision > 0)
      .catch(() => null)
      .then((value) => {
        if (active) setLogs((previous) => ({ ...previous, [olderMonth]: value }));
      });
    return () => {
      active = false;
    };
  }, [olderMonth, revision]);

  function refresh() {
    setRefreshing(true);
    setRevision((value) => value + 1);
  }
  function changeMonth(key: string) {
    setMonth(key);
    setSelected(months.includes(key) ? key : '');
  }
  const start = shiftDay(today, -((new Date(today + 'T12:00:00Z').getUTCDay() + 6) % 7));
  const previousMonth = monthOffset(currentMonth, -1);
  const previousEnd = previousMonth + today.slice(7);
  const comparable = previousEnd <= shiftDay(currentMonth + '-01', -1);
  const failed = summary === null || [...months, month].some((key) => logs[key] === null);
  return (
    <StudentHomeTheme>
      <View style={{ flex: 1, backgroundColor: c.canvas }}>
        {focused && <StatusBar style="light" />}
        <ScrollView
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <StudentHeroFrame
            compact
            name={name}
            avatar={avatar}
            onProfile={() => navigation.navigate('StudentProfile')}
            onNotices={() => navigation.navigate('StudentTabs', { screen: 'StudentNotificationsTab' })}
          >
            <View style={frame.row}>
              {onBack && <Choice name="Back" onPress={onBack} />}
              <View style={frame.grow}>
                <Text variant="h1" weight="700" accessibilityRole="header" style={frame.light}>
                  Attendance
                </Text>
                <Text variant="bodySmall" style={frame.pale}>
                  Track your attendance and consistency.
                </Text>
              </View>
            </View>
          </StudentHeroFrame>
          <View
            style={{
              marginTop: -shape.sheet,
              backgroundColor: c.canvas,
              borderTopLeftRadius: shape.sheet,
              borderTopRightRadius: shape.sheet,
              flex: 1,
            }}
          >
            <View
              style={[
                frame.reader,
                {
                  paddingTop: spacing.md,
                  paddingLeft: spacing.lg + safe.left,
                  paddingRight: spacing.lg + safe.right,
                  paddingBottom: 104 + safe.bottom,
                  gap: spacing.md,
                },
              ]}
            >
              <Overall summary={summary} />
              {failed && (
                <View style={frame.row}>
                  <Text style={frame.grow}>Some attendance records are unavailable.</Text>
                  <Choice name="Retry" onPress={refresh} />
                </View>
              )}
              <View style={{ flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' }}>
                <PeriodCard
                  name="This Week"
                  current={period(logs, start, today)}
                  previous={period(logs, shiftDay(start, -7), shiftDay(today, -7))}
                />
                <PeriodCard
                  name="This Month"
                  current={period(logs, currentMonth + '-01', today)}
                  previous={
                    comparable ? period(logs, previousMonth + '-01', previousEnd) : { state: 'Unavailable' }
                  }
                />
              </View>
              <RecentDays logs={logs} today={today} />
              <Trend months={months} logs={logs} today={today} selected={selected} select={changeMonth} />
              <Register month={month} changeMonth={changeMonth} logs={logs} today={today} />
            </View>
          </View>
        </ScrollView>
      </View>
    </StudentHomeTheme>
  );
}
