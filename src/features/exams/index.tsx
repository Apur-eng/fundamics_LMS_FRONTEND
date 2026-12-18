import { Text } from '../../components/common/Text';
import { layout } from '../../components/common/WorkspaceLayout';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../theme';
import { EmptyState } from '../../components/feedback/EmptyState';

export const ExamsPlaceholderScreen: React.FC = () => {
  const safe = useSafeAreaInsets();
  const { colors, spacing } = useTheme();
  return (
    <View style={[layout.reader, { flex: 1, backgroundColor: colors.background, padding: spacing.lg, paddingTop: safe.top + spacing.xl }]}>
      <Text accessibilityRole="header" variant="hero">Examinations</Text>
      <EmptyState
        iconName="clipboard-outline"
        title="Module unavailable"
        description="Exam management is unavailable in this workspace."
      />
    </View>
  );
};
