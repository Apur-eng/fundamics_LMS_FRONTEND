import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StateProvider } from './src/app/providers/StateProvider';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { SplashScreen } from './src/features/auth/screens/SplashScreen';
import { useTheme } from './src/theme';

const MainApp: React.FC = () => {
  const { isDark } = useTheme();
  const [fontsLoaded, fontError] = useFonts({
    ...Ionicons.font,
    Jakarta: require('./assets/fonts/PlusJakartaSans_400Regular.ttf'),
    JakartaSemibold: require('./assets/fonts/PlusJakartaSans_600SemiBold.ttf'),
    JakartaBold: require('./assets/fonts/PlusJakartaSans_700Bold.ttf'),
  });

  // Keep splash screen visible until fonts are loaded into the native registry
  if (!fontsLoaded && !fontError) {
    return <SplashScreen standalone />;
  }

  if (fontError) {
    console.warn('Font loading failed, proceeding with fallback rendering:', fontError);
  }

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <RootNavigator />
    </>
  );
};

export default function App() {
  return (
    <StateProvider>
      <MainApp />
    </StateProvider>
  );
}

