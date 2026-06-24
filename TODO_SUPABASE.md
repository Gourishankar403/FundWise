# ✅ Supabase Integration Checklist

Use this checklist to set up your Supabase backend step by step.

## 📋 Setup Checklist

### ☐ 1. Create Supabase Project (5 min)
- [ ] Go to https://supabase.com
- [ ] Sign up / Sign in
- [ ] Click "New Project"
- [ ] Name: `fundlingo` (or your choice)
- [ ] Choose strong database password (save it!)
- [ ] Select region (closest to you/users)
- [ ] Wait ~2 minutes for setup

### ☐ 2. Get API Credentials (1 min)
- [ ] In Supabase dashboard, go to Settings → API
- [ ] Copy **Project URL** (looks like: `https://xxxxx.supabase.co`)
- [ ] Copy **anon public** key (under "Project API keys")
- [ ] Keep these safe - you'll need them next

### ☐ 3. Configure Environment Variables (1 min)
- [ ] Open `.env` file in project root
- [ ] Replace `EXPO_PUBLIC_SUPABASE_URL` with your Project URL
- [ ] Replace `EXPO_PUBLIC_SUPABASE_ANON_KEY` with your anon key
- [ ] Save the file
- [ ] Verify `.env` is in `.gitignore` (already done ✓)

### ☐ 4. Set Up Database Schema (2 min)
- [ ] In Supabase dashboard, go to **SQL Editor**
- [ ] Click **New query**
- [ ] Open `supabase/schema.sql` in your project
- [ ] Copy the ENTIRE contents
- [ ] Paste into Supabase SQL Editor
- [ ] Click **Run** (or press Ctrl+Enter)
- [ ] Wait for success message
- [ ] Verify tables created: Go to Table Editor, should see 9 tables

### ☐ 5. Add Sample Data (1 min)
- [ ] In Supabase SQL Editor, click **New query**
- [ ] Open `supabase/seed.sql` in your project
- [ ] Copy the ENTIRE contents
- [ ] Paste into Supabase SQL Editor
- [ ] Click **Run**
- [ ] Wait for success message
- [ ] Verify data: Go to Table Editor → lessons table → should see 5 rows

### ☐ 6. Test Connection (2 min)
- [ ] Make sure your `.env` has correct values
- [ ] Run `npm start` in terminal
- [ ] Open your app in Expo Go or emulator
- [ ] Try signing up with test email (e.g., `test@example.com`)
- [ ] Check Supabase dashboard → Authentication → Users
- [ ] You should see your new user!

### ☐ 7. Verify Everything Works
- [ ] Sign out and sign in again (test auth persistence)
- [ ] Check if lessons load (even if not displayed yet)
- [ ] Check browser console / logs for any errors
- [ ] No errors? You're good! ✨

---

## 🔧 Optional: Install Supabase MCP (5 min)

This lets you manage Supabase through Cursor AI - super useful!

### ☐ 8. Get Service Role Key
- [ ] In Supabase dashboard, go to Settings → API
- [ ] Under "Project API keys", find **service_role** key
- [ ] Click to reveal and copy it
- [ ] ⚠️ **Keep this secret!** It has full database access

### ☐ 9. Configure Cursor MCP
- [ ] Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
- [ ] Type "Preferences: Open User Settings (JSON)"
- [ ] Add this (see `SUPABASE_MCP_INSTALL.md` for details):
  ```json
  {
    "mcpServers": {
      "supabase": {
        "command": "npx",
        "args": ["-y", "@supabase/mcp-server-supabase"],
        "env": {
          "SUPABASE_URL": "your-project-url",
          "SUPABASE_SERVICE_ROLE_KEY": "your-service-role-key"
        }
      }
    }
  }
  ```
- [ ] Replace with your actual URL and service role key
- [ ] Save and restart Cursor
- [ ] Test by asking AI: "Query my Supabase database"

---

## 🎨 Next: Update Your Screens

### ☐ 10. Add Authentication to Welcome Screen
- [ ] Open `src/screens/WelcomeScreen.tsx` or `EnhancedWelcomeScreen.tsx`
- [ ] Import `useAuth` hook: `import { useAuth } from '../hooks/useAuth';`
- [ ] Use the hook: `const { signUp, signIn, loading } = useAuth();`
- [ ] Add sign up form (see `ExampleAuthScreen.tsx` for reference)
- [ ] Test signing up a new user

### ☐ 11. Add Authentication to Onboarding Screen
- [ ] Open `src/screens/OnboardingScreen.tsx`
- [ ] Similar to above, add sign up flow after quiz
- [ ] Collect name, email, password
- [ ] Call `signUp()` on completion

### ☐ 12. Update Home Screen to Show User Data
- [ ] Open `src/screens/EnhancedHomeScreen.tsx`
- [ ] Import `useUserStore`: `import { useUserStore } from '../store/userStore';`
- [ ] Get user: `const { user } = useUserStore();`
- [ ] Display: `user?.name`, `user?.xp`, `user?.level`, `user?.streak`

### ☐ 13. Update Learning Map to Load Lessons
- [ ] Open `src/screens/TreasureMapScreen.tsx` or `LearningMapScreen.tsx`
- [ ] Import hook: `import { useLessonsWithProgress } from '../hooks/useLessons';`
- [ ] Use hook: `const { lessons, isLoading } = useLessonsWithProgress();`
- [ ] Map over `lessons` to display
- [ ] See `ExampleLessonsScreen.tsx` for reference

### ☐ 14. Update Lesson Screen to Mark Complete
- [ ] Open `src/screens/LessonScreen.tsx` or `EnhancedLessonScreen.tsx`
- [ ] Import hook: `import { useCompleteLesson } from '../hooks/useLessons';`
- [ ] Use hook: `const completeLesson = useCompleteLesson();`
- [ ] On lesson complete, call:
  ```typescript
  completeLesson.mutate({ 
    lessonId, 
    score: 100, 
    xpReward: lesson.xp_reward 
  });
  ```

### ☐ 15. Update News Screen to Load Articles
- [ ] Open `src/screens/NewsListScreen.tsx`
- [ ] Import hook: `import { useLatestNews } from '../hooks/useNews';`
- [ ] Use hook: `const { news, isLoading } = useLatestNews();`
- [ ] Map over `news` to display articles

### ☐ 16. Update Portfolio Screen
- [ ] Open `src/screens/PortfolioScreen.tsx`
- [ ] Import hooks: `import { usePortfolio, usePortfolioSummary } from '../hooks/usePortfolio';`
- [ ] Use hooks to display user's portfolio
- [ ] Add functionality to add new stocks

### ☐ 17. Add Profile/Logout Functionality
- [ ] Open `src/screens/ProfileScreen.tsx`
- [ ] Import: `import { useUserStore } from '../store/userStore';`
- [ ] Get logout function: `const { logout } = useUserStore();`
- [ ] Add logout button that calls `await logout()`

---

## 🎯 Testing Checklist

### ☐ 18. Test Authentication Flow
- [ ] Sign up with new email
- [ ] Verify user appears in Supabase dashboard
- [ ] Sign out
- [ ] Sign in with same email
- [ ] Verify you stay logged in after app restart

### ☐ 19. Test Lessons
- [ ] View list of lessons
- [ ] Open a lesson
- [ ] Complete a lesson
- [ ] Verify XP increases
- [ ] Check progress in Supabase Table Editor → user_progress

### ☐ 20. Test News
- [ ] View news list
- [ ] Open a news article
- [ ] Verify all 5 sample articles appear

### ☐ 21. Test Portfolio (if implemented)
- [ ] Add a stock to portfolio
- [ ] Verify it appears in Supabase → user_portfolio table
- [ ] View portfolio summary

---

## 📊 Verification Commands

Run these in Supabase SQL Editor to verify your data:

```sql
-- Check how many lessons exist
SELECT COUNT(*) as lesson_count FROM lessons;
-- Should return: 5

-- Check how many news articles exist
SELECT COUNT(*) as news_count FROM news_articles;
-- Should return: 5

-- Check how many achievements exist
SELECT COUNT(*) as achievement_count FROM achievements;
-- Should return: 8

-- Check how many quizzes exist
SELECT COUNT(*) as quiz_count FROM quizzes;
-- Should return: 2

-- View all users
SELECT id, email, name, xp, level, streak FROM users;

-- View user progress
SELECT u.email, l.title, up.completed, up.score
FROM user_progress up
JOIN users u ON u.id = up.user_id
JOIN lessons l ON l.id = up.lesson_id;
```

---

## 🐛 Troubleshooting

### Problem: "Missing Supabase environment variables"
✅ **Fix:**
- Check `.env` file exists
- Verify values are correct (no quotes needed)
- Restart dev server: Stop terminal, run `npm start` again

### Problem: "Failed to fetch lessons" / Empty data
✅ **Fix:**
- Verify `schema.sql` was run successfully
- Verify `seed.sql` was run successfully
- Check Supabase Table Editor to see if data exists
- Check app console for error messages

### Problem: Sign up works but can't see user data
✅ **Fix:**
- Check if user was created in Supabase Auth
- Check if user profile was created in `users` table
- Verify RLS policies are set up (they're in schema.sql)

### Problem: Can't connect to Supabase
✅ **Fix:**
- Verify SUPABASE_URL is correct
- Verify SUPABASE_ANON_KEY is correct
- Check if project is paused (Supabase free tier pauses after inactivity)
- Check internet connection

### Problem: MCP not working
✅ **Fix:**
- Verify you're using service_role key, not anon key
- Check JSON syntax in settings.json
- Restart Cursor completely
- Check Cursor logs for MCP errors

---

## 📚 Documentation Files

Quick reference for each doc:

| File | What It's For |
|------|---------------|
| `INTEGRATION_COMPLETE.md` | **START HERE** - Overview of everything |
| `SUPABASE_QUICK_START.md` | Quick reference and code examples |
| `SUPABASE_SETUP.md` | Detailed step-by-step guide |
| `SUPABASE_MCP_INSTALL.md` | How to install Supabase MCP in Cursor |
| `TODO_SUPABASE.md` | **This file** - Action checklist |

---

## ✨ You're Done When...

- ✅ You can sign up and sign in
- ✅ User data persists between app restarts
- ✅ Lessons load from Supabase
- ✅ XP increases when completing lessons
- ✅ News articles display from Supabase
- ✅ No errors in console/logs
- ✅ Data appears in Supabase dashboard

---

## 🎉 Celebrate!

Once everything is working, you have:
- 🔐 Full authentication system
- 📚 Dynamic lesson content
- 📰 News article system
- 💼 Portfolio tracking
- 🏆 Progress and XP system
- 🔒 Secure backend with RLS
- ☁️ Cloud database (no more hardcoded data!)

**Now go build something amazing! 🚀**
