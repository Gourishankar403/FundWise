// ============================================
// USER TYPES
// ============================================
export interface User {
  id: string;
  name: string;
  email: string;
  avatar_url?: string | null;
  phone?: string | null;
  date_of_birth?: string | null;
  xp: number;
  streak: number;
  level: number;
  coins: number;
  last_login?: string | null;
  preferences?: any;
  onboarding_completed?: boolean;
  assessment_completed?: boolean;
  recommended_world_id?: string | null;
  created_at?: string;
  updated_at?: string;
}

// ============================================
// CATEGORY TYPES
// ============================================
export interface Category {
  id: string;
  name: string;
  display_name: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  order_index: number;
  is_active: boolean;
  created_at: string;
}

// ============================================
// LESSON TYPES
// ============================================
export interface Lesson {
  id: string;
  category_id: string | null;
  title: string;
  description: string | null;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  content: any;
  duration_minutes: number;
  xp_reward: number;
  coins_reward: number;
  order_index: number;
  is_published: boolean;
  prerequisites?: string[];
  thumbnail_url?: string | null;
  video_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface LessonWithProgress extends Lesson {
  progress?: UserProgress | null;
}

export interface UserProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  completed: boolean;
  score: number | null;
  time_spent_seconds: number;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

// ============================================
// QUIZ TYPES
// ============================================
export interface Quiz {
  id: string;
  lesson_id: string | null;
  category_id: string | null;
  title: string;
  description: string | null;
  questions: QuizQuestion[];
  passing_score: number;
  xp_reward: number;
  coins_reward: number;
  time_limit_seconds: number | null;
  difficulty: 'easy' | 'medium' | 'hard' | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface QuizResult {
  id: string;
  user_id: string;
  quiz_id: string;
  score: number;
  answers: any;
  passed: boolean;
  time_taken_seconds: number | null;
  attempt_number: number;
  created_at: string;
}

// ============================================
// NEWS TYPES
// ============================================
export type NewsCategory = 'market' | 'economy' | 'stocks' | 'mutual_funds' | 'commodities' | 'policy' | 'banking';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  source: string | null;
  author: string | null;
  image_url: string | null;
  external_url: string | null;
  tags: string[];
  views_count: number;
  likes_count: number;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface NewsBookmark {
  id: string;
  user_id: string;
  news_article_id: string;
  created_at: string;
}

// ============================================
// PORTFOLIO TYPES
// ============================================
export interface PortfolioItem {
  id: string;
  user_id: string;
  stock_symbol: string;
  stock_name: string;
  quantity: number;
  purchase_price: number;
  current_price: number | null;
  purchase_date: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PortfolioTransaction {
  id: string;
  user_id: string;
  portfolio_item_id: string | null;
  transaction_type: 'buy' | 'sell';
  stock_symbol: string;
  stock_name: string;
  quantity: number;
  price: number;
  total_amount: number;
  notes: string | null;
  transaction_date: string;
  created_at: string;
}

export interface PortfolioSummary {
  totalInvestment: number;
  currentValue: number;
  totalProfitLoss: number;
  totalProfitLossPercentage: number;
}

// ============================================
// ACHIEVEMENT TYPES
// ============================================
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string | null;
  category: string | null;
  xp_reward: number;
  coins_reward: number;
  criteria: any;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  order_index: number | null;
  is_active: boolean;
  created_at: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  progress: number;
  unlocked_at: string | null;
  created_at: string;
  achievement?: Achievement;
}

export interface AchievementWithStatus extends Achievement {
  unlocked: boolean;
  unlockedAt: string | null;
}

// ============================================
// NOTIFICATION TYPES
// ============================================
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'achievement' | 'news' | 'lesson' | 'quiz' | 'system';
  data: any;
  is_read: boolean;
  action_url: string | null;
  created_at: string;
}

// ============================================
// SETTINGS TYPES
// ============================================
export interface UserSettings {
  id: string;
  user_id: string;
  notifications_enabled: boolean;
  email_notifications: boolean;
  daily_reminder_time: string | null;
  theme: 'light' | 'dark' | 'auto';
  language: string;
  currency: string;
  created_at: string;
  updated_at: string;
}

// ============================================
// LEADERBOARD TYPES
// ============================================
export interface LeaderboardEntry {
  id: string;
  user_id: string;
  period: 'daily' | 'weekly' | 'monthly' | 'all_time';
  rank: number;
  xp: number;
  lessons_completed: number;
  quizzes_passed: number;
  period_start: string;
  period_end: string;
  created_at: string;
  updated_at: string;
  user?: {
    name: string;
    avatar_url: string | null;
  };
}

// ============================================
// CALCULATOR TYPES
// ============================================
export interface CalculatorHistory {
  id: string;
  user_id: string;
  calculator_type: string;
  inputs: any;
  results: any;
  name: string | null;
  created_at: string;
}

// ============================================
// LEARNING SYSTEM TYPES - Worlds, Levels, Questions
// ============================================

export type QuestionType =
  | 'mcq'
  | 'matching'
  | 'true_false'
  | 'fill_blank'
  | 'ordering'
  | 'image_mcq'
  | 'select_wrong'
  | 'myth_fact'
  | 'swipe_yes_no'
  | 'this_or_that'
  | 'story'
  | 'time_attack';

export interface LearningWorld {
  id: string;
  name: string;
  display_name: string;
  description: string | null;
  icon: string | null;
  color: string;
  background_color: string | null;
  image_url: string | null;
  order_index: number;
  is_active: boolean;
  is_premium: boolean;
  required_xp: number;
  total_levels: number;
  created_at: string;
  updated_at: string;
}

export interface LearningWorldWithProgress extends LearningWorld {
  progress?: UserWorldProgress | null;
  levels_completed: number;
  is_unlocked: boolean;
}

export interface IntroSlide {
  title: string;
  subtitle?: string;
  content?: string;
  bullets?: string[];
  highlights?: string[];
  mascot_pose: string;
  accent_color: string;
  icon?: string;
  two_columns?: {
    left_title: string;
    left_items: string[];
    right_title: string;
    right_items: string[];
  };
  three_cards?: Array<{
    emoji: string;
    title: string;
    desc: string;
  }>;
}

export interface Level {
  id: string;
  world_id: string;
  name: string;
  display_name: string;
  description: string | null;
  icon: string | null;
  order_index: number;
  difficulty: 'easy' | 'medium' | 'hard';
  xp_reward: number;
  coins_reward: number;
  hearts_required: number;
  passing_score: number;
  time_limit_seconds: number | null;
  is_active: boolean;
  is_premium: boolean;
  is_boss_level: boolean;
  required_levels: string[];
  total_questions: number;
  intro_slides: IntroSlide[];
  created_at: string;
  updated_at: string;
}

export interface LevelWithProgress extends Level {
  progress?: UserLevelProgress | null;
  status: 'locked' | 'unlocked' | 'in_progress' | 'completed';
  stars: number;
}

export interface MCQOption {
  id: string;
  text: string;
  image_url?: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface ThisOrThatOption {
  id: string;
  text: string;
  image_url?: string;
}

export interface StoryContent {
  title: string;
  narrative: string;
  scenario: string;
  character?: string;
}

export interface LevelQuestion {
  id: string;
  level_id: string;
  question_type: QuestionType;
  question_text: string;
  question_subtext: string | null;
  question_image_url: string | null;
  // MCQ fields
  options: MCQOption[] | null;
  correct_answer: string | null;
  // Matching fields
  matching_pairs: MatchingPair[] | null;
  // Fill in blank fields
  fill_template: string | null;
  fill_options: string[] | null;
  fill_correct: string | null;
  // Ordering fields
  ordering_items: string[] | null;
  ordering_correct: number[] | null;
  // This or That fields
  this_or_that_options: ThisOrThatOption[] | null;
  // Story mode fields
  story_content: StoryContent | null;
  // Common fields
  explanation: string | null;
  hint: string | null;
  difficulty: number;
  points: number;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserWorldProgress {
  id: string;
  user_id: string;
  world_id: string;
  unlocked: boolean;
  unlocked_at: string | null;
  levels_completed: number;
  total_xp_earned: number;
  last_played_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserLevelProgress {
  id: string;
  user_id: string;
  level_id: string;
  world_id: string;
  status: 'locked' | 'unlocked' | 'in_progress' | 'completed';
  stars: number;
  best_score: number;
  attempts: number;
  total_time_seconds: number;
  last_attempt_at: string | null;
  completed_at: string | null;
  xp_earned: number;
  coins_earned: number;
  perfect_runs: number;
  created_at: string;
  updated_at: string;
}

export interface LevelSession {
  id: string;
  user_id: string;
  level_id: string;
  started_at: string;
  ended_at: string | null;
  score: number;
  questions_answered: number;
  questions_correct: number;
  hearts_remaining: number;
  time_spent_seconds: number;
  answers: QuestionAnswer[];
  status: 'active' | 'completed' | 'failed' | 'abandoned';
  xp_earned: number;
  coins_earned: number;
  created_at: string;
}

export interface QuestionAnswer {
  question_id: string;
  answer: any;
  correct: boolean;
  time_ms: number;
}

export interface LevelResult {
  passed: boolean;
  score: number;
  stars: number;
  xp_earned: number;
  coins_earned: number;
  questions_correct: number;
  total_questions: number;
  time_taken_seconds: number;
  is_perfect: boolean;
  is_new_best: boolean;
}

// ============================================
// LEGACY TYPES (for backwards compatibility)
// ============================================
export interface World {
  id: string;
  title: string;
  level: string;
  unlocked: boolean;
  lessons: Lesson[];
  position: {
    top: number;
    left?: number;
    right?: number;
  };
}

// Backwards compatible NewsItem
export interface NewsItem extends Partial<NewsArticle> {
  timestamp?: string;
  date?: string;
  emoji?: string;
  whatHappened?: string[];
  whyImportant?: string;
  marketImpact?: {
    equity: {
      title: string;
      content: string;
    };
    debt: {
      title: string;
      content: string;
    };
    sentiment: {
      title: string;
      content: string;
    };
  };
  originalUrl?: string;
}

export interface NewsSummaryItem {
  id: string;
  title: string;
  description: string;
  emoji: string;
  trend: 'up' | 'down' | 'neutral';
}

// ============================================
// VIRTUAL PORTFOLIO TYPES
// ============================================
export interface MutualFund {
  schemeCode: string;
  schemeName: string;
  schemeCategory: string;
  schemeType: string;
  nav: number;
  navDate: string;
  lastUpdated: string;
}

export interface MutualFundNAVHistory {
  date: string;
  nav: number;
}

export interface VirtualPortfolioHolding {
  id: string;
  userId: string;
  schemeCode: string;
  schemeName: string;
  schemeCategory: string;
  units: number;
  avgBuyNav: number;
  currentNav: number;
  investedAmount: number;
  currentValue: number;
  profitLoss: number;
  profitLossPercent: number;
  purchaseDate: string;
  lastUpdated: string;
}

export interface VirtualPortfolioTransaction {
  id: string;
  userId: string;
  schemeCode: string;
  schemeName: string;
  type: 'BUY' | 'SELL';
  units: number;
  nav: number;
  amount: number;
  transactionDate: string;
  createdAt: string;
}

export interface VirtualPortfolioSummary {
  totalInvested: number;
  currentValue: number;
  totalProfitLoss: number;
  totalProfitLossPercent: number;
  cashBalance: number;
  holdings: VirtualPortfolioHolding[];
  todayChange: number;
  todayChangePercent: number;
}

export interface MutualFundSearchResult {
  schemeCode: string;
  schemeName: string;
  schemeCategory?: string;
  nav?: number;
  previousNav?: number;
  navDate?: string;
  dayChange?: number;
  dayChangePercent?: number;
}
