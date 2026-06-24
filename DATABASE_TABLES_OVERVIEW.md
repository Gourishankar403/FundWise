# 🗄️ Database Tables & Code Connections

This document shows all Supabase tables and how they're connected to your React Native code.

---

## 📊 All Database Tables

### 1. **users** - User Profiles
**Purpose:** Store user account information and progress

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | User ID (from auth.users) |
| email | TEXT | User email |
| name | TEXT | User full name |
| xp | INTEGER | Experience points |
| streak | INTEGER | Daily login streak |
| level | INTEGER | User level (calculated from XP) |
| created_at | TIMESTAMP | Account creation date |
| updated_at | TIMESTAMP | Last update |

**Connected to Code:**
- ✅ Service: `src/services/authService.ts`
- ✅ Hooks: `src/hooks/useAuth.ts`
- ✅ Store: `src/store/userStore.ts`
- ✅ Functions: `signUp()`, `signIn()`, `getCurrentUser()`, `updateUserXP()`, `updateUserStreak()`

---

### 2. **lessons** - Learning Content
**Purpose:** Store lesson content and metadata

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Lesson ID |
| title | TEXT | Lesson title |
| description | TEXT | Short description |
| category | TEXT | Category (basics, stocks, etc.) |
| difficulty | TEXT | beginner/intermediate/advanced |
| content | JSONB | Lesson content structure |
| xp_reward | INTEGER | XP awarded on completion |
| order_index | INTEGER | Display order |
| is_published | BOOLEAN | Published status |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Last update |

**Connected to Code:**
- ✅ Service: `src/services/lessonsService.ts`
- ✅ Hooks: `src/hooks/useLessons.ts`
- ✅ Functions: `getAllLessons()`, `getLessonsByCategory()`, `getLessonById()`, `getLessonsWithProgress()`
- ✅ Example: `src/screens/ExampleLessonsScreen.tsx`

---

### 3. **user_progress** - Lesson Completion Tracking
**Purpose:** Track which lessons users have completed

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Progress record ID |
| user_id | UUID | User ID (FK) |
| lesson_id | UUID | Lesson ID (FK) |
| completed | BOOLEAN | Completion status |
| score | INTEGER | Score if applicable |
| completed_at | TIMESTAMP | Completion date |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Last update |

**Connected to Code:**
- ✅ Service: `src/services/lessonsService.ts`
- ✅ Hooks: `src/hooks/useLessons.ts`
- ✅ Functions: `getUserProgress()`, `completeLesson()`, `getLessonsWithProgress()`

---

### 4. **quizzes** - Quiz Questions
**Purpose:** Store quiz questions and answers

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Quiz ID |
| lesson_id | UUID | Associated lesson (FK, optional) |
| title | TEXT | Quiz title |
| questions | JSONB | Array of question objects |
| passing_score | INTEGER | Minimum score to pass (%) |
| xp_reward | INTEGER | XP awarded on passing |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Last update |

**Connected to Code:**
- ✅ Service: `src/services/quizService.ts` ⭐ NEW
- ✅ Hooks: `src/hooks/useQuiz.ts` ⭐ NEW
- ✅ Functions: `getAllQuizzes()`, `getQuizById()`, `getQuizzesByLesson()`

---

### 5. **quiz_results** - User Quiz Scores
**Purpose:** Track user quiz attempts and scores

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Result ID |
| user_id | UUID | User ID (FK) |
| quiz_id | UUID | Quiz ID (FK) |
| score | INTEGER | Score percentage |
| answers | JSONB | User's answers |
| passed | BOOLEAN | Whether user passed |
| created_at | TIMESTAMP | Submission date |

**Connected to Code:**
- ✅ Service: `src/services/quizService.ts` ⭐ NEW
- ✅ Hooks: `src/hooks/useQuiz.ts` ⭐ NEW
- ✅ Functions: `submitQuizResult()`, `getUserQuizResults()`, `hasUserPassedQuiz()`

---

### 6. **news_articles** - Financial News
**Purpose:** Store financial news articles

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Article ID |
| title | TEXT | Article title |
| summary | TEXT | Short summary |
| content | TEXT | Full article content |
| category | TEXT | Category (market, economy, etc.) |
| source | TEXT | News source |
| image_url | TEXT | Article image URL |
| published_at | TIMESTAMP | Publication date |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Last update |

**Connected to Code:**
- ✅ Service: `src/services/newsService.ts`
- ✅ Hooks: `src/hooks/useNews.ts`
- ✅ Functions: `getAllNews()`, `getNewsByCategory()`, `getNewsById()`, `getLatestNews()`, `searchNews()`

---

### 7. **user_portfolio** - Stock Holdings
**Purpose:** Track user's virtual stock portfolio

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Portfolio item ID |
| user_id | UUID | User ID (FK) |
| stock_symbol | TEXT | Stock ticker symbol |
| stock_name | TEXT | Company name |
| quantity | INTEGER | Number of shares |
| purchase_price | DECIMAL | Price per share at purchase |
| current_price | DECIMAL | Current price per share |
| purchase_date | TIMESTAMP | Purchase date |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Last update |

**Connected to Code:**
- ✅ Service: `src/services/portfolioService.ts`
- ✅ Hooks: `src/hooks/usePortfolio.ts`
- ✅ Functions: `getUserPortfolio()`, `addToPortfolio()`, `updatePortfolioItem()`, `deletePortfolioItem()`, `getPortfolioSummary()`

---

### 8. **achievements** - Achievement Definitions
**Purpose:** Define available achievements

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Achievement ID |
| name | TEXT | Achievement name |
| description | TEXT | Description |
| icon | TEXT | Icon/emoji |
| xp_reward | INTEGER | XP awarded |
| criteria | JSONB | Unlock criteria |
| created_at | TIMESTAMP | Creation date |

**Connected to Code:**
- ✅ Service: `src/services/achievementService.ts` ⭐ NEW
- ✅ Hooks: `src/hooks/useAchievements.ts` ⭐ NEW
- ✅ Functions: `getAllAchievements()`, `getAchievementsWithStatus()`

---

### 9. **user_achievements** - Unlocked Achievements
**Purpose:** Track which achievements users have unlocked

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Record ID |
| user_id | UUID | User ID (FK) |
| achievement_id | UUID | Achievement ID (FK) |
| unlocked_at | TIMESTAMP | Unlock date |

**Connected to Code:**
- ✅ Service: `src/services/achievementService.ts` ⭐ NEW
- ✅ Hooks: `src/hooks/useAchievements.ts` ⭐ NEW
- ✅ Functions: `getUserAchievements()`, `unlockAchievement()`, `checkAndAwardAchievements()`

---

## 🔗 Table Relationships

```
users
├── user_progress (1:many) → Track lesson completion
├── quiz_results (1:many) → Store quiz scores
├── user_portfolio (1:many) → Stock holdings
└── user_achievements (1:many) → Unlocked achievements

lessons
├── user_progress (1:many) → Who completed this lesson
└── quizzes (1:many) → Quizzes for this lesson

quizzes
└── quiz_results (1:many) → User attempts

achievements
└── user_achievements (1:many) → Users who unlocked

news_articles (standalone) → No relations
```

---

## 📦 Complete Service & Hook Coverage

### Services (Backend API Layer)
| Service | Tables Used | Status |
|---------|-------------|--------|
| `authService.ts` | users, auth.users | ✅ Complete |
| `lessonsService.ts` | lessons, user_progress | ✅ Complete |
| `newsService.ts` | news_articles | ✅ Complete |
| `portfolioService.ts` | user_portfolio | ✅ Complete |
| `quizService.ts` | quizzes, quiz_results | ✅ Complete ⭐ NEW |
| `achievementService.ts` | achievements, user_achievements | ✅ Complete ⭐ NEW |

### Hooks (React Query Integration)
| Hook | Service Used | Status |
|------|--------------|--------|
| `useAuth.ts` | authService | ✅ Complete |
| `useLessons.ts` | lessonsService | ✅ Complete |
| `useNews.ts` | newsService | ✅ Complete |
| `usePortfolio.ts` | portfolioService | ✅ Complete |
| `useQuiz.ts` | quizService | ✅ Complete ⭐ NEW |
| `useAchievements.ts` | achievementService | ✅ Complete ⭐ NEW |

---

## 🎯 How to Use Each Table

### 1. Users (Authentication & Profile)
```typescript
import { useAuth } from '../hooks/useAuth';
import { useUserStore } from '../store/userStore';

// Sign up
const { signUp } = useAuth();
await signUp('email@test.com', 'password', 'Name');

// Get current user
const { user } = useUserStore();
console.log(user.xp, user.level, user.streak);

// Update XP
const { updateXP } = useUserStore();
await updateXP(25);
```

### 2. Lessons & Progress
```typescript
import { useLessonsWithProgress, useCompleteLesson } from '../hooks/useLessons';

// Get lessons with user progress
const { lessons } = useLessonsWithProgress();

// Complete a lesson
const completeLesson = useCompleteLesson();
completeLesson.mutate({ lessonId, score: 100, xpReward: 15 });
```

### 3. Quizzes ⭐ NEW
```typescript
import { useQuiz, useSubmitQuiz, useLessonQuizzes } from '../hooks/useQuiz';

// Get a quiz
const { quiz } = useQuiz(quizId);

// Get quizzes for a lesson
const { quizzes } = useLessonQuizzes(lessonId);

// Submit quiz
const submitQuiz = useSubmitQuiz();
submitQuiz.mutate({
  quizId,
  score: 85,
  answers: userAnswers,
  passed: true,
  xpReward: 15
});
```

### 4. News Articles
```typescript
import { useLatestNews, useNewsByCategory } from '../hooks/useNews';

// Get latest news
const { news } = useLatestNews(5);

// Get news by category
const { news } = useNewsByCategory('market');
```

### 5. Portfolio
```typescript
import { usePortfolio, useAddToPortfolio } from '../hooks/usePortfolio';

// Get user portfolio
const { portfolio } = usePortfolio();

// Add stock
const addStock = useAddToPortfolio();
addStock.mutate({
  stockSymbol: 'RELIANCE',
  stockName: 'Reliance Industries',
  quantity: 10,
  purchasePrice: 2400
});
```

### 6. Achievements ⭐ NEW
```typescript
import { 
  useAchievementsWithStatus, 
  useCheckAchievements 
} from '../hooks/useAchievements';

// Get achievements with unlock status
const { achievements } = useAchievementsWithStatus();

// Check and auto-award achievements
const checkAchievements = useCheckAchievements();
const newAchievements = await checkAchievements.mutateAsync();
if (newAchievements.length > 0) {
  // Show achievement unlocked notification
}
```

---

## 🆕 New Services & Hooks Just Created

### Quiz Service (`src/services/quizService.ts`)
- ✅ `getAllQuizzes()` - Fetch all quizzes
- ✅ `getQuizById()` - Get single quiz
- ✅ `getQuizzesByLesson()` - Get quizzes for a lesson
- ✅ `submitQuizResult()` - Submit user's quiz attempt
- ✅ `getUserQuizResults()` - Get all user quiz attempts
- ✅ `getUserQuizResult()` - Get specific quiz result
- ✅ `hasUserPassedQuiz()` - Check if user passed

### Achievement Service (`src/services/achievementService.ts`)
- ✅ `getAllAchievements()` - Fetch all achievements
- ✅ `getUserAchievements()` - Get user's unlocked achievements
- ✅ `getAchievementsWithStatus()` - Get all with unlock status
- ✅ `unlockAchievement()` - Unlock achievement for user
- ✅ `checkAndAwardAchievements()` - Auto-check and award
- ✅ `getAchievementProgress()` - Get progress stats

---

## 📊 Coverage Summary

| Feature | Tables | Services | Hooks | Status |
|---------|--------|----------|-------|--------|
| Authentication | users, auth.users | ✅ | ✅ | ✅ Complete |
| Lessons | lessons, user_progress | ✅ | ✅ | ✅ Complete |
| Quizzes | quizzes, quiz_results | ✅ | ✅ | ✅ Complete |
| News | news_articles | ✅ | ✅ | ✅ Complete |
| Portfolio | user_portfolio | ✅ | ✅ | ✅ Complete |
| Achievements | achievements, user_achievements | ✅ | ✅ | ✅ Complete |

**🎉 ALL 9 TABLES ARE NOW FULLY CONNECTED TO YOUR CODE!**

---

## 🔍 Next: View Tables with MCP

To actually query and see your Supabase tables using MCP, follow these steps:

1. **Get your service role key** from Supabase dashboard
2. **Install Supabase MCP** (see instructions below)
3. **Query your database** through Cursor AI

See `SUPABASE_MCP_INSTALL.md` for detailed MCP setup instructions.

---

## ✨ Quick Test Commands

Once you have Supabase MCP installed, you can ask:

```
"Show me all tables in my Supabase database"
"Query the lessons table"
"Count how many users are in the database"
"Show the achievements table structure"
"Get the latest 5 news articles"
```

---

**All tables are connected and ready to use! 🚀**
