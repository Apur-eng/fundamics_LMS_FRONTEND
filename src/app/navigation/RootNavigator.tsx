import React from 'react';
import { Platform } from 'react-native';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
  Theme as NavigationThemeType,
  LinkingOptions,
  ParamListBase,
} from '@react-navigation/native';
import { useAuth } from '../providers/AuthContext';
import { useTheme } from '../../theme';
import { AuthStackParamList, StudentStackParamList, TeacherTabParamList } from './types';
import { AuthNavigator } from './AuthNavigator';
import { StudentNavigator } from './StudentNavigator';
import { TeacherNavigator } from './TeacherNavigator';
import { AccessRestrictedScreen } from '../../features/auth';
import { SplashScreen } from '../../features/auth/screens/SplashScreen';

const LINKING_PREFIXES = [
  'fundamics://',
  'https://*.fundamics.in',
  'http://localhost:8081',
  'http://localhost:19006',
];

const authLinking: LinkingOptions<AuthStackParamList> = {
  prefixes: LINKING_PREFIXES,
  config: {
    screens: {
      PortalSelect: 'portal',
      Login: 'login',
      TeacherLogin: 'teacher-login',
      TeacherOnboarding: 'teacher-onboarding',
      Register: 'register',
      ApplicationStatus: 'status',
      ForgotPassword: 'forgot-password',
      ResetPassword: 'reset-password',
      DesignSystem: 'design-system',
      ...(__DEV__ ? { AdminPreview: 'admin-preview' } : {}),
    },
  },
};

const studentLinking: LinkingOptions<StudentStackParamList> = {
  prefixes: LINKING_PREFIXES,
  config: {
    initialRouteName: 'StudentTabs',
    screens: {
      StudentTabs: {
        path: '',
        initialRouteName: 'StudentDashboardTab',
        screens: {
          StudentDashboardTab: '',
          StudentAttendanceTab: 'attendance',
          StudentStudyMaterialTab: 'materials',
          StudentResultsTab: 'results',
          StudentNotificationsTab: 'notices',
        },
      },
      StudentProfile: 'profile',
      StudentAttendance: 'attendance-register',
      StudentStudyMaterial: 'study-materials',
    },
  },
};

const teacherLinking: LinkingOptions<TeacherTabParamList> = {
  prefixes: LINKING_PREFIXES,
  config: {
    initialRouteName: 'TeacherDashboardTab',
    screens: {
      TeacherDashboardTab: '',
      TeacherAttendanceTab: 'teacher/attendance',
      TeacherClassesTab: 'teacher/batches',
      TeacherScheduleTab: 'teacher/schedule',
      TeacherProfileTab: 'teacher/profile',
      TeacherExamsTab: 'teacher/assessments',
      TeacherNotificationsTab: 'teacher/circulars',
    },
  },
};

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, isHydrating, userRole } = useAuth();
  const { colors, isDark } = useTheme();

  React.useEffect(() => {
    if (Platform.OS !== 'web') return;
    const root = document.getElementById('root');
    if (!root) return;
    // Navigation hides inactive scenes while keeping their controls mounted.
    const observer = new MutationObserver(() => {
      if (!document.activeElement?.closest('[aria-hidden="true"]')) return;
      const candidates = root.querySelectorAll<HTMLElement>(
        '[role="tab"][aria-selected="true"], [role="heading"], h1, button, [role="button"]'
      );
      const visible = Array.from(candidates).filter(el =>
        !el.closest('[aria-hidden="true"], [inert]') && el.getClientRects().length > 0
      );
      const target = visible.find(el => el.matches('[aria-selected="true"]')) ?? visible[0];
      if (target) {
        if (target.matches('[role="heading"], h1')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ['aria-hidden'], subtree: true });
    return () => observer.disconnect();
  }, []);

  const baseTheme = isDark ? DarkTheme : DefaultTheme;

  const navigationTheme: NavigationThemeType = {
    ...baseTheme,
    dark: isDark,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.accent,
    },
  };

  if (isHydrating) {
    return <SplashScreen standalone />;
  }

  const authScope = !isAuthenticated
    ? 'AUTH'
    : userRole === 'STUDENT'
      ? 'STUDENT'
      : userRole === 'TEACHER'
        ? 'TEACHER'
        : 'RESTRICTED';

  const activeLinking = (
    authScope === 'STUDENT'
      ? studentLinking
      : authScope === 'TEACHER'
        ? teacherLinking
        : authLinking
  ) as LinkingOptions<ParamListBase>;

  const renderContent = () => {
    if (!isAuthenticated) {
      return <AuthNavigator />;
    }

    if (userRole === 'STUDENT') {
      return <StudentNavigator />;
    }

    if (userRole === 'TEACHER') {
      return <TeacherNavigator />;
    }

    // Unhandled or restricted roles (e.g. ADMIN on mobile/student app)
    return <AccessRestrictedScreen role={userRole || 'UNKNOWN'} />;
  };

  return (
    <NavigationContainer
      key={authScope}
      theme={navigationTheme}
      linking={activeLinking}
      documentTitle={{
        formatter: (options) =>
          options?.title ? `${options.title} — Fundamics LMS` : 'Fundamics LMS',
      }}
    >
      {renderContent()}
    </NavigationContainer>
  );
};
