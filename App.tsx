import React, { useEffect, useRef, useState, lazy, Suspense }  from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { View, ActivityIndicator, LogBox } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { RootStackParamList } from './src/navigation/types';
import { useUserStore } from './src/store/userStore';
import FinnyTutor from './src/components/FinnyTutor';
import OfflineBanner from './src/components/OfflineBanner';
import { queryClient, persistOptions } from './src/lib/queryClient';
import { setupNetworkManager, useOnlineCallback } from './src/lib/networkManager';
import { offlineQueue } from './src/lib/offlineQueue';

// ────────────────────────────────────────────────────────────────────────────
// INITIALIZE NETWORK MANAGER (before any component renders)
// ────────────────────────────────────────────────────────────────────────────
setupNetworkManager();

// ─────────────────────────────────────────────────────────────────────────────
// DEMO MODE — Set to true to bypass auth and go straight to the Home screen.
// Set back to false when Supabase is restored.
// ─────────────────────────────────────────────────────────────────────────────
const DEMO_MODE = false;

// Suppress known harmless warnings in dev
LogBox.ignoreLogs([
  'Setting a timer',
  'SafeAreaView has been deprecated',
  'Network request failed',
  'TypeError: Network request failed',
  'AuthRetryableFetchError',
  'Non-serializable values were found in the navigation state',
]);

// ────────────────────────────────────────────────────────────────────────────
// IMPORT SCREENS
// ────────────────────────────────────────────────────────────────────────────
// Core screens (eager load — used immediately)
import WelcomeScreen from './src/screens/WelcomeScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import PreAssessmentScreen from './src/screens/PreAssessmentScreen';
import AssessmentQuizScreen from './src/screens/AssessmentQuizScreen';
import ConfirmEmailScreen from './src/screens/ConfirmEmailScreen';
import AssessmentResultScreen from './src/screens/AssessmentResultScreen';
import QuizScreen from './src/screens/QuizScreen';
import HomeScreen from './src/screens/HomeScreen';
import EnhancedWelcomeScreen from './src/screens/EnhancedWelcomeScreen';
import EnhancedHomeScreen from './src/screens/EnhancedHomeScreen';

// Learning System
import WorldsScreen from './src/screens/WorldsScreen';
import LevelsScreen from './src/screens/LevelsScreen';
import LevelPlayScreen from './src/screens/LevelPlayScreen';
import LevelIntroScreen from './src/screens/LevelIntroScreen';

// Legacy + Other screens
import LearningMapScreen from './src/screens/LearningMapScreen';
import LessonScreen from './src/screens/LessonScreen';
import QuizLessonScreen from './src/screens/QuizLessonScreen';
import CalculatorScreen from './src/screens/CalculatorScreen';
import MarketSimulatorScreen from './src/screens/MarketSimulatorScreen';
import PortfolioScreen from './src/screens/PortfolioScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import PrivacySecurityScreen from './src/screens/PrivacySecurityScreen';
import HelpSupportScreen from './src/screens/HelpSupportScreen';
import EnhancedLessonScreen from './src/screens/EnhancedLessonScreen';
import TreasureMapScreen from './src/screens/TreasureMapScreen';

// News
import NewsListScreen from './src/screens/NewsListScreen';
import NewsDetailScreen from './src/screens/NewsDetailScreen';
import NewsSummaryScreen from './src/screens/NewsSummaryScreen';

// Profile Section
import LearningJourneyScreen from './src/screens/LearningJourneyScreen';
import TrophyRoomScreen from './src/screens/TrophyRoomScreen';
import CertificateVaultScreen from './src/screens/CertificateVaultScreen';
import HabitBuilderScreen from './src/screens/HabitBuilderScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// Virtual Portfolio
import VirtualPortfolioScreen from './src/screens/VirtualPortfolioScreen';
import AddFundScreen from './src/screens/AddFundScreen';
import FundDetailScreen from './src/screens/FundDetailScreen';

// Calculators
import CalculatorHubScreen from './src/screens/CalculatorHubScreen';
import SIPCalculatorScreen from './src/screens/SIPCalculatorScreen';
import LumpsumCalculatorScreen from './src/screens/LumpsumCalculatorScreen';
import SWPCalculatorScreen from './src/screens/SWPCalculatorScreen';
import GoalPlannerScreen from './src/screens/GoalPlannerScreen';
import RetirementCalculatorScreen from './src/screens/RetirementCalculatorScreen';
import CompoundingCalculatorScreen from './src/screens/CompoundingCalculatorScreen';
import EMICalculatorScreen from './src/screens/EMICalculatorScreen';
import TaxCalculatorScreen from './src/screens/TaxCalculatorScreen';
import InflationCalculatorScreen from './src/screens/InflationCalculatorScreen';
import StepUpSIPCalculatorScreen from './src/screens/StepUpSIPCalculatorScreen';

// Mini games
import QuizMiniGameScreen from './src/screens/QuizMiniGameScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

// ────────────────────────────────────────────────────────────────────────────
// APP NAVIGATOR
// ────────────────────────────────────────────────────────────────────────────
function AppNavigator() {
  const { user, isLoading, initializeUser, setUser } = useUserStore();

  useEffect(() => {
    if (DEMO_MODE) {
      // Inject a mock demo user — bypasses Supabase entirely
      setUser({
        id: 'demo-user',
        name: 'Appu',
        email: 'demo@fundwise.app',
        avatar_url: null,
        xp: 350,
        streak: 5,
        level: 3,
        coins: 120,
        onboarding_completed: true,
        assessment_completed: true,
        recommended_world_id: null,
      });
    } else {
      initializeUser();
    }
  }, []);

  // Process offline queue whenever we come back online
  useOnlineCallback(() => {
    if (DEMO_MODE) return;
    offlineQueue.process().then(({ processed, failed }) => {
      if (processed > 0) {
        console.log(`[OfflineQueue] Synced ${processed} mutations, ${failed} failed`);
        queryClient.invalidateQueries();
      }
    });
  });

  if (!DEMO_MODE && isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F7F4' }}>
        <ActivityIndicator size="large" color="#0D9B6A" />
      </View>
    );
  }

  // Determine initial route based on user state and onboarding status
  const getInitialRoute = (): keyof RootStackParamList => {
    if (DEMO_MODE) return 'Home';
    if (!user) return 'Welcome';
    if (user.onboarding_completed) return 'Home';
    return 'Onboarding';
  };

  return (
    <View style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={getInitialRoute()}
          screenOptions={{
            headerShown: false,
            // Performance: use native animations
            animation: 'slide_from_right',
            // Freeze inactive screens to save memory
            freezeOnBlur: true,
          }}
        >
          <Stack.Screen name="Welcome" component={EnhancedWelcomeScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="PreAssessment" component={PreAssessmentScreen} />
          <Stack.Screen name="AssessmentQuiz" component={AssessmentQuizScreen} />
          <Stack.Screen name="ConfirmEmail" component={ConfirmEmailScreen} />
          <Stack.Screen name="AssessmentResult" component={AssessmentResultScreen} />
          <Stack.Screen name="Quiz" component={QuizScreen} />
          <Stack.Screen name="Home" component={EnhancedHomeScreen} />
          <Stack.Screen name="LearningMap" component={WorldsScreen} />
          {/* New Learning System */}
          <Stack.Screen name="Worlds" component={WorldsScreen} />
          <Stack.Screen name="Levels" component={LevelsScreen} />
          <Stack.Screen name="LevelIntro" component={LevelIntroScreen} />
          <Stack.Screen name="LevelPlay" component={LevelPlayScreen} />
          {/* Legacy screens */}
          <Stack.Screen name="Lesson" component={LessonScreen} />
          <Stack.Screen name="QuizLesson" component={QuizLessonScreen} />
          <Stack.Screen name="Calculator" component={CalculatorScreen} />
          <Stack.Screen name="MarketSimulator" component={MarketSimulatorScreen} />
          <Stack.Screen name="Portfolio" component={PortfolioScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="PrivacySecurity" component={PrivacySecurityScreen} />
          <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
          {/* Profile Section Screens */}
          <Stack.Screen name="LearningJourney" component={LearningJourneyScreen} />
          <Stack.Screen name="TrophyRoom" component={TrophyRoomScreen} />
          <Stack.Screen name="CertificateVault" component={CertificateVaultScreen} />
          <Stack.Screen name="HabitBuilder" component={HabitBuilderScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          {/* Virtual Portfolio Screens */}
          <Stack.Screen name="VirtualPortfolio" component={VirtualPortfolioScreen} />
          <Stack.Screen name="AddFund" component={AddFundScreen} />
          <Stack.Screen name="FundDetail" component={FundDetailScreen} />
          {/* News & Other screens */}
          <Stack.Screen name="NewsList" component={NewsListScreen} />
          <Stack.Screen name="NewsDetail" component={NewsDetailScreen} />
          <Stack.Screen name="NewsSummary" component={NewsSummaryScreen} />
          <Stack.Screen name="QuizMiniGame" component={QuizMiniGameScreen} />
          <Stack.Screen name="EnhancedLesson" component={EnhancedLessonScreen} />
          {/* Calculator Hub & All Calculators */}
          <Stack.Screen name="CalculatorHub" component={CalculatorHubScreen} />
          <Stack.Screen name="SIPCalculator" component={SIPCalculatorScreen} />
          <Stack.Screen name="LumpsumCalculator" component={LumpsumCalculatorScreen} />
          <Stack.Screen name="SWPCalculator" component={SWPCalculatorScreen} />
          <Stack.Screen name="GoalPlanner" component={GoalPlannerScreen} />
          <Stack.Screen name="RetirementCalculator" component={RetirementCalculatorScreen} />
          <Stack.Screen name="CompoundingCalculator" component={CompoundingCalculatorScreen} />
          <Stack.Screen name="EMICalculator" component={EMICalculatorScreen} />
          <Stack.Screen name="TaxCalculator" component={TaxCalculatorScreen} />
          <Stack.Screen name="InflationCalculator" component={InflationCalculatorScreen} />
          <Stack.Screen name="StepUpSIPCalculator" component={StepUpSIPCalculatorScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// ROOT APP — Wraps everything with providers
// ────────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider>
          <PersistQueryClientProvider
            client={queryClient}
            persistOptions={persistOptions}
          >
            <AppNavigator />
          </PersistQueryClientProvider>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
