import { layout } from '../../../components/common/WorkspaceLayout';
import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../theme';
import { Text } from '../../../components/common/Text';
import { Button } from '../../../components/common/Button';
import { Card } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { Input } from '../../../components/forms/Input';
import { useAuth } from '../../../app/providers/AuthContext';
import { AuthStackParamList } from '../../../app/navigation/types';

type TeacherLoginNavProp = NativeStackNavigationProp<AuthStackParamList, 'TeacherLogin'>;
type TeacherLoginRouteProp = RouteProp<AuthStackParamList, 'TeacherLogin'>;

const BRAND_IMAGE = require('../../../../assets/fundamics_brand.png');

export const TeacherLoginScreen: React.FC = () => {
  const { colors, spacing, borderRadius } = useTheme();
  const navigation = useNavigation<TeacherLoginNavProp>();
  const route = useRoute<TeacherLoginRouteProp>();
  const { login, isLoading, error, clearError } = useAuth();
  const { width } = useWindowDimensions();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (route.params?.prefillEmail) {
      setIdentifier(route.params.prefillEmail);
    }
  }, [route.params?.prefillEmail]);


  const isRoleMismatch =
    error?.includes('Student') ||
    error?.includes('ROLE_MISMATCH') ||
    error?.includes('Admin Console');

  const handleLogin = async () => {
    setValidationError(null);
    clearError();

    const trimmedId = identifier.trim();
    const trimmedPwd = password.trim();

    if (!trimmedId) {
      setValidationError('Please enter your Faculty Email or Employee Code.');
      return;
    }

    if (!trimmedPwd) {
      setValidationError('Please enter your password');
      return;
    }

    await login({
      identifier: trimmedId,
      password: trimmedPwd,
      selectedRole: 'TEACHER',
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <ScrollView
        contentContainerStyle={[layout.form,
          styles.scrollContent,
          {
            paddingHorizontal: spacing.screenPadding,
            paddingTop: spacing.xl,
            paddingBottom: spacing.massive,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrapper}>
          {/* Top Bar with Return to Portals */}
          <View style={styles.topBar}>
            <TouchableOpacity
              onPress={() => navigation.navigate('PortalSelect')}
              style={[
                styles.backButton,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Return to Portal Selection"
            >
              <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
              <Text variant="caption" color="secondary" weight="600" style={{ marginLeft: 6 }}>
                Portals
              </Text>
            </TouchableOpacity>
            
          </View>

        {width < 900 && <Image source={BRAND_IMAGE} style={{ width: 100, height: 50 }} resizeMode="contain" accessibilityLabel="Fundamics" />}
        <Text variant="hero" accessibilityRole="header" style={{ marginVertical: spacing.md }}>Faculty sign-in</Text>
        <Card bordered={false} elevation="none" padding="lg">
          <Input
              label="Faculty Email Address"
              placeholder="e.g. manish.verma@fundamics.in"
              value={identifier}
              onChangeText={(text) => {
                setIdentifier(text);
                if (validationError) setValidationError(null);
                if (error) clearError();
              }}
              autoCapitalize="none"
              keyboardType="email-address"
              leftIcon={<Ionicons name="mail-outline" size={18} color={colors.textSecondary} />}
            />

            <Input
              label="Password"
              placeholder="Enter your faculty password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (validationError) setValidationError(null);
                if (error) clearError();
              }}
              isPassword
              leftIcon={<Ionicons name="lock-closed-outline" size={18} color={colors.textSecondary} />}
            />

            <View style={styles.actionRow}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('ForgotPassword', {
                    email: identifier.trim(),
                    returnScreen: 'TeacherLogin',
                  })
                }
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Recover forgotten password"
              >
                <Text variant="bodySmall" color="secondary" weight="600">
                  Forgot password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Role Mismatch Banner (Student entered Teacher portal) */}
            {isRoleMismatch && (
              <View
                style={[
                  styles.mismatchBanner,
                  {
                    backgroundColor: colors.warningContainer,
                    borderColor: colors.warning,
                    borderRadius: borderRadius.md,
                    padding: spacing.md,
                    marginBottom: spacing.md,
                  },
                ]}
              >
                <View style={styles.bannerHeaderRow}>
                  <Ionicons name="alert-circle-outline" size={20} color={colors.warning} />
                  <Text
                    variant="subtitle"
                    color="primary"
                    weight="700"
                    style={{ marginLeft: spacing.xs }}
                  >
                    Student Account Detected
                  </Text>
                </View>
                <Text
                  variant="caption"
                  color="secondary"
                  style={{ marginVertical: spacing.xs, lineHeight: 18 }}
                >
                  {error || 'This account is registered as a Student. Please sign in through the Student Academic Portal.'}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    clearError();
                    navigation.navigate('Login', { prefillEmail: identifier.trim() });
                  }}
                  style={[
                    styles.switchPortalBtn,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                      borderRadius: borderRadius.sm,
                      marginTop: spacing.xs,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Switch to Student Academic Portal"
                >
                  <Ionicons name="school-outline" size={15} color={colors.accent} />
                  <Text variant="caption" color="accent" weight="700" style={{ marginLeft: 6 }}>
                    Switch to Student Portal
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Standard Error Notice */}
            {!isRoleMismatch && (validationError || error) && (
              <View
                style={[
                  styles.errorContainer,
                  {
                    backgroundColor: colors.dangerContainer,
                    borderRadius: borderRadius.sm,
                    padding: spacing.sm,
                    marginBottom: spacing.md,
                  },
                ]}
              >
                <Ionicons name="alert-circle-outline" size={18} color={colors.danger} />
                <Text variant="caption" color="danger" style={{ flex: 1, marginLeft: spacing.xs }}>
                  {validationError || error}
                </Text>
              </View>
            )}

            <Button
              title="Sign In to Faculty Portal"
              onPress={handleLogin}
              loading={isLoading}
              variant="primary"
              fullWidth
              icon={<Ionicons name="arrow-forward-outline" size={18} color={colors.onPrimary} />}
              iconPosition="right"
              accessibilityLabel="Sign in to Faculty Portal"
            />
          </Card>

          {/* Institutional Onboarding Guidance Card */}
          <Card
            elevation="none"
            padding="md"
            style={[
              styles.onboardingCard,
              {
                backgroundColor: colors.surfaceVariant,
                borderColor: colors.border,
                borderRadius: borderRadius.md,
                marginTop: spacing.lg,
              },
            ]}
          >
            <View style={styles.onboardingRow}>
              <View style={{ flex: 1 }}>
                <Text variant="subtitle" color="primary" weight="700">
                  New Faculty Member?
                </Text>
                <Text variant="caption" color="secondary" style={{ marginTop: 2, lineHeight: 16 }}>
                  Teaching credentials and biometric mappings are allocated by the Campus Directorate.
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => navigation.navigate('TeacherOnboarding')}
                style={[
                  styles.onboardingBtn,
                  {
                    backgroundColor: colors.primary,
                    borderRadius: borderRadius.sm,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Learn about faculty onboarding"
              >
                <Text variant="buttonSmall" color="inverse" weight="700">
                  Onboarding Info
                </Text>
              </TouchableOpacity>
            </View>
          </Card>

          {/* Institutional Contact Bar */}
          <View style={[styles.contactCard, { marginTop: spacing.xl }]}>
            <Text variant="caption" color="muted" align="center">
              Lucknow Flagship Campus • Triveni Nagar Hub
            </Text>
            <Text variant="caption" color="muted" align="center" style={{ marginTop: 2 }}>
              Directorate Helpline:{' '}
              <Text variant="caption" color="accent" weight="700">
                +91 7617018888
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: -4,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mismatchBanner: {
    borderWidth: 1,
  },
  bannerHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchPortalBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  onboardingCard: {
    borderWidth: 1,
  },
  onboardingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  onboardingBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginLeft: 8,
  },
  contactCard: {
    alignItems: 'center',
  },
});

