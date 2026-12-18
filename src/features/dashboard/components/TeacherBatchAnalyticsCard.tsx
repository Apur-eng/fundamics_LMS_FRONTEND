import { shadows as surfaceElevation } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { Badge } from '../../../components/common/Badge';
import { CircularProgressChart } from '../../../components/charts/CircularProgressChart';
import { MonthlyAttendanceBarChart } from '../../../components/charts/MonthlyAttendanceBarChart';
import { MarksProgressionLineChart } from '../../../components/charts/MarksProgressionLineChart';
import { DistributionBarChart } from '../../../components/charts/DistributionBarChart';
import { TeacherBatchAnalytics, PerformanceTrendPoint } from '../../../types/dashboard';

export interface TeacherBatchAnalyticsCardProps {
  batches: TeacherBatchAnalytics[];
}

export const TeacherBatchAnalyticsCard: React.FC<TeacherBatchAnalyticsCardProps> = ({
  batches = [],
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  const [selectedBatchId, setSelectedBatchId] = useState<string>(
    batches.length > 0 ? batches[0].batchId : ''
  );
  const [activeTab, setActiveTab] = useState<'ATTENDANCE' | 'EXAMINATION'>('ATTENDANCE');

  if (!batches || batches.length === 0) {
    return null;
  }

  const currentBatch = batches.find(b => b.batchId === selectedBatchId) || batches[0];

  // Map exam progression to trend points for line chart
  const progressionTrendPoints: PerformanceTrendPoint[] = currentBatch.examination.progression.map((p, idx) => ({
    id: p.examId,
    label: `T${idx + 1}`,
    testName: p.examName,
    score: p.averageScore,
    maxScore: 100,
    percentage: p.averageScore,
    date: p.date,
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
      {/* Section Header */}
      <View style={styles.headerRow}>
        <View style={styles.titleWithIcon}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: colors.iconBlueBg },
            ]}
          >
            <Ionicons name="school-outline" size={17} color={colors.iconBlue} />
          </View>
          <View>
            <Text
              variant="caption"
              weight="700"
              style={[styles.sectionHeader, { color: colors.iconBlue }]}
            >
              FACULTY BATCH ACADEMIC ANALYTICS
            </Text>
            <Text variant="bodySmall" color="secondary" weight="500">
              Assigned Cohort Performance & Compliance
            </Text>
          </View>
        </View>
      </View>

      {/* Batch Selector Pills */}
      <Text variant="caption" color="secondary" weight="700" style={styles.batchSelectorLabel}>
        SELECT ASSIGNED BATCH
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.batchPillsScroll}
      >
        {batches.map((batch) => {
          const isSelected = batch.batchId === currentBatch.batchId;
          return (
            <TouchableOpacity
              key={batch.batchId}
              style={[
                styles.batchPill,
                {
                  backgroundColor: isSelected ? colors.primary : colors.surfaceVariant,
                  borderColor: isSelected ? colors.primary : colors.border,
                  borderRadius: borderRadius.sm,
                },
              ]}
              onPress={() => setSelectedBatchId(batch.batchId)}
              activeOpacity={0.7}
            >
              <Text
                variant="caption"
                weight="700"
                style={{
                  color: isSelected ? '#FFFFFF' : colors.textPrimary,
                  fontSize: 12,
                }}
              >
                {batch.batchName}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Selected Batch Meta Box */}
      <View
        style={[
          styles.batchMetaBox,
          {
            backgroundColor: colors.surfaceVariant,
            borderRadius: borderRadius.sm,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.metaItem}>
          <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Cohort</Text>
          <Text variant="bodySmall" weight="700" color="primary">
            {currentBatch.className}
          </Text>
        </View>
        <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
        <View style={styles.metaItem}>
          <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Enrolled</Text>
          <Text variant="bodySmall" weight="700" color="primary">
            {currentBatch.totalStudents} Students
          </Text>
        </View>
        <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
        <View style={styles.metaItem}>
          <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Present Today</Text>
          <Text variant="bodySmall" weight="700" style={{ color: colors.accent }}>
            {currentBatch.attendance.presentToday} / {currentBatch.totalStudents}
          </Text>
        </View>
      </View>

      {/* Analytics Category Toggle */}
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
              styles.toggleBtnActive,
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          onPress={() => setActiveTab('ATTENDANCE')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="calendar-outline"
            size={13}
            color={activeTab === 'ATTENDANCE' ? colors.navy : colors.textSecondary}
            style={{ marginRight: 5 }}
          />
          <Text
            variant="caption"
            weight={activeTab === 'ATTENDANCE' ? '700' : '600'}
            style={{
              color: activeTab === 'ATTENDANCE' ? colors.navy : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Attendance Insights
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleBtn,
            activeTab === 'EXAMINATION' && [
              styles.toggleBtnActive,
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          onPress={() => setActiveTab('EXAMINATION')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="ribbon-outline"
            size={13}
            color={activeTab === 'EXAMINATION' ? colors.navy : colors.textSecondary}
            style={{ marginRight: 5 }}
          />
          <Text
            variant="caption"
            weight={activeTab === 'EXAMINATION' ? '700' : '600'}
            style={{
              color: activeTab === 'EXAMINATION' ? colors.navy : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Examination & Marks
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab 1: Attendance Analytics */}
      {activeTab === 'ATTENDANCE' && (
        <View style={styles.tabContent}>
          {/* Circular Progress Gauge */}
          <CircularProgressChart
            percentage={currentBatch.attendance.overallPercentage}
            totalDays={currentBatch.totalStudents}
            presentDays={currentBatch.attendance.presentToday}
            absentDays={currentBatch.attendance.absentToday}
            label={`${currentBatch.batchName} Rate`}
            threshold={75}
          />

          {/* Daily Attendance Trends (Mon - Sat) */}
          <View style={[styles.subSection, { marginTop: 14 }]}>
            <View style={styles.subSectionHeader}>
              <Text variant="caption" weight="700" color="primary">
                DAILY ATTENDANCE TREND (THIS WEEK)
              </Text>
              <Text variant="caption" color="muted" style={{ fontSize: 10 }}>
                Target: 75%+
              </Text>
            </View>

            <View style={styles.dailyTrendRow}>
              {currentBatch.attendance.dailyTrends.map((d) => {
                const isCompliant = d.percentage >= 75;
                return (
                  <View key={d.day} style={styles.dailyCol}>
                    <Text variant="caption" weight="700" style={{ fontSize: 10, color: isCompliant ? colors.accent : colors.warning }}>
                      {d.percentage.toFixed(0)}%
                    </Text>
                    <View style={[styles.dailyBarTrack, { backgroundColor: colors.surfaceVariant }]}>
                      <View
                        style={[
                          styles.dailyBarFill,
                          {
                            height: `${Math.min(100, Math.max(10, d.percentage))}%`,
                            backgroundColor: isCompliant ? colors.accent : colors.warning,
                          },
                        ]}
                      />
                    </View>
                    <Text variant="caption" color="secondary" weight="600" style={{ fontSize: 10, marginTop: 4 }}>
                      {d.day}
                    </Text>
                    <Text variant="caption" color="muted" style={{ fontSize: 8 }}>
                      {d.present}P
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Monthly Attendance Trends */}
          <View style={[styles.subSection, { marginTop: 16 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 6 }}>
              MONTHLY ATTENDANCE PROGRESSION
            </Text>
            <MonthlyAttendanceBarChart
              data={currentBatch.attendance.monthlyTrends}
              threshold={75}
            />
          </View>

          {/* Low Attendance Student Warning List */}
          {currentBatch.attendance.lowAttendanceStudents.length > 0 && (
            <View
              style={[
                styles.warningBox,
                {
                  backgroundColor: colors.warningContainer,
                  borderColor: 'rgba(183, 121, 31, 0.3)',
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
                  {'ATTENDANCE ALERT (<75% THRESHOLD)'}
                </Text>
              </View>

              {currentBatch.attendance.lowAttendanceStudents.map((std) => (
                <View key={std.id} style={styles.alertStudentRow}>
                  <View style={{ flex: 1 }}>
                    <Text variant="bodySmall" weight="700" color="primary">
                      {std.name}
                    </Text>
                    <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>
                      Code: {std.studentCode} • {std.presentDays}/{std.totalDays} sessions
                    </Text>
                  </View>
                  <View style={[styles.alertPctBadge, { backgroundColor: '#FEE2E2', borderColor: '#F87171' }]}>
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

      {/* Tab 2: Examination & Academic Analytics */}
      {activeTab === 'EXAMINATION' && (
        <View style={styles.tabContent}>
          {/* KPI Cards Row */}
          <View style={styles.kpiRow}>
            <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
              <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Batch Avg</Text>
              <Text variant="body" weight="800" color="primary">
                {currentBatch.examination.averageMarks.toFixed(1)}%
              </Text>
            </View>

            <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
              <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Peak Score</Text>
              <Text variant="body" weight="800" style={{ color: colors.accent }}>
                {currentBatch.examination.highestMarks}%
              </Text>
            </View>

            <View style={[styles.kpiCard, { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs }]}>
              <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>Lowest Score</Text>
              <Text variant="body" weight="800" style={{ color: colors.danger }}>
                {currentBatch.examination.lowestMarks}%
              </Text>
            </View>
          </View>

          {/* Performance Distribution Chart */}
          <View style={[styles.subSection, { marginTop: 12 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 4 }}>
              COHORT PERFORMANCE DISTRIBUTION
            </Text>
            <DistributionBarChart
              segments={currentBatch.examination.distribution}
              totalStudents={currentBatch.totalStudents}
            />
          </View>

          {/* Marks Progression Line Chart across exams */}
          <View style={[styles.subSection, { marginTop: 14 }]}>
            <Text variant="caption" weight="700" color="primary" style={{ marginBottom: 4 }}>
              BATCH AVERAGE MARKS PROGRESSION
            </Text>
            <MarksProgressionLineChart
              trendPoints={progressionTrendPoints}
              averageScore={currentBatch.examination.averageMarks}
              highestScore={currentBatch.examination.highestMarks}
            />
          </View>

          {/* At-Risk Students List */}
          {currentBatch.examination.studentsAtRisk.length > 0 && (
            <View
              style={[
                styles.warningBox,
                {
                  backgroundColor: colors.dangerContainer,
                  borderColor: 'rgba(196, 61, 75, 0.3)',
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
                  {'STUDENTS REQUIRING ATTENTION (<60% OR DECLINING)'}
                </Text>
              </View>

              {currentBatch.examination.studentsAtRisk.map((std) => (
                <View key={std.id} style={styles.alertStudentRow}>
                  <View style={{ flex: 1 }}>
                    <Text variant="bodySmall" weight="700" color="primary">
                      {std.name}
                    </Text>
                    <Text variant="caption" color="secondary" style={{ fontSize: 10 }}>
                      Code: {std.studentCode} • Avg: {std.averageScore.toFixed(1)}% • Last: {std.lastScore}%
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.alertPctBadge,
                      {
                        backgroundColor: std.status === 'DECLINING' ? '#FEF3C7' : '#FEE2E2',
                        borderColor: std.status === 'DECLINING' ? '#F59E0B' : '#F87171',
                      },
                    ]}
                  >
                    <Text
                      variant="caption"
                      weight="800"
                      style={{
                        color: std.status === 'DECLINING' ? colors.warning : colors.danger,
                        fontSize: 10,
                      }}
                    >
                      {std.status === 'DECLINING' ? 'Declining' : 'At-Risk'}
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
    ...surfaceElevation.sm,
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
  batchSelectorLabel: {
    letterSpacing: 0.5,
    fontSize: 10,
    marginBottom: 6,
  },
  batchPillsScroll: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 8,
  },
  batchPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
  },
  batchMetaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    marginVertical: 10,
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaDivider: {
    width: 1,
    height: 24,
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
  toggleBtnActive: {
    ...surfaceElevation.sm,
  },
  tabContent: {
    marginTop: 2,
  },
  subSection: {
    paddingTop: 8,
  },
  subSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dailyTrendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 110,
    paddingHorizontal: 8,
  },
  dailyCol: {
    flex: 1,
    alignItems: 'center',
  },
  dailyBarTrack: {
    width: 14,
    height: 60,
    borderRadius: 3,
    justifyContent: 'flex-end',
    marginVertical: 4,
    overflow: 'hidden',
  },
  dailyBarFill: {
    width: '100%',
    borderRadius: 3,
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
    borderTopColor: 'rgba(0,0,0,0.05)',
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
