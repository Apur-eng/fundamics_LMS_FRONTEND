import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxThemeSlug, ASTRYX_THEMES, AstryxColorTokens } from '../astryxTheme';

export interface AstryxHeaderProps {
  currentTheme: AstryxThemeSlug;
  isDark: boolean;
  searchQuery: string;
  onSelectTheme: (slug: AstryxThemeSlug) => void;
  onToggleDarkMode: () => void;
  onSearchChange: (query: string) => void;
  onBack: () => void;
  colors: AstryxColorTokens;
}

export const AstryxHeader: React.FC<AstryxHeaderProps> = ({
  currentTheme,
  isDark,
  searchQuery,
  onSelectTheme,
  onToggleDarkMode,
  onSearchChange,
  onBack,
  colors,
}) => {
  const themeList: AstryxThemeSlug[] = [
    'neutral',
    'butter',
    'chocolate',
    'gothic',
    'matcha',
    'stone',
    'y2k',
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      {/* Top Brand Bar */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <TouchableOpacity onPress={onBack} style={[styles.backBtn, { borderColor: colors.border }]} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={16} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={styles.titleWithBadge}>
              <Text variant="h3" weight="800" style={{ color: colors.textPrimary, letterSpacing: -0.5 }}>
                Astryx by Meta
              </Text>
              <View style={[styles.versionBadge, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
                <Text variant="caption" weight="700" style={{ color: colors.accent, fontSize: 10 }}>
                  v0.7.16 Core
                </Text>
              </View>
            </View>
            <Text variant="caption" style={{ color: colors.textSecondary, marginTop: 1 }}>
              Component catalog
            </Text>
          </View>
        </View>

        {/* Dark Mode Toggle */}
        <TouchableOpacity
          onPress={onToggleDarkMode}
          style={[styles.darkModeBtn, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}
          activeOpacity={0.7}
          accessibilityLabel="Toggle Dark Mode"
        >
          <Ionicons
            name={isDark ? 'sunny' : 'moon'}
            size={16}
            color={isDark ? '#F59E0B' : colors.textPrimary}
          />
          <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginLeft: 6, fontSize: 11 }}>
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Theme Switcher Row */}
      <View style={styles.themeRow}>
        <Text variant="caption" weight="700" style={{ color: colors.textSecondary, marginRight: 8, fontSize: 11 }}>
          THEME:
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.themeList}>
          {themeList.map((slug) => {
            const isSelected = currentTheme === slug;
            const themeDef = ASTRYX_THEMES[slug];
            const themeAccent = isDark ? themeDef.dark.accent : themeDef.light.accent;

            return (
              <TouchableOpacity
                key={slug}
                style={[
                  styles.themePill,
                  {
                    backgroundColor: isSelected ? colors.textPrimary : colors.surfaceVariant,
                    borderColor: isSelected ? colors.textPrimary : colors.border,
                  },
                ]}
                onPress={() => onSelectTheme(slug)}
                activeOpacity={0.7}
              >
                <View style={[styles.themeDot, { backgroundColor: themeAccent }]} />
                <Text
                  variant="caption"
                  weight="700"
                  style={{
                    color: isSelected ? colors.surface : colors.textPrimary,
                    fontSize: 11,
                  }}
                >
                  {themeDef.displayName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Quick Search Input */}
      <View style={[styles.searchBox, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
        <Ionicons name="search-outline" size={15} color={colors.textSecondary} style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Filter Astryx components (e.g. Button, Table, Modal, Card, Input)..."
          placeholderTextColor={colors.textMuted}
          value={searchQuery}
          onChangeText={onSearchChange}
          style={[styles.searchInput, { color: colors.textPrimary }]}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => onSearchChange('')} activeOpacity={0.7}>
            <Ionicons name="close-circle" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  brandRow: {
    flexShrink: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  titleWithBadge: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  versionBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  darkModeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    marginLeft: 12,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  themeList: {
    flexDirection: 'row',
    gap: 6,
  },
  themePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
  },
  themeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    padding: 0,
  },
});
