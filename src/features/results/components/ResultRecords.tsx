import React, { useState } from 'react';
import { Pressable, View, useWindowDimensions, TextInput, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { ProgressTrack } from '../../../components/common/Motion';
import { ModalSheet } from '../../../components/common/ModalSheet';
import { frame, IconTile, pressFeedback } from '../../dashboard/components/DashboardFrame';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import {
  AcademicRecord,
  Exam,
  subjects,
  evaluated,
  validMarks,
  rounded,
  dateLabel,
} from '../resultAnalytics';
import { ResultDocumentItem } from '../../../types/dashboard';
import { Heading, ResultAction } from './ResultsControls';
import { StudentResultDocumentsCard } from './StudentResultDocumentsCard';

export function SubjectPerformance({
  record,
  select,
}: {
  record: AcademicRecord;
  select: (id: string) => void;
}) {
  return (
    <View style={{ gap: 8 }}>
      <Heading>Subject-wise Performance</Heading>
      {!record.breakdown.length && (
        <Text variant="bodySmall" color="secondary">
          {record.exams.length
            ? 'Individual subject marks are unavailable for these assessments.'
            : 'Published subject marks will appear here.'}
        </Text>
      )}
      {record.breakdown.map((s) => (
        <Pressable
          key={s.id}
          onPress={() => select(s.id)}
          accessibilityRole="button"
          accessibilityLabel={'Show ' + s.name + ' trend'}
          style={({ pressed }) => [frame.row, { paddingVertical: 8 }, pressFeedback({ pressed })]}
        >
          <IconTile icon="book-outline" />
          <View style={[frame.grow, { gap: 5 }]}>
            <View style={frame.row}>
              <Text weight="700" style={frame.grow}>
                {s.name}
              </Text>
              <Text weight="700">{rounded((100 * s.score) / s.max)}%</Text>
            </View>
            <Text variant="caption" color="secondary">
              {s.score} / {s.max} marks · {s.exams.size} {s.exams.size === 1 ? 'assessment' : 'assessments'}
            </Text>
            <View style={{ height: 6, backgroundColor: c.neutral, borderRadius: 4 }}>
              <ProgressTrack value={(100 * s.score) / s.max} color={c.graph} />
            </View>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

export function LatestResult({ exam, open }: { exam: Exam; open: () => void }) {
  return (
    <View style={{ backgroundColor: c.graphite, padding: 16, borderRadius: shape.feature, gap: 8 }}>
      <View style={frame.row}>
        <Ionicons name="school-outline" color={c.lightMuted} size={20} />
        <Text accessibilityRole="header" variant="h2" weight="700" style={frame.light}>
          Latest Result
        </Text>
      </View>
      <Text variant="h3" weight="600" style={frame.light}>
        {exam.exam_name}
      </Text>
      <Text variant="bodySmall" style={frame.pale}>
        {[subjects(exam), dateLabel(exam.exam_date, true)].filter(Boolean).join(' · ')}
      </Text>
      <Text variant="hero" weight="700" style={frame.light}>
        {exam.total_marks_obtained} / {exam.total_max_marks}
      </Text>
      <Text variant="bodySmall" style={frame.pale}>
        {rounded(exam.overall_percentage)}% overall score
      </Text>
      <View style={{ height: 6, backgroundColor: c.track, borderRadius: 4, overflow: 'hidden' }}>
        <View style={{ height: '100%', width: `${exam.overall_percentage}%`, backgroundColor: c.graph }} />
      </View>
      <ResultAction label="View detailed result" icon="arrow-forward-outline" onPress={open} />
    </View>
  );
}

export function AssessmentHistory({ exams, open }: { exams: Exam[]; open: (e: Exam) => void }) {
  const [query, search] = useState('');
  const [limit, setLimit] = useState(10);
  const { width, fontScale } = useWindowDimensions();
  const compact = width / fontScale < 350;
  const filtered = exams.filter((e) =>
    (e.exam_name + ' ' + subjects(e)).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <View style={{ gap: 8 }}>
      <Heading>Assessment History</Heading>
      {exams.length > 4 && (
        <TextInput
          accessibilityLabel="Search examinations"
          placeholder="Search examination or subject"
          placeholderTextColor={c.slate}
          value={query}
          onChangeText={(q) => {
            search(q);
            setLimit(10);
          }}
          style={{
            minHeight: 44,
            paddingHorizontal: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: c.rule,
            color: c.ink,
            fontFamily: 'Jakarta',
          }}
        />
      )}
      {filtered.slice(0, limit).map((e) => (
        <Pressable
          key={e.exam_id}
          accessibilityRole="button"
          accessibilityLabel={'View result for ' + e.exam_name}
          onPress={() => open(e)}
          style={({ pressed }) => [
            frame.row,
            { padding: 10, borderRadius: shape.row, backgroundColor: c.examination },
            pressFeedback({ pressed }),
          ]}
        >
          <IconTile icon="document-text-outline" />
          <View
            style={[frame.grow, frame.row, compact && { flexDirection: 'column', alignItems: 'stretch' }]}
          >
            <View style={compact ? undefined : frame.grow}>
              <Text weight="700">{e.exam_name}</Text>
              <Text variant="caption" color="secondary">
                {[subjects(e), dateLabel(e.exam_date, true)].filter(Boolean).join(' · ')}
              </Text>
            </View>
            <Text variant="bodySmall" weight="700" style={{ flexShrink: 1 }}>
              {evaluated(e)
                ? e.total_marks_obtained +
                  ' / ' +
                  e.total_max_marks +
                  ' · ' +
                  rounded(e.overall_percentage) +
                  '%'
                : 'Score unavailable'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={15} color={c.slate} />
        </Pressable>
      ))}
      {!filtered.length && (
        <Text variant="bodySmall" color="secondary">
          {exams.length ? 'No matching examinations.' : 'No published examinations yet.'}
        </Text>
      )}
      {limit < filtered.length && (
        <ResultAction label="Show more examinations" onPress={() => setLimit(limit + 10)} />
      )}
    </View>
  );
}

export function ResultDetails({
  exam,
  previous,
  documents,
  close,
}: {
  exam: Exam;
  previous?: Exam;
  documents: ResultDocumentItem[];
  close: () => void;
}) {
  return (
    <ModalSheet visible onClose={close} title="Assessment details">
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 16 }}>
        <Text variant="h2" weight="700">
          {exam.exam_name}
        </Text>
        <Text variant="bodySmall" color="secondary">
          {dateLabel(exam.exam_date, true)}
        </Text>
        <View style={{ backgroundColor: c.mineral, padding: 14, borderRadius: shape.row }}>
          <Text variant="caption">Overall score</Text>
          <Text variant="hero" weight="700">
            {evaluated(exam) ? rounded(exam.overall_percentage) + '%' : 'Unavailable'}
          </Text>
          {validMarks(exam.total_marks_obtained, exam.total_max_marks) && (
            <Text>
              {exam.total_marks_obtained} / {exam.total_max_marks} marks
            </Text>
          )}
        </View>
        {previous && (
          <View>
            <Text variant="caption" color="secondary">
              Previous assessment in the same subjects
            </Text>
            <Text weight="600">{previous.exam_name}</Text>
            <Text variant="bodySmall">
              {dateLabel(previous.exam_date, true)} · {rounded(previous.overall_percentage)}%
            </Text>
          </View>
        )}
        {(exam.results ?? []).map((r) => (
          <View key={r.id} style={{ gap: 4 }}>
            <View style={frame.row}>
              <Text weight="600" style={frame.grow}>
                {r.subject_name || 'Subject unavailable'}
              </Text>
              <Text>
                {validMarks(r.marks_obtained, r.max_marks)
                  ? r.marks_obtained + ' / ' + r.max_marks
                  : 'Marks unavailable'}
              </Text>
            </View>
            {!!r.remarks && (
              <Text variant="bodySmall" color="secondary">
                {r.remarks}
              </Text>
            )}
          </View>
        ))}
        {!!documents.length && <StudentResultDocumentsCard documents={documents} />}
        <ResultAction label="Close details" onPress={close} />
      </ScrollView>
    </ModalSheet>
  );
}
