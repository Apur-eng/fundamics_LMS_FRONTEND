import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  SafeAreaView,
  Platform,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../components/common/Text';
import { AuthStackParamList } from '../../app/navigation/types';

import {
  AstryxThemeSlug,
  ASTRYX_THEMES,
  AstryxPlaygroundCategory,
  ASTRYX_CATEGORIES,
} from './astryxTheme';

import { AstryxHeader } from './components/AstryxHeader';
import { AstryxSidebar } from './components/AstryxSidebar';
import { AstryxOverviewSection } from './components/AstryxOverviewSection';
import { AstryxTokensSection } from './components/AstryxTokensSection';
import { AstryxButtonsSection } from './components/AstryxButtonsSection';
import { AstryxInputsSection } from './components/AstryxInputsSection';
import { AstryxBadgesSection } from './components/AstryxBadgesSection';
import { AstryxCardsSection } from './components/AstryxCardsSection';
import { AstryxNavigationSection } from './components/AstryxNavigationSection';
import { AstryxDataSection } from './components/AstryxDataSection';
import { AstryxFeedbackSection } from './components/AstryxFeedbackSection';
import { AstryxFinservkartSection } from './components/AstryxFinservkartSection';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'DesignSystem'>;

export const AstryxDesignSystemScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { width } = useWindowDimensions();

  // Desktop / Tablet breakpoint
  const isWide = width >= 880;

  // Design System Playground State
  const [currentTheme, setCurrentTheme] = useState<AstryxThemeSlug>('neutral');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] =
    useState<AstryxPlaygroundCategory>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active theme color tokens
  const themeDef = ASTRYX_THEMES[currentTheme] || ASTRYX_THEMES.neutral;
  const colors = isDark ? themeDef.dark : themeDef.light;

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('PortalSelect');
    }
  };

  // Search filter across categories & keywords
  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return ASTRYX_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.id.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const renderActiveSection = () => {
    switch (activeCategory) {
      case 'overview':
        return (
          <AstryxOverviewSection
            currentTheme={currentTheme}
            isDark={isDark}
            colors={colors}
            onNavigateCategory={(cat) => {
              setActiveCategory(cat);
              setSearchQuery('');
            }}
          />
        );
      case 'tokens':
        return <AstryxTokensSection colors={colors} />;
      case 'buttons':
        return <AstryxButtonsSection colors={colors} />;
      case 'inputs':
        return <AstryxInputsSection colors={colors} />;
      case 'badges':
        return <AstryxBadgesSection colors={colors} />;
      case 'cards':
        return <AstryxCardsSection colors={colors} />;
      case 'navigation':
        return <AstryxNavigationSection colors={colors} />;
      case 'data':
        return <AstryxDataSection colors={colors} />;
      case 'feedback':
        return <AstryxFeedbackSection colors={colors} />;
      case 'finservkart':
        return <AstryxFinservkartSection colors={colors} />;
      default:
        return (
          <AstryxOverviewSection
            currentTheme={currentTheme}
            isDark={isDark}
            colors={colors}
            onNavigateCategory={(cat) => setActiveCategory(cat)}
          />
        );
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        {
          backgroundColor: colors.surface,
          paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        },
      ]}
    >
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.surface}
      />

      <View style={[styles.rootContainer, { backgroundColor: colors.page }]}>
        {/* Global Design System Top Bar */}
        <AstryxHeader
          currentTheme={currentTheme}
          isDark={isDark}
          searchQuery={searchQuery}
          onSelectTheme={(slug) => setCurrentTheme(slug)}
          onToggleDarkMode={() => setIsDark((prev) => !prev)}
          onSearchChange={(q) => setSearchQuery(q)}
          onBack={handleBack}
          colors={colors}
        />

        {/* Search Results Drawer / Alert when query is active */}
        {searchQuery.trim().length > 0 && (
          <View
            style={[
              styles.searchBanner,
              {
                backgroundColor: colors.surfaceElevated,
                borderBottomColor: colors.border,
              },
            ]}
          >
            <View style={styles.searchBannerHeader}>
              <Ionicons name="search" size={15} color={colors.accent} />
              <Text
                style={[
                  styles.searchBannerTitle,
                  { color: colors.textPrimary },
                ]}
              >
                Search Results for &quot;{searchQuery}&quot; ({searchResults.length}{' '}
                categories matched):
              </Text>
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.searchClearBtn}
              >
                <Text style={{ color: colors.accent, fontSize: 12, fontWeight: '600' }}>
                  Clear
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.searchPillsRow}>
              {searchResults.length > 0 ? (
                searchResults.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => {
                      setActiveCategory(cat.id);
                      setSearchQuery('');
                    }}
                    style={[
                      styles.searchPill,
                      {
                        backgroundColor:
                          activeCategory === cat.id
                            ? colors.accent
                            : colors.surfaceVariant,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name={cat.icon as any}
                      size={14}
                      color={
                        activeCategory === cat.id
                          ? colors.onAccent
                          : colors.textSecondary
                      }
                      style={{ marginRight: 6 }}
                    />
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '600',
                        color:
                          activeCategory === cat.id
                            ? colors.onAccent
                            : colors.textPrimary,
                      }}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={{ fontSize: 12, color: colors.textMuted, fontStyle: 'italic' }}>
                  No categories match this query. Try &quot;button&quot;, &quot;table&quot;, &quot;card&quot;, &quot;input&quot;, or &quot;finservkart&quot;.
                </Text>
              )}
            </ScrollView>
          </View>
        )}

        {/* Responsive Content Area */}
        {isWide ? (
          // Desktop Two-Column Layout (Sidebar + Content Pane)
          <View style={styles.desktopLayout}>
            <View style={[styles.desktopSidebarPane, { borderRightColor: colors.border }]}>
              <AstryxSidebar
                activeCategory={activeCategory}
                onSelectCategory={(cat) => {
                  setActiveCategory(cat);
                  setSearchQuery('');
                }}
                colors={colors}
                isCompact={false}
              />
            </View>
            <View style={styles.desktopMainPane}>
              {renderActiveSection()}
            </View>
          </View>
        ) : (
          // Mobile Stacked Layout (Compact Category Bar + Content Scroll)
          <View style={styles.mobileLayout}>
            <AstryxSidebar
              activeCategory={activeCategory}
              onSelectCategory={(cat) => {
                setActiveCategory(cat);
                setSearchQuery('');
              }}
              colors={colors}
              isCompact={true}
            />
            <View style={styles.mobileContentPane}>
              {renderActiveSection()}
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  rootContainer: {
    flex: 1,
  },
  desktopLayout: {
    flex: 1,
    flexDirection: 'row',
  },
  desktopSidebarPane: {
    width: 290,
    borderRightWidth: 1,
  },
  desktopMainPane: {
    flex: 1,
  },
  mobileLayout: {
    flex: 1,
  },
  mobileContentPane: {
    flex: 1,
  },
  searchBanner: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  searchBannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  searchBannerTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
    flex: 1,
  },
  searchClearBtn: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  searchPillsRow: {
    flexDirection: 'row',
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
  },
});
