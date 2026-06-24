-- ============================================================
-- Onboarding Migration: Add onboarding tracking fields to users
-- Run this in Supabase SQL Editor
-- ============================================================

-- Add onboarding_completed flag (false by default for new users)
ALTER TABLE users ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT false;

-- Add assessment_completed flag
ALTER TABLE users ADD COLUMN IF NOT EXISTS assessment_completed BOOLEAN DEFAULT false;

-- Add recommended_world_id to track which world was recommended
ALTER TABLE users ADD COLUMN IF NOT EXISTS recommended_world_id UUID REFERENCES worlds(id);

-- Ensure the auth trigger also sets these defaults for new users
-- (Update the existing trigger function if it exists)
CREATE OR REPLACE FUNCTION public.create_user_profile()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, name, xp, streak, level, coins, onboarding_completed, assessment_completed)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    0,
    0,
    1,
    0,
    false,
    false
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Make sure the trigger is attached
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.create_user_profile();
