# Debug NAV Update Issue

## ✅ Good News
Your cron job IS scheduled! (jobid: 3, runs at 11:30 PM UTC = 5:00 AM IST)

## 🔍 Now Check These Things

### 1. Check if the cron job has been running
```sql
SELECT * FROM cron.job_run_details 
WHERE jobid = 3
ORDER BY start_time DESC 
LIMIT 10;
```

Look for:
- **status**: Should be 'succeeded' or 'failed'
- **return_message**: Error details if it failed
- **start_time**: When it last ran

### 2. Check if edge function is deployed
Go to: Supabase Dashboard → Edge Functions

You should see:
- ✅ `bulk-update-nav-runner`
- ✅ `bulk-update-nav`

If they're missing, deploy them:
```bash
supabase functions deploy bulk-update-nav-runner
supabase functions deploy bulk-update-nav
```

### 3. Check edge function logs
Go to: Supabase Dashboard → Edge Functions → bulk-update-nav-runner → Logs

Look for errors or see if it's even being called.

### 4. Test the edge function manually
Run this in SQL Editor:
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

Or use curl:
```bash
curl -X POST https://pvzgourpaesbvtjclpvk.supabase.co/functions/v1/bulk-update-nav-runner \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 5. Check if you have tracked funds
```sql
SELECT COUNT(*) as tracked_funds
FROM mutual_funds
WHERE is_tracked = true AND is_active = true;
```

If this returns 0, you need to mark some funds as tracked:
```sql
-- Mark all funds as tracked (or just specific ones)
UPDATE mutual_funds 
SET is_tracked = true, is_active = true
WHERE scheme_code IN ('119551', '125497', '118989'); -- Add your fund codes
```

### 6. Check latest NAV data
```sql
SELECT 
  mf.scheme_code,
  mf.scheme_name,
  mf.last_nav,
  mf.last_nav_date,
  mf.updated_at
FROM mutual_funds mf
WHERE mf.is_tracked = true
ORDER BY mf.updated_at DESC
LIMIT 10;
```

Check if `last_nav_date` is recent (today or yesterday).

## 🎯 Most Likely Issues

1. **Edge functions not deployed** - Deploy them using Supabase CLI
2. **No tracked funds** - Mark funds as `is_tracked = true`
3. **Cron job failing silently** - Check `cron.job_run_details` for errors
4. **Edge function errors** - Check Edge Function logs in dashboard

## 📝 Quick Fix

If nothing is working, try this complete reset:

```sql
-- 1. Mark some funds as tracked
UPDATE mutual_funds 
SET is_tracked = true, is_active = true
LIMIT 1000;

-- 2. Manually trigger the update
SELECT net.http_post(
  url := 'https://pvzgourpaesbvtjclpvk.supabase.co/functions/v1/bulk-update-nav-runner',
  headers := jsonb_build_object(
    'Content-Type', 'application/json',
    'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ',
    'apikey', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ'
  ),
  body := '{}'::jsonb
);

-- 3. Wait 2-3 minutes, then check if NAVs updated
SELECT COUNT(*) FROM mutual_fund_nav WHERE nav_date = CURRENT_DATE;
```
