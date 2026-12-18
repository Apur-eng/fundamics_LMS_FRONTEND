import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, TextInput, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { workspaceLayout } from '../../../app/navigation/WorkspaceNavigation';
import { useAuth } from '../../../app/providers/AuthContext';
import { lightThemeColors, useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { Button } from '../../../components/common/Button';
import { LoadingState } from '../../../components/feedback/LoadingState';
import { ErrorState } from '../../../components/feedback/ErrorState';
import { AdminInstitutionalAnalyticsCard } from '../components/AdminInstitutionalAnalyticsCard';
import { dashboardService } from '../../../services/api/dashboardService';
import { MOCK_ADMIN_DASHBOARD } from '../../../services/api/mockData';
import { AdminDashboardData } from '../../../types/dashboard';

export const AdminDashboardScreen = () => {
  const { colors } = useTheme();
  const { logout } = useAuth();
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = async () => {
    try {
      const res = await dashboardService.getAdminDashboard();
      if (res.success && res.data) {
        setData(res.data);
        setError(null);
      } else {
        setError('Failed to load administrative overview');
      }
    } catch {
      setError('Unable to load the institution overview.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboard();
  };

  if (loading) {
    return <LoadingState message="Aggregating branch operations and records..." fullScreen />;
  }

  if (error || !data) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center' }}>
        <ErrorState message={error || 'No administrative data found'} onRetry={fetchDashboard} />
      </View>
    );
  }

  return <Overview data={data} refreshing={refreshing} onRefresh={onRefresh} onSignOut={logout} />;
};

export const AdminDashboardPreview = () => <Overview data={MOCK_ADMIN_DASHBOARD} />;

interface OverviewProps {
  data: AdminDashboardData;
  refreshing?: boolean;
  onRefresh?: () => void;
  onSignOut?: () => void;
}

function Overview({ data, refreshing = false, onRefresh, onSignOut }: OverviewProps) {
  const { colors, spacing, borderRadius } = useTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const split = width >= workspaceLayout.splitBreakpoint;
  const [section, setSection] = useState<'Operations' | 'Analytics'>('Operations');
  const [query, setQuery] = useState('');
  const { metrics, analytics, recentSystemActivity, branchOverviews } = data;
  const branches = branchOverviews.filter(branch => branch.branchName.toLowerCase().includes(query.trim().toLowerCase()));
  const panel = { backgroundColor: colors.surface, padding: spacing.xl, borderRadius: borderRadius.md, borderColor: colors.border, borderWidth: StyleSheet.hairlineWidth };
  const divider = { borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth };
  const headlineMetrics = [
    ['Enrolled students', metrics.activeStudents.toLocaleString()],
    ['Faculty members', metrics.activeFaculty.toLocaleString()],
    ['Attendance today', metrics.overallAttendanceToday + '%'],
    ['Fee collection', metrics.feeCollectionProgress + '%'],
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}
      refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} /> : undefined}>
      <View style={{ alignSelf: 'center', width: '100%', maxWidth: workspaceLayout.contentWidth, gap: spacing.xl,
        paddingHorizontal: split ? spacing.xxxl : spacing.lg, paddingTop: insets.top + spacing.xxl, paddingBottom: spacing.massive }}>
        <View style={{ gap: spacing.sm }}>
          <Text variant="bodySmall" color="secondary">{onRefresh ? 'Administration' : 'Administration  /  Sample workspace'}</Text>
          <Text accessibilityRole="header" variant="hero">Institution overview</Text>
          {onRefresh && <Text color="secondary">Directory totals can include fallback data. Attendance, fees, branches, activity and analytics use sample records.</Text>}
          {onRefresh && <View style={{ flexDirection: 'row', gap: spacing.md }}>
            <Button title="Refresh" size="sm" variant="outline" onPress={onRefresh} loading={refreshing} />
            {onSignOut && <Button title="Sign out" size="sm" variant="ghost" onPress={onSignOut} />}
          </View>}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', backgroundColor: colors.navyDeep, borderRadius: borderRadius.md, paddingVertical: spacing.sm }}>
          {headlineMetrics.map(([label, value]) => (
            <View key={label} style={{ width: width >= workspaceLayout.railBreakpoint ? '25%' : '50%', padding: spacing.lg, gap: spacing.xs }}>
              <Text variant="bodySmall" style={{ color: lightThemeColors.textInverseMuted }}>{label}</Text>
              <Text variant="hero" style={{ color: lightThemeColors.textInverse, fontVariant: ['tabular-nums'] }}>{value}</Text>
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.xxl, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.border }}>
          {(['Operations', 'Analytics'] as const).map(name => (
            <TouchableOpacity key={name} accessibilityRole="tab" accessibilityState={{ selected: section === name }}
              onPress={() => setSection(name)} style={{ paddingVertical: spacing.md, borderBottomWidth: spacing.xxs, borderColor: section === name ? colors.primary : 'transparent' }}>
              <Text weight="600" color={section === name ? 'primary' : 'secondary'}>{name}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {section === 'Analytics' ? (analytics ?
          <AdminInstitutionalAnalyticsCard attendance={analytics.attendance} examination={analytics.examination} aggregateOnly={!onRefresh} /> :
          <Text color="secondary">Institution analytics are unavailable.</Text>
        ) : <>
          <View style={{ flexDirection: split ? 'row' : 'column', gap: spacing.lg, alignItems: 'stretch' }}>
            <View style={[panel, { flex: split ? 3 : undefined, gap: spacing.md }]}>
              <Text accessibilityRole="header" variant="h3">Branch operations</Text>
              <TextInput accessibilityLabel="Search branches" placeholder="Search branches" value={query} onChangeText={setQuery}
                placeholderTextColor={colors.textSecondary} style={{ color: colors.textPrimary, backgroundColor: colors.background, borderRadius: borderRadius.sm, borderColor: colors.border, borderWidth: StyleSheet.hairlineWidth, padding: spacing.md }} />
              {branches.map(branch => <View key={branch.branchName} style={[divider, { paddingTop: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }]}>
                <View style={{ flex: 1, gap: spacing.xs }}>
                  <Text weight="600">{branch.branchName}</Text>
                  <Text color="secondary" variant="bodySmall">{branch.studentCount} students · {branch.facultyCount} faculty</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text weight="700">{branch.attendanceRate}%</Text>
                  <Text variant="bodySmall" color="secondary">attendance</Text>
                </View>
              </View>)}
              {!branches.length && <Text color="secondary">{query ? 'No branches match your search.' : 'No branches reported.'}</Text>}
            </View>
            <View style={{ flex: split ? 2 : undefined, gap: spacing.md }}>
          {analytics && <View style={[panel, { backgroundColor: colors.primaryContainer, gap: spacing.sm }]}>
            <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
              <Ionicons name="flag-outline" size={spacing.xl} color={colors.primary} />
              <Text accessibilityRole="header" variant="h3">Academic follow-up</Text>
            </View>
            <Text>{analytics.attendance.lowAttendanceStudents.length} students below 75% attendance</Text>
            <Text>{analytics.examination.studentsAtRisk.length} students flagged for academic review</Text>
            <View style={{ alignSelf: 'flex-start' }}>
              <Button title="Review analytics" size="sm" variant="outline" onPress={() => setSection('Analytics')} />
            </View>
          </View>}
              <View style={[panel, { gap: spacing.md }]}>
              <Text accessibilityRole="header" variant="h3">Recent activity</Text>
              {recentSystemActivity.map(item => <View key={item.id} style={[divider, { gap: spacing.xs, paddingTop: spacing.md }]}>
                <Text color="secondary" variant="bodySmall">{item.timestamp}</Text>
                <Text weight="600">{item.activity}</Text>
                <Text color="secondary" variant="bodySmall">{item.actor}</Text>
              </View>)}
              {!recentSystemActivity.length && <Text color="secondary">No recent activity reported.</Text>}
              </View>
            </View>
          </View>
        </>}
      </View>
    </ScrollView>
  );
}
