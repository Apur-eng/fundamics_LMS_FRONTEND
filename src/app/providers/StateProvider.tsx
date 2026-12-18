import React, { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TamaguiProvider } from 'tamagui';
import { tamaguiConfig } from '../../../tamagui.config';
import { ThemeProvider } from '../../theme';
import { ToastProvider } from '../../components/feedback';
import { AuthProvider } from './AuthContext';

export interface StateProviderProps {
  children: ReactNode;
}

export const StateProvider: React.FC<StateProviderProps> = ({ children }) => {
  return (
    <SafeAreaProvider>
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <ThemeProvider initialMode="light">
          <ToastProvider>
            <AuthProvider>{children}</AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </TamaguiProvider>
    </SafeAreaProvider>
  );
};
