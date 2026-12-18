import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxCardsSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxCardsSection: React.FC<AstryxCardsSectionProps> = ({ colors }) => {
  const [selectedProduct, setSelectedProduct] = useState<string>('home-loan');
  const [clickedCount, setClickedCount] = useState(0);

  return (
    <View style={styles.container}>
      {/* 1. STANDARD CARD ANATOMY */}
      <View style={[styles.sectionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Card Anatomy (Header, Content, Footer)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Structured surface grouping with border delineation and cohesive spacing.
        </Text>

        <View style={[styles.sampleCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.cardHeader, { borderBottomColor: colors.border }]}>
            <View>
              <Text variant="body" weight="700" style={{ color: colors.textPrimary }}>
                Business Loan Facility #BL-8821
              </Text>
              <Text variant="caption" color="secondary">
                Submitted 14 Nov 2026 • Franchise ID: FR-LKO-04
              </Text>
            </View>
            <View style={[styles.cardHeaderBadge, { backgroundColor: colors.successMuted, borderColor: colors.success }]}>
              <Text variant="caption" weight="800" style={{ color: colors.success, fontSize: 10 }}>
                Disbursed
              </Text>
            </View>
          </View>

          <View style={styles.cardBody}>
            <Text variant="bodySmall" style={{ color: colors.textSecondary, lineHeight: 18 }}>
              Working capital sanction for inventory procurement and retail store expansion in Lucknow central market.
            </Text>
            <View style={styles.dataPillRow}>
              <View style={[styles.miniDataPill, { backgroundColor: colors.surfaceVariant }]}>
                <Text variant="caption" color="muted" style={{ fontSize: 9 }}>Sanction</Text>
                <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontSize: 11 }}>₹ 15,00,000</Text>
              </View>
              <View style={[styles.miniDataPill, { backgroundColor: colors.surfaceVariant }]}>
                <Text variant="caption" color="muted" style={{ fontSize: 9 }}>ROI</Text>
                <Text variant="caption" weight="800" style={{ color: colors.accent, fontSize: 11 }}>10.75%</Text>
              </View>
              <View style={[styles.miniDataPill, { backgroundColor: colors.surfaceVariant }]}>
                <Text variant="caption" color="muted" style={{ fontSize: 9 }}>Tenure</Text>
                <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontSize: 11 }}>36 M</Text>
              </View>
            </View>
          </View>

          <View style={[styles.cardFooter, { borderTopColor: colors.border, backgroundColor: colors.surfaceVariant }]}>
            <Text variant="caption" color="muted" style={{ fontSize: 10 }}>
              Partner Bank: HDFC Bank Limited
            </Text>
            <TouchableOpacity style={styles.cardAction} activeOpacity={0.7}>
              <Text variant="caption" weight="700" style={{ color: colors.accent }}>
                View Sanction Letter →
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* 2. SELECTABLE CARD */}
      <View style={[styles.sectionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          SelectableCard (Radio / Single Choice)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Cards that toggle selection state with visual accent boundary and indicator check.
        </Text>

        <View style={styles.selectableRow}>
          {[
            { id: 'personal-loan', title: 'Personal Loan', subtitle: 'Instant 24-hr approval up to ₹10L', icon: 'person-outline' },
            { id: 'home-loan', title: 'Home Loan', subtitle: 'Affordable interest rates starting 8.40%', icon: 'home-outline' },
            { id: 'business-loan', title: 'Business Loan', subtitle: 'Unsecured collateral-free credit line', icon: 'briefcase-outline' },
          ].map((prod) => {
            const isSelected = selectedProduct === prod.id;
            return (
              <TouchableOpacity
                key={prod.id}
                style={[
                  styles.selectableCard,
                  {
                    backgroundColor: isSelected ? (colors.accent + '0C') : colors.surface,
                    borderColor: isSelected ? colors.accent : colors.border,
                    borderWidth: isSelected ? 2 : 1,
                  },
                ]}
                onPress={() => setSelectedProduct(prod.id)}
                activeOpacity={0.7}
              >
                <View style={styles.selectableHeader}>
                  <View style={[styles.selectableIcon, { backgroundColor: isSelected ? colors.accent : colors.surfaceVariant }]}>
                    <Ionicons name={prod.icon as any} size={16} color={isSelected ? colors.onAccent : colors.textPrimary} />
                  </View>
                  <View
                    style={[
                      styles.checkCircle,
                      {
                        backgroundColor: isSelected ? colors.accent : 'transparent',
                        borderColor: isSelected ? colors.accent : colors.borderEmphasized,
                      },
                    ]}
                  >
                    {isSelected && <Ionicons name="checkmark" size={12} color={colors.onAccent} />}
                  </View>
                </View>
                <Text variant="bodySmall" weight="700" style={{ color: colors.textPrimary, marginTop: 10 }}>
                  {prod.title}
                </Text>
                <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 2, fontSize: 11 }}>
                  {prod.subtitle}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* 3. CLICKABLE CARD */}
      <View style={[styles.sectionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          ClickableCard (Action Surface)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Interactive card acting as a complete button/destination trigger.
        </Text>

        <TouchableOpacity
          style={[styles.clickableCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => setClickedCount((c) => c + 1)}
          activeOpacity={0.7}
        >
          <View style={[styles.clickableIconBox, { backgroundColor: colors.accent + '20' }]}>
            <Ionicons name="stats-chart" size={18} color={colors.accent} />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text variant="bodySmall" weight="700" style={{ color: colors.textPrimary }}>
              Agent Commission Ledger & Payouts
            </Text>
            <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 1 }}>
              Review net earnings, GST invoices, and bank transfer logs. Clicks: {clickedCount}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  sectionBox: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  sampleCard: {
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 12,
    borderBottomWidth: 1,
  },
  cardHeaderBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  cardBody: {
    padding: 12,
  },
  dataPillRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  miniDataPill: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
  },
  cardAction: {
    paddingVertical: 2,
  },
  selectableRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  selectableCard: {
    flex: 1,
    minWidth: 180,
    padding: 12,
    borderRadius: 8,
  },
  selectableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectableIcon: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clickableCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  clickableIconBox: {
    width: 36,
    height: 36,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
