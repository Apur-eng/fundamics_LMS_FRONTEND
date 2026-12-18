import React, { useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationProp, useIsFocused, useNavigation } from '@react-navigation/native';
import { StudentStackParamList, StudentTabParamList } from '../../../app/navigation/types';
import { useAuth } from '../../../app/providers/AuthContext';
import { Text } from '../../../components/common/Text';
import { ErrorState } from '../../../components/feedback/ErrorState';
import { TestResultDetailSheet } from '../../results/components/TestResultDetailSheet';
import { RecentResultItem, StudentDashboardData } from '../../../types/dashboard';
import { spacing, StudentHomeTheme } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { DashboardSkeleton } from '../components/DashboardSkeleton';
import { Action } from '../components/StudentHomeElements';
import { frame, StudentDashboardHero } from '../components/DashboardFrame';
import { DashboardNoticePreview, RecentExaminations } from '../components/DashboardRecords';
import { AttendanceActivity, AttendanceOverview } from '../components/DashboardAttendance';
import { StudentScoreHistory } from '../components/StudentScoreHistory';
import { useStudentDashboard } from '../hooks/useStudentDashboard';

export function StudentDashboardScreen() {
  const navigation = useNavigation<NavigationProp<StudentTabParamList & StudentStackParamList>>();
  const { user } = useAuth();
  const focused = useIsFocused();
  const state = useStudentDashboard();
  if (state.loading && !state.data) return <StudentHomeTheme><DashboardSkeleton /></StudentHomeTheme>;
  if (!state.data) return <ErrorState message="Unable to load your academic records." onRetry={state.refetch} />;
  return <><StudentHome {...state} data={state.data} avatar={user?.avatarUrl} open={route => navigation.navigate(route)}
    openNotice={id => navigation.navigate('StudentNotificationsTab', { noticeId: id })} />
    {focused && <StatusBar style="light" />}</>;
}

type Route = 'StudentProfile' | 'StudentResultsTab' | 'StudentAttendanceTab' | 'StudentNotificationsTab';
interface HomeProps {
  data: StudentDashboardData; avatar?: string | null; error?: string | null; refreshing: boolean;
  open: (route: Route) => void; openNotice: (id: string) => void; onRefresh: () => void; refetch: () => void;
}
export function StudentHome({ data, avatar, error, refreshing, open, openNotice, onRefresh, refetch }: HomeProps) {
  const safe = useSafeAreaInsets();
  const [selected, select] = useState<RecentResultItem | null>(null);
  const [refreshVersion, refreshWeek] = useState(0);
  const failed = data.unavailableSections || [];
  const notices = () => open('StudentNotificationsTab');
  const results = () => open('StudentResultsTab');
  function refresh() {
    refreshWeek(n => n + 1);
    onRefresh();
  }
  return <StudentHomeTheme><View style={{ flex: 1, backgroundColor: c.canvas }}>
    <ScrollView style={{ flex: 1 }} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={c.light} />}
      contentContainerStyle={{ flexGrow: 1 }}>
      <StudentDashboardHero data={data} avatar={avatar} onProfile={() => open('StudentProfile')} onNotices={notices} />
      <View style={{ flex: 1, marginTop: -shape.sheet, borderTopLeftRadius: shape.sheet, borderTopRightRadius: shape.sheet, backgroundColor: c.canvas }}>
        <View style={[frame.reader, { paddingTop: spacing.sm, paddingLeft: spacing.lg + safe.left, paddingRight: spacing.lg + safe.right,
          paddingBottom: 104 + safe.bottom, gap: spacing.xl }]}>
          <DashboardNoticePreview notices={data.notices} unavailable={failed.includes('Notices')} open={openNotice} viewAll={notices} />
          <AttendanceOverview attendance={data.attendance} unavailable={failed.includes('Attendance')} viewDetails={() => open('StudentAttendanceTab')} />
          <AttendanceActivity supplied={data.dayWiseAttendance} refreshVersion={refreshVersion} />
          <StudentScoreHistory metrics={data.performanceMetrics} unavailable={failed.includes('Results')} onViewAll={results} />
          <RecentExaminations results={data.recentResults} unavailable={failed.includes('Results')} open={select} viewAll={results} />
          {!!(error || failed.length) && <View style={frame.row}><Text variant="bodySmall" color="secondary" style={frame.grow}>
            {error ? 'Unable to refresh your academic records.' : failed.join(', ') + ' unavailable.'}</Text><Action label="Retry" onPress={refetch} /></View>}
        </View>
      </View>
    </ScrollView>
    <TestResultDetailSheet result={selected} visible={!!selected} onClose={() => select(null)} />
  </View></StudentHomeTheme>;
}
