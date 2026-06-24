# Fix NAV Auto-Update Issue

## The Problem
Your NAVs aren't updating daily because the pg_cron job isn't configured in Supabase.

## The Solution - Run This SQL in Supabase

Go to your Supabase Dashboard → SQL Editor and run:

### 1. Check if the cron job exists
```sql
SELECT * FROM cron.job;
```

If you don't see `daily-bulk-nav-update`, it's not set up.

### 2. Set up the cron job (REPLACE THE PLACEHOLDERS!)

```sql
-- Enable extensions (if not already enabled)
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Schedule the daily bulk NAV update at 5:00 AM IST (11:30 PM UTC previous day)
SELECT cron.schedule(
  'daily-bulk-nav-update',
  '30 23 * * *',
  $$
  SELECT net.http_post(
    url := 'https://pvzgourpaesbvtjclpvk.supabase.co/functions/v1/bulk-update-nav-runner',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ',
      'apikey', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ'
    ),
    body := '{}'::jsonb
  ) AS request_id;
  $$
);
```

### 3. Verify it's scheduled
```sql
SELECT * FROM cron.job;
```

You should see:
- jobname: `daily-bulk-nav-update`
- schedule: `30 23 * * *`
- active: `true`

### 4. Check when it last ran
```sql
SELECT * FROM cron.job_run_details 
ORDER BY start_time DESC 
LIMIT 10;
```

### 5. Test it manually RIGHT NOW
```sql
SELECT net.http_post(
  url := 'https://pvzgourpaesbvtjclpvk.supabase.co/functions/v1/bulk-update-nav-runner',
  headers := jsonb_build_object(
    'Content-Type', 'application/json',
    'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ',
    'apikey', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ'
  ),
  body := '{}'::jsonb
);
```

This will trigger the NAV update immediately. Check the Supabase Edge Functions logs to see it running.

## What Happens Daily

Every day at 5:00 AM IST:
1. pg_cron triggers `bulk-update-nav-runner` edge function
2. Runner calls `bulk-update-nav` in batches (1000 funds at a time)
3. Each batch fetches NAVs from MFAPI.in and stores in database
4. Process repeats until all tracked funds are updated

## Delete the Windows Scripts (Optional)

You can safely delete these files - they're not needed:
- `scripts/bulk-nav-update.ps1`
- `scripts/setup-bulk-nav-schedule.ps1`

Everything runs on Supabase automatically!
