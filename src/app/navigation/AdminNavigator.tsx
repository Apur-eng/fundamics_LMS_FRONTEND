import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useWorkspaceNavigation } from './WorkspaceNavigation';
import { Ionicons } from '@expo/vector-icons';
import { AdminTabParamList } from './types';
import { AdminDashboardScreen, AdminDashboardPreview } from '../../features/dashboard/screens/AdminDashboardScreen';
import { StudentsPlaceholderScreen } from '../../features/students';
import { FeesPlaceholderScreen } from '../../features/fees';
import { NotificationsPlaceholderScreen } from '../../features/notifications';

import { EmptyState } from '../../components/feedback/EmptyState';
const PreviewNotices = () => <EmptyState title="Broadcasts" description="Published notices are available in a signed-in workspace." />;
export const AdminWorkspacePreview = () => <AdminNavigator preview />;

const Tab = createBottomTabNavigator<AdminTabParamList>();

export const AdminNavigator = ({ preview = false }: { preview?: boolean }) => {
  const workspace = useWorkspaceNavigation('Admin');

  return (
    <Tab.Navigator {...workspace}>
      <Tab.Screen
        name="AdminDashboardTab"
        component={preview ? AdminDashboardPreview : AdminDashboardScreen}
        options={{
          tabBarLabel: 'Overview',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'analytics' : 'analytics-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AdminStudentsTab"
        component={StudentsPlaceholderScreen}
        options={{
          tabBarLabel: 'Directory',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'people' : 'people-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AdminFeesTab"
        component={FeesPlaceholderScreen}
        options={{
          tabBarLabel: 'Fees',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'wallet' : 'wallet-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AdminNotificationsTab"
        component={preview ? PreviewNotices : NotificationsPlaceholderScreen}
        options={{
          tabBarLabel: 'Broadcasts',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'megaphone' : 'megaphone-outline'} size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
