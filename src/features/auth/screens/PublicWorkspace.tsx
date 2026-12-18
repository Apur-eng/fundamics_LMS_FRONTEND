import React from 'react';
import { Image, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AuthStackParamList } from '../../../app/navigation/types';
import { Text } from '../../../components/common/Text';
import { productPalette, spacing, useTheme } from '../../../theme';

const destinations = [
  ['Login', 'Student sign-in', 'school-outline'],
  ['TeacherLogin', 'Faculty sign-in', 'briefcase-outline'],
  ['Register', 'Apply for admission', 'document-text-outline'],
  ['ApplicationStatus', 'Application status', 'time-outline'],
] as const;

export function PublicWorkspace({ name, navigation, children }: {
  name: keyof AuthStackParamList; navigation: Pick<NativeStackNavigationProp<AuthStackParamList>, 'navigate'>; children: React.ReactNode;
}) {
  const { width } = useWindowDimensions();
  const { colors, borderRadius } = useTheme();
  const safe = useSafeAreaInsets();
  if (['Splash', 'DesignSystem', 'AdminPreview'].includes(name)) return <>{children}</>;
  return <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.background, paddingTop: safe.top, paddingBottom: safe.bottom }}>
    {width >= 900 && <ScrollView style={{ flexGrow: 0, width: Math.min(width * 0.32, 392), backgroundColor: colors.navyDeep }}
      contentContainerStyle={{ flexGrow: 1, padding: spacing.xxxl, justifyContent: 'center', gap: spacing.xl }}>
      <View style={{ backgroundColor: productPalette.surface, borderRadius: borderRadius.md, alignSelf: 'flex-start', paddingHorizontal: spacing.md }}>
        <Image source={require('../../../../assets/fundamics_brand.png')} accessibilityLabel="Fundamics" resizeMode="contain" style={{ width: 136, height: 68 }} />
      </View>
      <Text variant="hero" style={{ color: productPalette.surface }}>Learning workspace</Text>
      <View style={{ gap: spacing.xs }}>
        {destinations.map(([route, label, icon]) => <Pressable key={route} accessibilityRole="button" accessibilityState={{ selected: route === name }}
          onPress={() => navigation.navigate(route)} style={({ pressed }) => ({ minHeight: spacing.massive, flexDirection: 'row', gap: spacing.md, alignItems: 'center',
            padding: spacing.md, borderRadius: borderRadius.sm, backgroundColor: pressed || route === name ? productPalette.deepIndigo : 'transparent' })}>
          <Ionicons name={icon} size={spacing.xl} color={productPalette.surface} />
          <Text style={{ flex: 1, color: productPalette.surface }}>{label}</Text>
        </Pressable>)}
      </View>
    </ScrollView>}
    <View style={{ flex: 1, minWidth: 0 }}>{children}</View>
  </View>;
}
