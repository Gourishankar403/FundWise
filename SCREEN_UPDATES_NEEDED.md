# 🔄 Screen Updates Required for Supabase Integration

## Current Status

All screens are currently using **hardcoded data**. We need to update them to use **Supabase backend**.

---

## ✅ Already Updated Screens

| Screen | Status | Notes |
|--------|--------|-------|
| `ExampleAuthScreen.tsx` | ✅ Connected | Reference implementation |
| `ExampleLessonsScreen.tsx` | ✅ Connected | Reference implementation |

---

## 🔄 Screens That Need Updates

### 1. **EnhancedHomeScreen.tsx**
**Current Issues:**
- Using hardcoded lessons array
- Hardcoded streak: "7 Days"
- No real user data

**Required Updates:**
```typescript
// Replace hardcoded data with:
import { useUserStore } from '../store/userStore';
import { useLessonsWithProgress } from '../hooks/useLessons';
import { useLatestNews } from '../hooks/useNews';

const { user } = useUserStore();
const { lessons, isLoading } = useLessonsWithProgress();
const { news } = useLatestNews(3);

// Show user.streak, user.xp, user.level
// Map over actual lessons from Supabase
```

---

### 2. **TreasureMapScreen.tsx / LearningMapScreen.tsx**
**Current Issues:**
- Using hardcoded World[] array
- Static lesson data

**Required Updates:**
```typescript
import { useLessonsWithProgress } from '../hooks/useLessons';
import { useCategories } from '../hooks/useCategories';

const { lessons } = useLessonsWithProgress();
const { categories } = useCategories();

// Group lessons by category
// Show progress for each lesson
```

---

### 3. **LessonScreen.tsx / EnhancedLessonScreen.tsx**
**Current Issues:**
- Hardcoded lesson content
- No completion tracking

**Required Updates:**
```typescript
import { useLesson, useCompleteLesson } from '../hooks/useLessons';

const { lesson } = useLesson(lessonId);
const completeLesson = useCompleteLesson();

// Load lesson.content from Supabase
// On complete: completeLesson.mutate({ lessonId, score: 100, xpReward })
```

---

### 4. **QuizScreen.tsx / QuizLessonScreen.tsx**
**Current Issues:**
- Hardcoded questions
- No score submission

**Required Updates:**
```typescript
import { useQuiz, useSubmitQuiz } from '../hooks/useQuiz';

const { quiz } = useQuiz(quizId);
const submitQuiz = useSubmitQuiz();

// Load quiz.questions
// On submit: submitQuiz.mutate({ quizId, score, answers, passed, xpReward })
```

---

### 5. **NewsListScreen.tsx**
**Current Issues:**
- Using hardcoded newsData
- No real categories

**Required Updates:**
```typescript
import { useNews, useNewsByCategory } from '../hooks/useNews';

const { news, isLoading } = useNews();
// OR filter by category:
const { news } = useNewsByCategory('market');
```

---

### 6. **NewsDetailScreen.tsx**
**Current Issues:**
- Finding news from local data array
- No bookmarking
- No view tracking

**Required Updates:**
```typescript
import { useNewsArticle } from '../hooks/useNews';
import { useBookmark } from '../hooks/useBookmarks';

const { article } = useNewsArticle(newsId);
const { addBookmark, removeBookmark, isBookmarked } = useBookmark();

// Track views
// Allow bookmarking
```

---

### 7. **PortfolioScreen.tsx**
**Current Issues:**
- Using hardcoded portfolio data
- Static calculations

**Required Updates:**
```typescript
import { usePortfolio, usePortfolioSummary } from '../hooks/usePortfolio';

const { portfolio } = usePortfolio();
const { summary } = usePortfolioSummary();

// Show real portfolio items
// Real-time P&L calculations
```

---

### 8. **ProfileScreen.tsx**
**Current Issues:**
- Hardcoded user data
- No real achievements
- No logout functionality

**Required Updates:**
```typescript
import { useUserStore } from '../store/userStore';
import { useUserAchievements } from '../hooks/useAchievements';

const { user, logout } = useUserStore();
const { userAchievements } = useUserAchievements();

// Show user profile
// Display unlocked achievements
// Working logout button
```

---

### 9. **OnboardingScreen.tsx**
**Current Issues:**
- No sign up after quiz
- Just navigates to Home

**Required Updates:**
```typescript
import { useAuth } from '../hooks/useAuth';

const { signUp } = useAuth();

// Collect: name, email, password
// Call signUp() after quiz complete
// Navigate to Home on success
```

---

### 10. **WelcomeScreen.tsx / EnhancedWelcomeScreen.tsx**
**Current Issues:**
- No login/signup
- Just navigation buttons

**Required Updates:**
```typescript
import { useAuth } from '../hooks/useAuth';
import { useUserStore } from '../store/userStore';

const { signIn, signUp } = useAuth();
const { user } = useUserStore();

// Add login form
// Add signup option
// If user exists, show "Continue" instead
```

---

### 11. **CalculatorScreen.tsx / SIPCalculatorScreen.tsx / CalculatorHubScreen.tsx**
**Current Issues:**
- No saving calculations
- No history

**Required Updates:**
```typescript
import { useCalculatorHistory } from '../hooks/useCalculatorHistory';

const { saveCalculation, history } = useCalculatorHistory();

// Save calculations to DB
// Show history of past calculations
```

---

### 12. **MarketSimulatorScreen.tsx**
**Current Issues:**
- No session tracking
- No persistence

**Required Updates:**
```typescript
import { useMarketSimulator } from '../hooks/useMarketSimulator';

const { session, createSession, updateBalance } = useMarketSimulator();

// Track simulator sessions
// Save trades to database
```

---

### 13. **BottomNav.tsx** (Component)
**Current Issues:**
- Static component
- No notification badge

**Required Updates:**
```typescript
import { useUserStore } from '../store/userStore';
import { useUnreadNotifications } from '../hooks/useNotifications';

const { user } = useUserStore();
const { unreadCount } = useUnreadNotifications();

// Show notification badge
// Highlight active tab
```

---

## 📋 Priority Order

### High Priority (Core Features)
1. ✅ EnhancedWelcomeScreen - Authentication
2. ✅ OnboardingScreen - Sign up flow
3. ✅ EnhancedHomeScreen - Main dashboard
4. ✅ TreasureMapScreen - Lesson navigation
5. ✅ EnhancedLessonScreen - Lesson viewing
6. ✅ QuizScreen - Quiz taking

### Medium Priority (Content)
7. ✅ NewsListScreen - News feed
8. ✅ NewsDetailScreen - News viewing
9. ✅ PortfolioScreen - Portfolio tracking
10. ✅ ProfileScreen - User profile

### Low Priority (Tools)
11. CalculatorScreen - Calculation tools
12. MarketSimulatorScreen - Trading sim
13. BottomNav - Navigation component

---

## 🛠️ Implementation Steps

### Step 1: Update Types (✅ DONE)
- Updated `src/types/index.ts` to match database schema

### Step 2: Create Hooks (✅ DONE)
All hooks created:
- `useAuth.ts`
- `useLessons.ts`
- `useQuiz.ts`
- `useNews.ts`
- `usePortfolio.ts`
- `useAchievements.ts`

Need to create:
- `useCategories.ts`
- `useBookmarks.ts`
- `useNotifications.ts`
- `useSettings.ts`
- `useLeaderboard.ts`

### Step 3: Update Screens
- Read each screen
- Identify hardcoded data
- Replace with Supabase hooks
- Add loading states
- Add error handling

### Step 4: Testing
- Test each screen individually
- Verify data loads correctly
- Test error scenarios
- Check performance

---

## 📊 Database Tables Used by Each Screen

| Screen | Tables Used |
|--------|-------------|
| Welcome/Auth | users, user_settings |
| Home | users, lessons, user_progress, news_articles |
| TreasureMap | categories, lessons, user_progress |
| Lesson | lessons, user_progress |
| Quiz | quizzes, quiz_results, user_achievements |
| NewsList | news_articles, user_bookmarks |
| NewsDetail | news_articles, user_bookmarks, news_likes |
| Portfolio | user_portfolio, portfolio_transactions |
| Profile | users, user_achievements, user_settings |
| Calculator | calculator_history |
| MarketSimulator | market_simulator_sessions |

---

## ✨ Additional Features to Add

### Notifications
```typescript
// Create notification when:
- Achievement unlocked
- New news article in favorite category
- Streak about to break
- Friend completes a lesson
```

### Leaderboard
```typescript
// Add leaderboard screen
- Daily/Weekly/Monthly rankings
- Friend rankings
- Global rankings
```

### Bookmarks
```typescript
// Add to NewsDetailScreen
- Bookmark articles
- View bookmarked articles
- Remove bookmarks
```

### Settings
```typescript
// Add settings screen
- Theme (light/dark)
- Notifications on/off
- Language preference
- Currency preference
```

---

## 🎯 Next Actions

1. Create missing hooks (categories, bookmarks, etc.)
2. Update each screen one by one
3. Test thoroughly
4. Deploy to production

---

**Ready to start updating screens!** 🚀
