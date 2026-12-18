import { shadows as surfaceElevation } from '../../../theme/shadows';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import {
  AstryxColorTokens,
  ASTRYX_SPACING,
  ASTRYX_RADIUS,
  ASTRYX_TYPOGRAPHY,
  ASTRYX_DATA_PALETTE,
} from '../astryxTheme';

export interface AstryxTokensSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxTokensSection: React.FC<AstryxTokensSectionProps> = ({ colors }) => {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const colorTokensList = [
    { name: '--color-accent', value: colors.accent, role: 'Primary Brand Action & Focus' },
    { name: '--color-on-accent', value: colors.onAccent, role: 'Text/Icon on Accent Fills' },
    { name: '--color-background-page', value: colors.page, role: 'Page Canvas Background' },
    { name: '--color-background-surface', value: colors.surface, role: 'Elevated Cards & Containers' },
    { name: '--color-background-surface-variant', value: colors.surfaceVariant, role: 'Secondary Tracks & Inputs' },
    { name: '--color-border', value: colors.border, role: 'Hairline Dividers & Card Edges' },
    { name: '--color-border-emphasized', value: colors.borderEmphasized, role: 'Input Borders & Active States' },
    { name: '--color-text-primary', value: colors.textPrimary, role: 'Headings & High-Emphasis Copy' },
    { name: '--color-text-secondary', value: colors.textSecondary, role: 'Body Copy & Supporting Labels' },
    { name: '--color-text-muted', value: colors.textMuted, role: 'Captions & Placeholder Text' },
    { name: '--color-success', value: colors.success, role: 'Positive State & Compliance' },
    { name: '--color-warning', value: colors.warning, role: 'Caution & Approaching Threshold' },
    { name: '--color-danger', value: colors.danger, role: 'Destructive Actions & Alerts' },
  ];

  const handleCopy = (tokenName: string) => {
    setCopiedToken(tokenName);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <View style={styles.container}>
      {/* 1. SEMANTIC COLOR TOKENS */}
      <View style={[styles.tokenCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="color-palette-outline" size={17} color={colors.accent} />
          <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginLeft: 8 }}>
            Semantic Color Palette Tokens
          </Text>
        </View>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Tokens adapt automatically between Light and Dark mode using light-dark() CSS compilation.
        </Text>

        <View style={styles.colorGrid}>
          {colorTokensList.map((token) => (
            <TouchableOpacity
              key={token.name}
              style={[styles.colorItem, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}
              onPress={() => handleCopy(token.name)}
              activeOpacity={0.7}
            >
              <View style={[styles.swatch, { backgroundColor: token.value, borderColor: colors.border }]}>
                {copiedToken === token.name && (
                  <Ionicons name="checkmark" size={16} color={token.value === '#FFFFFF' ? '#000' : '#FFF'} />
                )}
              </View>
              <View style={styles.colorInfo}>
                <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontSize: 11 }}>
                  {token.name}
                </Text>
                <Text variant="caption" style={{ color: colors.accent, fontSize: 10, fontFamily: 'monospace' }}>
                  {token.value}
                </Text>
                <Text variant="caption" style={{ color: colors.textMuted, fontSize: 9 }}>
                  {token.role}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 2. CATEGORICAL DATA VIZ TOKENS */}
      <View style={[styles.tokenCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="pie-chart-outline" size={17} color={colors.accent} />
          <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginLeft: 8 }}>
            Data Visualization Hues (--color-data-*)
          </Text>
        </View>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 10 }}>
          Categorical palette for charts, loan brackets, and portfolio breakdown graphs.
        </Text>

        <View style={styles.dataVizRow}>
          {ASTRYX_DATA_PALETTE.map((hex, idx) => (
            <View key={idx} style={[styles.dataSwatchBox, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
              <View style={[styles.dataSwatch, { backgroundColor: hex }]} />
              <Text variant="caption" weight="700" style={{ color: colors.textPrimary, fontSize: 10, marginTop: 4 }}>
                Series #{idx + 1}
              </Text>
              <Text variant="caption" style={{ color: colors.textMuted, fontSize: 9, fontFamily: 'monospace' }}>
                {hex}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* 3. TYPOGRAPHY SCALE */}
      <View style={[styles.tokenCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="text-outline" size={17} color={colors.accent} />
          <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginLeft: 8 }}>
            Typography & Type Scale Tokens
          </Text>
        </View>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Geometric type scale with 1.2x ratio based on 16px body base.
        </Text>

        <View style={styles.typeTable}>
          {Object.entries(ASTRYX_TYPOGRAPHY).map(([key, item]) => (
            <View key={key} style={[styles.typeRow, { borderBottomColor: colors.border }]}>
              <View style={styles.typeMeta}>
                <Text variant="caption" weight="700" style={{ color: colors.accent, fontSize: 11 }}>
                  {key}
                </Text>
                <Text variant="caption" color="muted" style={{ fontSize: 9 }}>
                  {item.size}px / {item.lineHeight}px ({item.weight})
                </Text>
              </View>
              <View style={styles.typeSample}>
                <Text
                  style={{
                    fontSize: Math.min(item.size, 24),
                    lineHeight: Math.min(item.lineHeight, 30),
                    fontWeight: item.weight,
                    color: colors.textPrimary,
                  }}
                  numberOfLines={1}
                >
                  Finservkart Financial Platform
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 4. SPACING SCALE */}
      <View style={[styles.tokenCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="expand-outline" size={17} color={colors.accent} />
          <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginLeft: 8 }}>
            Spacing Scale (--spacing-*)
          </Text>
        </View>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 10 }}>
          Modular spacing steps for gap, margin, and padding.
        </Text>

        <View style={styles.spacingList}>
          {Object.entries(ASTRYX_SPACING).map(([step, px]) => (
            <View key={step} style={styles.spacingRow}>
              <View style={styles.spacingMeta}>
                <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontSize: 11 }}>
                  step {step}
                </Text>
                <Text variant="caption" color="muted" style={{ fontSize: 10 }}>
                  {px}px
                </Text>
              </View>
              <View style={styles.spacingBarContainer}>
                <View
                  style={[
                    styles.spacingBar,
                    {
                      width: Math.min(px * 4, 200),
                      backgroundColor: colors.accent,
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 5. BORDER RADII & SHADOWS */}
      <View style={[styles.tokenCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Ionicons name="shapes-outline" size={17} color={colors.accent} />
          <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginLeft: 8 }}>
            Border Radius & Shadow Elevations
          </Text>
        </View>

        <Text variant="caption" weight="700" style={{ color: colors.textSecondary, marginTop: 6, marginBottom: 8 }}>
          BORDER RADII:
        </Text>
        <View style={styles.radiusRow}>
          {Object.entries(ASTRYX_RADIUS).map(([name, val]) => (
            <View
              key={name}
              style={[
                styles.radiusBox,
                {
                  borderRadius: val,
                  backgroundColor: colors.surfaceVariant,
                  borderColor: colors.borderEmphasized,
                },
              ]}
            >
              <Text variant="caption" weight="700" style={{ color: colors.textPrimary, fontSize: 10 }}>
                {name}
              </Text>
              <Text variant="caption" color="muted" style={{ fontSize: 8 }}>
                {val}px
              </Text>
            </View>
          ))}
        </View>

        <Text variant="caption" weight="700" style={{ color: colors.textSecondary, marginTop: 14, marginBottom: 8 }}>
          ELEVATION SHADOWS:
        </Text>
        <View style={styles.shadowRow}>
          {['none', 'low', 'med', 'high'].map((elev) => (
            <View
              key={elev}
              style={[
                styles.shadowBox,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  ...surfaceElevation[elev === 'none' ? 'none' : elev === 'low' ? 'sm' : elev === 'med' ? 'md' : 'lg'],
                },
              ]}
            >
              <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontSize: 11 }}>
                {elev}
              </Text>
              <Text variant="caption" color="muted" style={{ fontSize: 9 }}>
                elevation: {elev}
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
  tokenCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  colorItem: {
    flex: 1,
    minWidth: 180,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
  },
  swatch: {
    width: 32,
    height: 32,
    borderRadius: 5,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  colorInfo: {
    flex: 1,
  },
  dataVizRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dataSwatchBox: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    minWidth: 70,
    flex: 1,
  },
  dataSwatch: {
    width: 36,
    height: 24,
    borderRadius: 3,
  },
  typeTable: {
    marginTop: 4,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomWidth: 1,
  },
  typeMeta: {
    width: 140,
  },
  typeSample: {
    flex: 1,
    paddingLeft: 8,
  },
  spacingList: {
    gap: 6,
  },
  spacingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spacingMeta: {
    width: 90,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 10,
  },
  spacingBarContainer: {
    flex: 1,
  },
  spacingBar: {
    height: 8,
    borderRadius: 2,
    minWidth: 4,
  },
  radiusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  radiusBox: {
    width: 54,
    height: 48,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadowRow: {
    flexDirection: 'row',
    gap: 10,
  },
  shadowBox: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 6,
    ...surfaceElevation.sm,
  },
});
