-- ============================================
-- CRON JOB SETUP FOR DAILY NAV UPDATES
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable pg_cron extension (should already be enabled in Supabase)
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Grant usage to postgres user
GRANT USAGE ON SCHEMA cron TO postgres;

-- ============================================
-- OPTION 1: Using pg_net to call Edge Function (Recommended)
-- This calls your edge function every day at 9:00 AM IST (3:30 AM UTC)
-- ============================================

-- First, enable pg_net extension for HTTP calls
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Create the cron job to call the edge function
-- 9:00 AM IST = 3:30 AM UTC
SELECT cron.schedule(
  'daily-nav-update',                           -- Job name
  '30 3 * * *',                                 -- Cron expression: 3:30 AM UTC = 9:00 AM IST
  $$
  SELECT net.http_post(
    url := '<YOUR_SUPABASE_PROJECT_URL>/functions/v1/update-nav',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer <YOUR_SUPABASE_ANON_KEY>'
    ),
    body := '{}'::jsonb
  ) AS request_id;
  $$
);

-- ============================================
-- DAILY BULK NAV JOB (ALL FUNDS, BATCHED)
-- Runs the bulk-update-nav-runner edge function once per day
-- to iterate through ALL tracked funds using the paginated
-- bulk-update-nav function.
--
-- 5:00 AM IST = 11:30 PM UTC (previous day)
-- Cron expression: '30 23 * * *'
-- ============================================

SELECT cron.schedule(
  'daily-bulk-nav-update',                      -- Job name
  '30 23 * * *',                                -- 11:30 PM UTC = 5:00 AM IST
  $$
  SELECT net.http_post(
    url := '<YOUR_SUPABASE_PROJECT_URL>/functions/v1/bulk-update-nav-runner',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer <YOUR_SUPABASE_ANON_KEY>'
    ),
    body := '{}'::jsonb
  ) AS request_id;
  $$
);

-- ============================================
-- OPTION 2: Alternative - Direct Database Function
-- If you prefer to run the logic directly in the database
-- (Less recommended as it can't use advanced retry logic)
-- ============================================

-- You can create a database function that updates NAVs directly
-- But this requires storing data differently. Edge function is better.

-- ============================================
-- USEFUL CRON COMMANDS
-- ============================================

-- View all scheduled jobs:
-- SELECT * FROM cron.job;

-- View job run history:
-- SELECT * FROM cron.job_run_details ORDER BY start_time DESC LIMIT 20;

-- Unschedule a job:
-- SELECT cron.unschedule('daily-nav-update');

-- Reschedule (e.g., to run at 9:30 AM IST = 4:00 AM UTC):
-- SELECT cron.schedule('daily-nav-update', '0 4 * * *', $$ ... $$);

-- ============================================
-- TEST THE SETUP
-- ============================================

-- You can manually test by running:
-- SELECT net.http_post(
--   url := '<YOUR_SUPABASE_PROJECT_URL>/functions/v1/update-nav',
--   headers := jsonb_build_object(
--     'Content-Type', 'application/json',
--     'Authorization', 'Bearer <YOUR_SUPABASE_ANON_KEY>'
--   ),
--   body := '{}'::jsonb
-- );

-- ============================================
-- NOTES
-- ============================================

-- 1. Replace <YOUR_SUPABASE_PROJECT_URL> with your actual Supabase URL
--    Example: https://abcdefghij.supabase.co
--
-- 2. Replace <YOUR_SUPABASE_ANON_KEY> with your actual anon key
--    You can find this in: Supabase Dashboard > Settings > API
--
-- 3. The cron expression '30 3 * * *' means:
--    - 30: minute 30
--    - 3: hour 3 (3 AM UTC)
--    - * * *: every day, every month, every day of week
--
--    Since IST is UTC+5:30, 3:30 AM UTC = 9:00 AM IST
--
-- 4. You can modify the schedule as needed:
--    - '0 4 * * *' = 9:30 AM IST
--    - '0 3 * * 1-5' = 8:30 AM IST, weekdays only
--
-- 5. Mutual fund NAVs are typically published by AMCs around 10-11 PM IST
--    on the previous trading day. Running at 9 AM gives enough buffer.
