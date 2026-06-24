# Daily NAV Update Setup Guide

This guide explains how to set up automatic daily NAV updates for mutual funds using Supabase Edge Functions and pg_cron.

## 📁 Files Created

1. **`supabase/mutual_funds_schema.sql`** - Database tables for storing mutual fund NAV data
2. **`supabase/functions/sync-all-funds/index.ts`** - Edge Function to fetch ALL 37,000+ mutual funds
3. **`supabase/functions/update-nav/index.ts`** - Edge Function that fetches daily NAV from MFAPI.in
4. **`supabase/cron_setup.sql`** - Cron job to run the edge function daily at 9 AM IST

---

## 🚀 Step-by-Step Setup

### Step 1: Create the Database Tables

1. Go to your **Supabase Dashboard**
2. Navigate to **SQL Editor**
3. Copy and paste the entire content of `supabase/mutual_funds_schema.sql`
4. Click **Run** to execute

This creates:
- `mutual_funds` - Master list of all mutual funds (37,000+)
- `mutual_fund_nav` - Daily NAV values
- `nav_update_logs` - Tracks when updates ran
- `user_tracked_funds` - Which funds users are tracking

### Step 2: Deploy the Edge Functions

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project (from project directory)
supabase link --project-ref YOUR_PROJECT_REF

# Deploy both functions
supabase functions deploy sync-all-funds
supabase functions deploy update-nav
```

### Step 3: Sync All 37,000+ Mutual Funds (Run Once)

After deploying, call the `sync-all-funds` function to populate your database with all mutual funds:

```bash
curl -X POST https://YOUR_PROJECT_URL.supabase.co/functions/v1/sync-all-funds \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json"
```

This will insert all 37,000+ mutual fund schemes into your `mutual_funds` table. It only needs to be run once (or periodically to pick up new funds).

### Step 4: Set Up the Daily Cron Job

1. Go to **SQL Editor** in Supabase Dashboard
2. Open `supabase/cron_setup.sql`
3. **Replace the placeholders**:
   - `<YOUR_SUPABASE_PROJECT_URL>` → Your Supabase URL (e.g., `https://abcdefg.supabase.co`)
   - `<YOUR_SUPABASE_ANON_KEY>` → Your anon key from Settings > API
4. Run the SQL

Example with values filled in:
```sql
SELECT cron.schedule(
  'daily-nav-update',
  '30 3 * * *',  -- 9:00 AM IST
  $$
  SELECT net.http_post(
    url := 'https://abcdefg.supabase.co/functions/v1/update-nav',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
    ),
    body := '{}'::jsonb
  ) AS request_id;
  $$
);
```

### Step 4: Test the Setup

**Test the Edge Function manually:**

```bash
curl -X POST https://YOUR_PROJECT_URL.supabase.co/functions/v1/update-nav \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json"
```

Or in SQL Editor:
```sql
SELECT net.http_post(
  url := 'https://YOUR_PROJECT_URL.supabase.co/functions/v1/update-nav',
  headers := jsonb_build_object(
    'Content-Type', 'application/json',
    'Authorization', 'Bearer YOUR_ANON_KEY'
  ),
  body := '{}'::jsonb
);
```

**Check if the job is scheduled:**
```sql
SELECT * FROM cron.job;
```

**Check job run history:**
```sql
SELECT * FROM cron.job_run_details ORDER BY start_time DESC LIMIT 10;
```

**Check NAV update logs:**
```sql
SELECT * FROM nav_update_logs ORDER BY created_at DESC LIMIT 10;
```

---

## 📊 How It Works

### Flow:
1. **9:00 AM IST Daily** - pg_cron triggers the edge function
2. **Edge Function**:
   - Fetches all funds with `is_tracked = true` from `mutual_funds` table
   - Calls MFAPI.in API for each fund's latest NAV
   - Stores NAV in `mutual_fund_nav` table
   - Logs the result in `nav_update_logs`

### MFAPI.in API Endpoints Used:
- `GET /mf/{scheme_code}/latest` - Get latest NAV for a specific scheme

### Rate Limiting:
- Processes 5 funds at a time
- 500ms delay between batches
- 3 retry attempts per fund with exponential backoff

---

## 🔧 Managing Tracked Funds

### Add a fund to track:
```sql
INSERT INTO mutual_funds (scheme_code, scheme_name, scheme_category, is_tracked)
VALUES ('125497', 'Some Fund Name', 'Large Cap', true);
```

### Remove a fund from tracking:
```sql
UPDATE mutual_funds SET is_tracked = false WHERE scheme_code = '125497';
```

### Add fund when user invests (from app):
The `upsert_nav` function automatically adds funds when first NAV is fetched.

---

## 📅 Modifying the Schedule

### Change to 9:30 AM IST:
```sql
SELECT cron.unschedule('daily-nav-update');

SELECT cron.schedule(
  'daily-nav-update',
  '0 4 * * *',  -- 4:00 AM UTC = 9:30 AM IST
  $$ ... $$
);
```

### Weekdays only (skip weekends):
```sql
SELECT cron.schedule(
  'daily-nav-update',
  '30 3 * * 1-5',  -- Mon-Fri only
  $$ ... $$
);
```

### Disable the job temporarily:
```sql
SELECT cron.unschedule('daily-nav-update');
```

---

## 🔍 Querying NAV Data

### Get latest NAV for a fund:
```sql
SELECT * FROM get_latest_nav('119551');
```

### Get NAV history (last 30 days):
```sql
SELECT * FROM get_nav_history('119551', 30);
```

### Get all NAVs for a specific date:
```sql
SELECT mf.scheme_name, nav.nav, nav.nav_date
FROM mutual_fund_nav nav
JOIN mutual_funds mf ON mf.scheme_code = nav.scheme_code
WHERE nav.nav_date = '2026-02-06';
```

---

## ⚠️ Troubleshooting

### Edge function not executing:
1. Check Edge Function logs in Supabase Dashboard
2. Verify the function is deployed: `supabase functions list`
3. Test manually with curl

### Cron job not running:
1. Check if job exists: `SELECT * FROM cron.job;`
2. Check job history: `SELECT * FROM cron.job_run_details ORDER BY start_time DESC;`
3. Verify pg_cron and pg_net extensions are enabled

### NAV not updating:
1. Check `nav_update_logs` for errors
2. Verify `is_tracked = true` for the fund
3. Test MFAPI.in API directly: `curl https://api.mfapi.in/mf/119551/latest`

### Rate limiting issues:
- Increase `delayMs` in edge function (e.g., 1000ms)
- Reduce `batchSize` (e.g., 3)

---

## 📱 Using in Your App

Update your `virtualPortfolioService.ts` to fetch NAV from Supabase instead of directly from MFAPI.in. See `src/services/mutualFundNavService.ts` for the updated service.
