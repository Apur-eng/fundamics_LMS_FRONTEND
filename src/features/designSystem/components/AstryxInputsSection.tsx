import { shadows as surfaceElevation } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxInputsSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxInputsSection: React.FC<AstryxInputsSectionProps> = ({ colors }) => {
  const [textVal, setTextVal] = useState('John Doe');
  const [loanAmount, setLoanAmount] = useState('250000');
  const [notes, setNotes] = useState('Eligible for pre-approved MSME working capital loan.');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [autoDebit, setAutoDebit] = useState(false);
  const [tenure, setTenure] = useState<'12' | '24' | '36'>('24');
  const [hasError, setHasError] = useState(false);

  return (
    <View style={styles.container}>
      {/* 1. TEXT INPUTS & FIELD ANATOMY */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Field & TextInput Anatomy
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 14 }}>
          Astryx Field encapsulates label, required indicator, input control, and FieldStatus feedback.
        </Text>

        {/* Standard Field */}
        <View style={styles.fieldWrapper}>
          <View style={styles.labelRow}>
            <Text variant="caption" weight="700" style={{ color: colors.textPrimary }}>
              Applicant Full Name
            </Text>
            <Text variant="caption" style={{ color: colors.danger, marginLeft: 2 }}>*</Text>
          </View>
          <View style={[styles.inputBox, { backgroundColor: colors.surface, borderColor: hasError ? colors.danger : colors.borderEmphasized }]}>
            <Ionicons name="person-outline" size={16} color={colors.textSecondary} style={{ marginRight: 8 }} />
            <TextInput
              style={[styles.nativeInput, { color: colors.textPrimary }]}
              value={textVal}
              onChangeText={setTextVal}
              placeholder="Enter full legal name"
              placeholderTextColor={colors.textMuted}
            />
            {textVal.length > 0 && (
              <TouchableOpacity onPress={() => setTextVal('')} activeOpacity={0.7}>
                <Ionicons name="close-circle" size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.helperRow}>
            <Ionicons
              name={hasError ? 'alert-circle' : 'information-circle-outline'}
              size={12}
              color={hasError ? colors.danger : colors.textSecondary}
            />
            <Text
              variant="caption"
              style={{
                color: hasError ? colors.danger : colors.textSecondary,
                fontSize: 10,
                marginLeft: 4,
              }}
            >
              {hasError ? 'Full name must match government identity documents.' : 'As per Aadhaar or PAN card record.'}
            </Text>
          </View>
        </View>

        {/* Toggle Error State Button */}
        <TouchableOpacity
          style={[styles.toggleBtn, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}
          onPress={() => setHasError(!hasError)}
          activeOpacity={0.7}
        >
          <Text variant="caption" weight="700" style={{ color: colors.textPrimary, fontSize: 11 }}>
            Toggle FieldStatus ({hasError ? 'Error Active' : 'Normal State'})
          </Text>
        </TouchableOpacity>
      </View>

      {/* 2. NUMBER INPUT & STEPPERS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          NumberInput & Currency Stepper
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 14 }}>
          Specialized input with numeric steppers and monetary currency prefix.
        </Text>

        <View style={styles.fieldWrapper}>
          <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
            Requested Loan Amount (INR)
          </Text>
          <View style={[styles.numberInputRow, { backgroundColor: colors.surface, borderColor: colors.borderEmphasized }]}>
            <Text variant="body" weight="700" style={{ color: colors.textSecondary, paddingHorizontal: 12 }}>
              ₹
            </Text>
            <TextInput
              style={[styles.nativeInput, { color: colors.textPrimary, fontSize: 15, fontWeight: '700' }]}
              value={loanAmount}
              onChangeText={setLoanAmount}
              keyboardType="numeric"
            />
            <View style={[styles.stepperBtns, { borderLeftColor: colors.border, borderLeftWidth: 1 }]}>
              <TouchableOpacity
                style={[styles.stepBtn, { borderBottomColor: colors.border, borderBottomWidth: 1 }]}
                onPress={() => setLoanAmount((prev) => String(Math.max(0, Number(prev || 0) + 25000)))}
                activeOpacity={0.7}
              >
                <Ionicons name="chevron-up" size={13} color={colors.textPrimary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => setLoanAmount((prev) => String(Math.max(0, Number(prev || 0) - 25000)))}
                activeOpacity={0.7}
              >
                <Ionicons name="chevron-down" size={13} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* 3. TEXT AREA */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          TextArea (Multi-line)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Multi-line notes and commentary with character count feedback.
        </Text>

        <View style={styles.fieldWrapper}>
          <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
            Underwriter Assessment Notes
          </Text>
          <View style={[styles.textAreaBox, { backgroundColor: colors.surface, borderColor: colors.borderEmphasized }]}>
            <TextInput
              style={[styles.textAreaNative, { color: colors.textPrimary }]}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              placeholder="Enter underwriting notes..."
              placeholderTextColor={colors.textMuted}
            />
            <View style={styles.charCountRow}>
              <Text variant="caption" color="muted" style={{ fontSize: 9 }}>
                {notes.length} / 250 characters
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* 4. CHECKBOX, SWITCH & RADIO LIST */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Selection Controls (Checkbox, Switch, RadioList)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 14 }}>
          Boolean and single-choice controls adhering to the Astryx design tokens.
        </Text>

        {/* Checkbox */}
        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgreeTerms(!agreeTerms)}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.checkboxBox,
              {
                backgroundColor: agreeTerms ? colors.accent : colors.surface,
                borderColor: agreeTerms ? colors.accent : colors.borderEmphasized,
              },
            ]}
          >
            {agreeTerms && <Ionicons name="checkmark" size={14} color={colors.onAccent} />}
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text variant="bodySmall" weight="600" style={{ color: colors.textPrimary }}>
              Applicant consent verified
            </Text>
            <Text variant="caption" color="muted">
              I agree to the RBI credit bureau verification policy.
            </Text>
          </View>
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Switch */}
        <View style={styles.switchRow}>
          <View style={{ flex: 1 }}>
            <Text variant="bodySmall" weight="600" style={{ color: colors.textPrimary }}>
              Automatic NACH / e-Mandate
            </Text>
            <Text variant="caption" color="muted">
              Auto-debit monthly EMI on the 5th of each month.
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.switchTrack,
              {
                backgroundColor: autoDebit ? colors.accent : colors.surfaceVariant,
                borderColor: autoDebit ? colors.accent : colors.border,
              },
            ]}
            onPress={() => setAutoDebit(!autoDebit)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.switchKnob,
                {
                  transform: [{ translateX: autoDebit ? 16 : 0 }],
                  backgroundColor: '#FFFFFF',
                },
              ]}
            />
          </TouchableOpacity>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* RadioList: Tenure options */}
        <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginBottom: 8 }}>
          Loan Tenure Option (RadioList)
        </Text>
        <View style={styles.radioListGroup}>
          {[
            { id: '12', label: '12 Months', rate: '11.5% p.a.' },
            { id: '24', label: '24 Months', rate: '12.0% p.a. (Recommended)' },
            { id: '36', label: '36 Months', rate: '12.8% p.a.' },
          ].map((item) => {
            const isSelected = tenure === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.radioItem,
                  {
                    backgroundColor: isSelected ? colors.surfaceVariant : colors.surface,
                    borderColor: isSelected ? colors.accent : colors.border,
                  },
                ]}
                onPress={() => setTenure(item.id as any)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.radioCircle,
                    {
                      borderColor: isSelected ? colors.accent : colors.borderEmphasized,
                    },
                  ]}
                >
                  {isSelected && <View style={[styles.radioDot, { backgroundColor: colors.accent }]} />}
                </View>
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text variant="bodySmall" weight="700" style={{ color: colors.textPrimary }}>
                    {item.label}
                  </Text>
                  <Text variant="caption" color="muted">
                    {item.rate}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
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
  sectionCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  fieldWrapper: {
    marginBottom: 10,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
  },
  nativeInput: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    padding: 0,
  },
  helperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  toggleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
    borderWidth: 1,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  numberInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
  },
  stepperBtns: {
    width: 32,
    height: '100%',
  },
  stepBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textAreaBox: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
  },
  textAreaNative: {
    minHeight: 60,
    fontSize: 12,
    textAlignVertical: 'top',
    padding: 0,
  },
  charCountRow: {
    alignItems: 'flex-end',
    marginTop: 4,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  switchTrack: {
    width: 42,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    padding: 2,
    justifyContent: 'center',
  },
  switchKnob: {
    width: 18,
    height: 18,
    borderRadius: 9,
    ...surfaceElevation.sm,
  },
  radioListGroup: {
    gap: 8,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
