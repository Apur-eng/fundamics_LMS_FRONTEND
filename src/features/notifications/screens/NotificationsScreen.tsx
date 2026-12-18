import React, { useEffect, useRef } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { NavigationProp, RouteProp, useIsFocused, useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StudentStackParamList, StudentTabParamList } from '../../../app/navigation/types';
import { useAuth } from '../../../app/providers/AuthContext';
import { Text } from '../../../components/common/Text';
import { ModalSheet } from '../../../components/common/ModalSheet';
import { Reveal } from '../../../components/common/Motion';
import { Skeleton } from '../../../components/feedback/Skeleton';
import { spacing, StudentHomeTheme } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { useReducedMotion } from '../../../theme/useReducedMotion';
import { NotificationCategory, NotificationItem } from '../../../types/notifications';
import {
  DashboardIcon,
  frame,
  IconTile,
  pressFeedback,
  StudentHeroFrame,
} from '../../dashboard/components/DashboardFrame';
import { useNotifications } from '../hooks/useNotifications';

const categories: Record<NotificationCategory, string> = {
  ALL: 'All Notices',
  ACADEMIC: 'Academic',
  EXAMINATIONS: 'Examinations',
  SCHEDULE: 'Schedules',
  ADMINISTRATIVE: 'Administrative',
};
const icons: Record<NotificationCategory, DashboardIcon> = {
  ALL: 'megaphone-outline',
  ACADEMIC: 'school-outline',
  EXAMINATIONS: 'clipboard-outline',
  SCHEDULE: 'calendar-outline',
  ADMINISTRATIVE: 'business-outline',
};

function Filters({
  selected,
  choose,
}: {
  selected: NotificationCategory;
  choose: (key: NotificationCategory) => void;
}) {
  const strip = useRef<ScrollView>(null);
  const positions = useRef<Partial<Record<NotificationCategory, number>>>({});
  const reduced = useReducedMotion();
  useEffect(() => {
    strip.current?.scrollTo({
      x: Math.max(0, (positions.current[selected] ?? 0) - spacing.sm),
      animated: !reduced,
    });
  }, [selected, reduced]);
  return (
    <ScrollView
      ref={strip}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: spacing.sm }}
    >
      {(Object.keys(categories) as NotificationCategory[]).map((key) => {
        const active = selected === key;
        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onLayout={(e) => {
              positions.current[key] = e.nativeEvent.layout.x;
            }}
            onPress={() => choose(key)}
            style={({ pressed }) => [
              styles.pill,
              { backgroundColor: active ? c.graphite : c.notice },
              pressFeedback({ pressed }),
            ]}
          >
            <Text variant="bodySmall" weight="600" style={{ color: active ? c.light : c.ink }}>
              {categories[key]}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
function urgent(item: NotificationItem) {
  return item.priority ? item.priority === 'URGENT' : !!item.isUrgent;
}
function priority(item: NotificationItem) {
  return item.priority === 'HIGH' || urgent(item);
}
function metadata(item: NotificationItem) {
  return [item.date, item.signatory].filter(Boolean).join(' · ');
}
function NoticeRow({ item, open }: { item: NotificationItem; open: () => void }) {
  const dark = priority(item);
  const muted = dark ? c.lightMuted : c.slate;
  const label = categories[item.category];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[
        item.isRead === false ? 'Unread' : '',
        urgent(item) ? 'Urgent' : dark ? 'High priority' : '',
        item.title,
        label,
        metadata(item),
        item.hasAttachment || item.attachmentName ? 'Attachment' : '',
      ]
        .filter(Boolean)
        .join(', ')}
      onPress={open}
      style={({ pressed }) => [frame.row, styles.card, dark && styles.priority, pressFeedback({ pressed })]}
    >
      <IconTile icon={icons[item.category]} background={dark ? c.graphiteIcon : c.graphite} />
      <View style={[frame.grow, { gap: 4 }]}>
        {dark && (
          <View style={[frame.row, { flexWrap: 'wrap', gap: 6 }]}>
            {item.isRead === false && (
              <View style={[styles.unreadDot, { backgroundColor: dark ? c.light : c.graphite }]} />
            )}
            {urgent(item) && (
              <Text variant="caption" weight="700" style={styles.urgent}>
                Urgent
              </Text>
            )}
            <Text variant="caption" weight="600" style={frame.pale}>
              {label}
            </Text>
            {!!(item.hasAttachment || item.attachmentName) && (
              <Ionicons name="attach-outline" size={16} color={muted} />
            )}
          </View>
        )}
        <Text
          numberOfLines={dark ? 3 : 2}
          variant={dark ? 'h4' : 'body'}
          weight="700"
          style={{ color: dark ? c.light : c.ink }}
        >
          {item.title}
        </Text>
        {!!item.content && (
          <Text variant="bodySmall" numberOfLines={dark ? 2 : 1} style={{ color: muted }}>
            {item.content}
          </Text>
        )}
        <View style={[frame.row, { flexWrap: 'wrap', gap: 6 }]}>
          {!dark && item.isRead === false && (
            <View style={[styles.unreadDot, { backgroundColor: c.graphite }]} />
          )}
          {!!metadata(item) && (
            <Text variant="caption" style={{ color: muted, flexGrow: 1, flexShrink: 1 }}>
              {metadata(item)}
            </Text>
          )}
          {!dark && !!(item.hasAttachment || item.attachmentName) && (
            <Ionicons name="attach-outline" size={16} color={muted} />
          )}
          {!dark && (
            <Text variant="caption" weight="600" style={styles.category}>
              {label}
            </Text>
          )}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={17} color={muted} />
    </Pressable>
  );
}
function NoticeDetail({ item, close }: { item: NotificationItem; close: () => void }) {
  const safe = useSafeAreaInsets();
  return (
    <ModalSheet visible onClose={close} style={{ backgroundColor: c.canvas }}>
      <View style={[frame.row, { marginBottom: spacing.sm }]}>
        <Text variant="bodySmall" weight="600" style={frame.grow}>
          {categories[item.category]}
        </Text>
        {urgent(item) ? (
          <Text variant="caption" style={styles.urgent} weight="700">
            Urgent
          </Text>
        ) : (
          priority(item) && (
            <Text variant="caption" weight="600">
              High priority
            </Text>
          )
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close notice"
          onPress={close}
          style={({ pressed }) => [frame.control, pressFeedback({ pressed })]}
        >
          <Ionicons name="close" size={24} color={c.ink} />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.lg + safe.bottom }}>
        <Text accessibilityRole="header" variant="h2" weight="700">
          {item.title}
        </Text>
        {!!metadata(item) && (
          <Text variant="bodySmall" style={frame.muted}>
            {metadata(item)}
          </Text>
        )}
        <Text selectable style={{ lineHeight: 24 }}>
          {item.content}
        </Text>
        {!!(item.attachmentName || item.hasAttachment) && (
          <View style={[frame.row, styles.card]}>
            <Ionicons name="document-attach-outline" size={20} color={c.slate} />
            <Text variant="bodySmall" style={frame.grow}>
              {item.attachmentName || 'Attachment listed · Preview unavailable'}
            </Text>
          </View>
        )}
      </ScrollView>
    </ModalSheet>
  );
}

export function NotificationsScreen() {
  const { user } = useAuth();
  return (
    <StudentHomeTheme>
      <NoticeFeed key={user?.id} name={user?.name || 'Student'} avatar={user?.avatarUrl} />
    </StudentHomeTheme>
  );
}
function NoticeFeed({ name, avatar }: { name: string; avatar?: string }) {
  const safe = useSafeAreaInsets();
  const focused = useIsFocused();
  const {
    items,
    loading,
    refreshing,
    error,
    selectedCategory,
    selectedNotification,
    setSelectedCategory,
    openNotification,
    closeNotification,
    refetch,
    onRefresh,
  } = useNotifications();
  const route = useRoute<RouteProp<StudentTabParamList, 'StudentNotificationsTab'>>();
  const navigation =
    useNavigation<NavigationProp<StudentTabParamList & StudentStackParamList, 'StudentNotificationsTab'>>();
  const noticeId = route.params?.noticeId;
  useEffect(() => {
    if (!noticeId) return;
    if (selectedCategory !== 'ALL') {
      setSelectedCategory('ALL');
      return;
    }
    if (loading || error) return;
    const notice = items.find((item) => item.id === noticeId);
    if (notice) openNotification(notice);
    navigation.setParams({ noticeId: undefined });
  }, [noticeId, items, selectedCategory, loading, error, navigation, openNotification, setSelectedCategory]);
  const important = items.filter(priority);
  const regular = items.filter((item) => !priority(item));
  const all = selectedCategory === 'ALL';
  return (
    <View style={{ flex: 1, backgroundColor: c.canvas }}>
      {focused && <StatusBar style="light" />}
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <StudentHeroFrame
          compact
          name={name}
          avatar={avatar}
          onProfile={() => navigation.navigate('StudentProfile')}
        >
          <View>
            <Text accessibilityRole="header" variant="h1" weight="700" style={frame.light}>
              Notices
            </Text>
            <Text variant="bodySmall" style={frame.pale}>
              Class announcements
            </Text>
          </View>
        </StudentHeroFrame>
        <View style={styles.sheet}>
          <View
            style={[
              frame.reader,
              {
                paddingTop: spacing.lg,
                paddingLeft: spacing.lg + safe.left,
                paddingRight: spacing.lg + safe.right,
                paddingBottom: 32 + safe.bottom,
                gap: spacing.xl,
              },
            ]}
          >
            <Filters selected={selectedCategory} choose={setSelectedCategory} />
            {loading ? (
              <View accessibilityLabel="Loading notices" style={{ gap: spacing.md }}>
                <Skeleton width="45%" height={24} />
                <Skeleton height={135} />
                <Skeleton height={96} />
                <Skeleton height={96} />
              </View>
            ) : (
              <Reveal key={selectedCategory}>
                <View style={{ gap: spacing.xl }}>
                  {!!error && (
                    <View style={frame.row}>
                      <Text accessibilityRole="alert" style={frame.grow}>
                        {items.length ? 'Unable to refresh announcements.' : 'Unable to load announcements.'}
                      </Text>
                      <Pressable accessibilityRole="button" style={styles.pill} onPress={refetch}>
                        <Text weight="700" style={frame.light}>
                          Retry
                        </Text>
                      </Pressable>
                    </View>
                  )}
                  {!error && !items.length && (
                    <View style={{ gap: spacing.sm }}>
                      <Text variant="h3" weight="700">
                        {all ? 'No announcements yet' : 'No notices in this category.'}
                      </Text>
                      {all ? (
                        <Text variant="bodySmall" style={frame.muted}>
                          New announcements will appear here when published.
                        </Text>
                      ) : (
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => setSelectedCategory('ALL')}
                          style={styles.pill}
                        >
                          <Text weight="600" style={frame.light}>
                            Show all notices
                          </Text>
                        </Pressable>
                      )}
                    </View>
                  )}
                  {[important, regular].map(
                    (group, index) =>
                      group.length > 0 && (
                        <View key={index} style={{ gap: spacing.sm }}>
                          <View style={frame.row}>
                            {group.some(urgent) && <View style={styles.accent} />}
                            <Text accessibilityRole="header" variant="h2" weight="700">
                              {index === 0 ? 'Priority notices' : 'Announcements'}
                            </Text>
                          </View>
                          {group.map((item) => (
                            <NoticeRow key={item.id} item={item} open={() => openNotification(item)} />
                          ))}
                        </View>
                      ),
                  )}
                </View>
              </Reveal>
            )}
          </View>
        </View>
      </ScrollView>
      {selectedNotification && <NoticeDetail item={selectedNotification} close={closeNotification} />}
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    marginTop: -shape.sheet,
    borderTopLeftRadius: shape.sheet,
    borderTopRightRadius: shape.sheet,
    backgroundColor: c.canvas,
  },
  pill: {
    alignSelf: 'flex-start',
    minHeight: shape.touch,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: 30,
    backgroundColor: c.graphite,
  },
  card: { backgroundColor: c.examination, borderRadius: shape.row, padding: spacing.md, gap: spacing.md },
  priority: { backgroundColor: c.graphite, borderRadius: 18, padding: 14 },
  category: {
    color: c.graphite,
    backgroundColor: c.neutral,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  urgent: {
    color: c.absentInk,
    backgroundColor: c.coral,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  unreadDot: { width: 7, height: 7, borderRadius: 4 },
  accent: { width: 4, height: 18, borderRadius: 2, backgroundColor: c.absent },
});
