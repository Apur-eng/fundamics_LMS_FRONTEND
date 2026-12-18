import React from 'react';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useWorkspaceNavigation } from './WorkspaceNavigation';
import { StudentFloatingTabBar } from './StudentFloatingTabBar';
import { Ionicons } from '@expo/vector-icons';
import { StudentTabParamList, StudentStackParamList } from './types';
import { useTheme } from '../../theme';
import { StudentDashboardScreen } from '../../features/dashboard';
import { StudentAttendanceScreen } from '../../features/attendance';
import { StudentStudyMaterialScreen } from '../../features/studyMaterial';
import { StudentResultsScreen } from '../../features/results';
import { NotificationsScreen } from '../../features/notifications';
import { StudentProfileScreen } from '../../features/profile';

const Tab = createBottomTabNavigator<StudentTabParamList>();
const Stack = createNativeStackNavigator<StudentStackParamList>();

const StudentTabNavigator: React.FC = () => {
  const { colors } = useTheme();
  const workspace = useWorkspaceNavigation('Student');
  const renderTabBar = (props: BottomTabBarProps) => <StudentFloatingTabBar {...props} />;

  return (
    <Tab.Navigator
      {...workspace}
      backBehavior="history"
      tabBar={renderTabBar}
      screenOptions={{
        ...workspace.screenOptions,
        tabBarPosition: 'bottom',
        tabBarInactiveTintColor: colors.iconSlate,
      }}
    >
      {/* 1. HOME */}
      <Tab.Screen
        name="StudentDashboardTab"
        component={StudentDashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarAccessibilityLabel: 'Home tab',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* 2. ATTENDANCE */}
      <Tab.Screen
        name="StudentAttendanceTab"
        component={StudentAttendanceScreen}
        options={{
          tabBarLabel: 'Attendance',
          tabBarAccessibilityLabel: 'Attendance tab',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'calendar' : 'calendar-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* 3. MATERIALS */}
      <Tab.Screen
        name="StudentStudyMaterialTab"
        component={StudentStudyMaterialScreen}
        options={{
          tabBarLabel: 'Materials',
          tabBarAccessibilityLabel: 'Study Material tab',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'book' : 'book-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* 4. RESULTS */}
      <Tab.Screen
        name="StudentResultsTab"
        component={StudentResultsScreen}
        options={{
          tabBarLabel: 'Results',
          tabBarAccessibilityLabel: 'Results tab',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'stats-chart' : 'stats-chart-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* 5. NOTICES */}
      <Tab.Screen
        name="StudentNotificationsTab"
        component={NotificationsScreen}
        options={{
          tabBarLabel: 'Notices',
          tabBarAccessibilityLabel: 'Notices tab',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'notifications' : 'notifications-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Stable wrapper components outside render to avoid React Navigation inline definition warnings
const handleSafeBack = (navigation: any) => {
  if (navigation.canGoBack()) {
    navigation.goBack();
  } else {
    navigation.navigate('StudentTabs');
  }
};

const StudentProfileWrapper: React.FC<{ navigation: any }> = ({ navigation }) => (
  <StudentProfileScreen onBack={() => handleSafeBack(navigation)} />
);

const StudentAttendanceWrapper: React.FC<{ navigation: any }> = ({ navigation }) => (
  <StudentAttendanceScreen onBack={() => handleSafeBack(navigation)} />
);

const StudentStudyMaterialWrapper: React.FC<{ navigation: any }> = ({ navigation }) => (
  <StudentStudyMaterialScreen onBack={() => handleSafeBack(navigation)} />
);

export const StudentNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="StudentTabs" component={StudentTabNavigator} />
      <Stack.Screen
        name="StudentProfile"
        component={StudentProfileWrapper}
      />
      <Stack.Screen
        name="StudentAttendance"
        component={StudentAttendanceWrapper}
      />
      <Stack.Screen
        name="StudentStudyMaterial"
        component={StudentStudyMaterialWrapper}
      />
    </Stack.Navigator>
  );
};
