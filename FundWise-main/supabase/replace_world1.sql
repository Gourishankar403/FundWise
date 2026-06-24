-- ============================================
-- REPLACE WORLD 1 WITH MUTUAL FUND BASICS
-- Complete replacement SQL
-- ============================================

-- Step 1: Delete existing World 1 data (CASCADE will handle related records)
DELETE FROM worlds WHERE name = 'mutual_funds_basics';

-- Step 2: Insert new World 1 with updated description
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a1111111-1111-1111-1111-111111111111', 'mutual_funds_basics', 'Mutual Fund Basics', '🦊 Learn before you invest - Feel confident, calm, and curious about mutual funds', '📊', '#4CAF50', '#E8F5E9', 1, 0);

-- Step 3: Insert 5 Levels for World 1
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Why Mutual Funds Exist
  ('b1111111-1111-1111-1111-111111111111', 'a1111111-1111-1111-1111-111111111111', 'why_mf_exist', 'Why Mutual Funds Exist', 'The Real Problem - Understanding fear and structure in investing', '📖', 1, 'easy', 25, 15, 70),
  
  -- Level 2: Who Runs the Mutual Fund?
  ('b1111111-1111-1111-1111-111111111112', 'a1111111-1111-1111-1111-111111111111', 'who_runs_mf', 'Who Runs the Mutual Fund?', 'The Trust Question - Understanding fund managers and their role', '🧑‍💼', 2, 'easy', 25, 15, 70),
  
  -- Level 3: Understanding NAV
  ('b1111111-1111-1111-1111-111111111113', 'a1111111-1111-1111-1111-111111111111', 'understanding_nav', 'Understanding NAV', 'Price Without Panic - Learn what NAV really means', '💹', 3, 'medium', 30, 20, 70),
  
  -- Level 4: Types of Mutual Funds
  ('b1111111-1111-1111-1111-111111111114', 'a1111111-1111-1111-1111-111111111111', 'types_of_mf', 'Types of Mutual Funds', 'Different Goals, Different Funds - Equity, Debt, and more', '🎨', 4, 'medium', 30, 20, 70),
  
  -- Level 5: Reality Check
  ('b1111111-1111-1111-1111-111111111115', 'a1111111-1111-1111-1111-111111111111', 'reality_check', 'Reality Check', 'Pros, Cons & Investor Mindset - The honest truth', '🏆', 5, 'hard', 50, 30, 75);

-- ============================================
-- LEVEL 1: WHY MUTUAL FUNDS EXIST - QUESTIONS
-- ============================================

-- Q1: MCQ - Why mutual funds were created
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111111', 'mcq',
   'Mutual funds were created mainly to:',
   NULL,
   '[{"id": "a", "text": "Guarantee profits"}, {"id": "b", "text": "Help investors invest together"}, {"id": "c", "text": "Replace stock markets"}, {"id": "d", "text": "Avoid taxes"}]',
   'b',
   'Mutual funds solve the problem of investing alone by pooling money and spreading risk.',
   1, 10);

-- Q2: MCQ - Emotional benefit
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111111', 'mcq',
   'The biggest emotional benefit of mutual funds is:',
   NULL,
   '[{"id": "a", "text": "Higher returns"}, {"id": "b", "text": "Reduced confusion and panic"}, {"id": "c", "text": "Faster trading"}, {"id": "d", "text": "Daily profits"}]',
   'b',
   'Structure and diversification reduce emotional decision-making.',
   2, 10);

-- Q3: MCQ - What you own
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111111', 'mcq',
   'When you invest in a mutual fund, you own:',
   NULL,
   '[{"id": "a", "text": "Company shares directly"}, {"id": "b", "text": "Bonds directly"}, {"id": "c", "text": "Units of the fund"}, {"id": "d", "text": "Fixed deposits"}]',
   'c',
   'Units represent proportional ownership in the pooled investments.',
   3, 10);

-- Q4: MCQ - Small investors benefit
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111111', 'mcq',
   'Mutual funds mainly help small investors by:',
   NULL,
   '[{"id": "a", "text": "Removing all risk"}, {"id": "b", "text": "Giving access to diversification"}, {"id": "c", "text": "Doubling money"}, {"id": "d", "text": "Fixing returns"}]',
   'b',
   'Diversification spreads money across assets, lowering individual risk.',
   4, 10);

-- Q5: Fill in the blank - Diversification
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Mutual funds reduce risk through ___blank___.',
   '["Timing", "Diversification", "Luck", "Speed"]',
   'Diversification',
   'Diversification spreads money across assets, lowering individual risk.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111111', 'matching',
   'Match the terms with their meanings:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Mutual Fund", "right": "Pooled investment"},
     {"id": "2", "left": "Unit", "right": "Ownership portion"},
     {"id": "3", "left": "Investor", "right": "Money contributor"},
     {"id": "4", "left": "Portfolio", "right": "Collection of assets"}
   ]',
   'These terms define the basic structure of mutual funds.',
   6, 15);

-- Q7: True or False - Eliminate losses
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111111', 'true_false',
   'Mutual funds completely eliminate losses.',
   'false',
   'They reduce risk but remain market-linked.',
   7, 10);

-- Q8: Swipe Yes/No - Small amounts
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Mutual funds allow investing with small amounts.',
   'yes',
   'Pooling enables access even with limited capital.',
   8, 10);

-- Q9: Swipe Yes/No - Guarantee returns
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000009', 'b1111111-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Mutual funds guarantee returns.',
   'no',
   'Returns depend on market performance.',
   9, 10);

-- Q10: Select Wrong - Two statements
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000010', 'b1111111-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement about mutual funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Mutual funds pool money from many investors"}, {"id": "b", "text": "Mutual funds invest in only one company"}, {"id": "c", "text": "Mutual funds provide diversification"}, {"id": "d", "text": "You receive units when you invest"}]',
   'b',
   'Funds invest in many assets, not just one company.',
   10, 15);

-- Q11: Myth or Fact - Only for experts
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000011', 'b1111111-1111-1111-1111-111111111111', 'myth_fact',
   'Mutual funds are only for experts.',
   'Is this a myth or fact?',
   'myth',
   'Mutual funds are designed for everyone, not just experts.',
   11, 10);

-- ============================================
-- LEVEL 2: WHO RUNS THE MUTUAL FUND - QUESTIONS
-- ============================================

-- Q1: MCQ - Who manages funds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111112', 'mcq',
   'Mutual funds are managed by:',
   NULL,
   '[{"id": "a", "text": "Banks only"}, {"id": "b", "text": "Fund managers"}, {"id": "c", "text": "Government officials"}, {"id": "d", "text": "Investors themselves"}]',
   'b',
   'Professional fund managers make investment decisions based on the fund objective.',
   1, 10);

-- Q2: MCQ - Basis of investment
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111112', 'mcq',
   'Fund managers invest based on:',
   NULL,
   '[{"id": "a", "text": "Personal preferences"}, {"id": "b", "text": "The fund objective"}, {"id": "c", "text": "Daily trends"}, {"id": "d", "text": "Social media"}]',
   'b',
   'The fund objective is like a contract that managers must follow.',
   2, 10);

-- Q3: MCQ - What investors select
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111112', 'mcq',
   'As an investor, you select:',
   NULL,
   '[{"id": "a", "text": "Individual stocks"}, {"id": "b", "text": "The fund manager"}, {"id": "c", "text": "The fund"}, {"id": "d", "text": "Market timing"}]',
   'c',
   'You control the direction by choosing the fund, manager controls the vehicle.',
   3, 10);

-- Q4: MCQ - Manager support
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111112', 'mcq',
   'Fund managers are supported by:',
   NULL,
   '[{"id": "a", "text": "Research teams"}, {"id": "b", "text": "Fortune tellers"}, {"id": "c", "text": "Social media influencers"}, {"id": "d", "text": "Random algorithms"}]',
   'a',
   'Research teams study financial statements, track industries, and monitor risks.',
   4, 10);

-- Q5: Fill in the blank - Objective
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Fund managers follow the fund''s ___blank___.',
   '["Mood", "Objective", "Popularity", "Age"]',
   'Objective',
   'The objective is the written goal that managers must follow.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111112', 'matching',
   'Match roles with responsibilities:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Manager", "right": "Executes strategy"},
     {"id": "2", "left": "Investor", "right": "Provides money"},
     {"id": "3", "left": "Objective", "right": "Investment goal"},
     {"id": "4", "left": "Regulations", "right": "Ensure discipline"}
   ]',
   'This structure protects investors and ensures accountability.',
   6, 15);

-- Q7: True or False - Managers guarantee profits
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111112', 'true_false',
   'Fund managers guarantee profits.',
   'false',
   'Managers follow strategy but cannot guarantee market outcomes.',
   7, 10);

-- Q8: Swipe Yes/No - Managers follow rules
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Fund managers follow rules and regulations.',
   'yes',
   'Rules protect investors and prevent misuse of funds.',
   8, 10);

-- Q9: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000009', 'b1111111-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Managers study financial statements"}, {"id": "b", "text": "Managers invest randomly"}, {"id": "c", "text": "Managers follow objectives"}, {"id": "d", "text": "Managers are supported by research teams"}]',
   'b',
   'Managers follow systematic research and strategy, not random choices.',
   9, 15);

-- Q10: Myth or Fact - Managers are experts
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000010', 'b1111111-1111-1111-1111-111111111112', 'myth_fact',
   'Fund managers are financial experts.',
   'Is this a myth or fact?',
   'fact',
   'Managers have expertise, certifications, and years of experience.',
   10, 10);

-- ============================================
-- LEVEL 3: UNDERSTANDING NAV - QUESTIONS
-- ============================================

-- Q1: MCQ - What is NAV
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111113', 'mcq',
   'NAV stands for:',
   NULL,
   '[{"id": "a", "text": "Net Annual Value"}, {"id": "b", "text": "Net Asset Value"}, {"id": "c", "text": "New Asset Value"}, {"id": "d", "text": "National Asset Value"}]',
   'b',
   'NAV = Net Asset Value, the price per unit of a mutual fund.',
   1, 10);

-- Q2: MCQ - NAV frequency
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111113', 'mcq',
   'NAV is updated:',
   NULL,
   '[{"id": "a", "text": "Every second"}, {"id": "b", "text": "Once per day"}, {"id": "c", "text": "Every hour"}, {"id": "d", "text": "Once per week"}]',
   'b',
   'NAV is calculated once daily after markets close.',
   2, 10);

-- Q3: MCQ - NAV vs Quality
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111113', 'mcq',
   'A higher NAV means:',
   NULL,
   '[{"id": "a", "text": "Better fund quality"}, {"id": "b", "text": "Higher current price only"}, {"id": "c", "text": "Higher returns guaranteed"}, {"id": "d", "text": "Lower risk"}]',
   'b',
   'NAV is just the current price. A ₹10 fund and ₹100 fund can be identical in quality.',
   3, 10);

-- Q4: MCQ - What NAV tells
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111113', 'mcq',
   'NAV tells you:',
   NULL,
   '[{"id": "a", "text": "Future returns"}, {"id": "b", "text": "Today''s value per unit"}, {"id": "c", "text": "Fund risk level"}, {"id": "d", "text": "Manager quality"}]',
   'b',
   'NAV only tells today''s value per unit, nothing about quality or future.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'NAV changes because ___blank___ change.',
   '["Markets", "Colors", "Managers", "Advertisements"]',
   'Markets',
   'NAV changes when asset values change due to market movements.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111113', 'matching',
   'Match NAV concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "NAV", "right": "Price per unit"},
     {"id": "2", "left": "Updates", "right": "Once daily"},
     {"id": "3", "left": "Calculation", "right": "Assets minus liabilities"},
     {"id": "4", "left": "Focus", "right": "Returns, not price"}
   ]',
   'Understanding these concepts removes NAV misconceptions.',
   6, 15);

-- Q7: True or False - Low NAV is cheaper
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111113', 'true_false',
   'A fund with ₹10 NAV is cheaper than one with ₹100 NAV.',
   'false',
   'NAV is not about cheap or expensive, it''s just the current unit price.',
   7, 10);

-- Q8: Swipe Yes/No - Daily checking
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111113', 'swipe_yes_no',
   'NAV should be checked multiple times daily.',
   'no',
   'Frequent checking causes panic. Monthly or quarterly reviews are sufficient.',
   8, 10);

-- Q9: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000009', 'b1111111-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about NAV:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "NAV is calculated daily"}, {"id": "b", "text": "Higher NAV always means better fund"}, {"id": "c", "text": "NAV is price per unit"}, {"id": "d", "text": "NAV changes with markets"}]',
   'b',
   'Higher NAV does NOT mean better fund. Returns percentage matters, not NAV amount.',
   9, 15);

-- Q10: Myth or Fact - Low NAV better buy
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000010', 'b1111111-1111-1111-1111-111111111113', 'myth_fact',
   'A fund with lower NAV is a better buy.',
   'Is this a myth or fact?',
   'myth',
   'NAV value doesn''t determine quality. A ₹10 and ₹100 NAV fund can perform identically.',
   10, 10);

-- ============================================
-- LEVEL 4: TYPES OF MUTUAL FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - Equity funds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111114', 'mcq',
   'Equity funds invest in:',
   NULL,
   '[{"id": "a", "text": "Government bonds"}, {"id": "b", "text": "Company stocks"}, {"id": "c", "text": "Real estate"}, {"id": "d", "text": "Gold"}]',
   'b',
   'Equity funds invest in company stocks for business ownership.',
   1, 10);

-- Q2: MCQ - Debt funds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111114', 'mcq',
   'Debt funds invest in:',
   NULL,
   '[{"id": "a", "text": "Stocks only"}, {"id": "b", "text": "Bonds and lending instruments"}, {"id": "c", "text": "Cryptocurrency"}, {"id": "d", "text": "Art"}]',
   'b',
   'Debt funds invest in bonds and lending instruments for stable income.',
   2, 10);

-- Q3: MCQ - Money market funds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111114', 'mcq',
   'Money market funds are for:',
   NULL,
   '[{"id": "a", "text": "Long-term growth"}, {"id": "b", "text": "Short-term safety"}, {"id": "c", "text": "High risk returns"}, {"id": "d", "text": "Foreign investment"}]',
   'b',
   'Money market funds provide short-term safety and parking.',
   3, 10);

-- Q4: MCQ - Matching goals
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111114', 'mcq',
   'Different funds exist because:',
   NULL,
   '[{"id": "a", "text": "People have different goals"}, {"id": "b", "text": "More options look good"}, {"id": "c", "text": "Companies want more money"}, {"id": "d", "text": "Government requires it"}]',
   'a',
   'People invest for different reasons: growth, safety, or parking.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'Equity means business ___blank___, Debt means lending money.',
   '["Ownership", "Loss", "Selling", "Closing"]',
   'Ownership',
   'Equity = ownership in companies, Debt = lending to companies/government.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111114', 'matching',
   'Match fund types with their purpose:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Equity", "right": "Growth"},
     {"id": "2", "left": "Debt", "right": "Safety"},
     {"id": "3", "left": "Money Market", "right": "Parking"},
     {"id": "4", "left": "Hybrid", "right": "Balanced"}
   ]',
   'Each fund type has different risk, return, and purpose.',
   6, 15);

-- Q7: True or False - Same returns
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111114', 'true_false',
   'All mutual fund types give the same returns.',
   'false',
   'Different types have different risk-return profiles.',
   7, 10);

-- Q8: Swipe Yes/No - Higher risk, higher return
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Higher risk funds typically offer higher potential returns.',
   'yes',
   'Equity (high risk) offers more growth potential than debt (low risk).',
   8, 10);

-- Q9: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000009', 'b1111111-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Equity funds invest in stocks"}, {"id": "b", "text": "All funds have same risk"}, {"id": "c", "text": "Debt funds are safer than equity"}, {"id": "d", "text": "Money market funds are for short-term"}]',
   'b',
   'Different funds have different risk levels based on their investments.',
   9, 15);

-- Q10: Myth or Fact - One fund fits all
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000010', 'b1111111-1111-1111-1111-111111111114', 'myth_fact',
   'One type of mutual fund works for everyone.',
   'Is this a myth or fact?',
   'myth',
   'Different people need different funds based on goals, time horizon, and risk appetite.',
   10, 10);

-- ============================================
-- LEVEL 5: REALITY CHECK - QUESTIONS
-- ============================================

-- Q1: MCQ - Pros of MF
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111115', 'mcq',
   'The main benefit of mutual funds is:',
   NULL,
   '[{"id": "a", "text": "Zero fees"}, {"id": "b", "text": "Diversification and expertise"}, {"id": "c", "text": "Guaranteed profits"}, {"id": "d", "text": "No market risk"}]',
   'b',
   'Diversification spreads risk, and professional management provides expertise.',
   1, 10);

-- Q2: MCQ - Cons of MF
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111115', 'mcq',
   'A disadvantage of mutual funds is:',
   NULL,
   '[{"id": "a", "text": "Too much diversification"}, {"id": "b", "text": "Fees and market fluctuations"}, {"id": "c", "text": "Government control"}, {"id": "d", "text": "Limited options"}]',
   'b',
   'Fees reduce returns, and markets fluctuate causing temporary losses.',
   2, 10);

-- Q3: MCQ - What is required
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111115', 'mcq',
   'Mutual funds work best when given:',
   NULL,
   '[{"id": "a", "text": "Daily attention"}, {"id": "b", "text": "Time and patience"}, {"id": "c", "text": "Constant buying and selling"}, {"id": "d", "text": "Panic decisions"}]',
   'b',
   'Time allows compounding and smooths out market volatility.',
   3, 10);

-- Q4: MCQ - Realistic expectation
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111115', 'mcq',
   'A realistic expectation from mutual funds is:',
   NULL,
   '[{"id": "a", "text": "Double money in 1 year"}, {"id": "b", "text": "Steady growth over years"}, {"id": "c", "text": "No fluctuations ever"}, {"id": "d", "text": "Daily profits"}]',
   'b',
   'Mutual funds provide steady growth over years, not instant riches.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Mutual funds are ___blank___ that work when used correctly.',
   '["Guarantees", "Tools", "Shortcuts", "Tricks"]',
   'Tools',
   'Funds are tools that require proper understanding and patience.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111115', 'matching',
   'Match pros and cons:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Diversification", "right": "Pro"},
     {"id": "2", "left": "Fees", "right": "Con"},
     {"id": "3", "left": "Professional management", "right": "Pro"},
     {"id": "4", "left": "Market fluctuations", "right": "Con"}
   ]',
   'Understanding trade-offs helps set realistic expectations.',
   6, 15);

-- Q7: True or False - Perfect investment
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111115', 'true_false',
   'Mutual funds are perfect investments with no downsides.',
   'false',
   'Every investment has trade-offs. Mutual funds have fees and market risk.',
   7, 10);

-- Q8: Swipe Yes/No - Worth the trade-off
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111115', 'swipe_yes_no',
   'The trade-off of fees for diversification is worth it for most people.',
   'yes',
   'For most investors, professional management and diversification outweigh the fees.',
   8, 10);

-- Q9: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000009', 'b1111111-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Mutual funds have fees"}, {"id": "b", "text": "Mutual funds guarantee no losses"}, {"id": "c", "text": "Mutual funds need patience"}, {"id": "d", "text": "Mutual funds provide diversification"}]',
   'b',
   'No investment guarantees zero losses. Markets fluctuate.',
   9, 15);

-- Q10: Myth or Fact - Quick riches
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000010', 'b1111111-1111-1111-1111-111111111115', 'myth_fact',
   'Mutual funds are a way to get rich quickly.',
   'Is this a myth or fact?',
   'myth',
   'Mutual funds build wealth over time, not overnight. Patience is essential.',
   10, 10);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a1111111-1111-1111-1111-111111111111';
-- SELECT COUNT(*) as question_count FROM level_questions WHERE level_id LIKE 'c1111111-%';
-- SELECT l.display_name, COUNT(lq.id) as question_count 
-- FROM levels l 
-- LEFT JOIN level_questions lq ON l.id = lq.level_id 
-- WHERE l.world_id = 'a1111111-1111-1111-1111-111111111111' 
-- GROUP BY l.id, l.display_name 
-- ORDER BY l.order_index;
