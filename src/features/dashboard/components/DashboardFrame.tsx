import React from 'react';
import { Image, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar } from '../../../components/common/Avatar';
import { Text } from '../../../components/common/Text';
import { spacing } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { StudentDashboardData } from '../../../types/dashboard';

export const frame = StyleSheet.create({
  reader: { width: '100%', maxWidth: shape.readingWidth, alignSelf: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  grow: { flex: 1, minWidth: 0 },
  light: { color: c.light }, pale: { color: c.lightMuted }, muted: { color: c.slate },
  icon: { width: 38, height: 38, borderRadius: shape.tile, alignItems: 'center', justifyContent: 'center' },
  control: { minWidth: shape.touch, minHeight: shape.touch, justifyContent: 'center', alignItems: 'center' },
});
export const pressFeedback = ({ pressed }: { pressed: boolean }) => ({ opacity: pressed ? 0.72 : 1 });
export type DashboardIcon = keyof typeof Ionicons.glyphMap;
export function IconTile({ icon, background = c.graphite }: { icon: DashboardIcon; background?: string }) {
  return <View style={[frame.icon, { backgroundColor: background }]}><Ionicons name={icon} size={21} color={c.light} /></View>;
}
export function SectionTitle({ title, subtitle, icon, dark, action, onPress }: {
  title: string; subtitle?: string; icon?: DashboardIcon; dark?: boolean; action: string; onPress: () => void;
}) {
  const { width, fontScale } = useWindowDimensions();
  const stacked = (fontScale > 1.3 && width / fontScale < 340);
  const compactAcademic = !!icon && !dark && width / fontScale < 390;
  const ink = dark ? c.light : c.ink;
  const link = <Pressable accessibilityRole="button" accessibilityLabel={action + ', ' + title} onPress={onPress}
      style={({ pressed }) => [frame.control, { alignSelf: stacked ? 'flex-start' : 'center' }, pressFeedback({ pressed })]}>
      <View style={[frame.row, { gap: spacing.xs }, dark && styles.outline]}>
        <Text variant="bodySmall" weight="600" style={{ color: ink }}>{action}</Text>
        <Ionicons name="arrow-forward" color={ink} size={15} />
      </View>
    </Pressable>;
  if (compactAcademic) return <View>
    <View style={frame.row}><IconTile icon={icon} background={c.slate} />
      <Text variant="h4" weight="700" accessibilityRole="header" style={frame.grow}>{title}</Text>
    </View>
    <View style={frame.row}><Text variant="bodySmall" style={[frame.grow, frame.muted]}>{subtitle}</Text>{link}</View>
  </View>;
  return <View style={[frame.row, stacked && { flexDirection: 'column', alignItems: 'stretch' }]}>
    <View style={[frame.row, !stacked && frame.grow]}>
      {icon && <IconTile icon={icon} background={dark ? c.graphiteIcon : c.slate} />}
      <View style={frame.grow}><Text accessibilityRole="header" variant={icon && width < 420 ? 'h4' : 'h2'} weight="700" style={{ color: ink }}>{title}</Text>
        {subtitle && <Text variant="bodySmall" style={{ color: dark ? c.lightMuted : c.slate }}>{subtitle}</Text>}
      </View>
    </View>
    {link}
  </View>;
}

export function StudentDashboardHero({ data, avatar, onProfile, onNotices }: {
  data: StudentDashboardData; avatar?: string | null; onProfile: () => void; onNotices: () => void;
}) {
  const p = data.academicProfile;
  const academic = [p.classGrade, p.board, p.branch, p.academicSession].filter(Boolean).join(' · ');
  return <StudentHeroFrame name={p.studentName} avatar={avatar} onProfile={onProfile} onNotices={onNotices}>
      <View><Text variant="subtitle" style={frame.pale}>{data.greeting.split(',')[0]},</Text>
        <Text variant="hero" accessibilityRole="header" style={frame.light}>{p.studentName || 'Student home'}</Text>
        {!!(academic || p.admissionNumber) && <Text variant="body" style={[frame.pale, { marginTop: spacing.xs }]}>{academic || 'Student ID · ' + p.admissionNumber}</Text>}
      </View>
  </StudentHeroFrame>;
}

export function StudentHeroFrame({ name, avatar, onProfile, onNotices, compact, maxWidth, children }: {
  name: string; avatar?: string | null; onProfile: () => void; onNotices?: () => void; compact?: boolean; maxWidth?: number; children: React.ReactNode;
}) {
  const safe = useSafeAreaInsets();
  return <View style={{ backgroundColor: c.hero, overflow: 'hidden' }}>
    <View aria-hidden importantForAccessibility="no-hide-descendants" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox="0 0 440 220" preserveAspectRatio="xMaxYMax slice">
      <Defs><LinearGradient id="heroArc" x1="15%" y1="0%" x2="85%" y2="80%">
        <Stop offset="0" stopColor={c.arc} /><Stop offset="1" stopColor={c.hero} />
      </LinearGradient></Defs>
      <Path d="M180 225 Q320 -15 490 32 L490 225Z" fill="url(#heroArc)" />
      <Path d="M245 225 Q362 68 466 91 L466 225Z" fill="url(#heroArc)" stroke={c.arc} strokeWidth={0.6} />
      </Svg>
    </View>
    <View style={[frame.reader, maxWidth ? { maxWidth } : undefined, { paddingTop: safe.top + (compact ? spacing.xs : spacing.lg), paddingHorizontal: spacing.xl,
      paddingLeft: spacing.xl + safe.left, paddingRight: spacing.xl + safe.right, paddingBottom: shape.sheet + (compact ? spacing.sm : spacing.xl), gap: compact ? spacing.xs : spacing.xl }]}>
      <View style={frame.row}>
        <View accessible accessibilityLabel="Fundemics Tutorials LLP" style={[frame.row, frame.grow]}>
          <Image accessible={false} resizeMode="contain" source={require('../../../../assets/fundemics-website-logo.png')} style={{ width: 34, height: 32 }} />
          <View style={{ flexShrink: 1 }}>
            <View style={[frame.row, { gap: spacing.xs, flexWrap: 'wrap' }]}>
              <Text variant="h4" weight="700" style={frame.light}>FUNDEMICS</Text>
              <Text variant="caption" style={[frame.pale, { borderWidth: StyleSheet.hairlineWidth, borderColor: c.lightMuted, borderRadius: 3, paddingHorizontal: 3 }]}>LLP</Text>
            </View>
            <Text variant="caption" weight="600" style={[frame.pale, { letterSpacing: 1.4 }]}>TUTORIALS</Text>
          </View>
        </View>
        {onNotices && <Pressable accessibilityRole="button" accessibilityLabel="Open notices" onPress={onNotices} style={({ pressed }) => [frame.control, pressFeedback({ pressed })]}>
          <View style={[styles.circle, { backgroundColor: c.graphite }]}><Ionicons name="notifications-outline" size={21} color={c.light} /></View>
        </Pressable>}
        <Pressable accessibilityRole="button" accessibilityLabel="Open your profile" onPress={onProfile} style={({ pressed }) => [frame.control, pressFeedback({ pressed })]}>
          <Avatar size={38} source={avatar ? { uri: avatar } : undefined} name={name} />
        </Pressable>
      </View>
      {children}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  circle: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  outline: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, borderColor: c.rule, paddingVertical: spacing.xs, paddingHorizontal: spacing.sm },
});
