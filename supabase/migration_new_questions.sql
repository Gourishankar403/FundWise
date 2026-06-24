-- ============================================
-- MIGRATION: Add New Question Types & Data
-- Run this if you already have the base schema
-- ============================================

-- ============================================
-- STEP 1: Add new columns to level_questions (if not exist)
-- ============================================
DO $$ 
BEGIN
    -- Add this_or_that_options column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'level_questions' AND column_name = 'this_or_that_options') THEN
        ALTER TABLE level_questions ADD COLUMN this_or_that_options JSONB;
    END IF;
    
    -- Add story_content column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'level_questions' AND column_name = 'story_content') THEN
        ALTER TABLE level_questions ADD COLUMN story_content JSONB;
    END IF;
END $$;

-- ============================================
-- STEP 2: Update the CHECK constraint to allow new question types
-- ============================================
DO $$
BEGIN
    -- Drop old constraint if exists
    ALTER TABLE level_questions DROP CONSTRAINT IF EXISTS level_questions_question_type_check;
    
    -- Add new constraint with all question types
    ALTER TABLE level_questions ADD CONSTRAINT level_questions_question_type_check 
    CHECK (question_type IN (
        'mcq',
        'matching',
        'true_false',
        'fill_blank',
        'ordering',
        'image_mcq',
        'select_wrong',
        'myth_fact',
        'swipe_yes_no',
        'this_or_that',
        'story',
        'time_attack'
    ));
END $$;

-- ============================================
-- STEP 3: Update existing world icons (remove emojis)
-- ============================================
UPDATE worlds SET icon = 'MF' WHERE id = 'a1111111-1111-1111-1111-111111111111' AND icon IS DISTINCT FROM 'MF';
UPDATE worlds SET icon = 'ST' WHERE id = 'a2222222-2222-2222-2222-222222222222' AND icon IS DISTINCT FROM 'ST';
UPDATE worlds SET icon = 'IS' WHERE id = 'a3333333-3333-3333-3333-333333333333' AND icon IS DISTINCT FROM 'IS';
UPDATE worlds SET icon = 'RM' WHERE id = 'a4444444-4444-4444-4444-444444444444' AND icon IS DISTINCT FROM 'RM';
UPDATE worlds SET icon = 'TX' WHERE id = 'a5555555-5555-5555-5555-555555555555' AND icon IS DISTINCT FROM 'TX';

-- ============================================
-- STEP 4: Update existing level icons (remove emojis)
-- ============================================
UPDATE levels SET icon = 'B' WHERE id = 'b1111111-1111-1111-1111-111111111111';
UPDATE levels SET icon = 'G' WHERE id = 'b1111111-1111-1111-1111-111111111112';
UPDATE levels SET icon = 'T' WHERE id = 'b1111111-1111-1111-1111-111111111113';
UPDATE levels SET icon = 'N' WHERE id = 'b1111111-1111-1111-1111-111111111114';
UPDATE levels SET icon = 'C' WHERE id = 'b1111111-1111-1111-1111-111111111115';
UPDATE levels SET icon = 'B' WHERE id = 'b2222222-2222-2222-2222-222222222221';
UPDATE levels SET icon = 'E' WHERE id = 'b2222222-2222-2222-2222-222222222222';
UPDATE levels SET icon = 'C' WHERE id = 'b2222222-2222-2222-2222-222222222223';
UPDATE levels SET icon = 'I' WHERE id = 'b2222222-2222-2222-2222-222222222224';

-- ============================================
-- STEP 5: Add Time Attack Level (if not exists)
-- ============================================
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score, time_limit_seconds)
VALUES
  ('b1111111-1111-1111-1111-111111111116', 'a1111111-1111-1111-1111-111111111111',
   'mf_time_attack', 'Time Attack: Mutual Funds',
   'Answer 5 quick-fire questions about mutual funds before the timer runs out!',
   'T', 6, 'medium', 40, 20, 70, 25)
ON CONFLICT (id) DO UPDATE SET 
  icon = 'T',
  time_limit_seconds = 25;

-- ============================================
-- STEP 6: Add Story Mode Level for World 1 (if not exists)
-- ============================================
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score)
VALUES
  ('b1111111-1111-1111-1111-111111111117', 'a1111111-1111-1111-1111-111111111111',
   'mf_story_mode', 'Story Challenge: First Investment',
   'Apply your knowledge in real-life scenarios!',
   'S', 7, 'medium', 50, 25, 70)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 7: Add Story Mode Level for World 2 (if not exists)
-- ============================================
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score)
VALUES
  ('b2222222-2222-2222-2222-222222222225', 'a2222222-2222-2222-2222-222222222222',
   'stock_story_mode', 'Story Challenge: Stock Market Adventures',
   'Navigate real stock market scenarios!',
   'S', 5, 'medium', 50, 25, 70)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 8: Add Time Attack Questions
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0006-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'What does SIP stand for?',
   NULL,
   '[{"id": "a", "text": "Systematic Investment Plan"}, {"id": "b", "text": "Savings Insurance Plan"}, {"id": "c", "text": "Secure Investment Policy"}, {"id": "d", "text": "Simple Investment Plan"}]',
   'a',
   'SIP stands for Systematic Investment Plan - a way to invest a fixed amount regularly into a mutual fund.',
   1, 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0006-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'Which fund type generally has the lowest risk?',
   NULL,
   '[{"id": "a", "text": "Small Cap Equity Fund"}, {"id": "b", "text": "Liquid Fund"}, {"id": "c", "text": "Sectoral Fund"}, {"id": "d", "text": "Mid Cap Fund"}]',
   'b',
   'Liquid funds usually carry lower risk as they invest in very short-term debt and money market instruments.',
   2, 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0006-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'Which document tells you the objectives, risks and fees of a mutual fund?',
   NULL,
   '[{"id": "a", "text": "KYC Form"}, {"id": "b", "text": "Offer Letter"}, {"id": "c", "text": "Scheme Information Document (SID)"}, {"id": "d", "text": "Bank Statement"}]',
   'c',
   'The Scheme Information Document (SID) contains details about the fund objective, risks, asset allocation and fees.',
   3, 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0006-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'Exit load is charged when you...',
   NULL,
   '[{"id": "a", "text": "Buy units of a mutual fund"}, {"id": "b", "text": "Hold the fund for a long time"}, {"id": "c", "text": "Redeem/sell your units within a specific period"}, {"id": "d", "text": "Switch from one fund to another"}]',
   'c',
   'Exit load is a small fee charged if you redeem your mutual fund units before a minimum holding period.',
   4, 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0006-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'For long-term wealth creation (10+ years), which fund is generally preferred?',
   NULL,
   '[{"id": "a", "text": "Equity Fund"}, {"id": "b", "text": "Overnight Fund"}, {"id": "c", "text": "Liquid Fund"}, {"id": "d", "text": "Fixed Maturity Plan"}]',
   'a',
   'Equity funds are generally preferred for long-term wealth creation because they participate in the growth of companies over time.',
   5, 10)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 9: Add This or That Questions
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111111', 'this_or_that',
   'Which is better for a 25-year-old saving for retirement?',
   'Consider the investment horizon',
   '[{"id": "a", "text": "Equity Mutual Fund"}, {"id": "b", "text": "Fixed Deposit"}]',
   'a',
   'For long-term goals like retirement 30+ years away, equity mutual funds typically offer better inflation-beating returns despite short-term volatility.',
   8, 12)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111112', 'this_or_that',
   'For parking money for 2 weeks, which is better?',
   'Think about liquidity and safety',
   '[{"id": "a", "text": "Liquid Fund"}, {"id": "b", "text": "Equity Fund"}]',
   'a',
   'Liquid funds are ideal for short-term parking of money as they offer easy redemption and minimal risk compared to equity funds.',
   7, 12)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000006', 'b2222222-2222-2222-2222-222222222221', 'this_or_that',
   'For a beginner investor, which approach is safer?',
   'Consider risk and knowledge required',
   '[{"id": "a", "text": "Direct stock picking"}, {"id": "b", "text": "Index mutual funds"}]',
   'b',
   'Index mutual funds are safer for beginners as they provide instant diversification and do not require expertise in analyzing individual companies.',
   6, 12)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 10: Add Story Mode Questions for World 1
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points, story_content) VALUES
  ('c1111111-0007-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111117', 'story',
   'What should Priya do?',
   '[{"id": "a", "text": "Invest the entire amount in a single equity fund for maximum returns"}, {"id": "b", "text": "Start a SIP in a diversified equity mutual fund"}, {"id": "c", "text": "Keep all money in savings account for safety"}, {"id": "d", "text": "Wait for the perfect time to invest"}]',
   'b',
   'Starting a SIP is ideal for Priya. It allows her to invest regularly, benefits from rupee cost averaging, and builds a disciplined investing habit for her long-term goal.',
   1, 15,
   '{"title": "Priya First Investment", "narrative": "Priya is a 24-year-old software engineer who just got her first job. She earns Rs 50,000 per month and wants to start investing for her future. She has heard about mutual funds but is unsure where to begin. Her goal is to build wealth over the next 20 years for her retirement.", "scenario": "With Rs 5,000 to invest monthly, what approach should Priya take?", "character": "Financial Advisor"}')
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points, story_content) VALUES
  ('c1111111-0007-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111117', 'story',
   'What should Rahul do?',
   '[{"id": "a", "text": "Panic sell all holdings to avoid further losses"}, {"id": "b", "text": "Continue his SIP and see this as an opportunity to buy more units at lower prices"}, {"id": "c", "text": "Stop SIP immediately and wait for market to recover"}, {"id": "d", "text": "Shift everything to fixed deposits"}]',
   'b',
   'Continuing SIP during market downturns is actually beneficial! You buy more units at lower NAV (rupee cost averaging), which can lead to better returns when markets recover.',
   2, 15,
   '{"title": "The Market Crash", "narrative": "Rahul has been investing Rs 10,000 monthly in an equity mutual fund for 2 years. Suddenly, the market crashes by 20% due to global economic concerns. His portfolio value has dropped significantly and he is worried about losing more money.", "scenario": "The market has crashed. What is the best course of action?", "character": "Investment Mentor"}')
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points, story_content) VALUES
  ('c1111111-0007-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111117', 'story',
   'How should Anita allocate her bonus?',
   '[{"id": "a", "text": "Put everything in aggressive small-cap funds for maximum growth"}, {"id": "b", "text": "Split between ELSS for tax saving and a balanced fund for growth with moderate risk"}, {"id": "c", "text": "Keep all in savings account since she might need it"}, {"id": "d", "text": "Invest in the fund with highest returns last year"}]',
   'b',
   'A balanced approach works best: ELSS saves tax under 80C while providing equity exposure, and a balanced fund offers growth with reduced volatility. This diversification matches her moderate risk appetite.',
   3, 15,
   '{"title": "The Annual Bonus", "narrative": "Anita received a Rs 1,00,000 annual bonus. She has no immediate expenses planned and wants to invest wisely. She is in the 30% tax bracket and has not utilized her Section 80C limit yet. She has a moderate risk appetite.", "scenario": "How should Anita best utilize her bonus for investing?", "character": "Tax Advisor"}')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 11: Add Story Mode Questions for World 2
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points, story_content) VALUES
  ('c2222222-0005-0001-0001-000000000001', 'b2222222-2222-2222-2222-222222222225', 'story',
   'What should Vikram do?',
   '[{"id": "a", "text": "Invest all money in Infosys since it is a well-known IT company"}, {"id": "b", "text": "Buy an IT sector mutual fund for diversified exposure to IT stocks"}, {"id": "c", "text": "Wait for market to correct before investing"}, {"id": "d", "text": "Invest only in the cheapest IT stocks available"}]',
   'b',
   'A sector mutual fund provides diversified exposure to multiple IT companies, reducing the risk of betting on a single stock. This is safer than concentrating all investment in one company.',
   1, 15,
   '{"title": "The IT Boom", "narrative": "Vikram has been reading about the growth of Indian IT companies. He has Rs 50,000 to invest and believes the IT sector will continue to grow. However, he is unsure whether to buy individual IT stocks or take a different approach.", "scenario": "How should Vikram invest in the IT sector?", "character": "Stock Market Expert"}')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 12: Add Additional Myth/Fact Questions
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111113', 'myth_fact',
   'You need to time the market perfectly to make money in mutual funds.',
   'Decide if this statement is a myth or a fact',
   'myth',
   'This is a myth. Time in the market beats timing the market. Regular investing through SIP helps average out costs and reduces the need for perfect timing.',
   8, 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111114', 'myth_fact',
   'A mutual fund with NAV of Rs 10 is cheaper than one with NAV of Rs 100.',
   'Think carefully about what NAV represents',
   'myth',
   'This is a myth. NAV is not like stock price. A lower NAV does not mean it is cheaper or a better deal. What matters is the percentage returns the fund generates, not its absolute NAV.',
   6, 10)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 13: Add Additional Swipe Yes/No Questions
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Should you check your mutual fund NAV daily?',
   'Swipe right for Yes, left for No',
   'no',
   'No. Checking NAV daily can lead to emotional decision-making. For long-term investments, monthly or quarterly reviews are sufficient.',
   7, 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000007', 'b2222222-2222-2222-2222-222222222221', 'swipe_yes_no',
   'Can you own a fraction of a company through stocks?',
   'Swipe right for Yes, left for No',
   'yes',
   'Yes. When you buy even one share, you own a fraction of that company. You become a partial owner with rights to vote and receive dividends.',
   7, 10)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STEP 14: Add Additional Select Wrong Questions
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111112', 'select_wrong',
   'Select the statement that is INCORRECT about NAV.',
   'One of these statements is false',
   '[{"id": "a", "text": "NAV is calculated at the end of each trading day"}, {"id": "b", "text": "A higher NAV always means better fund performance"}, {"id": "c", "text": "NAV represents the per-unit value of a mutual fund"}, {"id": "d", "text": "NAV is affected by the value of underlying securities"}]',
   'b',
   'Option B is incorrect. A higher NAV does NOT always mean better performance. What matters is the percentage returns over time, not the absolute NAV value.',
   8, 15)
ON CONFLICT (id) DO NOTHING;

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000001', 'b2222222-2222-2222-2222-222222222222', 'select_wrong',
   'Select the statement that is NOT true about stock exchanges.',
   'Find the incorrect statement',
   '[{"id": "a", "text": "BSE is the oldest stock exchange in Asia"}, {"id": "b", "text": "NSE has a larger trading volume than BSE"}, {"id": "c", "text": "You can buy stocks anytime 24/7 on Indian exchanges"}, {"id": "d", "text": "Both NSE and BSE are regulated by SEBI"}]',
   'c',
   'Option C is incorrect. Indian stock exchanges (NSE, BSE) operate only during market hours (9:15 AM to 3:30 PM on trading days), not 24/7.',
   1, 15)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- DONE! All new question types and data added.
-- ============================================
SELECT 'Migration completed successfully!' as status;
