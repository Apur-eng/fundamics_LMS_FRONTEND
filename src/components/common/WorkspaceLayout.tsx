import React from 'react';
import { View, useWindowDimensions, StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const layout = StyleSheet.create({
  reader: { width: '100%', maxWidth: 1040, alignSelf: 'center' },
  form: { width: '100%', maxWidth: 568, alignSelf: 'center' },
  pane: { minWidth: 0, flexBasis: 0 },
});

export function WorkspaceColumns({ main, aside }: { main: React.ReactNode; aside: React.ReactNode }) {
  const { width } = useWindowDimensions();
  const wide = width >= 1050;
  return <View style={{ flexDirection: wide ? 'row' : 'column', gap: spacing.lg }}>
    <View style={wide && [layout.pane, { flexGrow: 3 }]}>{main}</View>
    <View style={wide && [layout.pane, { flexGrow: 2 }]}>{aside}</View>
  </View>;
}
