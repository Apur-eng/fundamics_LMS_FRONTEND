import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxFinservkartSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxFinservkartSection: React.FC<AstryxFinservkartSectionProps> = ({ colors }) => {
  const [pipelineStep, setPipelineStep] = useState(2); // 0: PAN, 1: Aadhaar, 2: Bank Statement, 3: Disbursal
  const [kycStatus, setKycStatus] = useState<'VERIFIED' | 'PENDING' | 'REJECTED'>('VERIFIED');

  const steps = [
    { title: 'PAN Validation', desc: 'NSDL Verified' },
    { title: 'Aadhaar e-KYC', desc: 'UIDAI OTP Passed' },
    { title: 'Bank Statement', desc: '6-Month Analysis' },
    { title: 'e-Sign Agreement', desc: 'Ready for Disbursal' },
  ];

  return (
    <View style={styles.container}>
      {/* Overview Notice */}
      <View style={[styles.introCard, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
        <Ionicons name="sparkles" size={18} color={colors.accent} />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text variant="bodySmall" weight="700" style={{ color: colors.textPrimary }}>
            Finservkart Architecture Blueprint
          </Text>
          <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 1 }}>
            How Astryx components (dense rows, semantic tokens, count badges, and action cards) compose directly into the Finservkart financial management portal.
          </Text>
        </View>
      </View>

      {/* 1. LOAN APPLICATION DOSSIER */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text variant="h3" weight="700" style={{ color: colors.textPrimary }}>
              Applicant Dossier #FK-2026-904
            </Text>
            <Text variant="caption" color="secondary">
              MSME Secured Working Capital Facility
            </Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: colors.successMuted, borderColor: colors.success }]}>
            <Text variant="caption" weight="800" style={{ color: colors.success, fontSize: 10 }}>
              KYC COMPLIANT
            </Text>
          </View>
        </View>

        {/* Financial KPI Row */}
        <View style={styles.kpiRow}>
          <View style={[styles.kpiBlock, { backgroundColor: colors.surfaceVariant, borderRadius: 6 }]}>
            <Text variant="caption" color="muted" style={{ fontSize: 9 }}>REQUESTED AMOUNT</Text>
            <Text variant="h3" weight="800" style={{ color: colors.textPrimary, marginTop: 2 }}>
              ₹ 24,00,000
            </Text>
            <Text variant="caption" style={{ color: colors.accent, fontSize: 10, marginTop: 2 }}>
              11.25% ROI • 48 Mos
            </Text>
          </View>

          <View style={[styles.kpiBlock, { backgroundColor: colors.surfaceVariant, borderRadius: 6 }]}>
            <Text variant="caption" color="muted" style={{ fontSize: 9 }}>BUREAU CIBIL SCORE</Text>
            <Text variant="h3" weight="800" style={{ color: colors.success, marginTop: 2 }}>
              785 / 900
            </Text>
            <Text variant="caption" color="secondary" style={{ fontSize: 10, marginTop: 2 }}>
              Low Risk Tier (Grade A)
            </Text>
          </View>

          <View style={[styles.kpiBlock, { backgroundColor: colors.surfaceVariant, borderRadius: 6 }]}>
            <Text variant="caption" color="muted" style={{ fontSize: 9 }}>CALCULATED EMI</Text>
            <Text variant="h3" weight="800" style={{ color: colors.textPrimary, marginTop: 2 }}>
              ₹ 62,310
            </Text>
            <Text variant="caption" color="muted" style={{ fontSize: 10, marginTop: 2 }}>
              Monthly auto-debit
            </Text>
          </View>
        </View>

        {/* Applicant Metadata (Astryx MetadataList) */}
        <View style={[styles.metaBox, { borderColor: colors.border, marginTop: 12 }]}>
          {[
            { label: 'Applicant Legal Name', value: 'Ananya Singhania (Proprietor)' },
            { label: 'Business Enterprise', value: 'Singhania Healthcare & Diagnostic Centre' },
            { label: 'GSTIN Registration', value: '09AAACH7409R1ZX (Active)', isMono: true },
            { label: 'Source Agency / Franchise', value: 'Finservkart Gomti Nagar Branch' },
            { label: 'Sourcing Agent', value: 'Manish Verma (Agent ID: AG-882)' },
          ].map((item, idx) => (
            <View key={idx} style={[styles.metaRow, { borderBottomColor: colors.border }]}>
              <Text variant="caption" color="secondary" style={{ width: 160 }}>
                {item.label}
              </Text>
              <Text
                variant="bodySmall"
                weight="600"
                style={{
                  color: colors.textPrimary,
                  fontFamily: item.isMono ? 'monospace' : undefined,
                }}
              >
                {item.value}
              </Text>
            </View>
          ))}
        </View>

        {/* Actions Row */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.primaryActionBtn, { backgroundColor: colors.accent }]}
            activeOpacity={0.7}
          >
            <Ionicons name="checkmark-circle-outline" size={15} color={colors.onAccent} />
            <Text variant="caption" weight="700" style={{ color: colors.onAccent, marginLeft: 6 }}>
              Approve Sanction
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryActionBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
            activeOpacity={0.7}
          >
            <Ionicons name="document-text-outline" size={15} color={colors.textPrimary} />
            <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginLeft: 6 }}>
              Inspect Bank Statement
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryActionBtn, { backgroundColor: colors.dangerMuted, borderColor: colors.danger }]}
            activeOpacity={0.7}
          >
            <Ionicons name="close-circle-outline" size={15} color={colors.danger} />
            <Text variant="caption" weight="700" style={{ color: colors.danger, marginLeft: 6 }}>
              Reject Lead
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 2. KYC VERIFICATION PIPELINE STEPPER */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          KYC Verification Pipeline Stepper
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 14 }}>
          Interactive multi-stage verification gate with compliance audit timestamps.
        </Text>

        <View style={styles.stepperContainer}>
          {steps.map((st, idx) => {
            const isCompleted = idx < pipelineStep;
            const isCurrent = idx === pipelineStep;

            return (
              <TouchableOpacity
                key={idx}
                style={styles.stepItem}
                onPress={() => setPipelineStep(idx)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.stepBadge,
                    {
                      backgroundColor: isCompleted
                        ? colors.success
                        : isCurrent
                        ? colors.accent
                        : colors.surfaceVariant,
                      borderColor: isCurrent ? colors.accent : colors.border,
                    },
                  ]}
                >
                  {isCompleted ? (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  ) : (
                    <Text
                      variant="caption"
                      weight="800"
                      style={{
                        color: isCurrent ? colors.onAccent : colors.textSecondary,
                        fontSize: 11,
                      }}
                    >
                      {idx + 1}
                    </Text>
                  )}
                </View>
                <Text
                  variant="caption"
                  weight={isCurrent ? '800' : '600'}
                  style={{
                    color: isCurrent ? colors.accent : colors.textPrimary,
                    marginTop: 6,
                    textAlign: 'center',
                    fontSize: 11,
                  }}
                >
                  {st.title}
                </Text>
                <Text variant="caption" color="muted" style={{ fontSize: 9, textAlign: 'center' }}>
                  {st.desc}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* 3. AGENT COMMISSION LEDGER (Astryx Dense Table) */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text variant="h3" weight="700" style={{ color: colors.textPrimary }}>
              Agent Commission Ledger & Payout Pipeline
            </Text>
            <Text variant="caption" color="secondary">
              Real-time partner earnings tracked in an Astryx dense data grid.
            </Text>
          </View>
        </View>

        <View style={[styles.tableBox, { borderColor: colors.border, marginTop: 10 }]}>
          <View style={[styles.tableHRow, { backgroundColor: colors.surfaceVariant, borderBottomColor: colors.border }]}>
            <Text variant="caption" weight="800" style={[styles.thC, { width: 90, color: colors.textSecondary }]}>PAYOUT ID</Text>
            <Text variant="caption" weight="800" style={[styles.thC, { flex: 1, color: colors.textSecondary }]}>LEAD APPLICANT</Text>
            <Text variant="caption" weight="800" style={[styles.thC, { width: 90, color: colors.textSecondary }]}>COMMISSION</Text>
            <Text variant="caption" weight="800" style={[styles.thC, { width: 80, color: colors.textSecondary }]}>RATE</Text>
            <Text variant="caption" weight="800" style={[styles.thC, { width: 85, color: colors.textSecondary }]}>STATUS</Text>
          </View>

          {[
            { id: 'PO-4412', name: 'Rajesh Sharma (BL)', comm: '₹ 17,000', rate: '2.0%', status: 'Paid' },
            { id: 'PO-4413', name: 'Priya Srivastava (PL)', comm: '₹ 6,000', rate: '1.5%', status: 'Pending' },
            { id: 'PO-4414', name: 'Vikramaditya (HL)', comm: '₹ 25,000', rate: '1.0%', status: 'Paid' },
            { id: 'PO-4415', name: 'Ananya Singhania (MSME)', comm: '₹ 36,000', rate: '1.5%', status: 'Approved' },
          ].map((row, i) => (
            <View key={row.id} style={[styles.tableBRow, { borderBottomColor: colors.border }]}>
              <Text variant="caption" weight="700" style={[styles.thC, { width: 90, color: colors.accent, fontFamily: 'monospace' }]}>
                {row.id}
              </Text>
              <Text variant="bodySmall" weight="600" style={[styles.thC, { flex: 1, color: colors.textPrimary }]} numberOfLines={1}>
                {row.name}
              </Text>
              <Text variant="caption" weight="800" style={[styles.thC, { width: 90, color: colors.textPrimary }]}>
                {row.comm}
              </Text>
              <Text variant="caption" style={[styles.thC, { width: 80, color: colors.textSecondary }]}>
                {row.rate}
              </Text>
              <View style={[styles.thC, { width: 85 }]}>
                <View
                  style={[
                    styles.commBadge,
                    {
                      backgroundColor: row.status === 'Paid' ? colors.successMuted : row.status === 'Approved' ? colors.infoMuted : colors.warningMuted,
                      borderColor: row.status === 'Paid' ? colors.success : row.status === 'Approved' ? colors.info : colors.warning,
                    },
                  ]}
                >
                  <Text
                    variant="caption"
                    weight="800"
                    style={{
                      color: row.status === 'Paid' ? colors.success : row.status === 'Approved' ? colors.info : colors.warning,
                      fontSize: 9,
                    }}
                  >
                    {row.status}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  sectionCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  kpiBlock: {
    flex: 1,
    padding: 10,
  },
  metaBox: {
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderBottomWidth: 1,
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  secondaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
  },
  stepperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableBox: {
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
  },
  tableHRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  tableBRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  thC: {
    paddingHorizontal: 6,
  },
  commBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
});
