import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { CircularProgressChart } from '../../../components/charts/CircularProgressChart';
import { MonthlyAttendanceBarChart } from '../../../components/charts/MonthlyAttendanceBarChart';
import { DistributionBarChart } from '../../../components/charts/DistributionBarChart';
import { MarksProgressionLineChart } from '../../../components/charts/MarksProgressionLineChart';
import {
  AdminAttendanceAnalytics,
  AdminAcademicAnalytics,
  PerformanceTrendPoint,
} from '../../../types/dashboard';

export interface AdminInstitutionalAnalyticsCardProps {
  attendance: AdminAttendanceAnalytics;
  examination: AdminAcademicAnalytics;
  aggregateOnly?: boolean;
}

export const AdminInstitutionalAnalyticsCard: React.FC<AdminInstitutionalAnalyticsCardProps> = ({
  attendance,
  examination,
  aggregateOnly = false,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  // Filter States
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [selectedBatch, setSelectedBatch] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'ATTENDANCE' | 'EXAMINATION'>('ATTENDANCE');
  const cohorts = activeTab === 'ATTENDANCE' ? attendance.batchComparison : examination.batchComparison;
  const classes = Array.from(new Set(cohorts.map(item => item.className)));
  const batches = Array.from(new Set(cohorts.filter(item => selectedClass === 'ALL' || item.className === selectedClass).map(item => item.batchName)));
  const matches = (item: { className: string; batchName: string }) =>
    (selectedClass === 'ALL' || item.className === selectedClass) && (selectedBatch === 'ALL' || item.batchName === selectedBatch);
  const filteredAttendanceBatches = attendance.batchComparison.filter(matches);
  const filteredExamBatches = examination.batchComparison.filter(matches);
  const changeTab = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setSelectedClass('ALL');
    setSelectedBatch('ALL');
  };

  // Map exam comparisons to trend points for line chart
  const examTrendPoints: PerformanceTrendPoint[] = examination.examComparisons.map((e, idx) => ({
    id: e.examId,
    label: `E${idx + 1}`,
    testName: e.examName,
    score: e.averageScore,
    maxScore: 100,
    percentage: e.averageScore,
    date: e.date,
  }));

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: borderRadius.md,
          padding: spacing.cardPadding,
          marginBottom: 16,
        },
      ]}
    >
      {/* Header Row */}
      <View style={styles.headerRow}>
        <View style={styles.titleWithIcon}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: colors.iconBlueBg },
            ]}
          >
            <Ionicons name="bar-chart-outline" size={17} color={colors.iconBlue} />
          </View>
          <View>
            <Text
              accessibilityRole="header"
              variant="h3"
              weight="700"
            >
              Academic analytics
            </Text>
            <Text variant="bodySmall" color="secondary" weight="500">
              Compare attendance and examination results
            </Text>
          </View>
        </View>
      </View>

      {/* Tab Switcher: Institutional Attendance vs Academic Performance */}
      <View
        style={[
          styles.toggleContainer,
          { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.toggleBtn,
            activeTab === 'ATTENDANCE' && [
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          accessibilityRole="tab" accessibilityState={{ selected: activeTab === 'ATTENDANCE' }}
          onPress={() => changeTab('ATTENDANCE')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="people-outline"
            size={13}
            color={activeTab === 'ATTENDANCE' ? colors.textPrimary : colors.textSecondary}
            style={{ marginRight: 5 }}
          />
          <Text
            variant="caption"
            weight={activeTab === 'ATTENDANCE' ? '700' : '600'}
            style={{
              color: activeTab === 'ATTENDANCE' ? colors.textPrimary : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Attendance Overview
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleBtn,
            activeTab === 'EXAMINATION' && [
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          accessibilityRole="tab" accessibilityState={{ selected: activeTab === 'EXAMINATION' }}
          onPress={() => changeTab('EXAMINATION')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="analytics-outline"
            size={13}
            color={activeTab === 'EXAMINATION' ? colors.textPrimary : colors.textSecondary}
            style={{ marginRight: 5 }}
          />
          <Text
            variant="caption"
            weight={activeTab === 'EXAMINATION' ? '700' : '600'}
            style={{
              color: activeTab === 'EXAMINATION' ? colors.textPrimary : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Academic Performance
          </Text>
        </TouchableOpacity>
      </View>

      {/* Institutional Filter Controls Bar */}
      <View
        style={[
          styles.filtersContainer,
          {
            backgroundColor: colors.surfaceVariant,
            borderRadius: borderRadius.sm,
            borderColor: colors.border,
          },
        ]}
      >
        <Text color="secondary" variant="bodySmall">Filter the batch comparison below</Text>
        <View style={styles.filterGroup}>
          <Text variant="caption" weight="700" color="secondary" style={styles.filterTitle}>
            FILTER BY CLASS:
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterPillsScroll}>
            {[{ id: 'ALL', label: 'All classes' }, ...classes.map(id => ({ id, label: id }))].map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.filterPill,
                  {
                    backgroundColor: selectedClass === item.id ? colors.primary : colors.surface,
                    borderColor: selectedClass === item.id ? colors.primary : colors.border,
                    borderRadius: borderRadius.xs,
                  },
                ]}
                accessibilityRole="button" accessibilityState={{ selected: selectedClass === item.id }}
                onPress={() => { setSelectedClass(item.id); setSelectedBatch('ALL'); }}
                activeOpacity={0.7}
              >
                <Text
                  variant="caption"
                  weight="700"
                  style={{
                    color: selectedClass === item.id ? colors.onPrimary : colors.textPrimary,
                    fontSize: 11,
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.filterGroup, { marginTop: 6 }]}>
          <Text variant="caption" weight="700" color="secondary" style={styles.filterTitle}>
            FILTER BY BATCH:
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterPillsScroll}>
            {[{ id: 'ALL', label: 'All batches' }, ...batches.map(id => ({ id, label: id }))].map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.filterPill,
                  {
                    backgroundColor: selectedBatch === item.id ? colors.primary : colors.surface,
                    borderColor: selectedBatch === item.id ? colors.primary : colors.border,
                    borderRadius: borderRadius.xs,
                  },
                ]}
                accessibilityRole="button" accessibilityState={{ selected: selectedBatch === item.id }}
                onPress={() => setSelectedBatch(item.id)}
                activeOpacity={0.7}
              >
                <Text
                  variant="caption"
                  weight="700"
                  style={{
                    color: selectedBatch === item.id ? colors.onPrimary : colors.textPrimary,
                    fontSize: 11,
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      {/* Tab 1: Institutional Attendance Overview */}
      {activeTab === 'ATTENDANCE' && (
        <View style={styles.tabContent}>
          {/* Institutional Gauge */}
          <CircularProgressChart
            percentage={attendance.overallPercentage}
            showMetrics={false}
            label="Institutional Attendance"
            threshold={75}
          />

          <Text align="center" color="secondary">{attendance.presentToday} present ? {attendance.absentToday} absent ? {attendance.totalStudents} students</Text>

          {/* Batch-wise Attendance Comparison Chart */}
          <View style={[styles.subSection, { marginTop: 14 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 6 }}>
              BATCH-WISE ATTENDANCE COMPARISON
            </Text>
            {filteredAttendanceBatches.map((item) => {
              const isCompliant = item.percentage >= 75;
              return (
                <View key={JSON.stringify([item.className, item.batchName])} style={styles.comparisonRow}>
                  <View style={styles.comparisonMeta}>
                    <Text variant="bodySmall" weight="700" color="primary" numberOfLines={1}>
                      {item.batchName}
                    </Text>
                    <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>
                      {item.className} • {item.totalStudents} Students
                    </Text>
                  </View>
                  <View style={styles.comparisonTrackContainer}>
                    <View style={[styles.comparisonTrack, { backgroundColor: colors.surfaceVariant }]}>
                      <View
                        style={[
                          styles.comparisonFill,
                          {
                            width: `${Math.min(100, Math.max(0, item.percentage))}%`,
                            backgroundColor: isCompliant ? colors.accent : colors.warning,
                          },
                        ]}
                      />
                    </View>
                    <Text
                      variant="caption"
                      weight="800"
                      style={{
                        color: isCompliant ? colors.accent : colors.warning,
                        fontSize: 11,
                        marginLeft: 8,
                        minWidth: 38,
                        textAlign: 'right',
                      }}
                    >
                      {item.percentage.toFixed(1)}%
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Monthly Attendance Trends */}
          <View style={[styles.subSection, { marginTop: 14 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 6 }}>
              INSTITUTIONAL MONTHLY ATTENDANCE TREND
            </Text>
            <MonthlyAttendanceBarChart
              data={attendance.monthlyTrends}
              threshold={75}
            />
          </View>

          {/* Institutional Low Attendance Alert */}
          {attendance.lowAttendanceStudents.length > 0 && (
            <View
              style={[
                styles.warningBox,
                {
                  backgroundColor: colors.warningContainer,
                  borderColor: colors.warning,
                  borderRadius: borderRadius.sm,
                  marginTop: 14,
                },
              ]}
            >
              <View style={styles.warningTitleRow}>
                <Ionicons name="alert-circle-outline" size={16} color={colors.warning} />
                <Text
                  variant="caption"
                  weight="800"
                  style={{ color: colors.warning, marginLeft: 6, letterSpacing: 0.5 }}
                >
                  {'STUDENTS BELOW ATTENDANCE THRESHOLD (<75%)'}
                </Text>
              </View>

              {aggregateOnly && <Text>{attendance.lowAttendanceStudents.length} students below 75% attendance</Text>}
              {!aggregateOnly && attendance.lowAttendanceStudents.map((std) => (
                <View key={std.id} style={[styles.alertStudentRow, { borderTopColor: colors.border }]}>
                  <View style={{ flex: 1 }}>
                    <Text variant="bodySmall" weight="700" color="primary">
                      {std.name}
                    </Text>
                    <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>
                      Code: {std.studentCode} • {std.batchName} • {std.presentDays}/{std.totalDays} sessions
                    </Text>
                  </View>
                  <View style={[styles.alertPctBadge, { backgroundColor: colors.dangerContainer, borderColor: colors.danger }]}>
                    <Text variant="caption" weight="800" style={{ color: colors.danger, fontSize: 11 }}>
                      {std.percentage.toFixed(1)}%
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      )}

      {/* Tab 2: Institutional Academic Performance */}
      {activeTab === 'EXAMINATION' && (
        <View style={styles.tabContent}>
          {/* Institutional KPI Cards */}
          <View style={styles.kpiRow}>
            <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
              <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Overall Avg</Text>
              <Text variant="body" weight="800" color="primary">
                {examination.overallAverage.toFixed(1)}%
              </Text>
            </View>

            <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
              <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Highest Score</Text>
              <Text variant="body" weight="800" style={{ color: colors.accent }}>
                {examination.highestMarks}%
              </Text>
            </View>

            <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
              <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Lowest Score</Text>
              <Text variant="body" weight="800" style={{ color: colors.danger }}>
                {examination.lowestMarks}%
              </Text>
            </View>
          </View>

          {/* Institutional Score Distribution */}
          <View style={[styles.subSection, { marginTop: 12 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 4 }}>
              INSTITUTION-WIDE SCORE DISTRIBUTION
            </Text>
            <DistributionBarChart
              segments={examination.distribution}
              totalStudents={attendance.totalStudents}
            />
          </View>

          {/* Batch-wise Average Marks Comparison */}
          <View style={[styles.subSection, { marginTop: 14 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 6 }}>
              BATCH-WISE AVERAGE MARKS COMPARISON
            </Text>
            {filteredExamBatches.map((item) => (
              <View key={JSON.stringify([item.className, item.batchName])} style={styles.comparisonRow}>
                <View style={styles.comparisonMeta}>
                  <Text variant="bodySmall" weight="700" color="primary" numberOfLines={1}>
                    {item.batchName}
                  </Text>
                  <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>
                    {item.className} • Peak: {item.highestMarks}%
                  </Text>
                </View>
                <View style={styles.comparisonTrackContainer}>
                  <View style={[styles.comparisonTrack, { backgroundColor: colors.surfaceVariant }]}>
                    <View
                      style={[
                        styles.comparisonFill,
                        {
                          width: `${Math.min(100, Math.max(0, item.averageMarks))}%`,
                          backgroundColor: item.averageMarks >= 80 ? colors.accent : colors.textPrimary,
                        },
                      ]}
                    />
                  </View>
                  <Text
                    variant="caption"
                    weight="800"
                    style={{
                      color: item.averageMarks >= 80 ? colors.accent : colors.textPrimary,
                      fontSize: 11,
                      marginLeft: 8,
                      minWidth: 38,
                      textAlign: 'right',
                    }}
                  >
                    {item.averageMarks.toFixed(1)}%
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Exam-wise Progression Trend */}
          <View style={[styles.subSection, { marginTop: 14 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 4 }}>
              EXAMINATION-WISE AVERAGE MARKS TREND
            </Text>
            <MarksProgressionLineChart
              trendPoints={examTrendPoints}
              averageScore={examination.overallAverage}
              highestScore={examination.highestMarks}
            />
          </View>

          {/* Students Requiring Attention */}
          {examination.studentsAtRisk.length > 0 && (
            <View
              style={[
                styles.warningBox,
                {
                  backgroundColor: colors.dangerContainer,
                  borderColor: colors.danger,
                  borderRadius: borderRadius.sm,
                  marginTop: 14,
                },
              ]}
            >
              <View style={styles.warningTitleRow}>
                <Ionicons name="flag-outline" size={16} color={colors.danger} />
                <Text
                  variant="caption"
                  weight="800"
                  style={{ color: colors.danger, marginLeft: 6, letterSpacing: 0.5 }}
                >
                  {'FLAGGED STUDENTS REQUIRING ATTENTION (<60%)'}
                </Text>
              </View>

              {aggregateOnly && <Text>{examination.studentsAtRisk.length} students flagged for academic review</Text>}
              {!aggregateOnly && examination.studentsAtRisk.map((std) => (
                <View key={std.id} style={[styles.alertStudentRow, { borderTopColor: colors.border }]}>
                  <View style={{ flex: 1 }}>
                    <Text variant="bodySmall" weight="700" color="primary">
                      {std.name}
                    </Text>
                    <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>
                      Code: {std.studentCode} • {std.batchName} • Avg: {std.averageScore.toFixed(1)}%
                    </Text>
                  </View>
                  <View style={[styles.alertPctBadge, { backgroundColor: colors.dangerContainer, borderColor: colors.danger }]}>
                    <Text variant="caption" weight="800" style={{ color: colors.danger, fontSize: 11 }}>
                      {std.lastScore}% Last
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionHeader: {
    letterSpacing: 0.8,
    fontSize: 11,
  },
  filtersContainer: {
    padding: 10,
    borderWidth: 1,
    marginBottom: 12,
  },
  filterGroup: {},
  filterTitle: {
    letterSpacing: 0.5,
    fontSize: 10,
    marginBottom: 4,
  },
  filterPillsScroll: {
    flexDirection: 'row',
    gap: 6,
  },
  filterPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
  },
  toggleContainer: {
    flexDirection: 'row',
    padding: 3,
    marginBottom: 12,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    marginTop: 2,
  },
  subSection: {
    paddingTop: 8,
  },
  comparisonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  comparisonMeta: {
    flex: 1.2,
    paddingRight: 8,
  },
  comparisonTrackContainer: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  comparisonTrack: {
    flex: 1,
    height: 7,
    borderRadius: 3.5,
    overflow: 'hidden',
  },
  comparisonFill: {
    height: '100%',
    borderRadius: 3.5,
  },
  warningBox: {
    padding: 10,
    borderWidth: 1,
  },
  warningTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  alertStudentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
    borderTopWidth: 1,
  },
  alertPctBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  kpiCard: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
});

