import React from 'react';
import { Image, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { layout } from '../../../components/common/WorkspaceLayout';
import { AuthStackParamList } from '../../../app/navigation/types';
import { spacing, useTheme } from '../../../theme';

export function PortalSelectScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { colors, borderRadius } = useTheme();
  const { width } = useWindowDimensions();
  return <ScrollView style={{ backgroundColor: colors.background }}
    contentContainerStyle={[layout.form, { flexGrow: 1, padding: spacing.xxl, justifyContent: 'center', gap: spacing.xl }]}>
    {width < 900 && <Image source={require('../../../../assets/fundamics_brand.png')} accessibilityLabel="Fundamics" resizeMode="contain" style={{ width: 132, height: 66 }} />}
    <Text variant="hero" accessibilityRole="header">Choose your workspace</Text>
    {([
      ['Student portal', 'Attendance, results and study materials', 'school-outline', colors.primaryContainer, colors.primary, () => navigation.navigate('Login')],
      ['Faculty portal', 'Batch schedules and academic progress', 'briefcase-outline', colors.surfaceMint, colors.iconEmerald, () => navigation.navigate('TeacherLogin')],
    ] as const).map(([title, subtitle, icon, surface, ink, go]) => <Pressable key={title} accessibilityRole="button" onPress={go}
      style={({ pressed }) => ({ padding: spacing.xl, gap: spacing.md, borderRadius: borderRadius.lg, backgroundColor: surface, opacity: pressed ? 0.75 : 1 })}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Ionicons name={icon} color={ink} size={spacing.xxxl} /><Ionicons name="arrow-forward" color={ink} size={spacing.xxl} />
      </View>
      <View><Text variant="h2">{title}</Text><Text color="secondary">{subtitle}</Text></View>
    </Pressable>)}
    <View>
      {([
        ['Apply for admission', () => navigation.navigate('Register')],
        ['Faculty onboarding', () => navigation.navigate('TeacherOnboarding')],
        ['Design system', () => navigation.navigate('DesignSystem')],
      ] as const).map(([label, go]) => <Pressable key={label} accessibilityRole="button" onPress={go}
        style={{ minHeight: spacing.massive, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: colors.border }}>
        <Text weight="600">{label}</Text><Ionicons name="chevron-forward" size={spacing.lg} color={colors.primary} />
      </Pressable>)}
    </View>
    <Text variant="bodySmall" color="secondary">Admissions · +91 7617018888{'\n'}Triveni Nagar, Lucknow</Text>
  </ScrollView>;
}
