import React, { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../../../components/common/Text';
import { ResultDocumentItem } from '../../../types/dashboard';
import { studentService } from '../../../services/api/studentService';
import { dashboardColors as c, dashboardShape as shape } from '../../../theme/studentDashboard';
import { frame, IconTile } from '../../dashboard/components/DashboardFrame';
import { dateLabel } from '../resultAnalytics';
import { Heading, ResultAction } from './ResultsControls';

export interface StudentResultDocumentsCardProps {
  documents: ResultDocumentItem[];
  onDocumentDownload?: (doc: ResultDocumentItem) => Promise<void> | void;
  onDocumentView?: (doc: ResultDocumentItem) => Promise<void> | void;
}
export function StudentResultDocumentsCard({
  documents,
  onDocumentDownload,
  onDocumentView,
}: StudentResultDocumentsCardProps) {
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const handleDownload = (doc: ResultDocumentItem) =>
    onDocumentDownload
      ? onDocumentDownload(doc)
      : studentService.downloadResultDocument(doc.resultId, doc.filename);
  const handleView = (doc: ResultDocumentItem) =>
    onDocumentView ? onDocumentView(doc) : studentService.viewResultDocument(doc.resultId);
  async function run(doc: ResultDocumentItem, download: boolean) {
    if (busy) return;
    setBusy(doc.resultId + (download ? 'download' : 'view'));
    setError('');
    try {
      await (download ? handleDownload(doc) : handleView(doc));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to open this document. Please try again.');
    } finally {
      setBusy('');
    }
  }
  return (
    <View style={{ gap: 10 }}>
      <Heading>Scorecards and Answer Scripts</Heading>
      {!!error && (
        <Text accessibilityRole="alert" style={{ color: c.warningSurface }}>
          {error}
        </Text>
      )}
      {!documents.length && (
        <Text variant="bodySmall" color="secondary">
          No examination documents published yet.
        </Text>
      )}
      {documents.map((doc) => (
        <View
          key={doc.resultId}
          style={{ backgroundColor: c.examination, borderRadius: shape.row, padding: 12, gap: 8 }}
        >
          <View style={frame.row}>
            <IconTile icon="document-text-outline" />
            <View style={frame.grow}>
              <Text weight="700">{doc.examName}</Text>
              <Text variant="bodySmall" color="secondary">
                {[doc.subjectName, 'Result document'].filter(Boolean).join(' · ')}
              </Text>
              {!!doc.publishedAt && (
                <Text variant="caption" color="secondary">
                  Published {dateLabel(doc.publishedAt, true)}
                </Text>
              )}
            </View>
          </View>
          <View style={[frame.row, { flexWrap: 'wrap' }]}>
            <ResultAction
              label={busy === doc.resultId + 'view' ? 'Opening…' : 'View'}
              description={'View document for ' + doc.examName + ' ' + (doc.subjectName || '')}
              icon="eye-outline"
              disabled={!!busy}
              onPress={() => run(doc, false)}
            />
            <ResultAction
              label={busy === doc.resultId + 'download' ? 'Downloading…' : 'Download'}
              description={'Download document for ' + doc.examName + ' ' + (doc.subjectName || '')}
              active
              icon="download-outline"
              disabled={!!busy}
              onPress={() => run(doc, true)}
            />
          </View>
        </View>
      ))}
    </View>
  );
}
