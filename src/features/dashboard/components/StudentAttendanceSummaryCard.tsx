import { shadows as surfaceElevation } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { CircularProgressChart } from '../../../components/charts/CircularProgressChart';
import { DayWiseAttendanceHistory } from '../../../components/charts/DayWiseAttendanceHistory';
import { DayAttendanceRecord } from '../../../types/dashboard';

export interface StudentAttendanceSummaryCardProps {
  percentage: number;
  presentDays: number;
  totalDays: number;
  status?: 'EXCELLENT' | 'GOOD' | 'WARNING';
  onViewDetails: () => void;
  dayWiseRecords?: DayAttendanceRecord[];
}

export const StudentAttendanceSummaryCard: React.FC<StudentAttendanceSummaryCardProps> = ({
  percentage,
  presentDays,
  totalDays,
  status,
  onViewDetails,
  dayWiseRecords = [],
}) => {
  const { colors, spacing, borderRadius } = useTheme();
  const [activeTab, setActiveTab] = useState<'OVERALL' | 'HISTORY'>('OVERALL');

  const absentDays = Math.max(0, totalDays - presentDays);
  const isCompliant = percentage >= 75;

  const statusLabel =
    status === 'EXCELLENT' || percentage >= 90
      ? 'Exemplary'
      : status === 'WARNING' || percentage < 75
      ? 'Below Threshold'
      : 'Compliant';

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: borderRadius.md,
          padding: spacing.cardPadding,
          marginBottom: 14,
        },
      ]}
    >
      {/* Header Row */}
      <View style={styles.headerRow}>
        <View style={styles.titleWithIcon}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: colors.iconEmeraldBg },
            ]}
          >
            <Ionicons name="calendar-outline" size={17} color={colors.iconEmerald} />
          </View>
          <View>
            <Text
              variant="caption"
              weight="700"
              style={[styles.sectionHeader, { color: colors.iconEmerald }]}
            >
              ATTENDANCE OVERVIEW
            </Text>
            <Text variant="bodySmall" color="secondary" weight="500">
              Institutional Session Compliance
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: isCompliant ? colors.accentContainer : colors.warningContainer,
                borderColor: isCompliant ? 'rgba(22, 133, 117, 0.3)' : 'rgba(183, 121, 31, 0.3)',
              },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isCompliant ? colors.accent : colors.warning },
              ]}
            />
            <Text
              variant="caption"
              style={[
                styles.statusBadgeText,
                { color: isCompliant ? colors.accent : colors.warning },
              ]}
              weight="700"
            >
              {statusLabel}
            </Text>
          </View>

          <TouchableOpacity
            onPress={onViewDetails}
            activeOpacity={0.7}
            style={styles.actionLink}
            accessibilityRole="button"
            accessibilityLabel="View full attendance ledger"
          >
            <Text variant="caption" color="primary" weight="700">
              Ledger →
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Segmented View Switcher: Overall vs Day-wise */}
      <View
        style={[
          styles.toggleContainer,
          { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.xs },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.toggleBtn,
            activeTab === 'OVERALL' && [
              styles.toggleBtnActive,
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          onPress={() => setActiveTab('OVERALL')}
          activeOpacity={0.7}
        >
          <Text
            variant="caption"
            weight={activeTab === 'OVERALL' ? '700' : '600'}
            style={{
              color: activeTab === 'OVERALL' ? colors.navy : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Overall Gauge
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleBtn,
            activeTab === 'HISTORY' && [
              styles.toggleBtnActive,
              { backgroundColor: colors.surface, borderRadius: borderRadius.xs },
            ],
          ]}
          onPress={() => setActiveTab('HISTORY')}
          activeOpacity={0.7}
        >
          <Text
            variant="caption"
            weight={activeTab === 'HISTORY' ? '700' : '600'}
            style={{
              color: activeTab === 'HISTORY' ? colors.navy : colors.textSecondary,
              fontSize: 11,
            }}
          >
            Day-wise Log ({dayWiseRecords.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content depending on selected tab */}
      {activeTab === 'OVERALL' ? (
        <View style={styles.tabContent}>
          <CircularProgressChart
            percentage={percentage}
            presentDays={presentDays}
            totalDays={totalDays}
            absentDays={absentDays}
            threshold={75}
          />
        </View>
      ) : (
        <View style={styles.tabContent}>
          <DayWiseAttendanceHistory records={dayWiseRecords} />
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginRight: 4,
  },
  statusBadgeText: {
    fontSize: 9,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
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
  actionLink: {
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  toggleContainer: {
    flexDirection: 'row',
    padding: 3,
    marginBottom: 12,
  },
  toggleBtn: {
    flex: 1,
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
});
