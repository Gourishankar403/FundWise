-- ============================================
-- Schema V2: Add previous_nav for daily change tracking
-- Run this in Supabase SQL Editor
-- ============================================

-- Add previous_nav column to track yesterday's NAV
ALTER TABLE mutual_funds ADD COLUMN IF NOT EXISTS previous_nav DECIMAL(15, 6);

-- Populate previous_nav from existing data where possible
-- Copy current last_nav as previous_nav (we'll have real deltas after next bulk update)
UPDATE mutual_funds
SET previous_nav = last_nav
WHERE last_nav IS NOT NULL AND previous_nav IS NULL;

-- Create index for faster search with ranking
CREATE INDEX IF NOT EXISTS idx_mutual_funds_search 
ON mutual_funds (is_active, scheme_name)
WHERE is_active = true;

-- Create index for NAV history lookups
CREATE INDEX IF NOT EXISTS idx_mutual_fund_nav_scheme_date
ON mutual_fund_nav (scheme_code, nav_date DESC);
