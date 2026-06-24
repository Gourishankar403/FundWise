-- ============================================
-- MUTUAL FUND NAV TABLES
-- For storing mutual fund data and NAV history
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. MUTUAL FUNDS TABLE - Master list of mutual funds
CREATE TABLE IF NOT EXISTS mutual_funds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scheme_code TEXT NOT NULL UNIQUE,
  scheme_name TEXT NOT NULL,
  scheme_category TEXT,
  scheme_type TEXT,
  amc_name TEXT,  -- Asset Management Company
  is_active BOOLEAN DEFAULT true,
  is_tracked BOOLEAN DEFAULT false,  -- Whether we're actively tracking this fund
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. MUTUAL FUND NAV TABLE - Daily NAV values
CREATE TABLE IF NOT EXISTS mutual_fund_nav (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scheme_code TEXT NOT NULL REFERENCES mutual_funds(scheme_code) ON DELETE CASCADE,
  nav DECIMAL(15, 6) NOT NULL,
  nav_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(scheme_code, nav_date)  -- Only one NAV per fund per day
);

-- 3. NAV UPDATE LOG - Track when updates ran
CREATE TABLE IF NOT EXISTS nav_update_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  started_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE,
  status TEXT NOT NULL CHECK (status IN ('running', 'success', 'partial', 'failed')),
  funds_updated INTEGER DEFAULT 0,
  funds_failed INTEGER DEFAULT 0,
  error_details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. USER TRACKED FUNDS - Which funds users want us to track
-- This allows us to only update NAVs for funds that users care about
CREATE TABLE IF NOT EXISTS user_tracked_funds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scheme_code TEXT NOT NULL REFERENCES mutual_funds(scheme_code) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, scheme_code)
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_mutual_funds_scheme_code ON mutual_funds(scheme_code);
CREATE INDEX idx_mutual_funds_is_tracked ON mutual_funds(is_tracked);
CREATE INDEX idx_mutual_funds_scheme_name ON mutual_funds USING gin(to_tsvector('english', scheme_name));  -- Full text search

CREATE INDEX idx_mutual_fund_nav_scheme_code ON mutual_fund_nav(scheme_code);
CREATE INDEX idx_mutual_fund_nav_date ON mutual_fund_nav(nav_date DESC);
CREATE INDEX idx_mutual_fund_nav_scheme_date ON mutual_fund_nav(scheme_code, nav_date DESC);

CREATE INDEX idx_user_tracked_funds_user ON user_tracked_funds(user_id);
CREATE INDEX idx_user_tracked_funds_scheme ON user_tracked_funds(scheme_code);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

ALTER TABLE mutual_funds ENABLE ROW LEVEL SECURITY;
ALTER TABLE mutual_fund_nav ENABLE ROW LEVEL SECURITY;
ALTER TABLE nav_update_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_tracked_funds ENABLE ROW LEVEL SECURITY;

-- Mutual funds are public read (anyone can see fund info)
CREATE POLICY "Anyone can view mutual funds" ON mutual_funds
  FOR SELECT USING (true);

-- NAV data is public read
CREATE POLICY "Anyone can view NAV data" ON mutual_fund_nav
  FOR SELECT USING (true);

-- Users can manage their tracked funds
CREATE POLICY "Users can view their tracked funds" ON user_tracked_funds
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert tracked funds" ON user_tracked_funds
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete tracked funds" ON user_tracked_funds
  FOR DELETE USING (auth.uid() = user_id);

-- Nav update logs - only viewable by admins (or service role)
CREATE POLICY "Service role can manage NAV update logs" ON nav_update_logs
  FOR ALL USING (auth.role() = 'service_role');

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Function to get the latest NAV for a scheme
CREATE OR REPLACE FUNCTION get_latest_nav(p_scheme_code TEXT)
RETURNS TABLE (
  scheme_code TEXT,
  nav DECIMAL(15, 6),
  nav_date DATE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    mfn.scheme_code,
    mfn.nav,
    mfn.nav_date
  FROM mutual_fund_nav mfn
  WHERE mfn.scheme_code = p_scheme_code
  ORDER BY mfn.nav_date DESC
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get NAV history for a scheme
CREATE OR REPLACE FUNCTION get_nav_history(
  p_scheme_code TEXT,
  p_days INTEGER DEFAULT 30
)
RETURNS TABLE (
  nav_date DATE,
  nav DECIMAL(15, 6)
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    mfn.nav_date,
    mfn.nav
  FROM mutual_fund_nav mfn
  WHERE mfn.scheme_code = p_scheme_code
  ORDER BY mfn.nav_date DESC
  LIMIT p_days;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to upsert NAV data (used by edge function)
CREATE OR REPLACE FUNCTION upsert_nav(
  p_scheme_code TEXT,
  p_scheme_name TEXT,
  p_scheme_category TEXT,
  p_scheme_type TEXT,
  p_nav DECIMAL(15, 6),
  p_nav_date DATE
)
RETURNS void AS $$
BEGIN
  -- First, ensure the fund exists
  INSERT INTO mutual_funds (scheme_code, scheme_name, scheme_category, scheme_type, is_tracked)
  VALUES (p_scheme_code, p_scheme_name, p_scheme_category, p_scheme_type, true)
  ON CONFLICT (scheme_code) 
  DO UPDATE SET 
    scheme_name = EXCLUDED.scheme_name,
    scheme_category = COALESCE(EXCLUDED.scheme_category, mutual_funds.scheme_category),
    scheme_type = COALESCE(EXCLUDED.scheme_type, mutual_funds.scheme_type),
    is_tracked = true,
    updated_at = TIMEZONE('utc'::text, NOW());
  
  -- Then, upsert the NAV
  INSERT INTO mutual_fund_nav (scheme_code, nav, nav_date)
  VALUES (p_scheme_code, p_nav, p_nav_date)
  ON CONFLICT (scheme_code, nav_date) 
  DO UPDATE SET nav = EXCLUDED.nav;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for updated_at on mutual_funds
CREATE TRIGGER update_mutual_funds_updated_at BEFORE UPDATE ON mutual_funds
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- POPULATING ALL MUTUAL FUNDS
-- ============================================
-- 
-- IMPORTANT: Do NOT hardcode funds here!
-- 
-- There are 37,000+ mutual fund schemes in India.
-- To populate all of them, run the sync-all-funds edge function:
--
-- 1. Deploy the edge function:
--    supabase functions deploy sync-all-funds
--
-- 2. Call it once to populate all funds:
--    curl -X POST https://YOUR_PROJECT_URL.supabase.co/functions/v1/sync-all-funds \
--      -H "Authorization: Bearer YOUR_ANON_KEY"
--
-- This will insert all 37,000+ schemes into the mutual_funds table.
-- 
-- The daily NAV update function (update-nav) will only update NAV for 
-- funds where is_tracked = true. Funds get marked as tracked when:
--   1. A user invests in them (via the app)
--   2. You manually set is_tracked = true for specific funds
--
-- This approach avoids making 37,000 API calls daily!
-- ============================================
