import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { Skeleton } from '../../../components/feedback/Skeleton';
import { frame } from './DashboardFrame';

export function DashboardSkeleton() {
  const safe = useSafeAreaInsets();
  return <ScrollView accessibilityLabel="Loading student dashboard" accessibilityState={{ busy: true }} style={{ backgroundColor: c.canvas }}>
    <View style={{ backgroundColor: c.hero, padding: spacing.xl, paddingTop: safe.top + spacing.xl, paddingBottom: shape.sheet + spacing.xl, gap: spacing.lg }}>
      <View style={frame.reader}><Skeleton width={135} height={32} /></View>
      <View style={frame.reader}><Skeleton width="55%" height={38} /></View>
    </View>
    <View style={{ backgroundColor: c.canvas, borderTopLeftRadius: shape.sheet, borderTopRightRadius: shape.sheet, marginTop: -shape.sheet }}>
      <View style={[frame.reader, { padding: spacing.lg, gap: spacing.xl }]}>
        {[72, 200, 92, 238, 62].map(height => <Skeleton key={height} height={height} borderRadius={shape.row} />)}
      </View>
    </View>
  </ScrollView>;
}
