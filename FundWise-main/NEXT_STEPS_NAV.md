# NAV Update - Next Steps

## ✅ Cron Job is Running!
Your cron job runs successfully every day at 11:30 PM UTC (5:00 AM IST).
Last run: Feb 22, 2026 at 23:30 UTC - Status: **succeeded**

## 🔍 But NAVs Aren't Updating - Check These

### 1. Check Edge Function Logs
Go to: **Supabase Dashboard → Edge Functions → bulk-update-nav-runner → Logs**

Look for:
- Any error messages
- "No more funds to process" (means no tracked funds)
- "Total processed: 0" (means no tracked funds)

### 2. Check if you have tracked funds
```sql
SELECT COUNT(*) as tracked_count
FROM mutual_funds
WHERE is_tracked = true AND is_active = true;
```

**If this returns 0, that's your problem!** You need to mark funds as tracked.

### 3. Check if mutual_funds table has data
```sql
SELECT COUNT(*) as total_funds FROM mutual_funds;
```

If this is 0 or very low, you need to sync all funds first.

### 4. Check latest NAV updates
```sql
SELECT 
  scheme_code,
  scheme_name,
  last_nav,
  last_nav_date,
  updated_at
FROM mutual_funds
WHERE last_nav IS NOT NULL
ORDER BY updated_at DESC
LIMIT 10;
```

Check if `last_nav_date` is recent.

## 🎯 Most Likely Issue: No Tracked Funds

If you have 0 tracked funds, the edge function runs but does nothing.

### Solution 1: Mark ALL funds as tracked
```sql
UPDATE mutual_funds 
SET is_tracked = true, is_active = true;
```

### Solution 2: Mark specific funds as tracked
```sql
-- Mark only funds that users have invested in
UPDATE mutual_funds 
SET is_tracked = true, is_active = true
WHERE scheme_code IN (
  SELECT DISTINCT fund_scheme_code 
  FROM portfolio_holdings
);
```

### Solution 3: Mark top 1000 popular funds
```sql
UPDATE mutual_funds 
SET is_tracked = true, is_active = true
WHERE scheme_code IN (
  SELECT scheme_code 
  FROM mutual_funds 
  ORDER BY scheme_code 
  LIMIT 1000
);
```

## 🚀 After Marking Funds as Tracked

Manually trigger the update to test:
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

Then check the Edge Function logs to see it processing funds.

Wait 2-3 minutes, then verify NAVs updated:
```sql
SELECT COUNT(*) FROM mutual_fund_nav 
WHERE nav_date >= CURRENT_DATE - INTERVAL '1 day';
```

## 📊 Alternative: Check if Edge Functions are Deployed

Go to: **Supabase Dashboard → Edge Functions**

You should see:
- ✅ bulk-update-nav-runner
- ✅ bulk-update-nav

If missing, deploy them:
```bash
cd supabase/functions
supabase functions deploy bulk-update-nav-runner
supabase functions deploy bulk-update-nav
```

## 🔧 Summary

Your cron job works perfectly. The issue is likely:
1. **No tracked funds** (most likely) - Mark funds as `is_tracked = true`
2. **Edge function not deployed** - Deploy the functions
3. **Edge function has errors** - Check the logs

Run the SQL queries above and tell me what you find!
