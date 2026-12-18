import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import {
  AstryxPlaygroundCategory,
  ASTRYX_CATEGORIES,
  AstryxColorTokens,
} from '../astryxTheme';

export interface AstryxSidebarProps {
  activeCategory: AstryxPlaygroundCategory;
  onSelectCategory: (cat: AstryxPlaygroundCategory) => void;
  colors: AstryxColorTokens;
  isCompact?: boolean;
}

export const AstryxSidebar: React.FC<AstryxSidebarProps> = ({
  activeCategory,
  onSelectCategory,
  colors,
  isCompact = false,
}) => {
  if (isCompact) {
    // Horizontal pill navigation for mobile viewports
    return (
      <View style={[styles.compactContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.compactScroll}>
          {ASTRYX_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.compactPill,
                  {
                    backgroundColor: isActive ? colors.accent : colors.surfaceVariant,
                    borderColor: isActive ? colors.accent : colors.border,
                  },
                ]}
                onPress={() => onSelectCategory(cat.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={12}
                  color={isActive ? colors.onAccent : colors.textSecondary}
                  style={{ marginRight: 4 }}
                />
                <Text
                  variant="caption"
                  weight="700"
                  style={{
                    color: isActive ? colors.onAccent : colors.textPrimary,
                    fontSize: 11,
                  }}
                >
                  {cat.name.split(' ')[0]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  }

  // Full left vertical sidebar for web/tablet viewports
  return (
    <View style={[styles.sidebarContainer, { backgroundColor: colors.surface, borderRightColor: colors.border }]}>
      <View style={styles.sidebarHeader}>
        <Text variant="caption" weight="800" style={{ color: colors.textSecondary, letterSpacing: 0.8, fontSize: 10 }}>
          COMPONENT GROUPS
        </Text>
        <Text variant="caption" color="muted" style={{ fontSize: 10 }}>
          174 Primitives
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sidebarList}>
        {ASTRYX_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;

          return (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.navItem,
                {
                  backgroundColor: isActive ? (colors.accent + '15') : 'transparent',
                  borderLeftColor: isActive ? colors.accent : 'transparent',
                },
              ]}
              onPress={() => onSelectCategory(cat.id)}
              activeOpacity={0.7}
            >
              <View style={styles.navItemLeft}>
                <Ionicons
                  name={cat.icon as any}
                  size={15}
                  color={isActive ? colors.accent : colors.textSecondary}
                  style={{ marginRight: 8 }}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    variant="bodySmall"
                    weight={isActive ? '700' : '500'}
                    style={{
                      color: isActive ? colors.accent : colors.textPrimary,
                      fontSize: 12,
                    }}
                    numberOfLines={1}
                  >
                    {cat.name}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.countBadge,
                  {
                    backgroundColor: isActive ? colors.accent : colors.surfaceVariant,
                  },
                ]}
              >
                <Text
                  variant="caption"
                  weight="800"
                  style={{
                    color: isActive ? colors.onAccent : colors.textSecondary,
                    fontSize: 9,
                  }}
                >
                  {cat.count}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sidebarContainer: {
    width: 220,
    borderRightWidth: 1,
    paddingTop: 12,
  },
  sidebarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 8,
  },
  sidebarList: {
    paddingVertical: 4,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderLeftWidth: 3,
  },
  navItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  countBadge: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginLeft: 6,
  },
  compactContainer: {
    borderBottomWidth: 1,
    paddingVertical: 6,
  },
  compactScroll: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 14,
  },
  compactPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 4,
    borderWidth: 1,
  },
});
