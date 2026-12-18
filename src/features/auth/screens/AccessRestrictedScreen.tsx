import { layout } from '../../../components/common/WorkspaceLayout';
import React from 'react';
import {
  View,
  ScrollView,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { Button } from '../../../components/common/Button';
import { useAuth } from '../../../app/providers/AuthContext';

export interface AccessRestrictedScreenProps {
  role?: string | null;
}

const BRAND_IMAGE = require('../../../../assets/fundamics_brand.png');

export const AccessRestrictedScreen: React.FC<AccessRestrictedScreenProps> = ({ role }) => {
  const { colors, spacing, borderRadius } = useTheme();
  const { user, logout, isLoading } = useAuth();
  const { width } = useWindowDimensions();

  const brandWidth = Math.min(Math.round(width * 0.55), 240);
  const brandHeight = Math.round(brandWidth / 2);

  const isAdmin = (role || user?.role) === 'ADMIN';

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={[layout.form,
          styles.scrollContent,
          {
            paddingHorizontal: spacing.screenPadding,
            paddingTop: spacing.huge,
            paddingBottom: spacing.massive,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrapper}>
          <View style={[styles.header, { marginBottom: spacing.xl }]}>
            <Image
              source={BRAND_IMAGE}
              style={{ width: brandWidth, height: brandHeight }}
              resizeMode="contain"
              accessibilityRole="image"
              accessibilityLabel="Fundamics LMS official logo"
            />
          </View>

          <Card
            elevation="sm"
            padding="lg"
            style={[
              styles.card,
              {
                borderColor: colors.border,
                borderRadius: borderRadius.lg,
                marginBottom: spacing.xl,
              },
            ]}
          >
            <View
              style={[
                styles.iconWrap,
                {
                  backgroundColor: isAdmin ? colors.primaryContainer : colors.dangerContainer,
                  borderRadius: borderRadius.full,
                  marginBottom: spacing.md,
                },
              ]}
            >
              <Ionicons
                name={isAdmin ? 'shield-outline' : 'alert-circle-outline'}
                size={38}
                color={isAdmin ? colors.primary : colors.danger}
              />
            </View>

            <Text
              variant="h2"
              color="primary"
              weight="700"
              align="center"
              style={{ marginTop: spacing.md, marginBottom: spacing.xs }}
            >
              {isAdmin ? 'Admin console access' : 'Access Restricted'}
            </Text>

            <Text
              variant="body"
              color="secondary"
              align="center"
              style={{ lineHeight: 22, marginBottom: spacing.lg }}
            >
              {isAdmin
                ? 'Use the Fundamics admin console with this account. The learning workspace supports student and faculty accounts.'
                : 'Your authenticated account role is not authorized for this mobile portal. Please sign in with an eligible student or teacher account.'}
            </Text>

            {user && (
              <View
                style={[
                  styles.userInfoBox,
                  {
                    backgroundColor: colors.surfaceVariant,
                    borderColor: colors.border,
                    borderRadius: borderRadius.md,
                    padding: spacing.md,
                    marginBottom: spacing.xl,
                    width: '100%',
                  },
                ]}
              >
                <Text variant="caption" color="muted">
                  Signed in as:
                </Text>
                <Text variant="subtitle" color="primary" weight="700" style={{ marginTop: 2 }}>
                  {user.name} ({user.email})
                </Text>
                <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                  Role: {user.role} • Status: Active
                </Text>
              </View>
            )}

            <Button
              title="Sign Out of Session"
              variant="danger"
              onPress={logout}
              loading={isLoading}
              fullWidth
              icon={<Ionicons name="log-out-outline" size={18} color={colors.onPrimary} />}
              iconPosition="right"
              accessibilityLabel="Sign out of current account"
            />
          </Card>

          <View style={styles.footerContainer}>
            <Text variant="caption" color="muted" align="center">
              Lucknow Flagship Campus • Helpline: +91 7617018888
            </Text>
            <Text variant="caption" color="muted" align="center" style={{ marginTop: 2, fontSize: 10 }}>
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
    maxWidth: 480,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
  },
  card: {
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
  },
  iconWrap: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfoBox: {
    borderWidth: 1,
    alignItems: 'center',
  },
  footerContainer: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
});

