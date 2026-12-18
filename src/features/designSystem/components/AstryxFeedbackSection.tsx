import { shadows as surfaceElevation } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxFeedbackSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxFeedbackSection: React.FC<AstryxFeedbackSectionProps> = ({ colors }) => {
  const [dialogVisible, setDialogVisible] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  return (
    <View style={styles.container}>
      {/* 1. BANNERS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Banner Alerts
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Full-width communicative banners for system alerts, regulatory warnings, and confirmations.
        </Text>

        {!bannerDismissed ? (
          <View style={[styles.bannerBox, { backgroundColor: colors.infoMuted, borderColor: colors.info }]}>
            <Ionicons name="information-circle" size={18} color={colors.info} />
            <View style={styles.bannerTextCol}>
              <Text variant="bodySmall" weight="700" style={{ color: colors.info }}>
                RBI Regulatory Update (Circular #2026/88)
              </Text>
              <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 1 }}>
                All unsecured loan disbursements above ₹ 5,00,000 now require video-KYC re-verification.
              </Text>
            </View>
            <TouchableOpacity onPress={() => setBannerDismissed(true)} activeOpacity={0.7} style={styles.dismissBtn}>
              <Ionicons name="close" size={16} color={colors.info} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={() => setBannerDismissed(false)} activeOpacity={0.7}>
            <Text variant="caption" weight="700" style={{ color: colors.accent }}>
              + Restore Dismissed Banner
            </Text>
          </TouchableOpacity>
        )}

        {/* Warning Banner */}
        <View style={[styles.bannerBox, { backgroundColor: colors.warningMuted, borderColor: colors.warning, marginTop: 10 }]}>
          <Ionicons name="alert-circle" size={18} color={colors.warning} />
          <View style={styles.bannerTextCol}>
            <Text variant="bodySmall" weight="700" style={{ color: colors.warning }}>
              Agent KYC Documents Expiring
            </Text>
            <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 1 }}>
              GSTIN certificate renewal due within 4 business days to maintain active payout standing.
            </Text>
          </View>
        </View>
      </View>

      {/* 2. MODAL DIALOGS & CONFIRMATIONS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Dialog & AlertDialog (Live Interactive Overlays)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 14 }}>
          Focus-trapping modal surfaces for critical user decisions and destructive confirmations.
        </Text>

        <View style={styles.modalButtonsRow}>
          <TouchableOpacity
            style={[styles.actionTriggerBtn, { backgroundColor: colors.accent }]}
            onPress={() => setDialogVisible(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="albums-outline" size={15} color={colors.onAccent} />
            <Text variant="caption" weight="700" style={{ color: colors.onAccent, marginLeft: 6 }}>
              Open Standard Dialog
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionTriggerBtn, { backgroundColor: colors.danger }]}
            onPress={() => setAlertVisible(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="warning-outline" size={15} color="#FFFFFF" />
            <Text variant="caption" weight="700" style={{ color: '#FFFFFF', marginLeft: 6 }}>
              Open Destructive Alert
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionTriggerBtn, { backgroundColor: colors.surfaceVariant, borderColor: colors.border, borderWidth: 1 }]}
            onPress={() => showToast('Lead #FK-2026-904 saved to draft queue.')}
            activeOpacity={0.7}
          >
            <Ionicons name="notifications-outline" size={15} color={colors.textPrimary} />
            <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginLeft: 6 }}>
              Trigger Toast Notice
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. SKELETON LOADERS & EMPTY STATE */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Skeleton Loaders & EmptyState
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 14 }}>
          Content-placeholder animations and zero-data recovery states.
        </Text>

        {/* Skeleton Preview */}
        <View style={[styles.skeletonCard, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
          <View style={styles.skeletonRow}>
            <View style={[styles.skeletonCircle, { backgroundColor: colors.border }]} />
            <View style={{ flex: 1, marginLeft: 10, gap: 6 }}>
              <View style={[styles.skeletonBar, { width: '60%', height: 12, backgroundColor: colors.border }]} />
              <View style={[styles.skeletonBar, { width: '40%', height: 8, backgroundColor: colors.border }]} />
            </View>
          </View>
          <View style={[styles.skeletonBar, { width: '90%', height: 10, backgroundColor: colors.border, marginTop: 12 }]} />
          <View style={[styles.skeletonBar, { width: '75%', height: 10, backgroundColor: colors.border, marginTop: 6 }]} />
        </View>

        {/* EmptyState Preview */}
        <View style={[styles.emptyStateBox, { backgroundColor: colors.surfaceVariant, borderColor: colors.border, marginTop: 12 }]}>
          <Ionicons name="file-tray-outline" size={32} color={colors.textMuted} />
          <Text variant="body" weight="700" style={{ color: colors.textPrimary, marginTop: 8 }}>
            No Loan Files in Disbursal Queue
          </Text>
          <Text variant="caption" style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 2, maxWidth: 280 }}>
            All approved customer loan applications have been settled with the funding banks.
          </Text>
          <TouchableOpacity style={[styles.emptyActionBtn, { backgroundColor: colors.accent }]} activeOpacity={0.7}>
            <Text variant="caption" weight="700" style={{ color: colors.onAccent }}>
              Ingest New Lead
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* MODAL 1: STANDARD DIALOG */}
      <Modal visible={dialogVisible} transparent animationType="fade" onRequestClose={() => setDialogVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.dialogSurface, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.dialogHeader}>
              <Text variant="h3" weight="700" style={{ color: colors.textPrimary }}>
                Approve Disbursal Batch
              </Text>
              <TouchableOpacity onPress={() => setDialogVisible(false)} activeOpacity={0.7}>
                <Ionicons name="close" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <Text variant="bodySmall" style={{ color: colors.textSecondary, marginTop: 8, lineHeight: 18 }}>
              You are approving 4 loan applications with a cumulative sanction value of ₹ 40,70,000 for electronic fund transfer.
            </Text>

            <View style={styles.dialogActions}>
              <TouchableOpacity
                style={[styles.dialogBtn, { backgroundColor: colors.surfaceVariant, borderColor: colors.border, borderWidth: 1 }]}
                onPress={() => setDialogVisible(false)}
                activeOpacity={0.7}
              >
                <Text variant="caption" weight="700" style={{ color: colors.textPrimary }}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.dialogBtn, { backgroundColor: colors.accent }]}
                onPress={() => {
                  setDialogVisible(false);
                  showToast('Disbursal batch approved successfully.');
                }}
                activeOpacity={0.7}
              >
                <Text variant="caption" weight="700" style={{ color: colors.onAccent }}>
                  Confirm & Disburse
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL 2: DESTRUCTIVE ALERT DIALOG */}
      <Modal visible={alertVisible} transparent animationType="fade" onRequestClose={() => setAlertVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.dialogSurface, { backgroundColor: colors.surface, borderColor: colors.danger }]}>
            <View style={styles.alertHeaderRow}>
              <View style={[styles.alertIconWrapper, { backgroundColor: colors.dangerMuted }]}>
                <Ionicons name="warning" size={20} color={colors.danger} />
              </View>
              <Text variant="h3" weight="700" style={{ color: colors.danger, marginLeft: 8 }}>
                Revoke Franchise Authorization
              </Text>
            </View>
            <Text variant="bodySmall" style={{ color: colors.textSecondary, marginTop: 8, lineHeight: 18 }}>
              This will permanently revoke all portal access for Franchise ID #FR-LKO-04 and pause all pending commission disbursements. This action cannot be undone.
            </Text>

            <View style={styles.dialogActions}>
              <TouchableOpacity
                style={[styles.dialogBtn, { backgroundColor: colors.surfaceVariant, borderColor: colors.border, borderWidth: 1 }]}
                onPress={() => setAlertVisible(false)}
                activeOpacity={0.7}
              >
                <Text variant="caption" weight="700" style={{ color: colors.textPrimary }}>
                  Keep Active
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.dialogBtn, { backgroundColor: colors.danger }]}
                onPress={() => {
                  setAlertVisible(false);
                  showToast('Franchise authorization revoked.');
                }}
                activeOpacity={0.7}
              >
                <Text variant="caption" weight="700" style={{ color: '#FFFFFF' }}>
                  Revoke Authorization
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* FLOATING TOAST NOTIFICATION */}
      {toastMessage && (
        <View style={[styles.toastContainer, { backgroundColor: colors.textPrimary }]}>
          <Ionicons name="checkmark-circle" size={16} color={colors.accent} />
          <Text variant="caption" weight="700" style={{ color: colors.surface, marginLeft: 8 }}>
            {toastMessage}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  sectionCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  bannerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
  },
  bannerTextCol: {
    flex: 1,
    marginLeft: 10,
    marginRight: 6,
  },
  dismissBtn: {
    padding: 2,
  },
  modalButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionTriggerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  skeletonCard: {
    padding: 14,
    borderRadius: 6,
    borderWidth: 1,
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skeletonCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  skeletonBar: {
    borderRadius: 4,
  },
  emptyStateBox: {
    padding: 24,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
  },
  emptyActionBtn: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 5,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dialogSurface: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 10,
    borderWidth: 1,
    padding: 18,
    ...surfaceElevation.sm,
  },
  dialogHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialogActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 18,
  },
  dialogBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  toastContainer: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    ...surfaceElevation.sm,
  },
});
