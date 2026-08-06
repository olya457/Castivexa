import React, {useEffect, useState} from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LakeDetailScreen} from '../screens/LakeDetail/LakeDetailScreen';
import {OnboardingScreen} from '../screens/Onboarding/OnboardingScreen';
import {QuizPlayScreen} from '../screens/QuizPlay/QuizPlayScreen';
import {SettingsScreen} from '../screens/Settings/SettingsScreen';
import {SplashScreen} from '../screens/Splash/SplashScreen';
import {useLibrary} from '../store/LibraryContext';
import {ink} from '../theme/tokens';
import {RootStackParamList} from './routes';
import {TabNavigation} from './TabNavigation';

const SPLASH_DURATION_MS = 4000;

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: ink.background,
    card: ink.background,
    text: ink.primary,
    border: ink.hairline,
    primary: ink.accent,
  },
};

export function RootNavigation() {
  const {hydrated, onboarded} = useLibrary();
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSplashDone(true), SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!splashDone || !hydrated) {
    return <SplashScreen />;
  }
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: {backgroundColor: ink.background},
        }}>
        {!onboarded ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="Tabs" component={TabNavigation} />
            <Stack.Screen
              name="LakeDetail"
              component={LakeDetailScreen}
              options={{presentation: 'card'}}
            />
            <Stack.Screen
              name="QuizPlay"
              component={QuizPlayScreen}
              options={{presentation: 'modal'}}
            />
            <Stack.Screen name="Settings" component={SettingsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
