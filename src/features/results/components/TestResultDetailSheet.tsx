import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { Badge } from '../../../components/common/Badge';
import { ModalSheet } from '../../../components/common/ModalSheet';
import { RecentResultItem } from '../../../types/dashboard';
import { studentService } from '../../../services/api/studentService';

export interface TestResultDetailSheetProps {
  visible: boolean;
  onClose: () => void;
  result: RecentResultItem | null;
  onDownloadDocument?: (resultId: string, filename?: string) => Promise<void> | void;
  onViewDocument?: (resultId: string) => Promise<void> | void;
}

export const TestResultDetailSheet: React.FC<TestResultDetailSheetProps> = ({
  visible,
  onClose,
  result,
  onDownloadDocument,
  onViewDocument,
}) => {
  const { colors, spacing, borderRadius } = useTheme();
  const [downloading, setDownloading] = useState(false);
  const [viewing, setViewing] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);
  const [loadingResultId, setLoadingResultId] = useState<string | null>(null);

  if (!result) return null;

  const hasMarks = Number.isFinite(result.score) && result.score >= 0 && Number.isFinite(result.maxScore) && result.maxScore > 0;
  const percentage = hasMarks ? Math.round((result.score / result.maxScore) * 100) : null;
  const isDistinction = percentage !== null && percentage >= 90;

  const dateObj = new Date(result.date);
  const dateFormatted = !isNaN(dateObj.getTime())
    ? dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : result.date;

  const handleDownload = async () => {
    if (!result.resultId || downloading) return;
    try {
      setDownloading(true);
      setDocError(null);
      if (onDownloadDocument) {
        await onDownloadDocument(result.resultId, result.documentFilename || undefined);
      } else {
        await studentService.downloadResultDocument(result.resultId, result.documentFilename || undefined);
      }
    } catch (err: any) {
      setDocError(err?.message || 'Unable to download scorecard');
    } finally {
      setDownloading(false);
    }
  };

  const handleView = async () => {
    if (!result.resultId || viewing) return;
    try {
      setViewing(true);
      setDocError(null);
      if (onViewDocument) {
        await onViewDocument(result.resultId);
      } else {
        await studentService.viewResultDocument(result.resultId);
      }
    } catch (err: any) {
      setDocError(err?.message || 'Unable to preview scorecard');
    } finally {
      setViewing(false);
    }
  };

  const handleViewCopy = async (resultId: string, subjectName?: string) => {
    if (loadingResultId) return;

    try {
      setLoadingResultId(resultId);
      const url = await studentService.fetchResultDocumentAsUrl(resultId);

      if (Platform.OS === 'web') {
        if (typeof window !== 'undefined') {
          const opened = window.open(url, '_blank');
          if (!opened && typeof document !== 'undefined') {
            const anchor = document.createElement('a');
            anchor.href = url;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
          }
        } else {
          await Linking.openURL(url);
        }
      } else {
        const canOpen = await Linking.canOpenURL(url).catch(() => false);
        if (canOpen) {
          await Linking.openURL(url);
        } else {
          await Linking.openURL(url).catch(() => {
            Alert.alert(
              'Cannot Open File',
              'Your mobile device does not have an application configured to open this document format.'
            );
          });
        }
      }
    } catch (err: any) {
      console.warn('[ViewCopy] Error opening copy:', err);
      Alert.alert(
        'Unable to Open Copy',
        err?.message ||
          `Could not retrieve the evaluated copy for ${subjectName || 'this subject'}. Please verify your network connection or contact academic administration.`
      );
    } finally {
      setLoadingResultId(null);
    }
  };

  const hasAnyDocument = result.subjectResults?.some((s) => s.hasDocument) ?? false;

  return (
    <ModalSheet visible={visible} onClose={onClose} title="Assessment details">
      <ScrollView bounces={false} contentContainerStyle={styles.content}>

        {/* Test Name & Date */}
        <View style={styles.headerBlock}>
          <Text variant="h2" color="primary" weight="700">{result.testName}</Text>
          <Text variant="bodySmall" color="secondary" style={{ marginTop: 4 }}>
            {dateFormatted ? 'Evaluated on ' + dateFormatted : 'Assessment date unavailable'}
          </Text>
          {result.subject && (
            <Text variant="caption" color="muted" style={{ marginTop: 2 }}>
              Subject: {result.subject}
            </Text>
          )}
        </View>

        {/* Big Score Card */}
        <View
          style={[
            styles.scoreCard,
            {
              backgroundColor: colors.surfaceVariant,
              borderRadius: borderRadius.lg,
              padding: spacing.cardPadding,
              marginVertical: spacing.md,
            },
          ]}
        >
          <Text variant="caption" color="secondary" weight="700" style={{ letterSpacing: 0.8 }}>
            Final score
          </Text>
          <View style={styles.scoreRow}>
            <Text variant="hero" color="primary" weight="700" style={{ fontSize: 36, lineHeight: 42 }}>
              {hasMarks ? result.score : '—'}
            </Text>
            <Text variant="h3" color="muted" weight="600" style={{ marginLeft: 6, marginBottom: 4 }}>
              / {Number.isFinite(result.maxScore) && result.maxScore > 0 ? result.maxScore : '—'}
            </Text>
          </View>
          <View style={styles.badgeRow}>
            <Text weight="600">
              {percentage === null ? 'Percentage unavailable' : percentage + '% score'}
            </Text>
            {isDistinction && (
              <Badge label="Distinction" variant="distinction" size="md" style={{ marginLeft: spacing.sm }} />
            )}
          </View>
        </View>

        {!!result.subjectMarks?.length && !(result.subjectResults && result.subjectResults.length > 0) && <View style={{ gap: spacing.sm, marginBottom: spacing.lg }}>
          <Text variant="h3">Subject results</Text>
          {result.subjectMarks.map(row => <View key={row.id} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.border }}>
            <Text style={{ flex: 1 }}>{row.name}</Text><Text weight="600">{row.score} / {row.possible}</Text>
          </View>)}
        </View>}
        {/* Attached Scorecard Document Box (if present) */}
        {result.hasDocument && result.resultId && (
          <View
            style={[
              styles.documentBox,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: borderRadius.md,
                padding: spacing.cardPadding,
                marginBottom: spacing.md,
              },
            ]}
          >
            <View style={styles.docHeader}>
              <View style={[styles.docIcon, { borderRadius: borderRadius.sm }]}>
                <Ionicons name="document-text" size={18} color="#DC2626" />
                <Text style={styles.docIconText}>PDF</Text>
              </View>

              <View style={{ flex: 1, marginHorizontal: 10 }}>
                <Text variant="bodySmall" color="primary" weight="700" numberOfLines={1}>
                  {result.documentFilename || `${result.testName} Scorecard.pdf`}
                </Text>
                <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                  Official Verified Scorecard Document
                </Text>
              </View>
            </View>

            {docError && (
              <Text variant="caption" color="danger" style={{ marginTop: 6 }}>
                {docError}
              </Text>
            )}

            <View style={styles.docActionsRow}>
              <TouchableOpacity
                onPress={handleView}
                activeOpacity={0.7}
                disabled={viewing || downloading}
                style={[
                  styles.docBtn,
                  {
                    backgroundColor: colors.surfaceVariant,
                    borderColor: colors.borderLight,
                    borderRadius: borderRadius.sm,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Preview Scorecard PDF"
              >
                {viewing ? (
                  <ActivityIndicator size="small" color={colors.violet} />
                ) : (
                  <>
                    <Ionicons name="eye-outline" size={15} color={colors.textPrimary} style={{ marginRight: 6 }} />
                    <Text variant="caption" color="primary" weight="600">
                      Preview Document
                    </Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleDownload}
                activeOpacity={0.7}
                disabled={viewing || downloading}
                style={[
                  styles.docBtn,
                  {
                    backgroundColor: colors.navy,
                    borderRadius: borderRadius.sm,
                    marginLeft: 8,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Download Scorecard PDF"
              >
                {downloading ? (
                  <ActivityIndicator size="small" color={colors.onPrimary} />
                ) : (
                  <>
                    <Ionicons name="download-outline" size={15} color={colors.onPrimary} style={{ marginRight: 6 }} />
                    <Text variant="caption" weight="700" style={{ color: colors.onPrimary }}>
                      Download PDF
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}

        {result.subjectResults && result.subjectResults.length > 0 && (
          <View
            style={[
              styles.uploadsSection,
              { borderColor: colors.border, borderRadius: borderRadius.lg, marginBottom: spacing.md },
            ]}
          >
            <View
              style={[
                styles.uploadsSectionHeader,
                {
                  backgroundColor: colors.surfaceVariant,
                  borderTopLeftRadius: borderRadius.lg,
                  borderTopRightRadius: borderRadius.lg,
                  padding: spacing.sm,
                  paddingHorizontal: spacing.cardPadding,
                },
              ]}
            >
              <View
                style={[
                  styles.sectionIconBox,
                  { backgroundColor: colors.primaryContainer, borderRadius: borderRadius.sm },
                ]}
              >
                <Ionicons name="documents-outline" size={14} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 6 }}>
                <Text variant="caption" color="secondary" weight="700" style={{ letterSpacing: 0.8 }}>
                  SUBJECT RESULTS &amp; UPLOADED COPIES
                </Text>
                <Text variant="caption" color="muted" style={{ marginTop: 1, fontSize: 10 }}>
                  {hasAnyDocument
                    ? 'Tap "View Copy" to open your scanned answer sheet'
                    : 'No copies uploaded by faculty yet'}
                </Text>
              </View>
              {hasAnyDocument && <Badge label="Available" variant="success" size="sm" />}
            </View>

            {result.subjectResults.map((sub, idx) => {
              const isLast = idx === result.subjectResults!.length - 1;
              const subPct = Math.round(sub.percentage);
              const subIsDistinction = subPct >= 90;
              const isLoadingThis = loadingResultId === sub.resultId;

              return (
                <View
                  key={sub.resultId}
                  style={[
                    styles.subjectRow,
                    { paddingHorizontal: spacing.cardPadding, paddingVertical: spacing.sm },
                    !isLast && { borderBottomColor: colors.borderLight, borderBottomWidth: 1 },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text variant="body" color="primary" weight="600" numberOfLines={1}>
                      {sub.subjectName}
                    </Text>
                    <View style={styles.marksRow}>
                      <Text variant="caption" color="primary" weight="700">{sub.marksObtained}</Text>
                      <Text variant="caption" color="muted">/{sub.maxMarks}</Text>
                      <Badge
                        label={`${subPct}%`}
                        variant={subIsDistinction ? 'distinction' : 'accent'}
                        size="sm"
                        style={{ marginLeft: 6 }}
                      />
                      {sub.grade && (
                        <View
                          style={[
                            styles.gradePill,
                            { backgroundColor: colors.primaryContainer, borderRadius: borderRadius.sm, marginLeft: 5 },
                          ]}
                        >
                          <Text variant="caption" color="primary" weight="700" style={{ fontSize: 10 }}>
                            {sub.grade}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>

                  {sub.hasDocument ? (
                    <TouchableOpacity
                      onPress={() => handleViewCopy(sub.resultId, sub.subjectName)}
                      activeOpacity={0.75}
                      disabled={loadingResultId !== null}
                      style={[
                        styles.viewCopyBtn,
                        {
                          backgroundColor: isLoadingThis ? colors.surfaceVariant : colors.primaryContainer,
                          borderRadius: borderRadius.full,
                          borderColor: colors.primary,
                          opacity: loadingResultId !== null && !isLoadingThis ? 0.6 : 1,
                        },
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`View uploaded copy for ${sub.subjectName}`}
                    >
                      {isLoadingThis ? (
                        <>
                          <ActivityIndicator
                            size="small"
                            color={colors.primary}
                            style={{ width: 14, height: 14, marginRight: 4 }}
                          />
                          <Text variant="caption" color="primary" weight="700" style={{ fontSize: 11 }}>
                            Opening...
                          </Text>
                        </>
                      ) : (
                        <>
                          <Ionicons name="eye-outline" size={13} color={colors.primary} />
                          <Text variant="caption" color="primary" weight="700" style={{ marginLeft: 4, fontSize: 11 }}>
                            View Copy
                          </Text>
                        </>
                      )}
                    </TouchableOpacity>
                  ) : (
                    <View
                      style={[
                        styles.noCopyIndicator,
                        { backgroundColor: colors.surfaceVariant, borderRadius: borderRadius.full },
                      ]}
                    >
                      <Ionicons name="cloud-offline-outline" size={12} color={colors.textMuted} />
                      <Text variant="caption" color="muted" style={{ marginLeft: 3, fontSize: 10 }}>
                        Not uploaded
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* Academic Programme Metadata */}
        <View style={[styles.metaContainer, { borderTopColor: colors.borderLight, paddingTop: spacing.md }]}>
          <View style={styles.metaRow}>
            <Text variant="caption" color="muted">Examination Standard:</Text>
            <Text variant="caption" color="primary" weight="600">Fundamics Board Simulation Series</Text>
          </View>
          <View style={[styles.metaRow, { marginTop: 6 }]}>
            <Text variant="caption" color="muted">Verification Status:</Text>
            <Text variant="caption" color="success" weight="600">Official Faculty Verified</Text>
          </View>
        </View>

      </ScrollView>
    </ModalSheet>
  );
};

const styles = StyleSheet.create({
  content: { paddingBottom: 24 },
  headerBlock: {},
  scoreCard: { alignItems: 'center' },
  scoreRow: { flexDirection: 'row', alignItems: 'baseline', marginVertical: 8 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  uploadsSection: { borderWidth: 1, overflow: 'hidden' },
  uploadsSectionHeader: { flexDirection: 'row', alignItems: 'center' },
  sectionIconBox: { width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
  subjectRow: { flexDirection: 'row', alignItems: 'center' },
  marksRow: { flexDirection: 'row', alignItems: 'center', marginTop: 3, flexWrap: 'wrap' },
  gradePill: { paddingHorizontal: 5, paddingVertical: 2 },
  viewCopyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    marginLeft: 8,
    flexShrink: 0,
    minWidth: 90,
    justifyContent: 'center',
  },
  documentBox: {
    borderWidth: 1,
  },
  docHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  docIcon: {
    width: 36,
    height: 40,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docIconText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#DC2626',
    marginTop: 1,
  },
  docActionsRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  docBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  noCopyIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 8,
    flexShrink: 0,
  },
  metaContainer: { borderTopWidth: 1 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
