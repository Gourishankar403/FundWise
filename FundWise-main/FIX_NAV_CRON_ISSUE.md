# NAV Cron Issue - Root Cause Found

## 🔍 The Problem
You have 8,371 tracked funds, but the cron job at 5:00 AM IST is NOT updating them.
NAVs only update when you manually refresh in the app.

Evidence:
- Cron runs at 11:30 PM UTC (5:00 AM IST)
- But NAVs updated at 06:50 AM and 11:53 AM (manual refreshes)
- Most NAVs are from Feb 20 (3 days old!)

## 🎯 Root Cause
The edge function `bulk-update-nav-runner` is being called by cron, but it's likely:
1. **Failing silently** (error in the edge function)
2. **Not deployed** (edge function doesn't exist)
3. **Timing out** (8,371 funds is a lot!)

## 🔧 Solution

### Step 1: Check Edge Function Logs
Go to: **Supabase Dashboard → Edge Functions → bulk-update-nav-runner → Logs**

Filter by date: Feb 22-23, 2026 around 11:30 PM UTC

Look for:
- ❌ Errors
- ⏱️ Timeouts
- 📊 "Total processed: 0"
- ✅ "Total processed: 8371"

### Step 2: Check if Edge Functions are Deployed
Go to: **Supabase Dashboard → Edge Functions**

You should see:
- bulk-update-nav-runner
- bulk-update-nav

If they're missing, deploy them:
```bash
cd C:\Users\HP\Desktop\Projects\FundWise
supabase functions deploy bulk-update-nav-runner
supabase functions deploy bulk-update-nav
```

### Step 3: Test Manually and Watch Logs
Run this SQL and immediately check the Edge Function logs:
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

Watch the logs in real-time. You should see:
```
🚀 Starting full bulk NAV run via bulk-update-nav...
📦 Calling bulk-update-nav with offset=0, limit=1000
✅ Batch done: processed=950, failed=50, offset=0, hasMore=true
📦 Calling bulk-update-nav with offset=1000, limit=1000
...
```

### Step 4: Check pg_net Response
The cron job calls the edge function via `net.http_post`, but it doesn't wait for the response.

Check if pg_net is storing the response:
```sql
SELECT * FROM net._http_response 
ORDER BY created DESC 
LIMIT 10;
```

Look for responses from the bulk-update-nav-runner calls.

## 🚨 Most Likely Issues

### Issue 1: Edge Function Not Deployed
**Symptom:** Cron succeeds but nothing happens
**Fix:** Deploy the edge functions
```bash
supabase functions deploy bulk-update-nav-runner
supabase functions deploy bulk-update-nav
```

### Issue 2: Edge Function Timeout
**Symptom:** Function starts but doesn't finish all 8,371 funds
**Fix:** The function should handle this with batching, but check logs

### Issue 3: MFAPI Rate Limiting
**Symptom:** First few batches work, then all fail
**Fix:** Increase delay between batches in `bulk-update-nav-runner/index.ts`

### Issue 4: Missing apikey Header
**Symptom:** 401 Unauthorized errors in logs
**Fix:** Update cron job to include apikey header

Try this updated cron job:
```sql
-- First, unschedule the old one
SELECT cron.unschedule('daily-bulk-nav-update');

-- Create new one with apikey header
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

## 📊 Verify After Fix

After deploying/fixing, wait for next cron run (or trigger manually), then check:

```sql
-- Check how many NAVs updated today
SELECT COUNT(*) FROM mutual_fund_nav 
WHERE nav_date = CURRENT_DATE;

-- Check recent updates
SELECT 
  COUNT(*) as updated_count,
  DATE(updated_at) as update_date
FROM mutual_funds
WHERE updated_at >= CURRENT_DATE - INTERVAL '2 days'
GROUP BY DATE(updated_at)
ORDER BY update_date DESC;
```

You should see ~8,000 funds updated after the cron runs.

## 🎯 Action Items

1. **Check Edge Function logs** (most important!)
2. **Verify edge functions are deployed**
3. **Test manually and watch logs**
4. **Check pg_net responses**
5. **Update cron job with apikey header if needed**

Tell me what you find in the Edge Function logs!
