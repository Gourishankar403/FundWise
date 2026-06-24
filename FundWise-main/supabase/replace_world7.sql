-- ============================================
-- REPLACE WORLD 7: FEES & EXPENSES
-- Complete replacement SQL
-- ============================================

-- Step 1: Delete existing World 7 data (CASCADE will handle related records)
DELETE FROM worlds 
WHERE id = 'a7777777-7777-7777-7777-777777777777'
   OR name = 'fees_and_expenses';

-- Step 2: Insert new World 7 with updated description
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a7777777-7777-7777-7777-777777777777', 'fees_and_expenses', 'Fees & Expenses', '🦊 The silent force that shapes your long-term returns — Understand how mutual fund fees work, how they are charged, what expense ratio means, how costs compound over time, and why cost awareness is non-negotiable for intelligent investing', '💰', '#F44336', '#FFEBEE', 7, 600);

-- Step 3: Insert 6 Levels for World 7
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Why Fees Exist — And Why They Matter
  ('b7777777-1111-1111-1111-111111111111', 'a7777777-7777-7777-7777-777777777777', 'why_fees_exist', 'Why Fees Exist', 'The Uncomfortable Truth — Understanding why fees exist and why they matter', '📖', 1, 'easy', 25, 15, 70),
  
  -- Level 2: What Is Expense Ratio? (The Core Concept)
  ('b7777777-1111-1111-1111-111111111112', 'a7777777-7777-7777-7777-777777777777', 'expense_ratio', 'Expense Ratio', 'The Core Concept — Understanding what expense ratio means and how it works', '📊', 2, 'medium', 30, 20, 70),
  
  -- Level 3: Types of Fees Beyond Expense Ratio
  ('b7777777-1111-1111-1111-111111111113', 'a7777777-7777-7777-7777-777777777777', 'types_of_fees', 'Types of Fees', 'Beyond Expense Ratio — Understanding entry load, exit load, and other costs', '💳', 3, 'medium', 30, 20, 70),
  
  -- Level 4: The Mathematics of Cost Compounding
  ('b7777777-1111-1111-1111-111111111114', 'a7777777-7777-7777-7777-777777777777', 'cost_compounding', 'Cost Compounding', 'The Mathematics — Understanding how costs compound over time', '🔢', 4, 'hard', 50, 30, 75),
  
  -- Level 5: Evaluating Fees Intelligently
  ('b7777777-1111-1111-1111-111111111115', 'a7777777-7777-7777-7777-777777777777', 'evaluating_fees', 'Evaluating Fees', 'Intelligent Evaluation — Understanding how to compare and evaluate fees', '🔍', 5, 'hard', 50, 30, 75),
  
  -- Level 6: The Bigger Lesson — Control What You Can
  ('b7777777-1111-1111-1111-111111111116', 'a7777777-7777-7777-7777-777777777777', 'control_what_you_can', 'Control What You Can', 'The Bigger Lesson — Understanding what you can and cannot control', '💭', 6, 'hard', 50, 30, 75);

-- ============================================
-- LEVEL 1: WHY FEES EXIST - QUESTIONS
-- ============================================

-- Q1: MCQ - Why fees exist
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000001', 'b7777777-1111-1111-1111-111111111111', 'mcq',
   'Mutual fund fees exist because:',
   NULL,
   '[{"id": "a", "text": "Funds are charities"}, {"id": "b", "text": "Funds need to pay for managers, analysts, operations, and infrastructure"}, {"id": "c", "text": "To confuse investors"}, {"id": "d", "text": "They are optional"}]',
   'b',
   'Fees pay for fund managers, analysts, operations teams, compliance officers, custodians, auditors, and technology systems. Fees are how the system sustains itself.',
   1, 10);

-- Q2: MCQ - Why fees are dangerous
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000002', 'b7777777-1111-1111-1111-111111111111', 'mcq',
   'Fees are dangerous because:',
   NULL,
   '[{"id": "a", "text": "They are small, quiet, automatically deducted, and guaranteed"}, {"id": "b", "text": "They are large and visible"}, {"id": "c", "text": "They are optional"}, {"id": "d", "text": "They don''t matter"}]',
   'a',
   'Fees are small, quiet, automatically deducted, and guaranteed. Unlike market returns which may or may not come, fees are definitely deducted.',
   2, 10);

-- Q3: MCQ - Fees vs returns certainty
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000003', 'b7777777-1111-1111-1111-111111111111', 'mcq',
   'Unlike market returns, fees are:',
   NULL,
   '[{"id": "a", "text": "Guaranteed deductions"}, {"id": "b", "text": "Optional"}, {"id": "c", "text": "Never charged"}, {"id": "d", "text": "Only for some funds"}]',
   'a',
   'Markets may or may not give 12% return, but expense ratio will definitely be deducted. Fees are guaranteed deductions.',
   3, 10);

-- Q4: MCQ - Why fees are invisible
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000004', 'b7777777-1111-1111-1111-111111111111', 'mcq',
   'Fees are invisible because:',
   NULL,
   '[{"id": "a", "text": "You receive a separate bill"}, {"id": "b", "text": "Fee is adjusted within NAV itself"}, {"id": "c", "text": "They are shown separately"}, {"id": "d", "text": "They are optional"}]',
   'b',
   'You don''t see a bill or receive an invoice. The fee is adjusted within NAV itself, making it invisible. Invisible costs are the most ignored costs.',
   4, 10);

-- Q5: MCQ - Fee impact over time
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000005', 'b7777777-1111-1111-1111-111111111111', 'mcq',
   'Fee impact over time:',
   NULL,
   '[{"id": "a", "text": "Stays the same"}, {"id": "b", "text": "Gets smaller"}, {"id": "c", "text": "Becomes massive over 20 years"}, {"id": "d", "text": "Disappears"}]',
   'c',
   'Over 1 year fees look small, over 5 years noticeable, over 20 years massive. Fees compound negatively while returns compound positively.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000006', 'b7777777-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Fees compound ___blank___, while returns compound positively.',
   '["Positively", "Negatively", "Neutrally", "Slowly"]',
   'Negatively',
   'Fees compound negatively, reducing your wealth over time, while returns compound positively.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000007', 'b7777777-1111-1111-1111-111111111111', 'matching',
   'Match the time period with fee impact:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "1 year", "right": "Fees look small"},
     {"id": "2", "left": "5 years", "right": "Noticeable"},
     {"id": "3", "left": "20 years", "right": "Massive"},
     {"id": "4", "left": "Fees", "right": "Guaranteed deductions"}
   ]',
   'Understanding fee impact over time helps you appreciate cost awareness.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000008', 'b7777777-1111-1111-1111-111111111111', 'true_false',
   'Mutual funds are charities and don''t need fees.',
   'false',
   'Mutual funds are structured financial products managed by professionals. Fees pay for managers, analysts, operations, and infrastructure.',
   8, 10);

-- Q9: Swipe Yes/No - Fees are guaranteed
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000009', 'b7777777-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Unlike market returns, fees are guaranteed deductions.',
   'yes',
   'Markets may or may not give returns, but expense ratio will definitely be deducted. Fees are guaranteed.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000010', 'b7777777-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Fees pay for fund infrastructure"}, {"id": "b", "text": "Fees are optional"}, {"id": "c", "text": "Fees are invisible"}, {"id": "d", "text": "Fees compound negatively"}]',
   'b',
   'Fees are not optional. They are guaranteed deductions that pay for fund operations and infrastructure.',
   10, 15);

-- Q11: Myth or Fact - Fees don't matter
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000011', 'b7777777-1111-1111-1111-111111111111', 'myth_fact',
   'Fees don''t matter because they are small.',
   'Is this a myth or fact?',
   'myth',
   'Fees may look small initially but compound negatively over time. Over 20 years, the impact becomes massive.',
   11, 10);

-- Q12: Myth or Fact - Fees are invisible
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0001-0001-0001-000000000012', 'b7777777-1111-1111-1111-111111111111', 'myth_fact',
   'Fees are invisible because they are adjusted within NAV itself.',
   'Is this a myth or fact?',
   'fact',
   'You don''t see a bill or invoice. The fee is adjusted within NAV, making it invisible and easy to ignore.',
   12, 10);

-- ============================================
-- LEVEL 2: EXPENSE RATIO - QUESTIONS
-- ============================================

-- Q1: MCQ - What is expense ratio
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000001', 'b7777777-1111-1111-1111-111111111112', 'mcq',
   'Expense ratio is:',
   NULL,
   '[{"id": "a", "text": "The annual percentage of your investment that goes toward managing the fund"}, {"id": "b", "text": "The return you get"}, {"id": "c", "text": "The NAV"}, {"id": "d", "text": "The fund size"}]',
   'a',
   'Expense ratio is the annual percentage of your investment that goes toward managing the fund. If expense ratio is 1.5% and you invest ₹1,00,000, ₹1,500 per year goes toward fund expenses.',
   1, 10);

-- Q2: MCQ - What expense ratio covers
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000002', 'b7777777-1111-1111-1111-111111111112', 'mcq',
   'Expense ratio typically includes:',
   NULL,
   '[{"id": "a", "text": "Only fund manager salary"}, {"id": "b", "text": "Fund manager salary, research costs, administrative expenses, marketing, distribution commissions, registrar fees, custodian fees"}, {"id": "c", "text": "Only returns"}, {"id": "d", "text": "Only NAV"}]',
   'b',
   'Expense ratio includes fund manager salary, research costs, administrative expenses, marketing expenses, distribution commissions, registrar & transfer agent fees, and custodian fees. It funds the entire infrastructure.',
   2, 10);

-- Q3: MCQ - How expense ratio is charged
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000003', 'b7777777-1111-1111-1111-111111111112', 'mcq',
   'Expense ratio is charged:',
   NULL,
   '[{"id": "a", "text": "Annually as a lump sum"}, {"id": "b", "text": "Daily from fund assets"}, {"id": "c", "text": "Monthly"}, {"id": "d", "text": "Never"}]',
   'b',
   'Expense ratio is deducted daily from fund assets, not annually as a lump sum. NAV already reflects the cost.',
   3, 10);

-- Q4: MCQ - Gross vs net returns
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000004', 'b7777777-1111-1111-1111-111111111112', 'mcq',
   'If a fund earns 10% gross and expense ratio is 1%, you effectively receive:',
   NULL,
   '[{"id": "a", "text": "10%"}, {"id": "b", "text": "~9%"}, {"id": "c", "text": "11%"}, {"id": "d", "text": "1%"}]',
   'b',
   'Gross return minus expenses equals net return. If fund earns 10% gross and expense ratio is 1%, you effectively receive ~9%.',
   4, 10);

-- Q5: MCQ - Direct vs regular plans
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000005', 'b7777777-1111-1111-1111-111111111112', 'mcq',
   'Direct plans have:',
   NULL,
   '[{"id": "a", "text": "Higher expense ratio"}, {"id": "b", "text": "Lower expense ratio, no distributor commission"}, {"id": "c", "text": "Same expense ratio"}, {"id": "d", "text": "No expense ratio"}]',
   'b',
   'Direct plans have lower expense ratio with no distributor commission. Regular plans have higher expense ratio including distributor commission. Over long periods, this difference becomes significant.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000006', 'b7777777-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Expense ratio directly reduces your ___blank___ power.',
   '["Trading", "Compounding", "Risk", "Popularity"]',
   'Compounding',
   'Expense ratio directly reduces your compounding power by reducing net returns.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000007', 'b7777777-1111-1111-1111-111111111112', 'matching',
   'Match expense ratio concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Expense ratio", "right": "Annual percentage for fund management"},
     {"id": "2", "left": "Charging method", "right": "Deducted daily from assets"},
     {"id": "3", "left": "Direct plan", "right": "Lower expense ratio"},
     {"id": "4", "left": "Regular plan", "right": "Includes distributor commission"}
   ]',
   'Understanding these concepts helps you understand how expense ratio works.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000008', 'b7777777-1111-1111-1111-111111111112', 'true_false',
   'Expense ratio is deducted annually as a lump sum.',
   'false',
   'Expense ratio is deducted daily from fund assets. NAV already reflects the cost.',
   8, 10);

-- Q9: Swipe Yes/No - Expense ratio reduces returns
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000009', 'b7777777-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Expense ratio reduces your net returns.',
   'yes',
   'Gross return minus expenses equals net return. Expense ratio directly reduces your compounding power.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000010', 'b7777777-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement about expense ratio:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Expense ratio is annual percentage for fund management"}, {"id": "b", "text": "Expense ratio is deducted daily"}, {"id": "c", "text": "Expense ratio increases your returns"}, {"id": "d", "text": "Direct plans have lower expense ratio"}]',
   'c',
   'Expense ratio reduces your returns, not increases them. It is deducted from fund assets, reducing net returns.',
   10, 15);

-- Q11: Myth or Fact - Expense ratio is just profit
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000011', 'b7777777-1111-1111-1111-111111111112', 'myth_fact',
   'Expense ratio is just profit for the AMC.',
   'Is this a myth or fact?',
   'myth',
   'Expense ratio funds the entire infrastructure including managers, analysts, operations, compliance, custodians, auditors, and technology.',
   11, 10);

-- Q12: Myth or Fact - Direct vs regular difference matters
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0002-0001-0001-000000000012', 'b7777777-1111-1111-1111-111111111112', 'myth_fact',
   'The difference between direct and regular plan expense ratios becomes significant over long periods.',
   'Is this a myth or fact?',
   'fact',
   'Direct plans have lower expense ratio. Over long periods, this difference compounds and becomes significant.',
   12, 10);

-- ============================================
-- LEVEL 3: TYPES OF FEES - QUESTIONS
-- ============================================

-- Q1: MCQ - Entry load status
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000001', 'b7777777-1111-1111-1111-111111111113', 'mcq',
   'In India, entry load:',
   NULL,
   '[{"id": "a", "text": "Is generally removed"}, {"id": "b", "text": "Is always charged"}, {"id": "c", "text": "Is 5%"}, {"id": "d", "text": "Is mandatory"}]',
   'a',
   'Entry load is generally removed in India, which improved investor protection.',
   1, 10);

-- Q2: MCQ - Exit load purpose
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000002', 'b7777777-1111-1111-1111-111111111113', 'mcq',
   'Exit load is charged to:',
   NULL,
   '[{"id": "a", "text": "Increase returns"}, {"id": "b", "text": "Discourage short-term exits and protect long-term investors"}, {"id": "c", "text": "Confuse investors"}, {"id": "d", "text": "Never charge"}]',
   'b',
   'Exit load is charged if you redeem units before a specified period. It discourages short-term exits and protects long-term investors.',
   2, 10);

-- Q3: MCQ - Exit load example
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000003', 'b7777777-1111-1111-1111-111111111113', 'mcq',
   'An example of exit load is:',
   NULL,
   '[{"id": "a", "text": "1% if redeemed within 1 year"}, {"id": "b", "text": "1% always"}, {"id": "c", "text": "No exit load"}, {"id": "d", "text": "5% always"}]',
   'a',
   'Exit load is conditional, charged if redeemed before a specified period. Example: 1% if redeemed within 1 year.',
   3, 10);

-- Q4: MCQ - ETF costs
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000004', 'b7777777-1111-1111-1111-111111111113', 'mcq',
   'If you buy ETFs, you pay:',
   NULL,
   '[{"id": "a", "text": "Brokerage and bid-ask spread"}, {"id": "b", "text": "Only expense ratio"}, {"id": "c", "text": "No costs"}, {"id": "d", "text": "Only exit load"}]',
   'a',
   'ETFs have brokerage costs and bid-ask spread. These are transaction costs, not expense ratio.',
   4, 10);

-- Q5: MCQ - Tracking error
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000005', 'b7777777-1111-1111-1111-111111111113', 'mcq',
   'Passive funds have tracking error because:',
   NULL,
   '[{"id": "a", "text": "They perfectly match index"}, {"id": "b", "text": "Tracking error + expense ratio create small deviation from index"}, {"id": "c", "text": "They don''t track index"}, {"id": "d", "text": "No tracking error exists"}]',
   'b',
   'Passive funds aim to track an index, but tracking error plus expense ratio create small deviation. This is subtle but real.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000006', 'b7777777-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'Exit load is ___blank___, not permanent.',
   '["Conditional", "Fixed", "High", "Low"]',
   'Conditional',
   'Exit load is conditional, charged only if you redeem before a specified period.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000007', 'b7777777-1111-1111-1111-111111111113', 'matching',
   'Match fee types with their characteristics:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Entry load", "right": "Generally removed in India"},
     {"id": "2", "left": "Exit load", "right": "Conditional early redemption fee"},
     {"id": "3", "left": "ETF costs", "right": "Brokerage and bid-ask spread"},
     {"id": "4", "left": "Tracking error", "right": "Deviation from index"}
   ]',
   'Understanding different fee types helps you understand total cost.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000008', 'b7777777-1111-1111-1111-111111111113', 'true_false',
   'Exit load is always charged regardless of when you redeem.',
   'false',
   'Exit load is conditional, charged only if you redeem before a specified period. It discourages short-term exits.',
   8, 10);

-- Q9: Swipe Yes/No - Switching funds increases cost
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000009', 'b7777777-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Switching funds frequently can trigger exit loads and increase behavioural cost.',
   'yes',
   'Frequent switching can trigger exit loads, increase behavioural cost, and interrupt compounding. Cost is not only percentage — behaviour creates cost too.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000010', 'b7777777-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Entry load is generally removed"}, {"id": "b", "text": "Exit load is always charged"}, {"id": "c", "text": "ETFs have brokerage costs"}, {"id": "d", "text": "Tracking error creates deviation"}]',
   'b',
   'Exit load is conditional, not always charged. It is charged only if you redeem before a specified period.',
   10, 15);

-- Q11: Myth or Fact - Exit load is permanent
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000011', 'b7777777-1111-1111-1111-111111111113', 'myth_fact',
   'Exit load is permanent and always charged.',
   'Is this a myth or fact?',
   'myth',
   'Exit load is conditional, charged only if you redeem before a specified period. It is not permanent.',
   11, 10);

-- Q12: Myth or Fact - Behaviour creates cost
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0003-0001-0001-000000000012', 'b7777777-1111-1111-1111-111111111113', 'myth_fact',
   'Cost is not only percentage — behaviour creates cost too.',
   'Is this a myth or fact?',
   'fact',
   'Switching funds frequently can trigger exit loads, increase behavioural cost, and interrupt compounding.',
   12, 10);

-- ============================================
-- LEVEL 4: COST COMPOUNDING - QUESTIONS
-- ============================================

-- Q1: MCQ - Small percentage illusion
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000001', 'b7777777-1111-1111-1111-111111111114', 'mcq',
   '1% expense ratio doesn''t feel like much, but over 25 years:',
   NULL,
   '[{"id": "a", "text": "Makes no difference"}, {"id": "b", "text": "Difference becomes lakhs"}, {"id": "c", "text": "Saves money"}, {"id": "d", "text": "Is invisible"}]',
   'b',
   'A small percentage difference compounds dramatically over time. Over 25 years, the difference becomes lakhs.',
   1, 10);

-- Q2: MCQ - Compounding effect
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000002', 'b7777777-1111-1111-1111-111111111114', 'mcq',
   'Returns compound positively while fees compound:',
   NULL,
   '[{"id": "a", "text": "Positively"}, {"id": "b", "text": "Negatively"}, {"id": "c", "text": "Neutrally"}, {"id": "d", "text": "Slowly"}]',
   'b',
   'Returns compound positively, increasing your wealth. Fees compound negatively, reducing your wealth over time.',
   2, 10);

-- Q3: MCQ - Long-term comparison
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000003', 'b7777777-1111-1111-1111-111111111114', 'mcq',
   'If two funds both generate 12% gross return, Fund A has 2% expense ratio and Fund B has 0.5% expense ratio:',
   NULL,
   '[{"id": "a", "text": "Both perform the same"}, {"id": "b", "text": "Fund B significantly outperforms over 20-25 years"}, {"id": "c", "text": "Fund A outperforms"}, {"id": "d", "text": "No difference"}]',
   'b',
   'Same gross performance, different expense. Over 20-25 years, Fund B significantly outperforms purely because of lower cost.',
   3, 10);

-- Q4: MCQ - Cost vs performance trade-off
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000004', 'b7777777-1111-1111-1111-111111111114', 'mcq',
   'Higher cost may be justified if:',
   NULL,
   '[{"id": "a", "text": "Active fund consistently outperforms"}, {"id": "b", "text": "Fund has high cost"}, {"id": "c", "text": "Fund has low returns"}, {"id": "d", "text": "Fund is popular"}]',
   'a',
   'Higher cost may be justified if active fund consistently outperforms. But higher cost without outperformance reduces net return meaningfully.',
   4, 10);

-- Q5: MCQ - Cost certainty
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000005', 'b7777777-1111-1111-1111-111111111114', 'mcq',
   'Alpha (extra return) is uncertain, but expense ratio is:',
   NULL,
   '[{"id": "a", "text": "Uncertain"}, {"id": "b", "text": "Certain"}, {"id": "c", "text": "Optional"}, {"id": "d", "text": "Variable"}]',
   'b',
   'Alpha is uncertain. Expense ratio is certain. That single truth changes how intelligent investors think.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000006', 'b7777777-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'Over decades, cost difference ___blank___ dramatically.',
   '["Shrinks", "Widens", "Stays same", "Disappears"]',
   'Widens',
   'If return is 12% and cost is 2%, net is 10%. Over decades, this difference widens dramatically due to compounding.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000007', 'b7777777-1111-1111-1111-111111111114', 'matching',
   'Match the concept with its characteristic:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Returns", "right": "Compound positively"},
     {"id": "2", "left": "Fees", "right": "Compound negatively"},
     {"id": "3", "left": "Alpha", "right": "Uncertain"},
     {"id": "4", "left": "Expense ratio", "right": "Certain"}
   ]',
   'Understanding these concepts helps you appreciate cost impact.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000008', 'b7777777-1111-1111-1111-111111111114', 'true_false',
   'A 1% expense ratio difference makes no difference over long periods.',
   'false',
   'A small percentage difference compounds dramatically over time. Over 25 years, the difference becomes lakhs.',
   8, 10);

-- Q9: Swipe Yes/No - Cost compounds
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000009', 'b7777777-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Cost differences compound dramatically over long periods.',
   'yes',
   'Returns compound positively while fees compound negatively. Over decades, cost differences widen dramatically.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000010', 'b7777777-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Returns compound positively"}, {"id": "b", "text": "Fees compound negatively"}, {"id": "c", "text": "Cost differences don''t matter"}, {"id": "d", "text": "Expense ratio is certain"}]',
   'c',
   'Cost differences matter significantly. Over 20-25 years, even small differences compound dramatically.',
   10, 15);

-- Q11: Myth or Fact - Cost doesn't matter long-term
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000011', 'b7777777-1111-1111-1111-111111111114', 'myth_fact',
   'Cost differences don''t matter over long periods.',
   'Is this a myth or fact?',
   'myth',
   'Cost differences compound dramatically over time. Over 25 years, even small differences become lakhs.',
   11, 10);

-- Q12: Myth or Fact - Expense ratio is certain
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0004-0001-0001-000000000012', 'b7777777-1111-1111-1111-111111111114', 'myth_fact',
   'Expense ratio is certain, while alpha is uncertain.',
   'Is this a myth or fact?',
   'fact',
   'Alpha (extra return) is uncertain. Expense ratio is certain. That single truth changes how intelligent investors think.',
   12, 10);

-- ============================================
-- LEVEL 5: EVALUATING FEES - QUESTIONS
-- ============================================

-- Q1: MCQ - Lowest cost always best
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000001', 'b7777777-1111-1111-1111-111111111115', 'mcq',
   'Lowest cost is:',
   NULL,
   '[{"id": "a", "text": "Always best"}, {"id": "b", "text": "Not always best — consider fund strategy, track record, risk profile, and goals"}, {"id": "c", "text": "Never important"}, {"id": "d", "text": "Only factor"}]',
   'b',
   'Lowest cost is not always best. You must consider fund strategy, track record, risk profile, and your goals. Cost is one factor — but an important one.',
   1, 10);

-- Q2: MCQ - How to compare expense ratio
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000002', 'b7777777-1111-1111-1111-111111111115', 'mcq',
   'Compare expense ratio:',
   NULL,
   '[{"id": "a", "text": "Across all fund types"}, {"id": "b", "text": "Within the same category (equity vs equity, debt vs debt)"}, {"id": "c", "text": "Never compare"}, {"id": "d", "text": "Only with ETFs"}]',
   'b',
   'Compare expense ratio within category — equity vs equity, debt vs debt, index vs index. Different categories naturally have different cost structures.',
   2, 10);

-- Q3: MCQ - SEBI mandates
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000003', 'b7777777-1111-1111-1111-111111111115', 'mcq',
   'SEBI mandates:',
   NULL,
   '[{"id": "a", "text": "Clear disclosure of expense ratio, regular reporting, category caps"}, {"id": "b", "text": "No disclosure"}, {"id": "c", "text": "High costs"}, {"id": "d", "text": "No regulation"}]',
   'a',
   'SEBI mandates clear disclosure of expense ratio, regular reporting, and category caps. Regulatory oversight protects investors from extreme overcharging.',
   3, 10);

-- Q4: MCQ - Behavioural discipline
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000004', 'b7777777-1111-1111-1111-111111111115', 'mcq',
   'Long-term holding:',
   NULL,
   '[{"id": "a", "text": "Increases exit load"}, {"id": "b", "text": "Reduces exit load, allows compounding, offsets cost impact"}, {"id": "c", "text": "Increases costs"}, {"id": "d", "text": "Has no effect"}]',
   'b',
   'Long-term holding reduces exit load, allows compounding, and offsets cost impact. Switching constantly increases cost leakage.',
   4, 10);

-- Q5: MCQ - Expense ratio analogy
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000005', 'b7777777-1111-1111-1111-111111111115', 'mcq',
   'Think of expense ratio like:',
   NULL,
   '[{"id": "a", "text": "Returns"}, {"id": "b", "text": "Friction"}, {"id": "c", "text": "Risk"}, {"id": "d", "text": "Popularity"}]',
   'b',
   'Think of expense ratio like friction. Small friction slows progress. Less friction means smoother compounding.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000006', 'b7777777-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Cost is one factor — but an ___blank___ one.',
   '["Unimportant", "Important", "Optional", "Fixed"]',
   'Important',
   'Cost is one factor — but an important one. You must consider other factors too, but cost awareness is powerful.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000007', 'b7777777-1111-1111-1111-111111111115', 'matching',
   'Match evaluation concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Compare expense ratio", "right": "Within same category"},
     {"id": "2", "left": "SEBI mandates", "right": "Clear disclosure and caps"},
     {"id": "3", "left": "Long-term holding", "right": "Reduces cost impact"},
     {"id": "4", "left": "Expense ratio", "right": "Like friction"}
   ]',
   'Understanding these concepts helps you evaluate fees intelligently.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000008', 'b7777777-1111-1111-1111-111111111115', 'true_false',
   'Lowest cost is always the best choice.',
   'false',
   'Lowest cost is not always best. You must consider fund strategy, track record, risk profile, and your goals.',
   8, 10);

-- Q9: Swipe Yes/No - Compare within category
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000009', 'b7777777-1111-1111-1111-111111111115', 'swipe_yes_no',
   'You should compare expense ratio within the same category.',
   'yes',
   'Compare expense ratio within category — equity vs equity, debt vs debt. Different categories have different cost structures.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000010', 'b7777777-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Compare expense ratio within category"}, {"id": "b", "text": "Lowest cost is always best"}, {"id": "c", "text": "Long-term holding reduces cost impact"}, {"id": "d", "text": "SEBI mandates disclosure"}]',
   'b',
   'Lowest cost is not always best. You must consider fund strategy, track record, risk profile, and your goals.',
   10, 15);

-- Q11: Myth or Fact - Cost is only factor
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000011', 'b7777777-1111-1111-1111-111111111115', 'myth_fact',
   'Cost is the only factor to consider when choosing funds.',
   'Is this a myth or fact?',
   'myth',
   'Cost is one important factor, but you must also consider fund strategy, track record, risk profile, and your goals.',
   11, 10);

-- Q12: Myth or Fact - Long-term reduces cost
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0005-0001-0001-000000000012', 'b7777777-1111-1111-1111-111111111115', 'myth_fact',
   'Long-term holding reduces exit load and offsets cost impact.',
   'Is this a myth or fact?',
   'fact',
   'Long-term holding reduces exit load, allows compounding, and offsets cost impact. Switching constantly increases cost leakage.',
   12, 10);

-- ============================================
-- LEVEL 6: CONTROL WHAT YOU CAN - QUESTIONS
-- ============================================

-- Q1: MCQ - What you cannot control
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000001', 'b7777777-1111-1111-1111-111111111116', 'mcq',
   'You cannot control:',
   NULL,
   '[{"id": "a", "text": "Economic cycles, global events, interest rates"}, {"id": "b", "text": "Cost"}, {"id": "c", "text": "Behaviour"}, {"id": "d", "text": "Patience"}]',
   'a',
   'You cannot control economic cycles, global events, or interest rates. But you can control cost, behaviour, and patience.',
   1, 10);

-- Q2: MCQ - What you can control
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000002', 'b7777777-1111-1111-1111-111111111116', 'mcq',
   'You can control:',
   NULL,
   '[{"id": "a", "text": "Economic cycles"}, {"id": "b", "text": "Cost, behaviour, patience"}, {"id": "c", "text": "Global events"}, {"id": "d", "text": "Interest rates"}]',
   'b',
   'You can control cost, behaviour, and patience. These are among the few certainties you can influence.',
   2, 10);

-- Q3: MCQ - Fees certainty
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000003', 'b7777777-1111-1111-1111-111111111116', 'mcq',
   'Among markets, returns, alpha, and expense ratio, which is certain?',
   NULL,
   '[{"id": "a", "text": "Markets"}, {"id": "b", "text": "Returns"}, {"id": "c", "text": "Alpha"}, {"id": "d", "text": "Expense ratio"}]',
   'd',
   'Markets uncertain. Returns uncertain. Alpha uncertain. Expense ratio certain. So control the certain variable.',
   3, 10);

-- Q4: MCQ - Cost awareness builds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000004', 'b7777777-1111-1111-1111-111111111116', 'mcq',
   'When you understand cost:',
   NULL,
   '[{"id": "a", "text": "You avoid unnecessary switching, compare intelligently, think long-term"}, {"id": "b", "text": "You switch more"}, {"id": "c", "text": "You ignore costs"}, {"id": "d", "text": "You panic"}]',
   'a',
   'Cost awareness builds discipline. When you understand cost, you avoid unnecessary switching, compare intelligently, and think long-term. Education prevents leakage.',
   4, 10);

-- Q5: MCQ - Fees are enemies
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000005', 'b7777777-1111-1111-1111-111111111116', 'mcq',
   'Fees are:',
   NULL,
   '[{"id": "a", "text": "Enemies"}, {"id": "b", "text": "Not enemies — they pay for structure, but ignoring them is expensive"}, {"id": "c", "text": "Optional"}, {"id": "d", "text": "Unimportant"}]',
   'b',
   'Fees are not enemies. They pay for structure. But ignoring them is expensive. Smart investors understand, compare, and respect cost, but don''t obsess blindly.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000006', 'b7777777-1111-1111-1111-111111111116', 'fill_blank',
   'Complete the sentence:',
   'Control the ___blank___ variable.',
   '["Uncertain", "Certain", "Optional", "Fixed"]',
   'Certain',
   'Markets uncertain. Returns uncertain. Alpha uncertain. Expense ratio certain. So control the certain variable.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000007', 'b7777777-1111-1111-1111-111111111116', 'matching',
   'Match what you can and cannot control:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Cannot control", "right": "Economic cycles"},
     {"id": "2", "left": "Can control", "right": "Cost"},
     {"id": "3", "left": "Can control", "right": "Behaviour"},
     {"id": "4", "left": "Certain", "right": "Expense ratio"}
   ]',
   'Understanding what you can control helps you focus on what matters.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000008', 'b7777777-1111-1111-1111-111111111116', 'true_false',
   'You can control economic cycles and global events.',
   'false',
   'You cannot control economic cycles, global events, or interest rates. But you can control cost, behaviour, and patience.',
   8, 10);

-- Q9: Swipe Yes/No - Expense ratio is certain
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000009', 'b7777777-1111-1111-1111-111111111116', 'swipe_yes_no',
   'Expense ratio is certain, while markets and returns are uncertain.',
   'yes',
   'Markets uncertain. Returns uncertain. Alpha uncertain. Expense ratio certain. So control the certain variable.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000010', 'b7777777-1111-1111-1111-111111111116', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "You can control cost"}, {"id": "b", "text": "You can control economic cycles"}, {"id": "c", "text": "Expense ratio is certain"}, {"id": "d", "text": "Cost awareness builds discipline"}]',
   'b',
   'You cannot control economic cycles, global events, or interest rates. But you can control cost, behaviour, and patience.',
   10, 15);

-- Q11: Myth or Fact - Fees are enemies
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000011', 'b7777777-1111-1111-1111-111111111116', 'myth_fact',
   'Fees are enemies that should be avoided completely.',
   'Is this a myth or fact?',
   'myth',
   'Fees are not enemies. They pay for structure. But ignoring them is expensive. Smart investors understand, compare, and respect cost, but don''t obsess blindly.',
   11, 10);

-- Q12: Myth or Fact - Cost awareness is powerful
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c7777777-0006-0001-0001-000000000012', 'b7777777-1111-1111-1111-111111111116', 'myth_fact',
   'Cost awareness is one of the most powerful long-term advantages.',
   'Is this a myth or fact?',
   'fact',
   'Cost awareness builds discipline, prevents unnecessary switching, and helps you think long-term. It is one of the most powerful long-term advantages.',
   12, 10);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a7777777-7777-7777-7777-777777777777';
-- SELECT COUNT(*) as question_count FROM level_questions WHERE level_id LIKE 'c7777777-%';
-- SELECT l.display_name, COUNT(lq.id) as question_count 
-- FROM levels l 
-- LEFT JOIN level_questions lq ON l.id = lq.level_id 
-- WHERE l.world_id = 'a7777777-7777-7777-7777-777777777777' 
-- GROUP BY l.id, l.display_name 
-- ORDER BY l.order_index;
