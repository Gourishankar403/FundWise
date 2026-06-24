-- ============================================
-- REPLACE WORLD 5: ACTIVE VS PASSIVE & ETFs
-- Complete replacement SQL
-- ============================================

-- Step 1: Delete existing World 5 data (CASCADE will handle related records)
DELETE FROM worlds 
WHERE id = 'a5555555-5555-5555-5555-555555555555'
   OR name = 'active_vs_passive_etfs';

-- Step 2: Insert new World 5 with updated description
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a5555555-5555-5555-5555-555555555555', 'active_vs_passive_etfs', 'Active vs Passive & ETFs', '🦊 Who is really driving your investment? — Understand the philosophy, mechanics, cost implications, and structural differences', '⚔️', '#9C27B0', '#F3E5F5', 5, 400);

-- Step 3: Insert 5 Levels for World 5
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: The Fundamental Question — Who Makes the Decisions?
  ('b5555555-1111-1111-1111-111111111111', 'a5555555-5555-5555-5555-555555555555', 'fundamental_question', 'The Fundamental Question', 'Who Makes the Decisions? — Understanding active vs passive philosophies', '❓', 1, 'easy', 25, 15, 70),
  
  -- Level 2: Inside Active Funds — Skill, Strategy & Risk
  ('b5555555-1111-1111-1111-111111111112', 'a5555555-5555-5555-5555-555555555555', 'inside_active_funds', 'Inside Active Funds', 'Skill, Strategy & Risk — Understanding active fund management', '🎯', 2, 'medium', 30, 20, 70),
  
  -- Level 3: Passive Funds — The Power of Acceptance
  ('b5555555-1111-1111-1111-111111111113', 'a5555555-5555-5555-5555-555555555555', 'passive_funds', 'Passive Funds', 'The Power of Acceptance — Understanding index funds and passive investing', '📊', 3, 'medium', 30, 20, 70),
  
  -- Level 4: ETFs — Where Structure Meets Market Trading
  ('b5555555-1111-1111-1111-111111111114', 'a5555555-5555-5555-5555-555555555555', 'etfs_structure', 'ETFs', 'Where Structure Meets Market Trading — Understanding exchange traded funds', '📈', 4, 'hard', 50, 30, 75),
  
  -- Level 5: The Real Debate — Cost, Behaviour & Time
  ('b5555555-1111-1111-1111-111111111115', 'a5555555-5555-5555-5555-555555555555', 'real_debate', 'The Real Debate', 'Cost, Behaviour & Time — Understanding what really matters', '💭', 5, 'hard', 50, 30, 75);

-- ============================================
-- LEVEL 1: THE FUNDAMENTAL QUESTION - QUESTIONS
-- ============================================

-- Q1: MCQ - Two philosophies
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000001', 'b5555555-1111-1111-1111-111111111111', 'mcq',
   'The two main philosophies behind mutual fund investing are:',
   NULL,
   '[{"id": "a", "text": "High cost vs low cost"}, {"id": "b", "text": "Humans can beat the market vs markets are efficient"}, {"id": "c", "text": "Equity vs debt"}, {"id": "d", "text": "Large cap vs small cap"}]',
   'b',
   'Active investing believes skilled managers can beat the market. Passive investing believes markets are efficient enough that beating them consistently is very hard.',
   1, 10);

-- Q2: MCQ - What active means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000002', 'b5555555-1111-1111-1111-111111111111', 'mcq',
   'Active mutual funds are managed by fund managers who:',
   NULL,
   '[{"id": "a", "text": "Simply track an index"}, {"id": "b", "text": "Select stocks, decide sectors, and try to beat the benchmark"}, {"id": "c", "text": "Never make decisions"}, {"id": "d", "text": "Only invest in bonds"}]',
   'b',
   'Active managers make strategic decisions about which stocks to buy, which sectors to overweight, and when to exit positions.',
   2, 10);

-- Q3: MCQ - What passive means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000003', 'b5555555-1111-1111-1111-111111111111', 'mcq',
   'Passive funds take a stance that says:',
   NULL,
   '[{"id": "a", "text": "We can beat the market"}, {"id": "b", "text": "We will simply follow the market"}, {"id": "c", "text": "We will avoid all risk"}, {"id": "d", "text": "We will guarantee returns"}]',
   'b',
   'Passive funds believe they are not smarter than the market and simply replicate an index without trying to outperform.',
   3, 10);

-- Q4: MCQ - Active goal
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000004', 'b5555555-1111-1111-1111-111111111111', 'mcq',
   'The goal of active funds is to:',
   NULL,
   '[{"id": "a", "text": "Match the benchmark"}, {"id": "b", "text": "Beat the benchmark"}, {"id": "c", "text": "Avoid the benchmark"}, {"id": "d", "text": "Ignore the benchmark"}]',
   'b',
   'Active funds aim to outperform their benchmark index through strategic stock selection and timing.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000005', 'b5555555-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Active investing believes markets can be ___blank___, while passive believes markets are efficient.',
   '["Perfect", "Inefficient", "Fixed", "Guaranteed"]',
   'Inefficient',
   'Active investing believes skilled managers can exploit market inefficiencies to outperform.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000006', 'b5555555-1111-1111-1111-111111111111', 'matching',
   'Match the investing philosophy with its approach:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Active", "right": "Strategic and ambitious"},
     {"id": "2", "left": "Passive", "right": "Calm and systematic"},
     {"id": "3", "left": "Active goal", "right": "Beat the benchmark"},
     {"id": "4", "left": "Passive goal", "right": "Track the benchmark"}
   ]',
   'Understanding these philosophical differences helps you choose the right approach.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000007', 'b5555555-1111-1111-1111-111111111111', 'true_false',
   'All mutual funds work the same way.',
   'false',
   'Active and passive funds follow very different philosophies and approaches to investing.',
   7, 10);

-- Q8: Swipe Yes/No - Active tries to outperform
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000008', 'b5555555-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Active funds try to outperform the benchmark.',
   'yes',
   'Active funds aim to beat their benchmark through strategic stock selection and timing.',
   8, 10);

-- Q9: Swipe Yes/No - Passive tracks index
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000009', 'b5555555-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Passive funds simply track an index without trying to outperform.',
   'yes',
   'Passive funds replicate an index without making strategic decisions to beat it.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000010', 'b5555555-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Active funds try to beat the benchmark"}, {"id": "b", "text": "Passive funds guarantee outperformance"}, {"id": "c", "text": "Active funds make strategic decisions"}, {"id": "d", "text": "Passive funds track an index"}]',
   'b',
   'Passive funds do not guarantee outperformance. They simply track the index, which may rise or fall.',
   10, 15);

-- Q11: Myth or Fact - Philosophy difference
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000011', 'b5555555-1111-1111-1111-111111111111', 'myth_fact',
   'Active and passive investing represent different belief systems about markets.',
   'Is this a myth or fact?',
   'fact',
   'Active believes markets can be inefficient and exploited. Passive believes markets are efficient enough that beating them consistently is very hard.',
   11, 10);

-- Q12: Myth or Fact - One is always better
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0001-0001-0001-000000000012', 'b5555555-1111-1111-1111-111111111111', 'myth_fact',
   'One approach (active or passive) is always better than the other.',
   'Is this a myth or fact?',
   'myth',
   'This is not about right vs wrong. It''s about belief systems and what aligns with your personality and goals.',
   12, 10);

-- ============================================
-- LEVEL 2: INSIDE ACTIVE FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - What active managers do
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000001', 'b5555555-1111-1111-1111-111111111112', 'mcq',
   'Active fund managers daily work involves:',
   NULL,
   '[{"id": "a", "text": "Doing nothing"}, {"id": "b", "text": "Reading earnings, tracking news, studying management decisions"}, {"id": "c", "text": "Only trading"}, {"id": "d", "text": "Avoiding all research"}]',
   'b',
   'Active managers constantly research, analyze, and make judgments about investments.',
   1, 10);

-- Q2: MCQ - What is alpha
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000002', 'b5555555-1111-1111-1111-111111111112', 'mcq',
   'Alpha refers to:',
   NULL,
   '[{"id": "a", "text": "The benchmark return"}, {"id": "b", "text": "The difference between fund return and benchmark return"}, {"id": "c", "text": "The expense ratio"}, {"id": "d", "text": "The NAV"}]',
   'b',
   'Alpha is the excess return over the benchmark. If benchmark grows 10% and fund grows 13%, alpha is 3%.',
   2, 10);

-- Q3: MCQ - Why active costs more
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000003', 'b5555555-1111-1111-1111-111111111112', 'mcq',
   'Active funds generally have higher expense ratios because:',
   NULL,
   '[{"id": "a", "text": "They don''t need research"}, {"id": "b", "text": "Research, analysts, and frequent trading cost money"}, {"id": "c", "text": "They are simpler"}, {"id": "d", "text": "They track indexes"}]',
   'b',
   'Active funds require research teams, analysts, and frequent portfolio decisions, which increase costs.',
   3, 10);

-- Q4: MCQ - Active managers can
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000004', 'b5555555-1111-1111-1111-111111111112', 'mcq',
   'Active managers can:',
   NULL,
   '[{"id": "a", "text": "Always outperform"}, {"id": "b", "text": "Underperform the benchmark or make mistakes"}, {"id": "c", "text": "Guarantee returns"}, {"id": "d", "text": "Never be wrong"}]',
   'b',
   'Skill reduces risk but doesn''t eliminate it. Active managers can underperform, overtrade, or misjudge sectors.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000005', 'b5555555-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Active funds compare themselves to a ___blank___ to measure performance.',
   '["Expense ratio", "Benchmark", "NAV", "Manager name"]',
   'Benchmark',
   'Active funds measure their performance against benchmarks like Nifty 50 or Sensex.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000006', 'b5555555-1111-1111-1111-111111111112', 'matching',
   'Match active fund concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Alpha", "right": "Excess return over benchmark"},
     {"id": "2", "left": "Benchmark", "right": "Performance comparison standard"},
     {"id": "3", "left": "Research", "right": "Why active costs more"},
     {"id": "4", "left": "Manager skill", "right": "Reduces but doesn''t eliminate risk"}
   ]',
   'Understanding these concepts helps evaluate active fund performance.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000007', 'b5555555-1111-1111-1111-111111111112', 'true_false',
   'Active managers always outperform the benchmark.',
   'false',
   'Active managers aim to outperform but cannot guarantee it. They can underperform or make mistakes.',
   7, 10);

-- Q8: Swipe Yes/No - Active requires research
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000008', 'b5555555-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Active funds require extensive research and analysis.',
   'yes',
   'Active managers constantly research companies, sectors, and market conditions to make investment decisions.',
   8, 10);

-- Q9: Swipe Yes/No - Skill eliminates risk
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000009', 'b5555555-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Manager skill eliminates all investment risk.',
   'no',
   'Skill reduces risk but doesn''t eliminate it. Active managers can still underperform or make mistakes.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000010', 'b5555555-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement about active funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Active funds try to beat the benchmark"}, {"id": "b", "text": "Active funds guarantee outperformance"}, {"id": "c", "text": "Active funds have higher costs"}, {"id": "d", "text": "Active managers make strategic decisions"}]',
   'b',
   'Active funds aim to outperform but cannot guarantee it. Performance depends on manager skill and market conditions.',
   10, 15);

-- Q11: Myth or Fact - Active suits some investors
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000011', 'b5555555-1111-1111-1111-111111111112', 'myth_fact',
   'Active investing may suit investors seeking potential outperformance and comfortable with manager dependency.',
   'Is this a myth or fact?',
   'fact',
   'Active investing requires belief in manager skill and willingness to pay higher costs for potential alpha.',
   11, 10);

-- Q12: Myth or Fact - Active always wins
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0002-0001-0001-000000000012', 'b5555555-1111-1111-1111-111111111112', 'myth_fact',
   'Active funds always outperform passive funds.',
   'Is this a myth or fact?',
   'myth',
   'Many active funds struggle to outperform consistently long-term, especially after accounting for higher costs.',
   12, 10);

-- ============================================
-- LEVEL 3: PASSIVE FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - Passive idea
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000001', 'b5555555-1111-1111-1111-111111111113', 'mcq',
   'Passive investing makes a bold claim that says:',
   NULL,
   '[{"id": "a", "text": "We will beat the market"}, {"id": "b", "text": "Instead of trying to win, we will run the race"}, {"id": "c", "text": "We will avoid all risk"}, {"id": "d", "text": "We will guarantee returns"}]',
   'b',
   'Passive investing accepts market returns rather than trying to outperform through prediction.',
   1, 10);

-- Q2: MCQ - How index replication works
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000002', 'b5555555-1111-1111-1111-111111111113', 'mcq',
   'Passive funds replicate an index by:',
   NULL,
   '[{"id": "a", "text": "Trying to beat it"}, {"id": "b", "text": "Mirroring its exact allocation"}, {"id": "c", "text": "Avoiding it"}, {"id": "d", "text": "Predicting it"}]',
   'b',
   'If Nifty 50 allocates 10% to Company A, passive fund mirrors that allocation exactly.',
   2, 10);

-- Q3: MCQ - Why passive is cheaper
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000003', 'b5555555-1111-1111-1111-111111111113', 'mcq',
   'Passive funds are cheaper because:',
   NULL,
   '[{"id": "a", "text": "They need more research"}, {"id": "b", "text": "They don''t require research teams or frequent trading"}, {"id": "c", "text": "They trade more"}, {"id": "d", "text": "They have more analysts"}]',
   'b',
   'Lower operational complexity — no research teams, less frequent trading, no strategic calls — means lower expense ratios.',
   3, 10);

-- Q4: MCQ - What is tracking error
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000004', 'b5555555-1111-1111-1111-111111111113', 'mcq',
   'Tracking error refers to:',
   NULL,
   '[{"id": "a", "text": "The difference between fund return and index return"}, {"id": "b", "text": "The expense ratio"}, {"id": "c", "text": "The NAV"}, {"id": "d", "text": "The benchmark"}]',
   'a',
   'Tracking error is the small gap between passive fund performance and index performance, usually due to expenses and execution differences.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000005', 'b5555555-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'Passive funds remove ___blank___ risk by not relying on human skill.',
   '["Market", "Manager", "Index", "Cost"]',
   'Manager',
   'Passive funds eliminate manager risk because they don''t depend on human decision-making.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000006', 'b5555555-1111-1111-1111-111111111113', 'matching',
   'Match passive fund concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Index replication", "right": "Mirroring exact allocation"},
     {"id": "2", "left": "Tracking error", "right": "Small gap from index"},
     {"id": "3", "left": "Lower cost", "right": "No research teams needed"},
     {"id": "4", "left": "Manager risk", "right": "Eliminated in passive"}
   ]',
   'Understanding these concepts explains why passive investing appeals to many.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000007', 'b5555555-1111-1111-1111-111111111113', 'true_false',
   'Passive funds try to outperform the index.',
   'false',
   'Passive funds aim to replicate the index, not outperform it.',
   7, 10);

-- Q8: Swipe Yes/No - Passive cheaper
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000008', 'b5555555-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Passive funds generally have lower expense ratios than active funds.',
   'yes',
   'Passive funds don''t require research teams or frequent trading, resulting in lower costs.',
   8, 10);

-- Q9: Swipe Yes/No - Passive eliminates manager risk
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000009', 'b5555555-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Passive funds eliminate manager risk.',
   'yes',
   'By tracking an index mechanically, passive funds remove dependence on human skill and decision-making.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000010', 'b5555555-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about passive funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Passive funds track an index"}, {"id": "b", "text": "Passive funds try to beat the index"}, {"id": "c", "text": "Passive funds have lower costs"}, {"id": "d", "text": "Passive funds eliminate manager risk"}]',
   'b',
   'Passive funds aim to replicate the index, not beat it.',
   10, 15);

-- Q11: Myth or Fact - Passive suits long-term
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000011', 'b5555555-1111-1111-1111-111111111113', 'myth_fact',
   'Passive funds may suit long-term wealth builders and cost-sensitive investors.',
   'Is this a myth or fact?',
   'fact',
   'Passive investing rewards consistency and lower costs, making it suitable for long-term investors.',
   11, 10);

-- Q12: Myth or Fact - Passive guarantees returns
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0003-0001-0001-000000000012', 'b5555555-1111-1111-1111-111111111113', 'myth_fact',
   'Passive funds guarantee positive returns.',
   'Is this a myth or fact?',
   'myth',
   'Passive funds track the index, which can rise or fall. They don''t guarantee returns.',
   12, 10);

-- ============================================
-- LEVEL 4: ETFs - QUESTIONS
-- ============================================

-- Q1: MCQ - What ETF stands for
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000001', 'b5555555-1111-1111-1111-111111111114', 'mcq',
   'ETF stands for:',
   NULL,
   '[{"id": "a", "text": "Exchange Traded Fund"}, {"id": "b", "text": "Equity Trading Fund"}, {"id": "c", "text": "Expensive Trading Fund"}, {"id": "d", "text": "Easy Trading Fund"}]',
   'a',
   'ETF = Exchange Traded Fund. It''s usually passive in strategy but traded like a stock.',
   1, 10);

-- Q2: MCQ - ETF trading difference
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000002', 'b5555555-1111-1111-1111-111111111114', 'mcq',
   'Unlike traditional mutual funds, ETFs:',
   NULL,
   '[{"id": "a", "text": "Trade only once per day"}, {"id": "b", "text": "Trade throughout the day like stocks"}, {"id": "c", "text": "Never trade"}, {"id": "d", "text": "Trade only monthly"}]',
   'b',
   'ETFs trade on stock exchanges throughout the day, with prices fluctuating intraday.',
   2, 10);

-- Q3: MCQ - ETF pricing
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000003', 'b5555555-1111-1111-1111-111111111114', 'mcq',
   'ETF market price is determined by:',
   NULL,
   '[{"id": "a", "text": "NAV only"}, {"id": "b", "text": "Supply and demand"}, {"id": "c", "text": "Fund manager"}, {"id": "d", "text": "Government"}]',
   'b',
   'ETF prices are determined by market supply and demand, which may slightly differ from NAV.',
   3, 10);

-- Q4: MCQ - ETF requirement
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000004', 'b5555555-1111-1111-1111-111111111114', 'mcq',
   'To invest in ETFs, you need:',
   NULL,
   '[{"id": "a", "text": "Only a bank account"}, {"id": "b", "text": "A demat account"}, {"id": "c", "text": "Government permission"}, {"id": "d", "text": "No account"}]',
   'b',
   'ETFs trade on stock exchanges, so you need a demat account like for stocks.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000005', 'b5555555-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'ETFs trade ___blank___ the day, unlike mutual funds which price once daily.',
   '["Once", "Throughout", "Never", "Monthly"]',
   'Throughout',
   'ETFs trade continuously during market hours, allowing intraday buying and selling.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000006', 'b5555555-1111-1111-1111-111111111114', 'matching',
   'Match ETF characteristics:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "ETF", "right": "Exchange Traded Fund"},
     {"id": "2", "left": "Trading", "right": "Throughout the day"},
     {"id": "3", "left": "Requirement", "right": "Demat account"},
     {"id": "4", "left": "Pricing", "right": "Supply and demand"}
   ]',
   'Understanding these characteristics helps you decide if ETFs suit your needs.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000007', 'b5555555-1111-1111-1111-111111111114', 'true_false',
   'ETFs are priced once daily like regular mutual funds.',
   'false',
   'ETFs trade throughout the day on stock exchanges, with prices fluctuating based on supply and demand.',
   7, 10);

-- Q8: Swipe Yes/No - ETF needs demat
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000008', 'b5555555-1111-1111-1111-111111111114', 'swipe_yes_no',
   'You need a demat account to invest in ETFs.',
   'yes',
   'ETFs trade on stock exchanges, requiring a demat account like stocks.',
   8, 10);

-- Q9: Swipe Yes/No - ETF lower expense ratio
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000009', 'b5555555-1111-1111-1111-111111111114', 'swipe_yes_no',
   'ETFs often have lower expense ratios than actively managed mutual funds.',
   'yes',
   'ETFs are usually passive, so they have lower expense ratios, though you pay brokerage per trade.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000010', 'b5555555-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement about ETFs:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "ETFs trade throughout the day"}, {"id": "b", "text": "ETFs are priced once daily"}, {"id": "c", "text": "ETFs require a demat account"}, {"id": "d", "text": "ETF prices are determined by supply and demand"}]',
   'b',
   'ETFs trade continuously during market hours, not once daily like regular mutual funds.',
   10, 15);

-- Q11: Myth or Fact - ETF suits exchange traders
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000011', 'b5555555-1111-1111-1111-111111111114', 'myth_fact',
   'ETFs may suit investors comfortable with stock exchanges and seeking intraday flexibility.',
   'Is this a myth or fact?',
   'fact',
   'ETFs provide exchange trading flexibility but require comfort with price fluctuations and demat accounts.',
   11, 10);

-- Q12: Myth or Fact - ETF always cheaper
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0004-0001-0001-000000000012', 'b5555555-1111-1111-1111-111111111114', 'myth_fact',
   'ETFs are always cheaper than mutual funds.',
   'Is this a myth or fact?',
   'myth',
   'ETFs have lower expense ratios but also brokerage charges per trade. Total cost depends on trading frequency.',
   12, 10);

-- ============================================
-- LEVEL 5: THE REAL DEBATE - QUESTIONS
-- ============================================

-- Q1: MCQ - Cost compounding
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000001', 'b5555555-1111-1111-1111-111111111115', 'mcq',
   'Over 20-25 years, a 1% higher expense ratio:',
   NULL,
   '[{"id": "a", "text": "Makes no difference"}, {"id": "b", "text": "Compounds dramatically"}, {"id": "c", "text": "Saves money"}, {"id": "d", "text": "Is invisible"}]',
   'b',
   'Cost differences compound significantly over long periods. A small percentage difference becomes substantial over decades.',
   1, 10);

-- Q2: MCQ - What matters most
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000002', 'b5555555-1111-1111-1111-111111111115', 'mcq',
   'Even the best fund fails if:',
   NULL,
   '[{"id": "a", "text": "It has low cost"}, {"id": "b", "text": "Investor exits early or switches frequently"}, {"id": "c", "text": "It tracks an index"}, {"id": "d", "text": "It has high returns"}]',
   'b',
   'Your behavior matters more than the strategy label. Exiting early or switching frequently destroys returns.',
   2, 10);

-- Q3: MCQ - Philosophy alignment
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000003', 'b5555555-1111-1111-1111-111111111115', 'mcq',
   'If you believe skilled managers can create value, you may prefer:',
   NULL,
   '[{"id": "a", "text": "Passive"}, {"id": "b", "text": "Active"}, {"id": "c", "text": "Neither"}, {"id": "d", "text": "Both equally"}]',
   'b',
   'Your belief system influences comfort level. If you believe in manager skill, active may align better.',
   3, 10);

-- Q4: MCQ - Blended approach
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000004', 'b5555555-1111-1111-1111-111111111115', 'mcq',
   'Many investors use:',
   NULL,
   '[{"id": "a", "text": "Only active"}, {"id": "b", "text": "Core passive allocation with satellite active exposure"}, {"id": "c", "text": "Only passive"}, {"id": "d", "text": "No strategy"}]',
   'b',
   'A blended approach uses passive as core and active for satellite positions. There''s no rigid rule.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000005', 'b5555555-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Without ___blank___, neither active nor passive works.',
   '["Cost", "Returns", "Discipline", "Popularity"]',
   'Discipline',
   'Discipline — staying invested, avoiding emotional exits, and maintaining consistency — is essential for both approaches.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000006', 'b5555555-1111-1111-1111-111111111115', 'matching',
   'Match the success factors:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Cost", "right": "Compounds over time"},
     {"id": "2", "left": "Behavior", "right": "Matters more than strategy"},
     {"id": "3", "left": "Discipline", "right": "Essential for both"},
     {"id": "4", "left": "Time", "right": "Key determinant of success"}
   ]',
   'Understanding these factors helps you succeed regardless of active or passive choice.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000007', 'b5555555-1111-1111-1111-111111111115', 'true_false',
   'Active vs Passive is a war where one must win.',
   'false',
   'It''s not a war. It''s a choice between human skill and market system. Both can work with discipline.',
   7, 10);

-- Q8: Swipe Yes/No - Cost compounds
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000008', 'b5555555-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Cost differences compound significantly over long periods.',
   'yes',
   'A small expense ratio difference becomes substantial over 20-25 years due to compounding.',
   8, 10);

-- Q9: Swipe Yes/No - Behavior matters more
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000009', 'b5555555-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Your behavior matters more than whether you choose active or passive.',
   'yes',
   'Exiting early, switching frequently, or reacting emotionally destroys returns regardless of strategy.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000010', 'b5555555-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Cost compounds over time"}, {"id": "b", "text": "Behavior matters more than strategy"}, {"id": "c", "text": "One approach always wins"}, {"id": "d", "text": "Discipline is essential"}]',
   'c',
   'There''s no rigid rule. Both approaches can work with discipline. It''s about what aligns with your beliefs and goals.',
   10, 15);

-- Q11: Myth or Fact - Studies show consistency rare
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000011', 'b5555555-1111-1111-1111-111111111115', 'myth_fact',
   'Many global studies show that while some active funds outperform, many struggle long-term.',
   'Is this a myth or fact?',
   'fact',
   'Studies consistently show that outperformance is rare and cost plays a big role in long-term returns.',
   11, 10);

-- Q12: Myth or Fact - Active useless
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c5555555-0005-0001-0001-000000000012', 'b5555555-1111-1111-1111-111111111115', 'myth_fact',
   'Active investing is useless.',
   'Is this a myth or fact?',
   'myth',
   'Some active funds do outperform. Active investing isn''t useless, but consistency is rare and requires belief in manager skill.',
   12, 10);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a5555555-5555-5555-5555-555555555555';
-- SELECT COUNT(*) as question_count FROM level_questions WHERE level_id LIKE 'c5555555-%';
-- SELECT l.display_name, COUNT(lq.id) as question_count 
-- FROM levels l 
-- LEFT JOIN level_questions lq ON l.id = lq.level_id 
-- WHERE l.world_id = 'a5555555-5555-5555-5555-555555555555' 
-- GROUP BY l.id, l.display_name 
-- ORDER BY l.order_index;
