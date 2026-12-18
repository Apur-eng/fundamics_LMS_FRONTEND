import React, { useState } from 'react';
import { Image, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { BottomTabBarProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { TeacherTabParamList } from './types';
import { useAuth } from '../providers/AuthContext';
import { Text } from '../../components/common/Text';
import { ModalSheet } from '../../components/common/ModalSheet';
import { StudentHomeTheme } from '../../theme';
import { dashboardColors as c } from '../../theme/studentDashboard';
import { frame, pressFeedback, DashboardIcon } from '../../features/dashboard/components/DashboardFrame';
import { TeacherDashboardScreen } from '../../features/dashboard';
import { FacultyProvider } from '../../features/teacher/FacultyData';
import { FacultyAttendance, FacultyReference } from '../../features/teacher/FacultyPages';
import { workspaceLayout } from './WorkspaceNavigation';

const Tab = createBottomTabNavigator<TeacherTabParamList>();
const destinations: [keyof TeacherTabParamList, string, DashboardIcon][] = [
  ['TeacherDashboardTab', 'Overview', 'grid-outline'],
  ['TeacherAttendanceTab', 'My Attendance', 'calendar-outline'],
  ['TeacherClassesTab', 'Batches', 'people-outline'],
  ['TeacherScheduleTab', 'Teaching Schedule', 'time-outline'],
  ['TeacherExamsTab', 'Assessments', 'clipboard-outline'],
  ['TeacherNotificationsTab', 'Circulars', 'notifications-outline'],
  ['TeacherProfileTab', 'Profile', 'person-outline'],
];
function TeacherNavigation({ state, navigation }: BottomTabBarProps) {
  const wide = useWindowDimensions().width >= workspaceLayout.railBreakpoint;
  const safe = useSafeAreaInsets();
  const [menu, setMenu] = useState(false);
  function link(
    [route, label, icon]: [keyof TeacherTabParamList | null, string, DashboardIcon],
    index: number,
  ) {
    const more = route === null;
    const active = more ? state.index >= 2 : state.routes[state.index].name === route;
    const inline = wide || (index >= 2 && !more);
    const color = active ? c.light : c.slate;
    return (
      <Pressable
        key={route}
        accessibilityRole={more ? 'button' : 'tab'}
        accessibilityLabel={label}
        accessibilityState={{ selected: active }}
        onPress={() => {
          if (more) {
            setMenu(true);
            return;
          }
          setMenu(false);
          const target = state.routes.find((r) => r.name === route)!;
          const event = navigation.emit({ type: 'tabPress', target: target.key, canPreventDefault: true });
          if (!event.defaultPrevented) navigation.navigate(route);
        }}
        style={({ pressed }) => [
          frame.row,
          {
            flexDirection: inline ? 'row' : 'column',
            justifyContent: inline ? 'flex-start' : 'center',
            gap: inline ? 12 : 4,
            flex: inline ? undefined : 1,
            minHeight: inline ? 50 : 60,
            paddingHorizontal: inline ? 12 : 2,
            backgroundColor: active ? c.hero : c.light,
            borderRadius: 14,
          },
          pressFeedback({ pressed }),
        ]}
      >
        <Ionicons name={icon} size={20} color={color} />
        <Text
          variant={inline ? 'body' : 'caption'}
          align={inline ? 'left' : 'center'}
          weight="600"
          style={{ color, flexShrink: 1 }}
        >
          {label}
        </Text>
      </Pressable>
    );
  }
  if (wide)
    return (
      <ScrollView
        style={{ width: 224, flexGrow: 0, backgroundColor: c.light }}
        contentContainerStyle={{ padding: 14, paddingTop: safe.top + 26, gap: 6 }}
      >
        <View style={[frame.row, { marginBottom: 24 }]}>
          <Image
            source={require('../../../assets/fundemics-website-logo.png')}
            resizeMode="contain"
            style={{ width: 36, height: 36 }}
          />
          <View>
            <Text variant="h3" weight="700">
              Fundemics
            </Text>
            <Text variant="caption" style={frame.muted}>
              Teacher Workspace
            </Text>
          </View>
        </View>
        {destinations.slice(0, 2).map(link)}
        <View style={{ height: 1, backgroundColor: c.neutral, marginVertical: 10 }} />
        {destinations.slice(2).map((d, i) => link(d, i + 2))}
      </ScrollView>
    );
  return (
    <View style={{ backgroundColor: c.canvas, paddingBottom: safe.bottom + 8, paddingHorizontal: 10 }}>
      <View style={[frame.row, { backgroundColor: c.light, borderRadius: 26, padding: 6, gap: 2 }]}>
        {destinations.slice(0, 2).map(link)}
        {link([null, 'More', 'ellipsis-horizontal'], 2)}
      </View>
      <ModalSheet visible={menu} onClose={() => setMenu(false)} title="Teacher Workspace">
        <ScrollView contentContainerStyle={{ paddingBottom: safe.bottom + 8 }}>
          {destinations.slice(2).map((d, i) => link(d, i + 2))}
        </ScrollView>
      </ModalSheet>
    </View>
  );
}
export function TeacherNavigator() {
  const { user } = useAuth();
  const wide = useWindowDimensions().width >= workspaceLayout.railBreakpoint;
  if (user?.role !== 'TEACHER') return null;
  return (
    <StudentHomeTheme>
      <FacultyProvider key={user.id}>
        <Tab.Navigator
          screenOptions={{ headerShown: false, tabBarPosition: wide ? 'left' : 'bottom' }}
          tabBar={(props) => <TeacherNavigation {...props} />}
        >
          {destinations.map(([name, title]) => (
            <Tab.Screen
              key={name}
              name={name}
              options={{ title }}
              component={
                name === 'TeacherDashboardTab'
                  ? TeacherDashboardScreen
                  : name === 'TeacherAttendanceTab'
                    ? FacultyAttendance
                    : FacultyReference
              }
            />
          ))}
        </Tab.Navigator>
      </FacultyProvider>
    </StudentHomeTheme>
  );
}
