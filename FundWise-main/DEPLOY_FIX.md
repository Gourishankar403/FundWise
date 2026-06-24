# Fix NAV Update - Deploy Instructions

## 🔧 What Was Fixed
The edge function was using `SUPABASE_ANON_KEY` which wasn't set. Changed it to use `SUPABASE_SERVICE_ROLE_KEY` instead, which is always available in edge functions.

## 🚀 Deploy the Fix

Run this command in your terminal:

```bash
cd C:\Users\HP\Desktop\Projects\FundWise
supabase functions deploy bulk-update-nav-runner
```

## ✅ Test After Deployment

After deploying, test it manually:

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

Then immediately check the Edge Function logs:
- Go to: Supabase Dashboard → Edge Functions → bulk-update-nav-runner → Logs
- You should see: "🚀 Starting full bulk NAV run..." and batches processing

## 📊 Verify NAVs Updated

Wait 2-3 minutes for it to process all 8,371 funds, then check:

```sql
-- Check how many NAVs updated today
SELECT COUNT(*) FROM mutual_fund_nav 
WHERE nav_date >= CURRENT_DATE;

-- Check recent fund updates
SELECT 
  COUNT(*) as updated_count,
  DATE(updated_at) as update_date
FROM mutual_funds
WHERE updated_at >= CURRENT_DATE - INTERVAL '1 day'
GROUP BY DATE(updated_at)
ORDER BY update_date DESC;
```

You should see ~8,000 funds updated!

## 🎯 What Happens Next

After this fix:
- Tomorrow at 5:00 AM IST, the cron job will run automatically
- All 8,371 tracked funds will get their NAVs updated
- No more manual refreshes needed!

## 🔍 If It Still Doesn't Work

Check the logs again and look for:
- ✅ "Total processed: 8371" (success!)
- ❌ Any new error messages
- ⏱️ Timeout issues (if processing takes too long)

If you see timeout issues, we can optimize the batch size or add more delays.
