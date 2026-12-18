import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import {
  AstryxColorTokens,
  AstryxThemeSlug,
  ASTRYX_THEMES,
  ASTRYX_CATEGORIES,
  AstryxPlaygroundCategory,
} from '../astryxTheme';

export interface AstryxOverviewSectionProps {
  currentTheme: AstryxThemeSlug;
  isDark: boolean;
  colors: AstryxColorTokens;
  onNavigateCategory: (cat: AstryxPlaygroundCategory) => void;
}

export const AstryxOverviewSection: React.FC<AstryxOverviewSectionProps> = ({
  currentTheme,
  isDark,
  colors,
  onNavigateCategory,
}) => {
  const themeDef = ASTRYX_THEMES[currentTheme];

  const rules = [
    {
      title: 'Dense Data = Rows',
      detail: 'Use dense rows (Table, List/Item), never Card-wrapped lists for financial records and transactions.',
      icon: 'list-outline',
    },
    {
      title: 'Badge = Counts Only',
      detail: 'Badges are strictly reserved for numeric counts and indicators. Use status chips or text for status labels.',
      icon: 'pricetag-outline',
    },
    {
      title: 'Token-Driven Styling',
      detail: 'Style with component props first, then semantic tokens (var(--color-*)). Zero hardcoded hex/px in product views.',
      icon: 'color-wand-outline',
    },
    {
      title: 'Template-First Scaffolding',
      detail: 'Build flows by scaffolding validated block templates (astryx build) rather than manual layout guessing.',
      icon: 'layers-outline',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Hero Card */}
      <View style={[styles.heroCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.heroTop}>
          <View style={[styles.heroIconBox, { backgroundColor: colors.accent + '20' }]}>
            <Ionicons name="sparkles" size={20} color={colors.accent} />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text variant="h2" weight="800" style={{ color: colors.textPrimary }}>
              Astryx by Meta • v0.7.16
            </Text>
            <Text variant="bodySmall" style={{ color: colors.textSecondary, marginTop: 2 }}>
              Meta's enterprise design system architecture, built for high-scale applications and AI agents.
            </Text>
          </View>
        </View>

        <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />

        <View style={styles.statsGrid}>
          <View style={styles.statCol}>
            <Text variant="h3" weight="800" style={{ color: colors.accent }}>
              174
            </Text>
            <Text variant="caption" style={{ color: colors.textSecondary, fontSize: 11 }}>
              Core Components
            </Text>
          </View>
          <View style={styles.statCol}>
            <Text variant="h3" weight="800" style={{ color: colors.textPrimary }}>
              7
            </Text>
            <Text variant="caption" style={{ color: colors.textSecondary, fontSize: 11 }}>
              Official Themes
            </Text>
          </View>
          <View style={styles.statCol}>
            <Text variant="h3" weight="800" style={{ color: colors.success }}>
              Active
            </Text>
            <Text variant="caption" style={{ color: colors.textSecondary, fontSize: 11 }}>
              CLI Installed
            </Text>
          </View>
          <View style={styles.statCol}>
            <Text variant="h3" weight="800" style={{ color: colors.textPrimary }}>
              Light/Dark
            </Text>
            <Text variant="caption" style={{ color: colors.textSecondary, fontSize: 11 }}>
              Dual Mode
            </Text>
          </View>
        </View>
      </View>

      {/* Active Theme Spec Box */}
      <View style={[styles.sectionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.sectionHeader}>
          <View style={styles.headerLeft}>
            <Ionicons name="color-palette-outline" size={16} color={colors.accent} />
            <Text variant="body" weight="700" style={{ color: colors.textPrimary, marginLeft: 6 }}>
              Active Theme: {themeDef.displayName}
            </Text>
          </View>
          <View style={[styles.modeBadge, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
            <Text variant="caption" weight="700" style={{ color: colors.textPrimary, fontSize: 10 }}>
              {isDark ? 'Dark Mode Active' : 'Light Mode Active'}
            </Text>
          </View>
        </View>
        <Text variant="bodySmall" style={{ color: colors.textSecondary, marginTop: 4 }}>
          {themeDef.description}
        </Text>

        {/* Color Strip */}
        <View style={styles.colorStrip}>
          <View style={[styles.colorBlock, { backgroundColor: colors.accent }]}>
            <Text variant="caption" style={{ color: colors.onAccent, fontSize: 9 }}>Accent</Text>
          </View>
          <View style={[styles.colorBlock, { backgroundColor: colors.page }]}>
            <Text variant="caption" style={{ color: colors.textPrimary, fontSize: 9 }}>Page</Text>
          </View>
          <View style={[styles.colorBlock, { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }]}>
            <Text variant="caption" style={{ color: colors.textPrimary, fontSize: 9 }}>Surface</Text>
          </View>
          <View style={[styles.colorBlock, { backgroundColor: colors.border }]}>
            <Text variant="caption" style={{ color: colors.textPrimary, fontSize: 9 }}>Border</Text>
          </View>
          <View style={[styles.colorBlock, { backgroundColor: colors.success }]}>
            <Text variant="caption" style={{ color: '#FFF', fontSize: 9 }}>Success</Text>
          </View>
          <View style={[styles.colorBlock, { backgroundColor: colors.warning }]}>
            <Text variant="caption" style={{ color: '#FFF', fontSize: 9 }}>Warning</Text>
          </View>
          <View style={[styles.colorBlock, { backgroundColor: colors.danger }]}>
            <Text variant="caption" style={{ color: '#FFF', fontSize: 9 }}>Danger</Text>
          </View>
        </View>
      </View>

      {/* Design System Core Rules (from AGENTS.md) */}
      <View style={[styles.sectionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.sectionHeader}>
          <Ionicons name="shield-checkmark-outline" size={16} color={colors.accent} />
          <Text variant="body" weight="700" style={{ color: colors.textPrimary, marginLeft: 6 }}>
            Astryx Design System Principles
          </Text>
        </View>

        <View style={styles.rulesGrid}>
          {rules.map((rule, idx) => (
            <View
              key={idx}
              style={[
                styles.ruleCard,
                {
                  backgroundColor: colors.surfaceVariant,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={styles.ruleCardHeader}>
                <Ionicons name={rule.icon as any} size={15} color={colors.accent} />
                <Text variant="bodySmall" weight="700" style={{ color: colors.textPrimary, marginLeft: 6 }}>
                  {rule.title}
                </Text>
              </View>
              <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 4, lineHeight: 15 }}>
                {rule.detail}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Component Library Directory Jump */}
      <View style={[styles.sectionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.sectionHeader}>
          <Ionicons name="folder-open-outline" size={16} color={colors.accent} />
          <Text variant="body" weight="700" style={{ color: colors.textPrimary, marginLeft: 6 }}>
            Component Catalog Explorer
          </Text>
        </View>
        <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 2, marginBottom: 10 }}>
          Click any component category to view interactive live previews:
        </Text>

        <View style={styles.categoriesGrid}>
          {ASTRYX_CATEGORIES.filter((c) => c.id !== 'overview').map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.catCard,
                {
                  backgroundColor: colors.surfaceVariant,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => onNavigateCategory(cat.id)}
              activeOpacity={0.7}
            >
              <View style={styles.catCardTop}>
                <Ionicons name={cat.icon as any} size={16} color={colors.accent} />
                <View style={[styles.catBadge, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Text variant="caption" weight="800" style={{ color: colors.textPrimary, fontSize: 10 }}>
                    {cat.count}
                  </Text>
                </View>
              </View>
              <Text variant="bodySmall" weight="700" style={{ color: colors.textPrimary, marginTop: 8 }}>
                {cat.name}
              </Text>
              <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 2, fontSize: 11 }} numberOfLines={2}>
                {cat.description}
              </Text>
            </TouchableOpacity>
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
  heroCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaDivider: {
    height: 1,
    marginVertical: 14,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCol: {
    alignItems: 'center',
    flex: 1,
  },
  sectionBox: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  sectionHeader: {
    flexWrap: 'wrap',
    rowGap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modeBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  colorStrip: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 6,
  },
  colorBlock: {
    flex: 1,
    height: 32,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rulesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  ruleCard: {
    flex: 1,
    minWidth: 220,
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
  },
  ruleCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  catCard: {
    flex: 1,
    minWidth: 190,
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
  },
  catCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
    borderWidth: 1,
  },
});
