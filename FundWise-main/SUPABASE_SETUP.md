# Supabase Setup Guide for Fundlingo3

This guide will help you set up Supabase backend for your Fundlingo3 app.

## Prerequisites

- A Supabase account (sign up at https://supabase.com)
- Node.js and npm installed
- React Native development environment set up

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in:
   - Project name: `fundlingo` (or any name you prefer)
   - Database password: (choose a strong password and save it)
   - Region: Choose closest to your users
4. Click "Create new project" and wait for setup to complete (~2 minutes)

## Step 2: Get Your API Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (under Project API keys)

## Step 3: Configure Environment Variables

1. Open the `.env` file in your project root
2. Replace the placeholder values with your actual credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 4: Set Up Database Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New query**
3. Copy the entire contents of `supabase/schema.sql` file
4. Paste it into the SQL editor
5. Click **Run** to execute the script

This will create all necessary tables:
- `users` - User profiles
- `lessons` - Learning content
- `user_progress` - Track lesson completion
- `quizzes` - Quiz questions
- `quiz_results` - Quiz scores
- `news_articles` - Financial news
- `user_portfolio` - Stock portfolio
- `achievements` - User achievements
- `user_achievements` - Unlocked achievements

## Step 5: Seed Database with Sample Data

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New query**
3. Copy the entire contents of `supabase/seed.sql` file
4. Paste it into the SQL editor
5. Click **Run** to execute the script

This will populate your database with:
- 5 sample lessons
- 2 sample quizzes
- 5 news articles
- 8 achievements

## Step 6: Configure Authentication

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Make sure **Email** is enabled (it should be by default)
3. Configure email settings:
   - Go to **Authentication** → **Email Templates**
   - Customize confirmation and password reset emails if needed
4. (Optional) Set up additional providers like Google, Apple, etc.

## Step 7: Test the Connection

1. Make sure your environment variables are set correctly
2. Run your app:
   ```bash
   npm start
   ```
3. Try signing up a new user through the app
4. Check Supabase dashboard → **Authentication** → **Users** to see if the user was created

## Step 8: Install Supabase MCP (Model Context Protocol)

The Supabase MCP allows you to manage your Supabase backend through Cursor AI.

### Installation Steps:

1. Open Cursor Settings:
   - Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
   - Type "Cursor Settings" and select it
   - OR go to File → Preferences → Cursor Settings

2. Navigate to MCP Servers section:
   - Look for "MCP" or "Model Context Protocol" settings
   - Click "Add MCP Server"

3. Add Supabase MCP:
   ```json
   {
     "supabase": {
       "command": "npx",
       "args": ["-y", "@supabase/mcp-server-supabase"],
       "env": {
         "SUPABASE_URL": "https://your-project-url.supabase.co",
         "SUPABASE_SERVICE_ROLE_KEY": "your-service-role-key-here"
       }
     }
   }
   ```

4. Get your Service Role Key:
   - Go to Supabase dashboard → Settings → API
   - Copy the **service_role** key (⚠️ Keep this secret!)
   - Replace `your-service-role-key-here` with the actual key

5. Save and restart Cursor

### What Can You Do with Supabase MCP?

Once installed, you can ask the AI to:
- Query your database tables
- Insert, update, or delete data
- Check authentication status
- View table schemas
- Run SQL queries
- Manage your backend without leaving the editor!

## Step 9: Create Your First User

You can create test users in several ways:

### Option 1: Through the App
1. Run your app
2. Go to Welcome/Onboarding screen
3. Sign up with email and password

### Option 2: Through Supabase Dashboard
1. Go to **Authentication** → **Users**
2. Click **Add user** → **Create new user**
3. Enter email and password
4. Click **Create user**

### Option 3: Using SQL
```sql
-- First create auth user (this will automatically trigger user profile creation)
-- You can do this through Supabase dashboard Authentication section
-- OR run this in SQL Editor with service role:

INSERT INTO auth.users (email, encrypted_password, email_confirmed_at, raw_user_meta_data)
VALUES (
  'test@example.com',
  crypt('password123', gen_salt('bf')),
  NOW(),
  '{"name": "Test User"}'::jsonb
);
```

## Step 10: Add Sample Portfolio Data (Optional)

After creating a user, you can add sample portfolio data:

1. Get your user ID from **Authentication** → **Users** (copy the UUID)
2. Go to **SQL Editor**
3. Run:

```sql
-- Replace 'YOUR-USER-UUID' with your actual user ID
INSERT INTO user_portfolio (user_id, stock_symbol, stock_name, quantity, purchase_price, current_price)
VALUES 
  ('YOUR-USER-UUID', 'RELIANCE', 'Reliance Industries', 10, 2400.00, 2450.00),
  ('YOUR-USER-UUID', 'TCS', 'Tata Consultancy Services', 5, 3500.00, 3600.00),
  ('YOUR-USER-UUID', 'INFY', 'Infosys', 15, 1400.00, 1450.00),
  ('YOUR-USER-UUID', 'HDFCBANK', 'HDFC Bank', 8, 1600.00, 1650.00);
```

## Architecture Overview

### Frontend (React Native)
- `src/lib/supabase.ts` - Supabase client configuration
- `src/services/authService.ts` - Authentication methods
- `src/services/lessonsService.ts` - Lessons CRUD operations
- `src/services/newsService.ts` - News articles operations
- `src/services/portfolioService.ts` - Portfolio management
- `src/store/userStore.ts` - Global user state (Zustand)

### Backend (Supabase)
- **Authentication** - Email/password auth with JWT tokens
- **Database** - PostgreSQL with Row Level Security
- **Storage** - (Future) For images and media
- **Real-time** - (Future) Live updates for market data

## Security Features

1. **Row Level Security (RLS)** - Users can only access their own data
2. **Authentication** - Secure JWT-based auth
3. **Environment Variables** - Secrets kept out of code
4. **API Keys** - Separate anon and service role keys

## Common Issues & Solutions

### Issue: "Missing Supabase environment variables"
**Solution:** Make sure your `.env` file exists and has the correct values. Restart your development server after adding env variables.

### Issue: "Failed to fetch user profile"
**Solution:** Make sure you ran the schema.sql and that the `users` table exists. Check if RLS policies are set up correctly.

### Issue: Auth works but user profile is null
**Solution:** The user profile is created automatically when you sign up through the app. If signing up through dashboard, you need to manually insert into the `users` table.

### Issue: Cannot connect to Supabase
**Solution:** 
1. Check if your project URL is correct
2. Verify your anon key is correct
3. Make sure your project is not paused (free tier pauses after inactivity)

## Next Steps

1. **Customize the Schema** - Add more tables as needed
2. **Set Up Storage** - For profile pictures, lesson images, etc.
3. **Add Real-time** - Subscribe to changes for live updates
4. **Set Up Edge Functions** - For complex backend logic
5. **Add More Auth Providers** - Google, Apple, etc.
6. **Set Up Database Backups** - Configure automatic backups

## Useful Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase React Native Guide](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase MCP](https://github.com/supabase/mcp-server-supabase)

## Support

If you encounter any issues:
1. Check the Supabase dashboard logs
2. Check your React Native logs (`npx expo start`)
3. Verify your environment variables
4. Check the Supabase community forum

Happy coding! 🚀
