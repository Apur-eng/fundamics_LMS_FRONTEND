import { shadows } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxNavigationSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxNavigationSection: React.FC<AstryxNavigationSectionProps> = ({ colors }) => {
  const [segmentedIndex, setSegmentedIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'leads' | 'applications' | 'disbursals'>('leads');
  const [activeSideNav, setActiveSideNav] = useState('pipeline');

  const segments = ['All Files', 'In Verification', 'Approved', 'Disbursed'];

  return (
    <View style={styles.container}>
      {/* 1. BREADCRUMBS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Breadcrumbs & Wayfinding
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Hierarchical navigation trails indicating location within the Finservkart hierarchy.
        </Text>

        <View style={styles.breadcrumbRow}>
          <TouchableOpacity activeOpacity={0.7} style={styles.crumbBtn}>
            <Text variant="caption" weight="600" style={{ color: colors.accent }}>
              Finservkart
            </Text>
          </TouchableOpacity>
          <Ionicons name="chevron-forward" size={12} color={colors.textMuted} style={{ marginHorizontal: 4 }} />
          <TouchableOpacity activeOpacity={0.7} style={styles.crumbBtn}>
            <Text variant="caption" weight="600" style={{ color: colors.accent }}>
              Loan Services
            </Text>
          </TouchableOpacity>
          <Ionicons name="chevron-forward" size={12} color={colors.textMuted} style={{ marginHorizontal: 4 }} />
          <TouchableOpacity activeOpacity={0.7} style={styles.crumbBtn}>
            <Text variant="caption" weight="600" style={{ color: colors.accent }}>
              Disbursal Queue
            </Text>
          </TouchableOpacity>
          <Ionicons name="chevron-forward" size={12} color={colors.textMuted} style={{ marginHorizontal: 4 }} />
          <Text variant="caption" weight="700" style={{ color: colors.textPrimary }}>
            Lead #FK-2026-904
          </Text>
        </View>
      </View>

      {/* 2. SEGMENTED CONTROL */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          SegmentedControl (Pill Filter Switcher)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Compact single-choice switcher for view modes or filtering records.
        </Text>

        <View style={[styles.segmentedTrack, { backgroundColor: colors.surfaceVariant, borderRadius: 6 }]}>
          {segments.map((seg, idx) => {
            const isSelected = segmentedIndex === idx;
            return (
              <TouchableOpacity
                key={seg}
                style={[
                  styles.segmentItem,
                  isSelected && [
                    styles.segmentItemActive,
                    {
                      backgroundColor: colors.surface,
                      ...shadows.sm,
                      elevation: 1,
                    },
                  ],
                ]}
                onPress={() => setSegmentedIndex(idx)}
                activeOpacity={0.7}
              >
                <Text
                  variant="caption"
                  weight={isSelected ? '700' : '600'}
                  style={{
                    color: isSelected ? colors.textPrimary : colors.textSecondary,
                    fontSize: 11,
                  }}
                >
                  {seg}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text variant="caption" color="muted" style={{ marginTop: 8, fontSize: 10 }}>
          Active filter: {segments[segmentedIndex]} (index: {segmentedIndex})
        </Text>
      </View>

      {/* 3. TAB LIST (UNDERLINE TABS) */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          TabList (Underline Tab Navigation)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          High-level view switching with active indicator bar.
        </Text>

        <View style={[styles.tabBar, { borderBottomColor: colors.border }]}>
          {[
            { id: 'leads', label: 'Lead Ingestion', count: 28 },
            { id: 'applications', label: 'Underwriting Queue', count: 12 },
            { id: 'disbursals', label: 'Completed Payouts', count: 64 },
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.tabItem,
                  isSelected && [styles.tabItemActive, { borderBottomColor: colors.accent }],
                ]}
                onPress={() => setActiveTab(tab.id as any)}
                activeOpacity={0.7}
              >
                <Text
                  variant="bodySmall"
                  weight={isSelected ? '700' : '500'}
                  style={{ color: isSelected ? colors.accent : colors.textSecondary }}
                >
                  {tab.label}
                </Text>
                <View
                  style={[
                    styles.tabCount,
                    {
                      backgroundColor: isSelected ? (colors.accent + '20') : colors.surfaceVariant,
                    },
                  ]}
                >
                  <Text
                    variant="caption"
                    weight="800"
                    style={{
                      color: isSelected ? colors.accent : colors.textSecondary,
                      fontSize: 9,
                    }}
                  >
                    {tab.count}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={[styles.tabContentBox, { backgroundColor: colors.surfaceVariant }]}>
          <Text variant="caption" color="secondary">
            Viewing section: <Text variant="caption" weight="700" color="primary">{activeTab.toUpperCase()}</Text> data stream.
          </Text>
        </View>
      </View>

      {/* 4. SIDENAV DEMO */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          SideNav Navigation Structure
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Vertical institutional dashboard navigation with headings and badges.
        </Text>

        <View style={[styles.sideNavBox, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
          <Text variant="caption" weight="800" style={{ color: colors.textSecondary, letterSpacing: 0.8, fontSize: 9, paddingHorizontal: 10, marginBottom: 4 }}>
            FINSERVKART WORKSPACE
          </Text>

          {[
            { id: 'pipeline', label: 'Lead Pipeline', icon: 'funnel-outline', count: 48 },
            { id: 'kyc', label: 'KYC Document Vault', icon: 'id-card-outline', count: 9 },
            { id: 'commissions', label: 'Agent Ledger', icon: 'cash-outline' },
            { id: 'reports', label: 'Regulatory Reports', icon: 'document-text-outline' },
          ].map((item) => {
            const isActive = activeSideNav === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.sideNavItem,
                  {
                    backgroundColor: isActive ? colors.surface : 'transparent',
                    borderLeftColor: isActive ? colors.accent : 'transparent',
                  },
                ]}
                onPress={() => setActiveSideNav(item.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={item.icon as any}
                  size={15}
                  color={isActive ? colors.accent : colors.textSecondary}
                  style={{ marginRight: 8 }}
                />
                <Text
                  variant="bodySmall"
                  weight={isActive ? '700' : '500'}
                  style={{
                    color: isActive ? colors.accent : colors.textPrimary,
                    flex: 1,
                    fontSize: 12,
                  }}
                >
                  {item.label}
                </Text>
                {item.count && (
                  <View style={[styles.sideNavBadge, { backgroundColor: isActive ? colors.accent : colors.border }]}>
                    <Text variant="caption" weight="800" style={{ color: isActive ? colors.onAccent : colors.textPrimary, fontSize: 9 }}>
                      {item.count}
                    </Text>
                  </View>
                )}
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
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  crumbBtn: {
    paddingVertical: 2,
  },
  segmentedTrack: {
    flexDirection: 'row',
    padding: 3,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  segmentItemActive: {},
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginBottom: -1,
  },
  tabItemActive: {},
  tabCount: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginLeft: 6,
  },
  tabContentBox: {
    padding: 12,
    borderRadius: 6,
    marginTop: 10,
  },
  sideNavBox: {
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
  },
  sideNavItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderLeftWidth: 3,
  },
  sideNavBadge: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
});
