import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxDataSectionProps {
  colors: AstryxColorTokens;
}

interface LoanLeadRow {
  id: string;
  leadCode: string;
  applicant: string;
  amount: string;
  service: string;
  status: 'APPROVED' | 'IN_REVIEW' | 'DISBURSED' | 'REJECTED';
  agent: string;
  date: string;
}

export const AstryxDataSection: React.FC<AstryxDataSectionProps> = ({ colors }) => {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const mockLeads: LoanLeadRow[] = [
    { id: '1', leadCode: 'FK-2026-104', applicant: 'Rajesh Sharma', amount: '₹ 8,50,000', service: 'Business Loan', status: 'DISBURSED', agent: 'Aliganj Hub', date: '14 Nov' },
    { id: '2', leadCode: 'FK-2026-105', applicant: 'Priya Srivastava', amount: '₹ 4,00,000', service: 'Personal Loan', status: 'APPROVED', agent: 'Gomti Nagar', date: '15 Nov' },
    { id: '3', leadCode: 'FK-2026-106', applicant: 'Amitabh Verma', amount: '₹ 25,00,000', service: 'Home Loan', status: 'IN_REVIEW', agent: 'Hazratganj Hub', date: '15 Nov' },
    { id: '4', leadCode: 'FK-2026-107', applicant: 'Kavita Mehrotra', amount: '₹ 3,20,000', service: 'Two-Wheeler', status: 'REJECTED', agent: 'Indira Nagar', date: '16 Nov' },
  ];

  const toggleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((r) => r !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedRows.length === mockLeads.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(mockLeads.map((m) => m.id));
    }
  };

  const getStatusBadge = (status: LoanLeadRow['status']) => {
    switch (status) {
      case 'DISBURSED':
        return { label: 'Disbursed', bg: colors.successMuted, fg: colors.success };
      case 'APPROVED':
        return { label: 'Approved', bg: colors.infoMuted, fg: colors.info };
      case 'IN_REVIEW':
        return { label: 'In Review', bg: colors.warningMuted, fg: colors.warning };
      case 'REJECTED':
        return { label: 'Rejected', bg: colors.dangerMuted, fg: colors.danger };
    }
  };

  return (
    <View style={styles.container}>
      {/* 1. DENSE DATA TABLE */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeaderRow}>
          <View>
            <Text variant="h3" weight="700" style={{ color: colors.textPrimary }}>
              Dense Data Table (Astryx Rule: Dense Data = Rows)
            </Text>
            <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 2 }}>
              High-information density table layout with batch selection toolbar.
            </Text>
          </View>
        </View>

        {/* Table Selection Toolbar (when rows are selected) */}
        {selectedRows.length > 0 && (
          <View style={[styles.toolbarRow, { backgroundColor: colors.accent, borderRadius: 6 }]}>
            <View style={styles.toolbarLeft}>
              <Ionicons name="checkbox" size={16} color={colors.onAccent} />
              <Text variant="caption" weight="800" style={{ color: colors.onAccent, marginLeft: 6 }}>
                {selectedRows.length} files selected
              </Text>
            </View>
            <View style={styles.toolbarActions}>
              <TouchableOpacity style={styles.toolbarBtn} activeOpacity={0.7}>
                <Ionicons name="checkmark-done" size={14} color={colors.onAccent} />
                <Text variant="caption" weight="700" style={{ color: colors.onAccent, marginLeft: 4, fontSize: 10 }}>
                  Approve Batch
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.toolbarBtn} activeOpacity={0.7}>
                <Ionicons name="download-outline" size={14} color={colors.onAccent} />
                <Text variant="caption" weight="700" style={{ color: colors.onAccent, marginLeft: 4, fontSize: 10 }}>
                  Export CSV
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setSelectedRows([])} style={styles.toolbarBtn} activeOpacity={0.7}>
                <Text variant="caption" weight="700" style={{ color: colors.onAccent, fontSize: 10 }}>
                  Clear
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Table View */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
          <View style={[styles.tableContainer, { borderColor: colors.border }]}>
            {/* Table Header */}
            <View style={[styles.tableHeaderRow, { backgroundColor: colors.surfaceVariant, borderBottomColor: colors.border }]}>
              <TouchableOpacity onPress={toggleSelectAll} style={styles.thCheck}>
                <View
                  style={[
                    styles.checkboxSmall,
                    {
                      borderColor: colors.borderEmphasized,
                      backgroundColor: selectedRows.length === mockLeads.length ? colors.accent : colors.surface,
                    },
                  ]}
                >
                  {selectedRows.length === mockLeads.length && <Ionicons name="checkmark" size={10} color={colors.onAccent} />}
                </View>
              </TouchableOpacity>
              <Text variant="caption" weight="800" style={[styles.thCell, { width: 90, color: colors.textSecondary }]}>LEAD ID</Text>
              <Text variant="caption" weight="800" style={[styles.thCell, { width: 140, color: colors.textSecondary }]}>APPLICANT</Text>
              <Text variant="caption" weight="800" style={[styles.thCell, { width: 100, color: colors.textSecondary }]}>AMOUNT</Text>
              <Text variant="caption" weight="800" style={[styles.thCell, { width: 110, color: colors.textSecondary }]}>SERVICE</Text>
              <Text variant="caption" weight="800" style={[styles.thCell, { width: 90, color: colors.textSecondary }]}>STATUS</Text>
              <Text variant="caption" weight="800" style={[styles.thCell, { width: 100, color: colors.textSecondary }]}>AGENT</Text>
              <Text variant="caption" weight="800" style={[styles.thCell, { width: 70, color: colors.textSecondary }]}>DATE</Text>
            </View>

            {/* Table Rows */}
            {mockLeads.map((lead, idx) => {
              const isSelected = selectedRows.includes(lead.id);
              const statusBadge = getStatusBadge(lead.status);

              return (
                <TouchableOpacity
                  key={lead.id}
                  style={[
                    styles.tableRow,
                    {
                      backgroundColor: isSelected
                        ? (colors.accent + '10')
                        : idx % 2 === 1
                        ? (colors.surfaceVariant + '40')
                        : colors.surface,
                      borderBottomColor: colors.border,
                    },
                  ]}
                  onPress={() => toggleSelectRow(lead.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.thCheck}>
                    <View
                      style={[
                        styles.checkboxSmall,
                        {
                          borderColor: isSelected ? colors.accent : colors.borderEmphasized,
                          backgroundColor: isSelected ? colors.accent : colors.surface,
                        },
                      ]}
                    >
                      {isSelected && <Ionicons name="checkmark" size={10} color={colors.onAccent} />}
                    </View>
                  </View>
                  <Text variant="caption" weight="700" style={[styles.tdCell, { width: 90, color: colors.accent, fontFamily: 'monospace' }]}>
                    {lead.leadCode}
                  </Text>
                  <Text variant="bodySmall" weight="600" style={[styles.tdCell, { width: 140, color: colors.textPrimary }]} numberOfLines={1}>
                    {lead.applicant}
                  </Text>
                  <Text variant="caption" weight="800" style={[styles.tdCell, { width: 100, color: colors.textPrimary }]}>
                    {lead.amount}
                  </Text>
                  <Text variant="caption" style={[styles.tdCell, { width: 110, color: colors.textSecondary }]}>
                    {lead.service}
                  </Text>
                  <View style={[styles.tdCell, { width: 90 }]}>
                    <View style={[styles.tableStatusBadge, { backgroundColor: statusBadge.bg, borderColor: statusBadge.fg }]}>
                      <Text variant="caption" weight="800" style={{ color: statusBadge.fg, fontSize: 9 }}>
                        {statusBadge.label}
                      </Text>
                    </View>
                  </View>
                  <Text variant="caption" style={[styles.tdCell, { width: 100, color: colors.textSecondary }]}>
                    {lead.agent}
                  </Text>
                  <Text variant="caption" color="muted" style={[styles.tdCell, { width: 70 }]}>
                    {lead.date}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>

      {/* 2. METADATA LIST (KEY-VALUE FINANCIAL SPECS) */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          MetadataList (Key-Value Specification)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Structured property-value pairing for financial terms, covenants, and applicant records.
        </Text>

        <View style={[styles.metaListBox, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
          {[
            { label: 'Application ID', value: 'FK-APPL-99214', isMono: true },
            { label: 'CIBIL / Credit Score', value: '782 (Excellent)', isAccent: true },
            { label: 'Annual Turnover', value: '₹ 1.82 Crore' },
            { label: 'Existing EMI Burden', value: '₹ 34,500 / month' },
            { label: 'Disbursal Bank', value: 'ICICI Bank (A/C **4902)' },
            { label: 'Franchise Partner', value: 'Finservkart Aliganj Agency' },
          ].map((item, idx) => (
            <View key={idx} style={[styles.metaListRow, { borderBottomColor: colors.border }]}>
              <Text variant="caption" color="secondary" style={styles.metaListKey}>
                {item.label}
              </Text>
              <Text
                variant="bodySmall"
                weight="700"
                style={{
                  color: item.isAccent ? colors.success : colors.textPrimary,
                  fontFamily: item.isMono ? 'monospace' : undefined,
                }}
              >
                {item.value}
              </Text>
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
  sectionCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  toolbarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  toolbarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toolbarActions: {
    flexDirection: 'row',
    gap: 8,
  },
  toolbarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
  },
  tableContainer: {
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
  },
  tableHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingVertical: 8,
  },
  thCheck: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSmall: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thCell: {
    paddingHorizontal: 6,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingVertical: 9,
  },
  tdCell: {
    paddingHorizontal: 6,
  },
  tableStatusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  metaListBox: {
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
  },
  metaListRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomWidth: 1,
  },
  metaListKey: {
    width: 150,
  },
});
