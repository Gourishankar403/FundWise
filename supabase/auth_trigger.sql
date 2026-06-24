-- ============================================
-- AUTO-CREATE USER PROFILE ON SIGNUP
-- Run this in Supabase SQL Editor to fix "Database error saving new user"
-- ============================================
-- This trigger automatically creates a profile in public.users
-- when a new user signs up in auth.users (bypasses RLS)

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  BEGIN
    INSERT INTO public.users (id, email, name, xp, streak, level, coins)
    VALUES (
      NEW.id,
      NEW.email,
      COALESCE(
        NEW.raw_user_meta_data->>'name',
        NEW.raw_user_meta_data->>'full_name',
        split_part(NEW.email, '@', 1)
      ),
      0,
      0,
      1,
      0
    )
    ON CONFLICT (id) DO NOTHING;  -- In case profile already exists
  EXCEPTION WHEN OTHERS THEN
    -- Never block auth signup if profile insert fails.
    RAISE LOG 'handle_new_user failed for %: %', NEW.id, SQLERRM;
  END;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if it exists (to avoid duplicates)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create the trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
