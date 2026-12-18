import { shadows as surfaceElevation } from '../../../theme/shadows';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { RecentResultItem } from '../../../types/dashboard';

export interface StudentRecentResultsCardProps {
  results: RecentResultItem[];
  onSelectResult: (item: RecentResultItem) => void;
  onViewAll: () => void;
}

export const StudentRecentResultsCard: React.FC<StudentRecentResultsCardProps> = ({
  results = [],
  onSelectResult,
  onViewAll,
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    }
    return dateStr;
  };

  const getScoreColor = (scorePct: number) => {
    if (scorePct >= 90) return colors.distinction;
    if (scorePct >= 75) return colors.accent;
    if (scorePct >= 50) return colors.navy;
    return colors.danger;
  };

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
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.titleWithIcon}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: colors.iconBlueBg },
            ]}
          >
            <Ionicons name="document-text-outline" size={17} color={colors.iconBlue} />
          </View>
          <View>
            <Text
              variant="caption"
              weight="700"
              style={[styles.sectionHeader, { color: colors.iconBlue }]}
            >
              RECENT EXAMINATION RESULTS
            </Text>
            <Text variant="bodySmall" color="secondary" weight="500">
              Evaluated Assessments & Scorecards
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onViewAll}
          activeOpacity={0.7}
          style={styles.actionLink}
          accessibilityRole="button"
          accessibilityLabel="View all examination results"
        >
          <Text variant="caption" color="primary" weight="700">
            View All →
          </Text>
        </TouchableOpacity>
      </View>

      {/* Results List */}
      {results.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text variant="bodySmall" color="muted">
            No recent examination results recorded yet.
          </Text>
        </View>
      ) : (
        <View style={styles.listContainer}>
          {results.slice(0, 3).map((item, index) => {
            const maxMarks = item.maxScore || 100;
            const percentage = maxMarks > 0 ? (item.score / maxMarks) * 100 : item.score;
            const scoreColor = getScoreColor(percentage);

            return (
              <TouchableOpacity
                key={item.id || `res-${index}`}
                style={[
                  styles.resultRow,
                  {
                    borderBottomColor: colors.border,
                    borderBottomWidth: index < Math.min(results.length, 3) - 1 ? 1 : 0,
                  },
                ]}
                onPress={() => onSelectResult(item)}
                activeOpacity={0.7}
              >
                <View style={styles.itemLeft}>
                  <Text variant="body" weight="700" color="primary" numberOfLines={1}>
                    {item.testName}
                  </Text>
                  <View style={styles.subMetaRow}>
                    <Text variant="caption" color="secondary" style={{ fontSize: 11 }}>
                      {formatDate(item.date)}
                    </Text>
                    {item.subject && (
                      <>
                        <Text variant="caption" color="muted" style={{ marginHorizontal: 4 }}>•</Text>
                        <Text variant="caption" color="muted" style={{ fontSize: 11 }}>
                          {item.subject}
                        </Text>
                      </>
                    )}
                    {item.hasDocument && (
                      <View style={[styles.docBadge, { backgroundColor: colors.surfaceVariant }]}>
                        <Ionicons name="document-attach-outline" size={10} color={colors.navy} />
                        <Text variant="caption" color="primary" style={{ fontSize: 9, marginLeft: 2 }}>
                          PDF
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                <View style={styles.scoreBlock}>
                  <View
                    style={[
                      styles.scoreBadge,
                      {
                        backgroundColor: percentage >= 75 ? colors.accentContainer : colors.surfaceVariant,
                        borderColor: percentage >= 75 ? 'rgba(22, 133, 117, 0.3)' : colors.border,
                      },
                    ]}
                  >
                    <Text
                      variant="caption"
                      weight="800"
                      style={{ color: scoreColor, fontSize: 12 }}
                    >
                      {percentage.toFixed(0)}%
                    </Text>
                  </View>
                  <Text variant="caption" color="muted" style={{ fontSize: 10, marginTop: 2 }}>
                    {item.score}/{maxMarks}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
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
    marginBottom: 8,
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
  actionLink: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  emptyContainer: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  listContainer: {
    marginTop: 2,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  itemLeft: {
    flex: 1,
    marginRight: 12,
  },
  subMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  docBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
    marginLeft: 6,
  },
  scoreBlock: {
    alignItems: 'flex-end',
  },
  scoreBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
});
