# Supabase Quick Start - TL;DR

## 🚀 Quick Setup (5 minutes)

### 1. Get Supabase Credentials
```
1. Go to https://supabase.com
2. Create a new project
3. Go to Settings → API
4. Copy URL and anon key
```

### 2. Add to .env File
```env
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxxxxxxx
```

### 3. Run Database Setup
```sql
-- In Supabase SQL Editor:
-- 1. Copy supabase/schema.sql → Run
-- 2. Copy supabase/seed.sql → Run
```

### 4. Test It
```bash
npm start
# Sign up in the app
# Check Supabase dashboard → Authentication → Users
```

## 📦 What's Included

### ✅ Already Installed
- `@supabase/supabase-js` - Supabase client
- `@react-native-async-storage/async-storage` - Persistent storage
- `react-native-url-polyfill` - URL support

### ✅ Already Created

**Configuration:**
- `src/lib/supabase.ts` - Supabase client setup
- `.env` - Environment variables
- `.env.example` - Template for env vars

**Services (Backend API):**
- `src/services/authService.ts` - Sign up, sign in, sign out
- `src/services/lessonsService.ts` - Fetch lessons, mark complete
- `src/services/newsService.ts` - Get news articles
- `src/services/portfolioService.ts` - Manage stock portfolio

**React Hooks (Easy to use):**
- `src/hooks/useAuth.ts` - Authentication hooks
- `src/hooks/useLessons.ts` - Lesson data hooks
- `src/hooks/useNews.ts` - News data hooks
- `src/hooks/usePortfolio.ts` - Portfolio hooks

**State Management:**
- `src/store/userStore.ts` - Global user state (Updated for Supabase)

**Database:**
- `supabase/schema.sql` - All table definitions
- `supabase/seed.sql` - Sample data (5 lessons, 2 quizzes, 5 news, 8 achievements)

## 🎯 How to Use in Your Screens

### Authentication Example

```typescript
import { useAuth } from '../hooks/useAuth';

function LoginScreen() {
  const { signIn, loading, error } = useAuth();

  const handleLogin = async () => {
    const result = await signIn('user@example.com', 'password123');
    if (result.success) {
      // Navigate to home
    }
  };

  return <Button onPress={handleLogin} disabled={loading} />;
}
```

### Fetch Lessons Example

```typescript
import { useLessonsWithProgress } from '../hooks/useLessons';

function LessonsScreen() {
  const { lessons, isLoading } = useLessonsWithProgress();

  if (isLoading) return <Loading />;

  return lessons?.map(lesson => (
    <LessonCard 
      key={lesson.id} 
      title={lesson.title}
      completed={lesson.progress?.completed}
    />
  ));
}
```

### Complete Lesson Example

```typescript
import { useCompleteLesson } from '../hooks/useLessons';

function LessonScreen({ lessonId, xpReward }) {
  const completeLesson = useCompleteLesson();

  const handleComplete = () => {
    completeLesson.mutate({ 
      lessonId, 
      score: 100, 
      xpReward 
    });
  };

  return <Button onPress={handleComplete} />;
}
```

### Portfolio Example

```typescript
import { usePortfolio, useAddToPortfolio } from '../hooks/usePortfolio';

function PortfolioScreen() {
  const { portfolio, isLoading } = usePortfolio();
  const addStock = useAddToPortfolio();

  const handleAddStock = () => {
    addStock.mutate({
      stockSymbol: 'RELIANCE',
      stockName: 'Reliance Industries',
      quantity: 10,
      purchasePrice: 2400
    });
  };

  return portfolio?.map(item => (
    <StockCard key={item.id} {...item} />
  ));
}
```

### News Example

```typescript
import { useLatestNews } from '../hooks/useNews';

function NewsScreen() {
  const { news, isLoading } = useLatestNews(5);

  return news?.map(article => (
    <NewsCard key={article.id} {...article} />
  ));
}
```

## 🎨 Database Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `users` | User profiles | name, xp, streak, level |
| `lessons` | Learning content | title, category, difficulty, content |
| `user_progress` | Track completion | user_id, lesson_id, completed, score |
| `quizzes` | Quiz questions | lesson_id, questions, passing_score |
| `quiz_results` | User quiz scores | user_id, quiz_id, score, passed |
| `news_articles` | Financial news | title, summary, content, category |
| `user_portfolio` | Stock holdings | stock_symbol, quantity, purchase_price |
| `achievements` | Achievement definitions | name, description, xp_reward |
| `user_achievements` | Unlocked achievements | user_id, achievement_id |

## 🔐 Security (Already Set Up)

✅ **Row Level Security (RLS)** - Users can only see their own data  
✅ **JWT Authentication** - Secure token-based auth  
✅ **Environment Variables** - Secrets protected  
✅ **Public Tables** - Lessons, news, and achievements are public  

## 🔧 Install Supabase MCP (Optional but Cool!)

This lets you manage Supabase through Cursor AI.

1. Open Cursor Settings (Ctrl+Shift+P → "Cursor Settings")
2. Find MCP section
3. Add this:

```json
{
  "supabase": {
    "command": "npx",
    "args": ["-y", "@supabase/mcp-server-supabase"],
    "env": {
      "SUPABASE_URL": "your-project-url",
      "SUPABASE_SERVICE_ROLE_KEY": "your-service-role-key"
    }
  }
}
```

4. Get service role key from Supabase Settings → API
5. Restart Cursor

Then you can ask AI to:
- Query your database
- Add/update data
- Check table schemas
- Run SQL commands

## 📝 Quick Commands

```bash
# Start development server
npm start

# Check if packages are installed
npm list @supabase/supabase-js

# Clear cache if having issues
npx expo start --clear
```

## 🆘 Troubleshooting

**Problem:** "Missing Supabase environment variables"  
**Fix:** Check `.env` file exists and has correct values. Restart `npm start`.

**Problem:** User authenticated but no profile  
**Fix:** Make sure `schema.sql` was run. Check Supabase dashboard → Table Editor → users table exists.

**Problem:** Can't sign up  
**Fix:** Check Supabase dashboard → Authentication → Providers → Email is enabled.

**Problem:** Database queries return empty  
**Fix:** Run `seed.sql` to populate sample data.

## ✨ Sample Data Included

After running `seed.sql`, you'll have:

- **5 Lessons**: Intro to Finance, Stocks, Mutual Funds, Compounding, Risk & Return
- **2 Quizzes**: Finance Quiz, Stocks Quiz
- **5 News Articles**: Market updates, RBI news, Tech stocks, Gold, Mutual funds
- **8 Achievements**: First Steps, Knowledge Seeker, Quiz Master, etc.

## 🎯 Next Steps

1. ✅ Set up `.env` with your credentials
2. ✅ Run `schema.sql` in Supabase
3. ✅ Run `seed.sql` to add sample data
4. ✅ Test sign up in your app
5. ✅ Update your screens to use the hooks
6. 🔜 Customize lessons and content
7. 🔜 Add more features (real stock prices, achievements, etc.)
8. 🔜 Deploy your app!

## 📚 Full Documentation

For detailed setup, see `SUPABASE_SETUP.md`

---

**Need help?** Check the Supabase docs or ask in the Supabase Discord!
