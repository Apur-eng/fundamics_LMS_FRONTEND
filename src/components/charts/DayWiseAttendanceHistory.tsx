import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../theme';
import { Text } from '../common/Text';
import { DayAttendanceRecord } from '../../types/dashboard';

export interface DayWiseAttendanceHistoryProps {
  records: DayAttendanceRecord[];
  monthName?: string;
  onSelectDay?: (day: DayAttendanceRecord) => void;
}

export const DayWiseAttendanceHistory: React.FC<DayWiseAttendanceHistoryProps> = ({
  records = [],
  monthName = 'September 2026',
  onSelectDay,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  const [selectedRecord, setSelectedRecord] = useState<DayAttendanceRecord | null>(() => {
    return records.find((r) => r.status === 'PRESENT' || r.status === 'ABSENT') || records[0] || null;
  });

  const handleDayPress = (r: DayAttendanceRecord) => {
    setSelectedRecord(r);
    if (onSelectDay) {
      onSelectDay(r);
    }
  };

  const getStatusColor = (status: DayAttendanceRecord['status']) => {
    switch (status) {
      case 'PRESENT':
        return colors.iconEmerald;
      case 'ABSENT':
        return colors.danger;
      case 'LATE':
      case 'EXCUSED':
        return colors.warning;
      case 'OFF':
      case 'HOLIDAY':
      default:
        return colors.textMuted;
    }
  };

  const getStatusBg = (status: DayAttendanceRecord['status']) => {
    switch (status) {
      case 'PRESENT':
        return colors.iconEmeraldBg;
      case 'ABSENT':
        return colors.dangerContainer;
      case 'LATE':
      case 'EXCUSED':
        return colors.warningContainer;
      case 'OFF':
      case 'HOLIDAY':
      default:
        return colors.surfaceVariant;
    }
  };

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <View style={styles.container}>
      {/* Active Day Detail Card */}
      {selectedRecord && (
        <View
          style={[
            styles.selectedCard,
            {
              backgroundColor: getStatusBg(selectedRecord.status),
              borderColor: getStatusColor(selectedRecord.status),
              borderRadius: borderRadius.md,
              padding: spacing.sm,
              marginBottom: spacing.sm,
            },
          ]}
        >
          <View style={styles.selectedRow}>
            <View style={{ flex: 1 }}>
              <Text variant="bodySmall" weight="700" style={{ color: getStatusColor(selectedRecord.status) }}>
                {daysOfWeek[selectedRecord.dayOfWeek]}, {selectedRecord.date}
              </Text>
              <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                Status: {selectedRecord.status}
                {selectedRecord.remarks ? ` • ${selectedRecord.remarks}` : ''}
              </Text>
            </View>
            <View
              style={[
                styles.statusIconCircle,
                { backgroundColor: colors.surface, borderColor: getStatusColor(selectedRecord.status) },
              ]}
            >
              <Ionicons
                name={
                  selectedRecord.status === 'PRESENT'
                    ? 'checkmark'
                    : selectedRecord.status === 'ABSENT'
                    ? 'close'
                    : 'remove'
                }
                size={16}
                color={getStatusColor(selectedRecord.status)}
              />
            </View>
          </View>
        </View>
      )}

      {/* Horizontal Day Chips Scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {records.map((r, idx) => {
          const isSelected = selectedRecord?.date === r.date;
          const statusColor = getStatusColor(r.status);
          const statusBg = getStatusBg(r.status);

          return (
            <TouchableOpacity
              key={r.date || `day-${idx}`}
              onPress={() => handleDayPress(r)}
              activeOpacity={0.7}
              style={[
                styles.dayChip,
                {
                  backgroundColor: statusBg,
                  borderColor: isSelected ? colors.primary : statusColor,
                  borderWidth: isSelected ? 2 : 1,
                  borderRadius: borderRadius.sm,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Day ${r.dayNumber}: ${r.status}`}
            >
              <Text variant="caption" color="secondary" style={{ fontSize: 9.5 }}>
                {daysOfWeek[r.dayOfWeek]}
              </Text>
              <Text
                variant="bodySmall"
                weight={isSelected ? '800' : '600'}
                style={{ color: statusColor, marginVertical: 1 }}
              >
                {r.dayNumber}
              </Text>
              <View style={[styles.miniDot, { backgroundColor: statusColor }]} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  selectedCard: {
    borderWidth: 1,
  },
  selectedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingVertical: 4,
    gap: 6,
  },
  dayChip: {
    width: 38,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  miniDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});

