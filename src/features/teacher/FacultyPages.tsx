import React, { useState } from 'react';
import { View, ScrollView, RefreshControl, useWindowDimensions, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationProp, RouteProp, useNavigation, useRoute, useIsFocused } from '@react-navigation/native';
import { TeacherTabParamList } from '../../app/navigation/types';
import { useAuth } from '../../app/providers/AuthContext';
import { Text } from '../../components/common/Text';
import { Skeleton } from '../../components/feedback/Skeleton';
import { ModalSheet } from '../../components/common/ModalSheet';
import { dashboardColors as c } from '../../theme/studentDashboard';
import {
  frame,
  StudentHeroFrame,
  pressFeedback,
  IconTile,
  DashboardIcon,
} from '../dashboard/components/DashboardFrame';
import { Choice, Title } from '../attendance/AttendanceInsights';
import { monthOffset, shiftDay, label } from '../attendance/attendanceAnalytics';
import { duration, totals } from './biometrics';
import { useFaculty } from './FacultyData';
import { Today, Monthly, Summaries, HoursChart, Register, Calendar, panel, wrap } from './Hours';
import { BackendNoticeResponse } from '../../types/backend';

function Workspace({ title, children }: { title?: string; children: React.ReactNode }) {
  const { user } = useAuth();
  const { today, busy, refresh } = useFaculty();
  const safe = useSafeAreaInsets();
  const nav = useNavigation<NavigationProp<TeacherTabParamList>>();
  const focused = useIsFocused();
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hourCycle: 'h23' }).format(
      new Date(),
    ),
  );
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return (
    <View style={{ flex: 1, backgroundColor: c.canvas }}>
      {focused && <StatusBar style="light" />}
      <ScrollView
        refreshControl={<RefreshControl refreshing={busy} onRefresh={refresh} />}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <StudentHeroFrame
          maxWidth={1100}
          compact
          name={user?.name || 'Teacher'}
          avatar={user?.avatarUrl}
          onProfile={() => nav.navigate('TeacherProfileTab')}
          onNotices={() => nav.navigate('TeacherNotificationsTab')}
        >
          <View style={{ gap: 4, paddingVertical: title ? 4 : 10 }}>
            {!title && <Text style={frame.pale}>{greeting},</Text>}
            <Text accessibilityRole="header" variant={title ? 'h1' : 'hero'} weight="700" style={frame.light}>
              {title || user?.name}
            </Text>
            <Text variant="bodySmall" style={frame.pale}>
              {label(today, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </Text>
          </View>
        </StudentHeroFrame>
        <View
          style={{
            flex: 1,
            marginTop: -30,
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            backgroundColor: c.canvas,
          }}
        >
          <View
            style={{
              alignSelf: 'center',
              width: '100%',
              maxWidth: 1100,
              paddingTop: 16,
              paddingLeft: 16 + safe.left,
              paddingRight: 16 + safe.right,
              paddingBottom: 40 + safe.bottom,
              gap: 16,
            }}
          >
            {children}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
function Retry({ name }: { name: string }) {
  const { refresh } = useFaculty();
  return (
    <View style={[panel, wrap]}>
      <Text accessibilityRole="alert" style={frame.grow}>
        Unable to load {name}.
      </Text>
      <Choice name="Retry" onPress={refresh} />
    </View>
  );
}
function Circulars({ preview = false }: { preview?: boolean }) {
  const { notices } = useFaculty();
  const [selected, select] = useState<BackendNoticeResponse>();
  if (notices === undefined) return <Skeleton height={84} />;
  if (!notices) return <Retry name="faculty circulars" />;
  if (!notices.length) return <Text style={frame.muted}>No faculty circulars published.</Text>;
  return (
    <View style={{ gap: 8 }}>
      {notices.slice(0, preview ? 2 : undefined).map((n) => (
        <Pressable
          key={n.id}
          accessibilityRole="button"
          onPress={() => select(n)}
          style={({ pressed }) => [
            frame.row,
            { backgroundColor: c.examination, padding: 12, borderRadius: 12 },
            pressFeedback({ pressed }),
          ]}
        >
          <IconTile icon="megaphone-outline" />
          <View style={frame.grow}>
            <Text weight="700">{n.title}</Text>
            <Text variant="bodySmall" numberOfLines={2}>
              {n.content}
            </Text>
            <Text variant="caption" style={{ color: n.priority === 'URGENT' ? c.warningSurface : c.slate }}>
              {n.priority === 'URGENT' ? 'Urgent · ' : n.priority === 'HIGH' ? 'High priority · ' : ''}
              {new Date(n.published_at).toLocaleDateString('en-IN', {
                timeZone: 'Asia/Kolkata',
                dateStyle: 'medium',
              })}
            </Text>
          </View>
        </Pressable>
      ))}
      {selected && (
        <ModalSheet visible onClose={() => select(undefined)} title="Faculty circular">
          <ScrollView contentContainerStyle={{ gap: 12 }}>
            <Title>{selected.title}</Title>
            <Text>
              {new Date(selected.published_at).toLocaleDateString('en-IN', {
                timeZone: 'Asia/Kolkata',
                dateStyle: 'medium',
              })}
            </Text>
            <Text selectable style={{ lineHeight: 24 }}>
              {selected.content}
            </Text>
            <Choice name="Close" onPress={() => select(undefined)} />
          </ScrollView>
        </ModalSheet>
      )}
    </View>
  );
}
const references: Partial<Record<keyof TeacherTabParamList, [string, string, DashboardIcon]>> = {
  TeacherClassesTab: [
    'Assigned batches',
    'Batch assignments are unavailable in the faculty feed.',
    'people-outline',
  ],
  TeacherScheduleTab: [
    'Teaching schedule',
    'Teaching times are unavailable in the faculty feed.',
    'time-outline',
  ],
  TeacherExamsTab: [
    'Assessments',
    'Assessment records are unavailable in the faculty feed.',
    'clipboard-outline',
  ],
};
export function FacultyReference() {
  const { name } = useRoute<RouteProp<TeacherTabParamList>>();
  const { user, logout } = useAuth();
  const ref = references[name];
  if (ref)
    return (
      <Workspace title={ref[0]}>
        <View style={[panel, frame.row]}>
          <IconTile icon={ref[2]} />
          <Text style={frame.grow}>{ref[1]}</Text>
        </View>
      </Workspace>
    );
  if (name === 'TeacherNotificationsTab')
    return (
      <Workspace title="Faculty circulars">
        <Circulars />
      </Workspace>
    );
  return (
    <Workspace title="Profile">
      <View style={panel}>
        <Text variant="h2" weight="700">
          {user?.name}
        </Text>
        <Text>Teacher</Text>
        <Text>{user?.email}</Text>
        {!!user?.phone && <Text>{user.phone}</Text>}
      </View>
      <Choice name="Sign out" onPress={logout} />
    </Workspace>
  );
}
export function FacultyOverview() {
  const nav = useNavigation<NavigationProp<TeacherTabParamList>>();
  return (
    <Workspace>
      <AttendanceContent />
      <View style={{ gap: 8 }}>
        {(['TeacherClassesTab', 'TeacherScheduleTab'] as const).map((route) => {
          const [title, description, icon] = references[route]!;
          return (
            <Pressable
              accessibilityRole="button"
              key={route}
              onPress={() => nav.navigate(route)}
              style={({ pressed }) => [
                frame.row,
                { backgroundColor: c.examination, borderRadius: 12, padding: 12 },
                pressFeedback({ pressed }),
              ]}
            >
              <IconTile icon={icon} />
              <View style={frame.grow}>
                <Text weight="700">{title}</Text>
                <Text variant="bodySmall" style={frame.muted}>
                  {description}
                </Text>
              </View>
              <Text>›</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={[wrap, { justifyContent: 'space-between' }]}>
        <Title>Faculty circulars</Title>
        <Choice name="View all" onPress={() => nav.navigate('TeacherNotificationsTab')} />
      </View>
      <Circulars preview />
    </Workspace>
  );
}
export function FacultyAttendance() {
  return (
    <Workspace title="My Attendance">
      <AttendanceContent detail />
    </Workspace>
  );
}
function AttendanceContent({ detail = false }: { detail?: boolean }) {
  const { days, today } = useFaculty();
  const nav = useNavigation<NavigationProp<TeacherTabParamList>>();
  const [selected, setMonth] = useState('');
  const current = today.slice(0, 7),
    month = selected || current;
  const wide = useWindowDimensions().width >= 960;
  if (days === undefined)
    return (
      <View style={{ gap: 14 }}>
        <Skeleton height={194} />
        <Skeleton height={154} />
        <Skeleton height={180} />
      </View>
    );
  if (days === null) return <Retry name="biometric attendance" />;
  const rows = days.filter((r) => r.date <= today);
  const monthly = days.filter((r) => r.date.startsWith(month) && (r.date <= today || r.status === 'HOLIDAY'));
  const previous = monthOffset(month, -1);
  const prior = totals(rows.filter((r) => r.date.startsWith(previous)));
  const summary = totals(monthly);
  const end = month === current ? today : shiftDay(monthOffset(month, 1) + '-01', -1);
  return (
    <>
      {detail && (
        <View style={[wrap, { justifyContent: 'space-between' }]}>
          <Choice name="‹ Earlier" onPress={() => setMonth(previous)} />
          <Text weight="700">{label(month, { month: 'long', year: 'numeric' })}</Text>
          {month < current && <Choice name="Later ›" onPress={() => setMonth(monthOffset(month, 1))} />}
        </View>
      )}
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 12 }}>
        {!detail && (
          <View style={wide ? frame.grow : undefined}>
            <Today day={rows.find((r) => r.date === today)} />
          </View>
        )}
        <View style={wide ? frame.grow : undefined}>
          <Monthly rows={monthly} month={month} detail={detail} />
        </View>
      </View>
      {detail && (
        <Text variant="bodySmall">
          Daily average · {duration(summary.average)}
          {prior.total !== undefined && summary.total !== undefined
            ? '    ' + label(previous, { month: 'long' }) + ' total · ' + duration(prior.total)
            : ''}
        </Text>
      )}
      <Summaries rows={rows} today={today} />
      {!detail && (
        <Text variant="caption" style={frame.muted}>
          Daily averages include completed records. Late-arrival status is unavailable.
        </Text>
      )}
      <HoursChart key={month} rows={rows} end={end} />
      {detail ? (
        <>
          <View style={{ gap: 6 }}>
            <Title>Punctuality</Title>
            <Text variant="bodySmall" style={frame.muted}>
              Late-arrival status is unavailable. Recorded check-in times appear in the register.
            </Text>
          </View>
          <Calendar key={month} month={month} today={today} rows={monthly} />
        </>
      ) : (
        <>
          <View style={[wrap, { justifyContent: 'space-between' }]}>
            <Title>Recent attendance</Title>
            <Choice name="View attendance history" onPress={() => nav.navigate('TeacherAttendanceTab')} />
          </View>
          <Register today={today} rows={rows.slice(0, 7)} />
        </>
      )}
    </>
  );
}
