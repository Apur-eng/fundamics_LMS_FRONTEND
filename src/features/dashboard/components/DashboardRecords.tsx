import React from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { NoticeItem, RecentResultItem } from '../../../types/dashboard';
import { spacing } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { frame, IconTile, pressFeedback, SectionTitle } from './DashboardFrame';

export function DashboardNoticePreview({ notices, unavailable, open, viewAll }: {
  notices: NoticeItem[]; unavailable: boolean; open: (id: string) => void; viewAll: () => void;
}) {
  const notice = notices.find(n => n.isUrgent) || notices[0];
  return <View><SectionTitle title="Notices" action="View all" onPress={viewAll} />
    {notice ? <Pressable accessibilityRole="button" onPress={() => open(notice.id)} style={({ pressed }) => [styles.row, { backgroundColor: c.notice }, pressFeedback({ pressed })]}>
      <IconTile icon="megaphone-outline" />
      <View style={[frame.grow, styles.divided, notice.isUrgent && { borderLeftColor: c.absent, borderLeftWidth: 3 }]}>
        <Text weight="700" numberOfLines={2}>{notice.title}</Text>
        {!!notice.content && <Text variant="bodySmall" color="secondary" numberOfLines={1}>{notice.content}</Text>}
      </View>
      {!!notice.date && <Text variant="caption" color="secondary" style={{ maxWidth: '23%' }}>{notice.date}</Text>}
    </Pressable> : <Text variant="bodySmall" color="secondary">{unavailable ? 'Notices are unavailable.' : 'No notices published yet.'}</Text>}
  </View>;
}

export function RecentExaminations({ results, unavailable, open, viewAll }: {
  results: RecentResultItem[]; unavailable: boolean; open: (result: RecentResultItem) => void; viewAll: () => void;
}) {
  const { width, fontScale } = useWindowDimensions();
  const stacked = width / fontScale < 310;
  return <View><SectionTitle title="Recent Examinations" action="View all" onPress={viewAll} />
    <View style={{ gap: spacing.sm }}>{results.slice(0, 3).map(result => {
      const date = new Date(result.date?.length === 10 ? result.date + 'T12:00:00' : result.date);
      const subtitle = [result.subject, Number.isFinite(date.getTime()) && date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })].filter(Boolean).join(' · ');
      const valid = Number.isFinite(result.score) && result.score >= 0 && Number.isFinite(result.maxScore) && result.maxScore > 0;
      return <Pressable key={result.id} accessibilityRole="button" onPress={() => open(result)}
        style={({ pressed }) => [styles.row, { backgroundColor: c.examination }, pressFeedback({ pressed })]}>
        <IconTile icon={/math/i.test(result.subject) ? 'calculator-outline' : /chem|physics|science/i.test(result.subject) ? 'flask-outline' : 'document-text-outline'} />
        <View style={[frame.grow, frame.row, styles.divided, stacked && { flexDirection: 'column', alignItems: 'flex-start' }]}>
          <View style={stacked ? undefined : frame.grow}><Text weight="700">{result.testName}</Text>
            {!!subtitle && <Text variant="bodySmall" color="secondary">{subtitle}</Text>}</View>
          <View style={{ alignItems: stacked ? 'flex-start' : 'flex-end', flexShrink: 0 }}>
            <Text weight="700">{valid ? result.score + ' / ' + result.maxScore : 'Pending'}</Text>
            {valid && <Text variant="bodySmall" color="secondary">{Math.round(1000 * result.score / result.maxScore) / 10}%</Text>}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={16} color={c.slate} />
      </Pressable>;
    })}</View>
    {!results.length && <Text variant="bodySmall" color="secondary">{unavailable ? 'Examinations are unavailable.' : 'No examinations published yet.'}</Text>}
  </View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: shape.row },
  divided: { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: c.rule, paddingLeft: spacing.sm },
});
