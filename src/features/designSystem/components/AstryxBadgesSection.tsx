import { shadows as surfaceElevation } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxBadgesSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxBadgesSection: React.FC<AstryxBadgesSectionProps> = ({ colors }) => {
  const [tokensList, setTokensList] = useState(['Personal Loan', 'KYC Verified', 'Pre-Approved', 'Fast Track']);

  const removeToken = (t: string) => {
    setTokensList((prev) => prev.filter((item) => item !== t));
  };

  const renderBadge = (count: number | string, variant: 'neutral' | 'accent' | 'success' | 'warning' | 'danger') => {
    let bg = colors.surfaceVariant;
    let fg = colors.textPrimary;
    let border = colors.border;

    if (variant === 'accent') {
      bg = colors.accent;
      fg = colors.onAccent;
      border = colors.accent;
    } else if (variant === 'success') {
      bg = colors.successMuted;
      fg = colors.success;
      border = colors.success;
    } else if (variant === 'warning') {
      bg = colors.warningMuted;
      fg = colors.warning;
      border = colors.warning;
    } else if (variant === 'danger') {
      bg = colors.dangerMuted;
      fg = colors.danger;
      border = colors.danger;
    }

    return (
      <View style={[styles.badgePill, { backgroundColor: bg, borderColor: border }]}>
        <Text variant="caption" weight="800" style={{ color: fg, fontSize: 10 }}>
          {count}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* 1. BADGES (COUNTS ONLY) */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Count Badges (Astryx Rule: Counts Only)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Per the Astryx design spec, Badge components represent numerical counts and notifications.
        </Text>

        <View style={styles.badgeRow}>
          <View style={styles.badgeItem}>
            <Text variant="caption" color="secondary" style={{ marginBottom: 4 }}>Neutral</Text>
            {renderBadge(5, 'neutral')}
          </View>
          <View style={styles.badgeItem}>
            <Text variant="caption" color="secondary" style={{ marginBottom: 4 }}>Accent</Text>
            {renderBadge(14, 'accent')}
          </View>
          <View style={styles.badgeItem}>
            <Text variant="caption" color="secondary" style={{ marginBottom: 4 }}>Success</Text>
            {renderBadge(42, 'success')}
          </View>
          <View style={styles.badgeItem}>
            <Text variant="caption" color="secondary" style={{ marginBottom: 4 }}>Warning</Text>
            {renderBadge(3, 'warning')}
          </View>
          <View style={styles.badgeItem}>
            <Text variant="caption" color="secondary" style={{ marginBottom: 4 }}>Danger</Text>
            {renderBadge('99+', 'danger')}
          </View>
        </View>
      </View>

      {/* 2. STATUS DOTS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          StatusDot Indicators
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 14 }}>
          State dots indicating real-time presence, agent status, and server connectivity.
        </Text>

        <View style={styles.statusGrid}>
          <View style={styles.statusCol}>
            <View style={[styles.dotCircle, { backgroundColor: colors.success }]} />
            <Text variant="caption" weight="600" style={{ color: colors.textPrimary, marginLeft: 6 }}>
              Online / Active
            </Text>
          </View>
          <View style={styles.statusCol}>
            <View style={[styles.dotCircle, { backgroundColor: colors.warning }]} />
            <Text variant="caption" weight="600" style={{ color: colors.textPrimary, marginLeft: 6 }}>
              Pending Review
            </Text>
          </View>
          <View style={styles.statusCol}>
            <View style={[styles.dotCircle, { backgroundColor: colors.danger }]} />
            <Text variant="caption" weight="600" style={{ color: colors.textPrimary, marginLeft: 6 }}>
              Rejected / Offline
            </Text>
          </View>
          <View style={styles.statusCol}>
            <View style={[styles.dotCircle, { backgroundColor: colors.textMuted }]} />
            <Text variant="caption" weight="600" style={{ color: colors.textPrimary, marginLeft: 6 }}>
              Unassigned
            </Text>
          </View>
        </View>
      </View>

      {/* 3. KBD SHORTCUTS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Kbd Keyboard Keys
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Semantic keycap styling for desktop shortcuts and accelerators.
        </Text>

        <View style={styles.kbdRow}>
          <View style={[styles.kbdItem, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
            <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontFamily: 'monospace' }}>
              ⌘ K
            </Text>
          </View>
          <Text variant="caption" color="secondary" style={{ alignSelf: 'center' }}>Search leads</Text>

          <View style={[styles.kbdItem, { backgroundColor: colors.surfaceVariant, borderColor: colors.border, marginLeft: 14 }]}>
            <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontFamily: 'monospace' }}>
              Esc
            </Text>
          </View>
          <Text variant="caption" color="secondary" style={{ alignSelf: 'center' }}>Close modal</Text>

          <View style={[styles.kbdItem, { backgroundColor: colors.surfaceVariant, borderColor: colors.border, marginLeft: 14 }]}>
            <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontFamily: 'monospace' }}>
              Ctrl + S
            </Text>
          </View>
          <Text variant="caption" color="secondary" style={{ alignSelf: 'center' }}>Save lead</Text>
        </View>
      </View>

      {/* 4. TOKEN CHIPS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Token Filter Chips
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Interactive categorical tags with dismiss behavior.
        </Text>

        <View style={styles.tokenChipsRow}>
          {tokensList.map((tag) => (
            <View
              key={tag}
              style={[
                styles.tokenChip,
                {
                  backgroundColor: colors.surfaceVariant,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text variant="caption" weight="700" style={{ color: colors.textPrimary, fontSize: 11 }}>
                {tag}
              </Text>
              <TouchableOpacity onPress={() => removeToken(tag)} style={styles.tokenCloseBtn} activeOpacity={0.7}>
                <Ionicons name="close" size={12} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          ))}
          {tokensList.length === 0 && (
            <TouchableOpacity
              onPress={() => setTokensList(['Personal Loan', 'KYC Verified', 'Pre-Approved', 'Fast Track'])}
              activeOpacity={0.7}
            >
              <Text variant="caption" weight="700" style={{ color: colors.accent }}>
                + Reset Token Chips
              </Text>
            </TouchableOpacity>
          )}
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
  badgeRow: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
  },
  badgeItem: {
    alignItems: 'center',
  },
  badgePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: 26,
    alignItems: 'center',
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statusCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotCircle: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  kbdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  kbdItem: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    ...surfaceElevation.sm,
  },
  tokenChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  tokenChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingLeft: 10,
    paddingRight: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  tokenCloseBtn: {
    marginLeft: 6,
    padding: 2,
  },
});
