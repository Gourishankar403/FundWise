export type RootStackParamList = {
  Welcome: undefined;
  Onboarding: undefined;
  PreAssessment: undefined;
  AssessmentQuiz: undefined;
  ConfirmEmail: {
    email: string;
    password: string;
    name?: string;
  };
  AssessmentResult: {
    overallScore: number;
    worldScores: Array<{
      worldId: string;
      worldName: string;
      score: number;
      correctCount: number;
      totalCount: number;
    }>;
    recommendedWorld: {
      id: string;
      name: string;
      displayName: string;
      orderIndex: number;
    };
    message: string;
  };
  Quiz: undefined;
  Home: undefined;
  LearningMap: undefined;
  // New Learning System Screens
  Worlds: undefined;
  Levels: { worldId: string; worldName: string; worldColor: string };
  LevelIntro: { levelId: string; levelName: string; worldId: string; worldColor: string };
  LevelPlay: { levelId: string; levelName: string; worldId: string; worldColor: string };
  // Legacy screens
  Lesson: { lessonId: string };
  QuizLesson: { quizId?: string };
  Calculator: undefined;
  MarketSimulator: undefined;
  Portfolio: undefined;
  Profile: undefined;
  PrivacySecurity: undefined;
  HelpSupport: undefined;
  // Profile Section Screens
  LearningJourney: undefined;
  TrophyRoom: undefined;
  CertificateVault: undefined;
  HabitBuilder: undefined;
  Settings: undefined;
  // Virtual Portfolio Screens
  VirtualPortfolio: undefined;
  AddFund: undefined;
  FundDetail: { fundId: string; fundName: string; schemeCode: string };
  // News & Other screens
  NewsList: undefined;
  NewsDetail: {
    newsId?: string; externalArticle?: {
      uuid?: string;
      title?: string;
      description?: string;
      snippet?: string;
      url?: string;
      image_url?: string;
      source?: string;
      published_at?: string;
    }
  };
  NewsSummary: undefined;
  SIPCalculator: undefined;
  CalculatorHub: undefined;
  QuizMiniGame: undefined;
  EnhancedLesson: { lessonId: string };
  LumpsumCalculator: undefined;
  SWPCalculator: undefined;
  GoalPlanner: undefined;
  RetirementCalculator: undefined;
  CompoundingCalculator: undefined;
  EMICalculator: undefined;
  TaxCalculator: undefined;
  InflationCalculator: undefined;
  StepUpSIPCalculator: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList { }
  }
}

