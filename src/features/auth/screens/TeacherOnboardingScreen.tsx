import { layout } from '../../../components/common/WorkspaceLayout';
import React from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { Button } from '../../../components/common/Button';
import { AuthStackParamList } from '../../../app/navigation/types';

type TeacherOnboardingNavProp = NativeStackNavigationProp<AuthStackParamList, 'TeacherOnboarding'>;

const BRAND_IMAGE = require('../../../../assets/fundamics_brand.png');

export const TeacherOnboardingScreen: React.FC = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<TeacherOnboardingNavProp>();
  const { width } = useWindowDimensions();

  const brandWidth = Math.min(Math.round(width * 0.55), 240);
  const brandHeight = Math.round(brandWidth / 2);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={[layout.form,
          styles.scrollContent,
          {
            paddingHorizontal: spacing.screenPadding,
            paddingTop: spacing.xl,
            paddingBottom: spacing.massive,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrapper}>
          {/* Top Bar Navigation */}
          <View style={styles.topBar}>
            <TouchableOpacity
              onPress={() => navigation.navigate('TeacherLogin')}
              style={[
                styles.backButton,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Back to Faculty Sign In"
            >
              <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
              <Text variant="caption" color="secondary" weight="600" style={{ marginLeft: 6 }}>
                Faculty Sign In
              </Text>
            </TouchableOpacity>
            <Badge label="Faculty Onboarding" variant="accent" size="sm" />
          </View>

          {/* Header Branding */}
          <View style={[styles.header, { marginBottom: spacing.xl }]}>
            <Image
              source={BRAND_IMAGE}
              style={{ width: brandWidth, height: brandHeight }}
              resizeMode="contain"
              accessibilityRole="image"
              accessibilityLabel="Fundamics LMS official logo"
            />
            <Text
              variant="h2"
              color="primary"
              weight="700"
              align="center"
              style={{ marginTop: spacing.sm }}
            >
              Faculty Credentials
            </Text>
            <Text variant="bodySmall" color="secondary" align="center" style={{ marginTop: 2 }}>
              Institutional Onboarding Protocol • Lucknow Flagship Campus
            </Text>
          </View>

          {/* Policy Card */}
          <Card
            elevation="sm"
            padding="lg"
            style={[
              styles.infoCard,
              {
                borderColor: colors.border,
                borderRadius: borderRadius.lg,
                marginBottom: spacing.lg,
              },
            ]}
          >
            <View style={styles.cardHeaderRow}>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: colors.iconBlueBg, borderRadius: borderRadius.md },
                ]}
              >
                <Ionicons name="shield-checkmark-outline" size={24} color={colors.iconNavy} />
              </View>
              
            </View>

            <Text
              variant="subtitle"
              color="primary"
              weight="700"
              style={{ marginTop: spacing.sm, marginBottom: spacing.xs }}
            >
              How faculty accounts are provisioned
            </Text>
            <Text
              variant="bodySmall"
              color="secondary"
              style={{ lineHeight: 20, marginBottom: spacing.md }}
            >
              The Fundamics Academic Directorate sets up faculty accounts after verifying your assignment. Contact the campus office to begin.
            </Text>

            {/* Step-by-Step Protocol */}
            <View style={[styles.stepList, { borderTopColor: colors.borderLight, borderTopWidth: 1, paddingTop: spacing.md }]}>
              <View style={styles.stepItem}>
                <View style={[styles.stepBadge, { backgroundColor: colors.primaryContainer }]}>
                  <Text variant="caption" color="primary" weight="700">1</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text variant="bodySmall" color="primary" weight="600">
                    Verify your teaching assignment
                  </Text>
                  <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                    Verification of academic credentials, subject specialisation, and batch allocation.
                  </Text>
                </View>
              </View>

              <View style={[styles.stepItem, { marginTop: spacing.md }]}>
                <View style={[styles.stepBadge, { backgroundColor: colors.primaryContainer }]}>
                  <Text variant="caption" color="primary" weight="700">2</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text variant="bodySmall" color="primary" weight="600">
                    Attendance setup
                  </Text>
                  <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                    Registration of employee fingerprint/face profiles on the campus Secureye terminals.
                  </Text>
                </View>
              </View>

              <View style={[styles.stepItem, { marginTop: spacing.md }]}>
                <View style={[styles.stepBadge, { backgroundColor: colors.primaryContainer }]}>
                  <Text variant="caption" color="primary" weight="700">3</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text variant="bodySmall" color="primary" weight="600">
                    Receive your sign-in details
                  </Text>
                  <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                    Issuance of institutional login credentials by the Lucknow Campus Administrator.
                  </Text>
                </View>
              </View>
            </View>
          </Card>

          {/* Contact Campus Office Card */}
          <Card
            elevation="sm"
            padding="lg"
            style={[
              styles.contactCard,
              {
                borderColor: colors.border,
                borderRadius: borderRadius.lg,
                marginBottom: spacing.xl,
              },
            ]}
          >
            <Text variant="subtitle" color="primary" weight="700" style={{ marginBottom: spacing.xs }}>
              Campus Office & Directorate
            </Text>
            <Text variant="bodySmall" color="secondary" style={{ marginBottom: spacing.md }}>
              If you are a faculty member awaiting account activation, contact the campus administration:
            </Text>

            <View style={[styles.contactRow, { marginBottom: spacing.sm }]}>
              <Ionicons name="location-outline" size={18} color={colors.primary} style={{ marginRight: 8 }} />
              <Text variant="bodySmall" color="secondary" style={{ flex: 1 }}>
                Triveni Nagar (Flagship Campus), Lucknow
              </Text>
            </View>

            <View style={[styles.contactRow, { marginBottom: spacing.sm }]}>
              <Ionicons name="call-outline" size={18} color={colors.accent} style={{ marginRight: 8 }} />
              <Text variant="bodySmall" color="primary" weight="700">
                +91 7617018888{' '}
                <Text variant="caption" color="muted">
                  / +91 7800001288
                </Text>
              </Text>
            </View>

            <View style={[styles.contactRow, { marginBottom: spacing.lg }]}>
              <Ionicons name="mail-outline" size={18} color={colors.iconBlue} style={{ marginRight: 8 }} />
              <Text variant="bodySmall" color="secondary">
                faculty@fundamics.in • admin@fundamics.in
              </Text>
            </View>

            <Button
              title="Return to Faculty Sign In"
              variant="primary"
              onPress={() => navigation.navigate('TeacherLogin')}
              fullWidth
              style={{ marginBottom: spacing.sm }}
            />

            <Button
              title="Return to Portal Selection"
              variant="outline"
              onPress={() => navigation.navigate('PortalSelect')}
              fullWidth
            />
          </Card>

          {/* Institutional Footer */}
          <View style={styles.footerContainer}>
            <Text variant="caption" color="muted" align="center" style={{ fontSize: 10 }}>
              Fundamics Tutorials LLP • ISO 9001:2015 Certified Coaching Institute
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentWrapper: {
    width: '100%',
    maxWidth: 500,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 16,
  },
  header: {
    alignItems: 'center',
  },
  infoCard: {
    borderWidth: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepList: {
    marginTop: 4,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  contactCard: {
    borderWidth: 1,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerContainer: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
});

