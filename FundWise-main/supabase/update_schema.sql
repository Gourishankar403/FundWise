-- ============================================
-- MUTUAL FUND TABLE UPDATES
-- Run this in Supabase SQL Editor
-- ============================================

-- Add last_nav_date column to track when the fund's NAV was last updated
-- This helps identify closed/inactive funds
ALTER TABLE mutual_funds ADD COLUMN IF NOT EXISTS last_nav_date DATE;
ALTER TABLE mutual_funds ADD COLUMN IF NOT EXISTS last_nav DECIMAL(15, 6);

-- Update is_active based on NAV data we already have
-- Funds that returned no NAV data or have very old NAV dates are likely closed
UPDATE mutual_funds mf
SET 
  last_nav_date = nav.latest_date,
  last_nav = nav.latest_nav
FROM (
  SELECT DISTINCT ON (scheme_code) 
    scheme_code, 
    nav_date as latest_date,
    nav as latest_nav
  FROM mutual_fund_nav
  ORDER BY scheme_code, nav_date DESC
) nav
WHERE mf.scheme_code = nav.scheme_code;

-- Mark funds as inactive if their last NAV is older than 6 months
-- These are likely closed/merged funds
UPDATE mutual_funds
SET is_active = false, is_tracked = false
WHERE last_nav_date IS NOT NULL 
  AND last_nav_date < CURRENT_DATE - INTERVAL '6 months';

-- Also mark funds as inactive if they were tracked but never returned NAV data
-- (meaning the API returned no data for them)
UPDATE mutual_funds
SET is_active = false, is_tracked = false
WHERE is_tracked = true
  AND last_nav_date IS NULL
  AND scheme_code NOT IN (SELECT DISTINCT scheme_code FROM mutual_fund_nav);

-- Create RLS policy to allow service role full access to mutual_funds
-- (needed for edge functions to update is_active, last_nav, etc.)
DO $$
BEGIN
  -- Allow service role to update mutual_funds
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'mutual_funds' AND policyname = 'Service role can manage mutual funds'
  ) THEN
    CREATE POLICY "Service role can manage mutual funds" ON mutual_funds
      FOR ALL USING (auth.role() = 'service_role');
  END IF;
  
  -- Allow service role to manage NAV data
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'mutual_fund_nav' AND policyname = 'Service role can manage NAV data'
  ) THEN
    CREATE POLICY "Service role can manage NAV data" ON mutual_fund_nav
      FOR ALL USING (auth.role() = 'service_role');
  END IF;
END $$;

-- ============================================
-- USEFUL QUERIES
-- ============================================

-- Check how many active vs inactive funds
-- SELECT 
--   is_active, 
--   COUNT(*) as count 
-- FROM mutual_funds 
-- GROUP BY is_active;

-- Check how many NAV records we have
-- SELECT COUNT(*) FROM mutual_fund_nav;

-- View active funds with latest NAV
-- SELECT 
--   mf.scheme_code,
--   mf.scheme_name,
--   mf.last_nav,
--   mf.last_nav_date,
--   mf.is_active,
--   mf.is_tracked
-- FROM mutual_funds mf
-- WHERE mf.is_active = true AND mf.last_nav IS NOT NULL
-- ORDER BY mf.scheme_name
-- LIMIT 50;

-- Search for a specific fund
-- SELECT * FROM mutual_funds WHERE scheme_name ILIKE '%axis bluechip%';
