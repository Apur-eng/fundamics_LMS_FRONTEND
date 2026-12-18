import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationProp, useNavigation, useIsFocused } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StudentStackParamList } from '../../../app/navigation/types';
import { useAuth } from '../../../app/providers/AuthContext';
import { StudentHomeTheme, spacing } from '../../../theme';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { Text } from '../../../components/common/Text';
import { Skeleton } from '../../../components/feedback/Skeleton';
import { StudentHeroFrame, frame } from '../../dashboard/components/DashboardFrame';
import { studentService, extractResultDocuments } from '../../../services/api/studentService';
import { apiClient } from '../../../services/api/apiClient';
import { academicRecord, previousComparable, Exam } from '../resultAnalytics';
import { ResultsOverview } from '../components/ResultsOverview';
import {
  SubjectPerformance,
  LatestResult,
  AssessmentHistory,
  ResultDetails,
} from '../components/ResultRecords';
import { StudentResultDocumentsCard } from '../components/StudentResultDocumentsCard';
import { ResultAction } from '../components/ResultsControls';

export interface StudentResultsScreenProps {
  onBack?: () => void;
}
export function StudentResultsScreen({ onBack }: StudentResultsScreenProps) {
  const { user } = useAuth();
  return (
    <ResultsPage key={user?.id} name={user?.name || 'Student'} avatar={user?.avatarUrl} onBack={onBack} />
  );
}
function ResultsPage({
  name,
  avatar,
  onBack,
}: StudentResultsScreenProps & { name: string; avatar?: string }) {
  const nav = useNavigation<NavigationProp<StudentStackParamList>>();
  const focused = useIsFocused();
  const safe = useSafeAreaInsets();
  const [raw, setRaw] = useState<Exam[]>();
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [detail, show] = useState('');
  const [subject, setSubject] = useState('');
  const scroll = useRef<ScrollView>(null);
  const request = useRef(0);
  const fetchResults = useCallback(async (refresh = false) => {
    const id = ++request.current;
    setRefreshing(refresh);
    try {
      const response = await studentService.getExamResults(refresh);
      if (id === request.current) {
        setRaw(response);
        setError(false);
      }
    } catch {
      if (id === request.current) setError(true);
    } finally {
      if (id === request.current) setRefreshing(false);
    }
  }, []);
  useEffect(() => {
    fetchResults();
    return () => {
      request.current++;
    };
  }, [fetchResults]);
  const record = useMemo(() => academicRecord(raw || []), [raw]);
  const documents = useMemo(() => extractResultDocuments(record.exams), [record]);
  const exam = record.exams.find((e) => e.exam_id === detail);
  const subjectId = record.breakdown.some((s) => s.id === subject) ? subject : '';
  return (
    <StudentHomeTheme>
      <View style={{ flex: 1, backgroundColor: c.canvas }}>
        {focused && <StatusBar style="light" />}
        <ScrollView
          ref={scroll}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => fetchResults(true)} />}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <StudentHeroFrame
            compact
            name={name}
            avatar={avatar}
            onProfile={() => nav.navigate('StudentProfile')}
            onNotices={() => nav.navigate('StudentTabs', { screen: 'StudentNotificationsTab' })}
          >
            <View style={frame.row}>
              {onBack && <ResultAction label="Back" onPress={onBack} />}
              <View style={frame.grow}>
                <Text variant="h1" weight="700" accessibilityRole="header" style={frame.light}>
                  Results
                </Text>
                <Text variant="bodySmall" style={frame.pale}>
                  Track your academic progress.
                </Text>
              </View>
            </View>
          </StudentHeroFrame>
          <View
            style={{
              flex: 1,
              backgroundColor: c.canvas,
              marginTop: -shape.sheet,
              borderTopLeftRadius: shape.sheet,
              borderTopRightRadius: shape.sheet,
            }}
          >
            <View
              style={[
                frame.reader,
                {
                  paddingTop: spacing.md,
                  paddingLeft: spacing.lg + safe.left,
                  paddingRight: spacing.lg + safe.right,
                  paddingBottom: 32 + safe.bottom,
                  gap: spacing.xl,
                },
              ]}
            >
              {apiClient.isMockSession() && (
                <Text variant="bodySmall" color="secondary">
                  Demo results · sample academic records
                </Text>
              )}
              {error && (
                <View style={frame.row}>
                  <Text accessibilityRole="alert" style={frame.grow}>
                    {raw
                      ? 'Unable to refresh. Showing previously loaded results.'
                      : 'Unable to load results and examination documents.'}
                  </Text>
                  <ResultAction label="Retry" onPress={() => fetchResults(true)} />
                </View>
              )}
              {!raw && !error && (
                <View accessibilityLabel="Loading examination results" style={{ gap: 12 }}>
                  <Skeleton height={248} />
                  <Skeleton height={190} />
                </View>
              )}
              {raw && (
                <>
                  <ResultsOverview record={record} subjectId={subjectId} choose={setSubject} />
                  <SubjectPerformance
                    record={record}
                    select={(id) => {
                      setSubject(id);
                      scroll.current?.scrollTo({ y: 0, animated: false });
                    }}
                  />
                  {record.latest && (
                    <LatestResult exam={record.latest} open={() => show(record.latest.exam_id)} />
                  )}
                  <AssessmentHistory exams={record.exams} open={(e) => show(e.exam_id)} />
                  <StudentResultDocumentsCard documents={documents} />
                </>
              )}
            </View>
          </View>
        </ScrollView>
        {exam && (
          <ResultDetails
            exam={exam}
            previous={previousComparable(record, exam)}
            close={() => show('')}
            documents={documents.filter((d) => d.examId === exam.exam_id)}
          />
        )}
      </View>
    </StudentHomeTheme>
  );
}
