import { useReducedMotion } from '../../theme/useReducedMotion';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './types';
import {
  SplashScreen,
  PortalSelectScreen,
  LoginScreen,
  TeacherLoginScreen,
  TeacherOnboardingScreen,
  RegisterScreen,
  ApplicationStatusScreen,
  ForgotPasswordScreen,
  ResetPasswordScreen,
} from '../../features/auth';
import { AstryxDesignSystemScreen } from '../../features/designSystem';

import { AdminWorkspacePreview } from './AdminNavigator';

import { PublicWorkspace } from '../../features/auth/screens/PublicWorkspace';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  const reduced = useReducedMotion();
  return (
    <Stack.Navigator
      screenLayout={({ children, route, navigation }) => <PublicWorkspace name={route.name} navigation={navigation}>{children}</PublicWorkspace>}
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: reduced ? 'none' : 'fade',
      }}
    >
      {__DEV__ && <Stack.Screen name="AdminPreview" component={AdminWorkspacePreview} />}
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="PortalSelect" component={PortalSelectScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen
        name="TeacherLogin"
        component={TeacherLoginScreen}
        options={{ animation: reduced ? 'none' : 'slide_from_right' }}
      />
      <Stack.Screen
        name="TeacherOnboarding"
        component={TeacherOnboardingScreen}
        options={{ animation: reduced ? 'none' : 'slide_from_right' }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ animation: reduced ? 'none' : 'slide_from_right' }}
      />
      <Stack.Screen
        name="ApplicationStatus"
        component={ApplicationStatusScreen}
        options={{ animation: reduced ? 'none' : 'slide_from_right' }}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{ animation: reduced ? 'none' : 'slide_from_right' }}
      />
      <Stack.Screen
        name="ResetPassword"
        component={ResetPasswordScreen}
        options={{ animation: reduced ? 'none' : 'slide_from_right' }}
      />
      <Stack.Screen
        name="DesignSystem"
        component={AstryxDesignSystemScreen}
        options={{ animation: reduced ? 'none' : 'slide_from_right' }}
      />
    </Stack.Navigator>
  );
};
