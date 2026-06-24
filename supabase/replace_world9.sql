-- ============================================
-- REPLACE WORLD 9: HOW TO INVEST IN MUTUAL FUNDS
-- Complete replacement SQL with levels, questions, and intro slides
-- ============================================

-- Step 1: Delete existing World 9 data (if any)
DELETE FROM worlds 
WHERE id = 'a9999999-9999-9999-9999-999999999999'
   OR name = 'how_to_invest_in_mutual_funds';

-- Step 2: Insert new World 9
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  (
    'a9999999-9999-9999-9999-999999999999',
    'how_to_invest_in_mutual_funds',
    'How to Invest in Mutual Funds',
    '🦊 Starting is simple. Staying is intelligent — Move from theory to calm, structured action: goals, time horizon, risk, process, behaviour, and long-term discipline.',
    '🎯',
    '#3F51B5',
    '#E8EAF6',
    9,
    800
  );

-- Step 3: Insert 6 Levels for World 9
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Before You Invest — The Preparation Phase
  ('b9999999-1111-1111-1111-111111111111', 'a9999999-9999-9999-9999-999999999999',
   'before_you_invest_preparation', 'Before You Invest — Preparation',
   'Slow down before you start — Define goals, time horizon, risk tolerance, and build an emergency cushion so investing feels calm, not chaotic.',
   '🧭', 1, 'easy', 25, 15, 70),

  -- Level 2: Choosing the Right Fund — Rational Selection
  ('b9999999-1111-1111-1111-111111111112', 'a9999999-9999-9999-9999-999999999999',
   'choosing_right_fund', 'Choosing the Right Fund',
   'Avoid the top‑performer trap — Match fund type to goal, horizon, cost, and risk instead of chasing last year''s winners.',
   '🧠', 2, 'medium', 30, 20, 70),

  -- Level 3: How to Invest — The Actual Process
  ('b9999999-1111-1111-1111-111111111113', 'a9999999-9999-9999-9999-999999999999',
   'how_to_invest_process', 'How to Invest — Process',
   'Turn intention into action — KYC, platforms, direct vs regular, SIP vs lump sum, and sensible allocation.',
   '🧾', 3, 'medium', 30, 20, 70),

  -- Level 4: After Investing — What to Do (And What Not to Do)
  ('b9999999-1111-1111-1111-111111111114', 'a9999999-9999-9999-9999-999999999999',
   'after_investing', 'After Investing — Behaviour in Practice',
   'Stop over-tracking and over-reacting — Learn review rhythm, rebalancing, and what to ignore.',
   '📅', 4, 'hard', 50, 30, 75),

  -- Level 5: Behaviour — The Real Determinant
  ('b9999999-1111-1111-1111-111111111115', 'a9999999-9999-9999-9999-999999999999',
   'behaviour_real_determinant', 'Behaviour — The Real Determinant',
   'Markets move, behaviour decides outcome — Avoid chasing, panicking, and noise; choose patience and process.',
   '🧘', 5, 'hard', 50, 30, 75),

  -- Level 6: The Full Journey — From First Investment to Financial Maturity
  ('b9999999-1111-1111-1111-111111111116', 'a9999999-9999-9999-9999-999999999999',
   'full_journey_maturity', 'The Full Journey — Financial Maturity',
   'See the whole arc — From nervous beginner to calm, structured, goal‑based investor who lets time work.',
   '🌱', 6, 'hard', 50, 30, 75);


-- ============================================
-- LEVEL 1: BEFORE YOU INVEST — PREPARATION
-- ============================================

-- Q1: MCQ - First intelligent question
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'According to Finny, intelligent investing starts with which question?',
   NULL,
   '[{"id": "a", "text": "Which fund is best right now?"}, {"id": "b", "text": "What is giving the highest return today?"}, {"id": "c", "text": "Why am I investing?"}, {"id": "d", "text": "Which friend made the most money?"}]',
   'c',
   'Chasing “best fund” comes later. Calm investing begins with clarity of purpose — why you are investing.',
   1, 10);

-- Q2: MCQ - Role of goals
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'What changes when you define a clear financial goal?',
   NULL,
   '[{"id": "a", "text": "You start timing the market perfectly"}, {"id": "b", "text": "You stop needing mutual funds"}, {"id": "c", "text": "You move from chasing returns to building structure"}, {"id": "d", "text": "Nothing really changes"}]',
   'c',
   'Without a goal, you chase returns; with a goal, you can design structure around amount, time horizon, and risk.',
   2, 10);

-- Q3: MCQ - Time horizon and risk capacity
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'Which statement best reflects the role of time horizon?',
   NULL,
   '[{"id": "a", "text": "Short-term money can take highest risk"}, {"id": "b", "text": "Time is the shock absorber for volatility"}, {"id": "c", "text": "Time horizon doesn''t matter if returns are high"}, {"id": "d", "text": "Only age, not time horizon, matters"}]',
   'b',
   'The longer the time horizon, the more ups and downs your investment can absorb without derailing the goal.',
   3, 10);

-- Q4: MCQ - Risk tolerance is emotional
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'Finny says: "Risk tolerance is emotional, not mathematical." What does this really test?',
   NULL,
   '[{"id": "a", "text": "Your exact salary"}, {"id": "b", "text": "How you react when your portfolio falls"}, {"id": "c", "text": "Your ability to pick stocks"}, {"id": "d", "text": "Your knowledge of formulas"}]',
   'b',
   'True risk tolerance shows up in your behaviour when your portfolio is down, not in a spreadsheet.',
   4, 10);

-- Q5: Fill in the blank - Time as shock absorber
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'In investing, ___blank___ is the shock absorber.',
   '["Returns", "Luck", "Time", "Excitement"]',
   'Time',
   'Short-term money needs stability; long-term money can tolerate volatility because time smooths market swings.',
   5, 10);

-- Q6: Match the following - Goals and examples
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111111', 'matching',
   'Match the goal with its example:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Emergency fund", "right": "6–12 months of expenses"},
     {"id": "2", "left": "Child''s education", "right": "Planned in 10–15 years"},
     {"id": "3", "left": "Retirement", "right": "30+ year horizon"},
     {"id": "4", "left": "Short-term purchase", "right": "Buying a bike in 2 years"}
   ]',
   'Clear labels stop you from mixing emergency money with long-term growth money.',
   6, 15);

-- Q7: True or False - Emergency fund before risk
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111111', 'true_false',
   'You should build an emergency fund before investing aggressively in volatile funds.',
   'true',
   'An emergency cushion prevents forced selling during crises and keeps your long-term plan intact.',
   7, 10);

-- Q8: Swipe Yes/No - Short-term goal in high volatility
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Putting money for a 1–2 year goal entirely into a high-volatility equity fund is sensible.',
   'no',
   'Short-term goals need stability; if markets fall at the wrong time, the goal gets hurt.',
   8, 10);

-- Q9: Select Wrong - About risk tolerance and emotion
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement about preparation:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Goals give structure to investing decisions"}, {"id": "b", "text": "Time horizon affects how much volatility you can handle"}, {"id": "c", "text": "Emotional tolerance to loss matters as much as numbers"}, {"id": "d", "text": "Emergency fund is optional if markets look good today"}]',
   'd',
   'Skipping an emergency fund because markets look good today exposes you to panic and forced exits later.',
   9, 15);

-- Q10: Myth or Fact - Excitement vs preparation
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111111', 'myth_fact',
   'Starting with excitement but without preparation is a smart way to invest.',
   'Is this a myth or fact?',
   'myth',
   'Like dieting, excitement without structure fades. Preparation makes investing calm, repeatable, and sustainable.',
   10, 10);


-- ============================================
-- LEVEL 2: CHOOSING THE RIGHT FUND — RATIONAL SELECTION
-- ============================================

-- Q1: MCQ - Top performer trap
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'What is the risk of choosing a mutual fund only because it was a top performer last year?',
   NULL,
   '[{"id": "a", "text": "You lock in guaranteed future returns"}, {"id": "b", "text": "You may buy after a peak and face disappointment"}, {"id": "c", "text": "SEBI will stop the fund"}, {"id": "d", "text": "The NAV will never fall"}]',
   'b',
   '“Yesterday''s winner is not tomorrow''s guarantee.” Performance cycles change; chasing last year often leads to regret.',
   1, 10);

-- Q2: MCQ - Category before specific fund
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'What should you match first when choosing a mutual fund?',
   NULL,
   '[{"id": "a", "text": "Fund color and logo"}, {"id": "b", "text": "Category to your goal and time horizon"}, {"id": "c", "text": "Friend''s recommendation"}, {"id": "d", "text": "Highest NAV"}]',
   'b',
   'First decide the category (equity, debt, hybrid) based on goal and horizon, then pick a specific fund inside it.',
   2, 10);

-- Q3: MCQ - Matching goal to type
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'Which matching is MOST appropriate?',
   NULL,
   '[{"id": "a", "text": "3-year car purchase → volatile small-cap fund"}, {"id": "b", "text": "Emergency money → long-duration gilt fund only"}, {"id": "c", "text": "15-year retirement goal → diversified equity fund"}, {"id": "d", "text": "1-year expense → aggressive sector fund"}]',
   'c',
   'Long-term wealth goals can use equity; short-term goals and emergencies need stability, not maximum growth.',
   3, 10);

-- Q4: MCQ - Consistency vs peaks
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'Why is a fund with consistent performance often better than one with extreme highs and lows?',
   NULL,
   '[{"id": "a", "text": "Because high volatility is always bad mathematically"}, {"id": "b", "text": "Because consistency supports investor discipline and reduces emotional swings"}, {"id": "c", "text": "Because SEBI bans volatile funds"}, {"id": "d", "text": "Because consistent funds have no risk"}]',
   'b',
   'Consistency helps you stay invested. A wild ride, even with good long-term numbers, can push you to exit at the wrong time.',
   4, 10);

-- Q5: Fill in the blank - Cost awareness
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Over long periods, every 0.5–1% of extra ___blank___ matters for compounding.',
   '["Return", "Cost", "Luck", "Excitement"]',
   'Cost',
   'Lower expense ratios, especially in passive and direct plans, leave more of the return in your pocket.',
   5, 10);

-- Q6: Match the following - Goal to category
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111112', 'matching',
   'Match the goal type to a suitable primary category:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Long-term growth (15+ years)", "right": "Equity funds"},
     {"id": "2", "left": "Short-term stability (1–3 years)", "right": "Debt / low-duration funds"},
     {"id": "3", "left": "Medium-term balance (3–7 years)", "right": "Hybrid funds"},
     {"id": "4", "left": "Parking cash briefly", "right": "Liquid / ultra-short funds"}
   ]',
   'Category first; then you choose specific schemes that fit within that bucket.',
   6, 15);

-- Q7: True or False - Riskometer
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111112', 'true_false',
   'The SEBI-mandated riskometer exists to give investors a quick sense of the risk level of a fund.',
   'true',
   'The riskometer helps prevent a mismatch between what you think you are buying and the actual risk profile.',
   7, 10);

-- Q8: Swipe Yes/No - Only 1-year return
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Looking only at last 1-year return is a poor way to choose a fund.',
   'yes',
   'Short periods can be random. You want alignment with goal, consistency, risk, and cost — not just a recent spike.',
   8, 10);

-- Q9: Select Wrong - Matching fund type
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement about choosing funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Goal and time horizon should guide fund category"}, {"id": "b", "text": "Cost and consistency are important"}, {"id": "c", "text": "Social media hype is a reliable selection tool"}, {"id": "d", "text": "Riskometer helps you avoid mismatch"}]',
   'c',
   'Hype is loud, but your goals, horizon, cost, and risk profile should be in charge.',
   9, 15);

-- Q10: Myth or Fact - Category before fund
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111112', 'myth_fact',
   'Category first, specific fund second — is a good rule for rational selection.',
   'Is this a myth or fact?',
   'fact',
   'Once you know you need, say, a diversified equity fund for a 15-year goal, you avoid random fund shopping.',
   10, 10);


-- ============================================
-- LEVEL 3: HOW TO INVEST — THE ACTUAL PROCESS
-- ============================================

-- Q1: MCQ - KYC basics in India
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'In India, which of the following is typically required before you can invest in mutual funds?',
   NULL,
   '[{"id": "a", "text": "Only a school ID card"}, {"id": "b", "text": "PAN, Aadhaar, and KYC verification"}, {"id": "c", "text": "Passport of any country"}, {"id": "d", "text": "No documents at all"}]',
   'b',
   'PAN, Aadhaar, and KYC are part of regulatory checks before money can be invested.',
   1, 10);

-- Q2: MCQ - Platform choice
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'Which is a sensible way to choose an investing platform?',
   NULL,
   '[{"id": "a", "text": "Pick the flashiest app"}, {"id": "b", "text": "Ensure transparency of costs and clarity of process"}, {"id": "c", "text": "Only use the platform your friend uses"}, {"id": "d", "text": "Choose whatever allows maximum leverage"}]',
   'b',
   'Whether it''s AMC websites, direct platforms, or banks, you want cost clarity and a simple, trustworthy process.',
   2, 10);

-- Q3: MCQ - Direct vs regular
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'What is a key difference between direct and regular plans of a mutual fund?',
   NULL,
   '[{"id": "a", "text": "Direct plans have lower expense ratios because they exclude distributor commissions"}, {"id": "b", "text": "Regular plans always give higher returns"}, {"id": "c", "text": "Direct plans are illegal for beginners"}, {"id": "d", "text": "They invest in completely different portfolios"}]',
   'a',
   'Direct and regular usually share the same portfolio; cost structure (and therefore net returns) differs.',
   3, 10);

-- Q4: MCQ - Lump sum vs SIP
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'Which statement about SIPs is most accurate?',
   NULL,
   '[{"id": "a", "text": "SIPs remove all risk"}, {"id": "b", "text": "SIPs reduce timing stress and build disciplined investing habits"}, {"id": "c", "text": "SIPs guarantee higher returns than lump sum"}, {"id": "d", "text": "SIPs are only for experts"}]',
   'b',
   'SIPs don''t remove risk, but they automate investing and remove the pressure of picking the “perfect” day.',
   4, 10);

-- Q5: Fill in the blank - SIP habit
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'SIP is less about timing and more about building an investing ___blank___.',
   '["Shortcut", "Habit", "Guarantee", "Prediction"]',
   'Habit',
   'Regular, small automatic investments create a powerful habit that outlives short-term market noise.',
   5, 10);

-- Q6: Match the following - Process steps
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111113', 'matching',
   'Match each step to its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "KYC", "right": "Regulatory identity check"},
     {"id": "2", "left": "Choose platform", "right": "Decide where you transact"},
     {"id": "3", "left": "Direct vs Regular", "right": "Decide cost structure"},
     {"id": "4", "left": "SIP vs Lump Sum", "right": "Decide money flow pattern"}
   ]',
   'Seeing the process as steps removes mystery and reduces fear.',
   6, 15);

-- Q7: True or False - One fund only
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111113', 'true_false',
   'Putting all your money into a single mutual fund is usually the best long-term strategy.',
   'false',
   'Just as mutual funds diversify internally, you can diversify across categories and risk levels for stability.',
   7, 10);

-- Q8: Swipe Yes/No - SIP reduces timing stress
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111113', 'swipe_yes_no',
   'SIPs help you avoid obsessing over “Is today the right day to invest?”.',
   'yes',
   'With SIPs, you invest on a schedule, not on a mood.',
   8, 10);

-- Q9: Select Wrong - About process clarity
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about the investing process:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "KYC is a regulatory requirement, not a marketing trick"}, {"id": "b", "text": "Platforms differ in cost and user experience"}, {"id": "c", "text": "Direct plans usually have lower expenses than regular"}, {"id": "d", "text": "If you follow the process once, you never have to review anything again"}]',
   'd',
   'The process gets you started; periodic review keeps you aligned with your goals and life changes.',
   9, 15);

-- Q10: Myth or Fact - Process removes fear
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111113', 'myth_fact',
   'Clear, simple steps from KYC to SIP reduce fear and confusion about “how to start”.',
   'Is this a myth or fact?',
   'fact',
   'When you know the sequence, starting stops feeling magical and starts feeling procedural.',
   10, 10);


-- ============================================
-- LEVEL 4: AFTER INVESTING — WHAT TO DO (AND WHAT NOT TO DO)
-- ============================================

-- Q1: MCQ - Daily tracking
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'Why does Finny warn against checking your investments every day?',
   NULL,
   '[{"id": "a", "text": "Because data is inaccurate"}, {"id": "b", "text": "Because daily noise triggers emotional reactions to a long-term journey"}, {"id": "c", "text": "Because markets don''t move"}, {"id": "d", "text": "Because apps will crash"}]',
   'b',
   'Your goal doesn''t change daily; watching every tick amplifies fear and greed.',
   1, 10);

-- Q2: MCQ - Reaction to falls
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'If you chose a suitable equity fund for a long-term goal and markets correct by 15%, what is usually the wisest response?',
   NULL,
   '[{"id": "a", "text": "Panic sell everything immediately"}, {"id": "b", "text": "Remind yourself volatility is expected and stay aligned to the plan"}, {"id": "c", "text": "Double leverage immediately"}, {"id": "d", "text": "Never invest again"}]',
   'b',
   'Volatility is a feature of equity, not a bug. The key is whether the fund and goal are still a match.',
   2, 10);

-- Q3: MCQ - Review frequency
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'How often does this world recommend you review your portfolio under normal conditions?',
   NULL,
   '[{"id": "a", "text": "Every day"}, {"id": "b", "text": "Once or twice a year, or when goals change"}, {"id": "c", "text": "Every hour"}, {"id": "d", "text": "Never"}]',
   'b',
   'A calm review rhythm (e.g., yearly or half‑yearly) keeps you informed without feeding anxiety.',
   3, 10);

-- Q4: MCQ - Rebalancing logic
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'What is the purpose of rebalancing your portfolio?',
   NULL,
   '[{"id": "a", "text": "To chase the latest hot sector"}, {"id": "b", "text": "To bring your allocation back in line with your intended mix"}, {"id": "c", "text": "To avoid ever making a loss"}, {"id": "d", "text": "To increase the number of funds every year"}]',
   'b',
   'If equity grows and becomes too large a portion, trimming it and adding to debt can restore your intended risk level.',
   4, 10);

-- Q5: Fill in the blank - Stability over activity
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'In mutual fund investing, stability beats ___blank___.',
   '["Activity", "Patience", "Planning", "Discipline"]',
   'Activity',
   'Frequent switching and reacting to every headline interrupts compounding and reflects emotional churn.',
   5, 10);

-- Q6: Match the following - After-investing actions
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111114', 'matching',
   'Match the habit to its outcome:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Daily tracking", "right": "Emotional noise"},
     {"id": "2", "left": "Annual review", "right": "Calm adjustment"},
     {"id": "3", "left": "Rebalancing", "right": "Maintains intended risk"},
     {"id": "4", "left": "Frequent switching", "right": "Exit loads + broken compounding"}
   ]',
   'Good behaviour after investing matters as much as the initial choice of fund.',
   6, 15);

-- Q7: True or False - Frequent switching
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111114', 'true_false',
   'Frequently switching between funds usually improves long-term returns.',
   'false',
   'Constant switching is often driven by emotion, increases costs, and interrupts compounding.',
   7, 10);

-- Q8: Swipe Yes/No - Panic during falls
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111114', 'swipe_yes_no',
   'If you selected fund type properly for your goal and horizon, normal market corrections should not surprise you.',
   'yes',
   'Volatility becomes less frightening when it was expected and built into the plan.',
   8, 10);

-- Q9: Select Wrong - Review behaviour
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement about life after investing:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Review once or twice a year or when your life goals change"}, {"id": "b", "text": "Use rebalancing to keep allocation aligned"}, {"id": "c", "text": "Sell funds each time markets fall to feel safe"}, {"id": "d", "text": "Avoid unnecessary switches driven only by fear or greed"}]',
   'c',
   'Selling at every fall is how investors lock in losses; planning ahead and rebalancing is calmer.',
   9, 15);

-- Q10: Myth or Fact - Do not track daily
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111114', 'myth_fact',
   '“Do not track daily” is about protecting your emotions, not about ignoring your investments.',
   'Is this a myth or fact?',
   'fact',
   'You still review periodically. You simply avoid turning investing into a daily emotional roller coaster.',
   10, 10);


-- ============================================
-- LEVEL 5: BEHAVIOUR — THE REAL DETERMINANT
-- ============================================

-- Q1: MCQ - Behaviour vs strategy
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111115', 'mcq',
   'Finny says: "The best fund fails with bad behaviour." What does this imply?',
   NULL,
   '[{"id": "a", "text": "Strategy does not matter at all"}, {"id": "b", "text": "Behaviour can destroy the benefits of even a good fund"}, {"id": "c", "text": "Only stock picking matters"}, {"id": "d", "text": "Mutual funds are useless"}]',
   'b',
   'Exiting at bottoms, chasing winners, and reacting emotionally can ruin outcomes even with excellent funds.',
   1, 10);

-- Q2: MCQ - Market cycles
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111115', 'mcq',
   'Which combination correctly lists market phases?',
   NULL,
   '[{"id": "a", "text": "Bull, bear, sideways"}, {"id": "b", "text": "Only bull"}, {"id": "c", "text": "Only sideways"}, {"id": "d", "text": "Only crashes"}]',
   'a',
   'Expecting only one phase (especially only “up”) guarantees disappointment.',
   2, 10);

-- Q3: MCQ - Patience advantage
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111115', 'mcq',
   'Why is patience such a powerful advantage in mutual fund investing?',
   NULL,
   '[{"id": "a", "text": "It predicts markets"}, {"id": "b", "text": "It lets compounding work through multiple market cycles"}, {"id": "c", "text": "It removes all risk"}, {"id": "d", "text": "It guarantees the highest return each year"}]',
   'b',
   'Compounding needs time; frequent exits reset the clock and shrink the effect.',
   3, 10);

-- Q4: MCQ - Noise and headlines
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111115', 'mcq',
   'Why does this world suggest you “ignore noise”?',
   NULL,
   '[{"id": "a", "text": "Because information is useless"}, {"id": "b", "text": "Because headlines and social media exaggerate fear and excitement far beyond your personal plan"}, {"id": "c", "text": "Because markets never move"}, {"id": "d", "text": "Because SEBI says you must"}]',
   'b',
   'Your plan is built around your goal and horizon, not around daily news cycles.',
   4, 10);

-- Q5: Fill in the blank - Behaviour share
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Investing success is often ___blank___ behaviour and only 20% strategy.',
   '["80%", "50%", "10%", "0%"]',
   '80%',
   'You can copy someone''s fund list but not their patience, discipline, and sleep-at-night tolerance.',
   5, 10);

-- Q6: Match the following - Bad behaviours
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111115', 'matching',
   'Match the mistake with its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Chasing last year''s winners", "right": "Buying after peaks"},
     {"id": "2", "left": "Exiting during panic", "right": "Selling low in fear"},
     {"id": "3", "left": "Investing with no goal", "right": "Random decisions"},
     {"id": "4", "left": "Ignoring cost", "right": "Quiet drag on returns"}
   ]',
   'Most “bad returns” are actually the result of behavioural mistakes, not product design.',
   6, 15);

-- Q7: True or False - Linear growth expectation
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111115', 'true_false',
   'Expecting your mutual fund value to rise in a straight line is unrealistic.',
   'true',
   'Market journeys are jagged in the short term even if the long-term trend is up.',
   7, 10);

-- Q8: Swipe Yes/No - Personal vs public goal
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Your investing goal is personal; it does not have to match what the crowd is doing.',
   'yes',
   'Crowds focus on drama. Your portfolio exists to serve your life, not public opinion.',
   8, 10);

-- Q9: Select Wrong - Behaviour focus
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement about behaviour:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Behaviour decides whether you stay invested long enough for compounding"}, {"id": "b", "text": "Jumping in and out based on headlines is dangerous"}, {"id": "c", "text": "Ignoring your plan during panic is harmless"}, {"id": "d", "text": "Patience turns volatility into opportunity over time"}]',
   'c',
   'Abandoning your plan in fear is exactly how long-term strategies fail in real life.',
   9, 15);

-- Q10: Myth or Fact - Wealth building excitement
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0005-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111115', 'myth_fact',
   'Wealth building through mutual funds is usually slow, boring, and built on discipline — not constant excitement.',
   'Is this a myth or fact?',
   'fact',
   'The drama is in the headlines. Real compounding feels quiet when done right.',
   10, 10);


-- ============================================
-- LEVEL 6: THE FULL JOURNEY — FROM FIRST INVESTMENT TO FINANCIAL MATURITY
-- ============================================

-- Q1: MCQ - Beginner phase
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111116', 'mcq',
   'Which feelings are described as normal in the beginner phase?',
   NULL,
   '[{"id": "a", "text": "Fear, confusion, overchecking"}, {"id": "b", "text": "Perfect calm from day one"}, {"id": "c", "text": "Complete indifference"}, {"id": "d", "text": "Guaranteed confidence"}]',
   'a',
   'Acknowledging these feelings as normal makes it easier to move forward instead of quitting.',
   1, 10);

-- Q2: MCQ - Learning phase content
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111116', 'mcq',
   'During the learning phase, what are you mainly building?',
   NULL,
   '[{"id": "a", "text": "New shortcuts to get rich quickly"}, {"id": "b", "text": "Understanding of risk, structure, costs, and behaviour"}, {"id": "c", "text": "Ability to predict markets perfectly"}, {"id": "d", "text": "Desire to trade daily"}]',
   'b',
   'You evolve from random decisions to a structured way of thinking about money and markets.',
   2, 10);

-- Q3: MCQ - Discipline phase
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111116', 'mcq',
   'Which habit set best describes the discipline phase?',
   NULL,
   '[{"id": "a", "text": "Invest randomly, check hourly, react emotionally"}, {"id": "b", "text": "Invest regularly, review periodically, ignore noise"}, {"id": "c", "text": "Stop investing altogether"}, {"id": "d", "text": "Change goals every week"}]',
   'b',
   'This phase is where real compounding starts to show quietly in numbers.',
   3, 10);

-- Q4: MCQ - Maturity question shift
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111116', 'mcq',
   'At financial maturity, which question replaces “What is the best fund?”?',
   NULL,
   '[{"id": "a", "text": "What is the trend today?"}, {"id": "b", "text": "Does this match my goal?"}, {"id": "c", "text": "Who is shouting the loudest on social media?"}, {"id": "d", "text": "Which NAV is lowest?"}]',
   'b',
   'You stop looking for magic and start checking alignment with your own plan.',
   4, 10);

-- Q5: Fill in the blank - Finny''s insight
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111116', 'fill_blank',
   'Complete Finny''s idea:',
   'Investing is not about finding magic; it''s about clarity, structure, patience, and ___blank___.',
   '["Luck", "Behaviour", "Excitement", "Leverage"]',
   'Behaviour',
   'The tools are similar for everyone; how you use them is behavioural.',
   5, 10);

-- Q6: Match the following - Journey stages
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111116', 'matching',
   'Match the journey stage with its theme:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Beginner phase", "right": "Fear and overchecking"},
     {"id": "2", "left": "Learning phase", "right": "Understanding structure and risk"},
     {"id": "3", "left": "Discipline phase", "right": "Regular investing and calm reviews"},
     {"id": "4", "left": "Maturity phase", "right": "Goal-based thinking"}
   ]',
   'Seeing the journey as stages helps you be kind to yourself while you grow.',
   6, 15);

-- Q7: True or False - Normalising fear
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111116', 'true_false',
   'Feeling nervous when you make your first mutual fund investment is normal.',
   'true',
   'The goal is not to feel nothing; it is to act with structure even when feelings appear.',
   7, 10);

-- Q8: Swipe Yes/No - Time as ally
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111116', 'swipe_yes_no',
   'Thinking in years and decades, not weeks, turns time into your ally.',
   'yes',
   'Short-term noise shrinks when your mental frame is long term.',
   8, 10);

-- Q9: Select Wrong - Final takeaway
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111116', 'select_wrong',
   'Select the WRONG summary of this world''s final takeaway:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Define goal and time horizon"}, {"id": "b", "text": "Match fund type and understand cost"}, {"id": "c", "text": "Start simple, stay disciplined, and review calmly"}, {"id": "d", "text": "Wait forever for the perfect fund and never start"}]',
   'd',
   'Starting is simple; staying calm and structured is the real skill.',
   9, 15);

-- Q10: Myth or Fact - Staying calm as skill
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0006-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111116', 'myth_fact',
   '“Starting is easy. Staying calm is the real skill.”',
   'Is this a myth or fact?',
   'fact',
   'Most people eventually start. Few build the behaviour to stay invested intelligently.',
   10, 10);


-- ============================================
-- INTRO SLIDES — LEVEL 1: BEFORE YOU INVEST — PREPARATION
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Most people start like a diet.",
    "subtitle": "Excited. Unprepared.",
    "content": "They ask:\\n\\nWhich fund is best?\\nWhat is giving highest returns?\\nWhere should I put money today?\\n\\nBut intelligent investing starts with a quieter question:\\n→ Why am I investing?",
    "highlights": ["Excitement without preparation creates confusion.", "Clarity turns anxiety into structure."],
    "mascot_pose": "thinker",
    "accent_color": "#3F51B5",
    "icon": "🧭"
  },
  {
    "title": "Time, risk, and safety net.",
    "subtitle": "Build the foundation first.",
    "content": "Before your first rupee goes into a mutual fund, pause:\\n\\n• Define your goal (what is this money for?)\\n• Define your time horizon (when will you need it?)\\n• Understand your emotional risk tolerance\\n• Build an emergency fund so you aren''t forced to sell",
    "highlights": ["Time is the shock absorber.", "Emergency fund is your seatbelt."],
    "mascot_pose": "professor1",
    "accent_color": "#303F9F",
    "icon": "🛡️"
  },
  {
    "title": "Conservative isn''t an insult.",
    "subtitle": "It is emotional honesty.",
    "content": "Ask yourself:\\n\\n• If my portfolio falls 15%, will I sleep?\\n• Will I panic and exit?\\n\\nIf volatility keeps you awake, you are not weak —\\nyou are emotionally conservative. Your investments should respect that.",
    "highlights": ["Investing should fit you.", "Preparation makes calm possible."],
    "mascot_pose": "zen master",
    "accent_color": "#5C6BC0",
    "icon": "😌"
  }
]'::jsonb
WHERE id = 'b9999999-1111-1111-1111-111111111111';


-- ============================================
-- INTRO SLIDES — LEVEL 2: CHOOSING THE RIGHT FUND
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "The dangerous question.",
    "subtitle": "“Which fund is giving the highest return?”",
    "content": "This question feels smart.\\nBut it hides a trap:\\n\\n• It looks only at the past\\n• It ignores your goal and horizon\\n• It ignores your emotions\\n\\nYesterday''s winner is not tomorrow''s guarantee.",
    "highlights": ["Performance is a result, not a starting point."],
    "mascot_pose": "thinker",
    "accent_color": "#3949AB",
    "icon": "⚠️"
  },
  {
    "title": "Category first. Fund second.",
    "subtitle": "Match the vehicle to the journey.",
    "content": "Ask instead:\\n\\n• Is this goal short-term, medium-term, or long-term?\\n• Do I need stability, balance, or growth?\\n\\nThen choose:\\n• Debt for stability\\n• Hybrid for balance\\n• Equity for long-term growth",
    "highlights": ["When category fits the goal, funds stop feeling scary."],
    "mascot_pose": "guide2",
    "accent_color": "#283593",
    "icon": "🚗"
  },
  {
    "title": "Cost and consistency.",
    "subtitle": "Boring metrics, powerful impact.",
    "content": "Two quiet questions change everything:\\n\\n• How consistent has this fund been across cycles?\\n• What cost am I paying every year?\\n\\nThey don''t sound exciting.\\nBut they deeply shape your long-term outcome.",
    "highlights": ["Lower cost + steady process support discipline.", "Discipline creates results."],
    "mascot_pose": "professor1",
    "accent_color": "#1A237E",
    "icon": "📊"
  }
]'::jsonb
WHERE id = 'b9999999-1111-1111-1111-111111111112';


-- ============================================
-- INTRO SLIDES — LEVEL 3: HOW TO INVEST — PROCESS
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "From “I want to invest” to “I have invested”.",
    "subtitle": "Remove mystery. See the steps.",
    "content": "Most people freeze here. Not because they''re lazy —\\nbut because the process feels vague.\\n\\nSo let''s name the steps:\\n1) Complete KYC (PAN, Aadhaar, verification)\\n2) Choose a platform you trust\\n3) Select direct or regular\\n4) Decide SIP or lump sum\\n5) Set your allocation",
    "highlights": ["Once you see the path, the first step feels lighter."],
    "mascot_pose": "guide2",
    "accent_color": "#3F51B5",
    "icon": "🧾"
  },
  {
    "title": "SIP: Discipline on autopilot.",
    "subtitle": "Take timing off the pedestal.",
    "content": "SIP does not promise higher returns than lump sum.\\nIt gives you something better:\\n\\n• A fixed date\\n• A fixed amount\\n• A fixed action\\n\\nLess drama. More repetition. That''s where wealth quietly builds.",
    "highlights": ["You don''t need perfect timing if you have consistent action."],
    "mascot_pose": "cheerleader",
    "accent_color": "#5C6BC0",
    "icon": "🔄"
  }
]'::jsonb
WHERE id = 'b9999999-1111-1111-1111-111111111113';


-- ============================================
-- INTRO SLIDES — LEVEL 4: AFTER INVESTING
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "The urge to stare.",
    "subtitle": "Why daily checking hurts.",
    "content": "You finally invest.\\nNext day, you open the app.\\nThen again. And again.\\n\\nThe screen moves.\\nYour emotions move more.\\n\\nBut your long-term goal? It''s still years away.",
    "highlights": ["Markets move daily. Goals don''t.", "Protect your mind from unnecessary noise."],
    "mascot_pose": "thinker",
    "accent_color": "#283593",
    "icon": "📱"
  },
  {
    "title": "Act less. Think better.",
    "subtitle": "What smart investors actually do.",
    "content": "Instead of reacting to every dip, they:\\n\\n• Review once or twice a year\\n• Check if goals or life situations changed\\n• Rebalance if allocation drifted\\n• Stay invested through normal volatility",
    "highlights": ["Less motion. More direction."],
    "mascot_pose": "zen master",
    "accent_color": "#1A237E",
    "icon": "📅"
  }
]'::jsonb
WHERE id = 'b9999999-1111-1111-1111-111111111114';


-- ============================================
-- INTRO SLIDES — LEVEL 5: BEHAVIOUR — THE REAL DETERMINANT
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Strategy is visible. Behaviour is not.",
    "subtitle": "Yet behaviour decides who actually wins.",
    "content": "Two people buy the same fund.\\nSame day. Same price.\\n\\n10 years later, their outcomes are different.\\n\\nThe difference wasn''t the product.\\nIt was:\\n• Who stayed through fear\\n• Who resisted greed\\n• Who honoured the plan",
    "highlights": ["Behaviour > strategy, in the long run."],
    "mascot_pose": "professor1",
    "accent_color": "#303F9F",
    "icon": "🧠"
  },
  {
    "title": "Market cycles are not a bug.",
    "subtitle": "They are the environment.",
    "content": "Bull. Bear. Sideways. Repeat.\\n\\nIf you expect a straight line, every dip feels like betrayal.\\nIf you expect cycles, dips feel like part of the journey.",
    "highlights": ["You can''t control cycles.", "You can control your response."],
    "mascot_pose": "guide2",
    "accent_color": "#3949AB",
    "icon": "🌊"
  }
]'::jsonb
WHERE id = 'b9999999-1111-1111-1111-111111111115';


-- ============================================
-- INTRO SLIDES — LEVEL 6: THE FULL JOURNEY
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "You are not supposed to be perfect on Day 1.",
    "subtitle": "The journey has phases.",
    "content": "Beginner phase:\\n• Fear\\n• Confusion\\n• Overchecking\\n\\nLearning phase:\\n• Understanding risk and structure\\n• Seeing how goals connect to funds",
    "highlights": ["Feeling unsure at the start is not failure.", "It is the first step of maturity."],
    "mascot_pose": "thinker",
    "accent_color": "#3F51B5",
    "icon": "🌱"
  },
  {
    "title": "From questions to clarity.",
    "subtitle": "What maturity really looks like.",
    "content": "Discipline phase:\\n• Invest regularly\\n• Review periodically\\n• Ignore noise\\n\\nMaturity phase:\\n• You stop asking: “What is the best fund?”\\n• You start asking: “Does this match my goal?”",
    "highlights": ["You move from excitement to structure.", "From magic to method."],
    "mascot_pose": "cheerleader",
    "accent_color": "#283593",
    "icon": "🏆"
  },
  {
    "title": "Finny''s quiet rule.",
    "subtitle": "Start simple. Stay disciplined. Let time work.",
    "content": "You don''t need secrets.\\nYou need:\\n\\n• Clarity of goal\\n• Structure in process\\n• Patience in behaviour\\n• Respect for time",
    "highlights": ["Starting is simple.", "Staying calm is the real skill."],
    "mascot_pose": "zen master",
    "accent_color": "#1A237E",
    "icon": "🦊"
  }
]'::jsonb
WHERE id = 'b9999999-1111-1111-1111-111111111116';


-- ============================================
-- VERIFICATION QUERIES (uncomment to run)
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a9999999-9999-9999-9999-999999999999';
-- SELECT l.display_name, COUNT(lq.id) as question_count
-- FROM levels l
-- LEFT JOIN level_questions lq ON l.id = lq.level_id
-- WHERE l.world_id = 'a9999999-9999-9999-9999-999999999999'
-- GROUP BY l.id, l.display_name
-- ORDER BY l.order_index;

-- ============================================
-- REPLACE WORLD 9: HOW TO INVEST IN MUTUAL FUNDS
-- Complete replacement SQL
-- ============================================

-- Step 1: Delete existing World 9 data (CASCADE will handle related records)
DELETE FROM worlds 
WHERE id = 'a9999999-9999-9999-9999-999999999999'
   OR name = 'how_to_invest_in_mutual_funds';

-- Step 2: Insert new World 9 with updated description
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a9999999-9999-9999-9999-999999999999', 'how_to_invest_in_mutual_funds', 'How to Invest in Mutual Funds', '🦊 Starting is simple. Staying is intelligent. — Understand the full investing process from preparation to execution to monitoring, without fear, hype, or confusion', '🧭', '#3F51B5', '#E8EAF6', 9, 800);

-- Step 3: Insert 6 Levels for World 9
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Before You Invest — The Preparation Phase
  ('b9999999-1111-1111-1111-111111111111', 'a9999999-9999-9999-9999-999999999999', 'preparation_phase', 'Before You Invest', 'The Preparation Phase — Goals, time horizon, risk tolerance, and emergency fund', '🧱', 1, 'easy', 25, 15, 70),
  
  -- Level 2: Choosing the Right Fund — Rational Selection
  ('b9999999-1111-1111-1111-111111111112', 'a9999999-9999-9999-9999-999999999999', 'choosing_fund', 'Choosing the Right Fund', 'Rational Selection — Matching fund type to goals and risk', '🎯', 2, 'medium', 30, 20, 70),
  
  -- Level 3: How to Invest — The Actual Process
  ('b9999999-1111-1111-1111-111111111113', 'a9999999-9999-9999-9999-999999999999', 'actual_process', 'The Actual Process', 'How to Invest — From KYC to platform, plans, SIP vs lump sum, allocation', '⚙️', 3, 'medium', 30, 20, 70),
  
  -- Level 4: After Investing — What to Do (And What Not to Do)
  ('b9999999-1111-1111-1111-111111111114', 'a9999999-9999-9999-9999-999999999999', 'after_investing', 'After Investing', 'What to Do and Not Do — Monitoring, review, rebalancing, and avoiding overreaction', '🧊', 4, 'hard', 50, 30, 75),
  
  -- Level 5: Behaviour — The Real Determinant
  ('b9999999-1111-1111-1111-111111111115', 'a9999999-9999-9999-9999-999999999999', 'behaviour', 'Behaviour', 'The Real Determinant — Market cycles, patience, ignoring noise', '🧠', 5, 'hard', 50, 30, 75),
  
  -- Level 6: The Full Journey — From First Investment to Financial Maturity
  ('b9999999-1111-1111-1111-111111111116', 'a9999999-9999-9999-9999-999999999999', 'full_journey', 'The Full Journey', 'From First Investment to Financial Maturity — Clarity, structure, patience, behaviour', '🌱', 6, 'hard', 50, 30, 75);

-- ============================================
-- LEVEL 1: PREPARATION PHASE - QUESTIONS
-- ============================================

-- Q1: MCQ - Biggest mistake
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'According to Finny, most people start investing like they start dieting — with excitement but without what?',
   NULL,
   '[{"id": "a", "text": "Money"}, {"id": "b", "text": "Preparation"}, {"id": "c", "text": "Apps"}, {"id": "d", "text": "Advice"}]',
   'b',
   'Most people start with excitement and questions like “Which fund is best?” without preparation. Intelligent investing starts with preparation and clarity.',
   1, 10);

-- Q2: MCQ - First question to ask
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'Intelligent investing starts with which question?',
   NULL,
   '[{"id": "a", "text": "Which fund is best?"}, {"id": "b", "text": "What gave the highest return last year?"}, {"id": "c", "text": "Why am I investing?"}, {"id": "d", "text": "Which friend should I copy?"}]',
   'c',
   'Instead of “Which fund is best?”, intelligent investing starts with “Why am I investing?” — your purpose and goals.',
   2, 10);

-- Q3: MCQ - Role of goal
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'Without a goal you ____, with a goal you ____. Fill in the blanks.',
   NULL,
   '[{"id": "a", "text": "build structure, chase returns"}, {"id": "b", "text": "chase returns, build structure"}, {"id": "c", "text": "avoid risk, guarantee returns"}, {"id": "d", "text": "avoid planning, save tax"}]',
   'b',
   'Without a goal, you chase returns. With a goal, you build structure. Goals give direction and reduce random decisions.',
   3, 10);

-- Q4: MCQ - Time horizon and risk
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'Time horizon primarily determines your:',
   NULL,
   '[{"id": "a", "text": "Tax rate"}, {"id": "b", "text": "Risk capacity"}, {"id": "c", "text": "Bank choice"}, {"id": "d", "text": "PAN details"}]',
   'b',
   'Time horizon determines risk capacity. Short-term goals need stability, long-term goals can tolerate more volatility.',
   4, 10);

-- Q5: MCQ - Emotional risk tolerance
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111111', 'mcq',
   'Finny says risk tolerance is primarily:',
   NULL,
   '[{"id": "a", "text": "Mathematical"}, {"id": "b", "text": "Emotional"}, {"id": "c", "text": "Technical"}, {"id": "d", "text": "Regulatory"}]',
   'b',
   '“Risk tolerance is emotional, not mathematical.” It depends on how you feel and react when your portfolio falls.',
   5, 10);

-- Q6: Fill in the blank - Time as shock absorber
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Time is the ___blank___ absorber.',
   '["Risk", "Shock", "Tax", "Return"]',
   'Shock',
   'Time is the shock absorber. Longer horizons allow you to ride out volatility more calmly.',
   6, 10);

-- Q7: Fill in the blank - Emergency fund
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111111', 'fill_blank',
   'Before investing in volatile assets, you should first build an ___blank___ fund.',
   '["Equity", "Emergency", "International", "Thematic"]',
   'Emergency',
   'An emergency fund prevents forced withdrawals during crises and reduces panic.',
   7, 10);

-- Q8: Matching - Goal/time horizon
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111111', 'matching',
   'Match the goal with its typical time horizon:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Emergency fund", "right": "Short-term (1–3 years)"},
     {"id": "2", "left": "Buying a house", "right": "Medium to long-term"},
     {"id": "3", "left": "Child’s education", "right": "Long-term (7+ years)"},
     {"id": "4", "left": "Retirement", "right": "Long-term (decades)"}
   ]',
   'Understanding goal and time horizon is the base of intelligent investing.',
   8, 15);

-- Q9: True or False - Emergency fund
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111111', 'true_false',
   'Investing without an emergency fund can increase panic during crises.',
   'true',
   'Without an emergency fund, you may be forced to withdraw during bad markets, creating panic and losses.',
   9, 10);

-- Q10: Swipe Yes/No - Emotional conservatism
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111111', 'swipe_yes_no',
   'If volatility causes sleepless nights, you are emotionally conservative and should invest accordingly.',
   'yes',
   'If a 15% fall makes you panic, you are conservative emotionally, regardless of your income or age.',
   10, 10);

-- Q11: Select Wrong - Preparation
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000011', 'b9999999-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG preparation step:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Define your goal"}, {"id": "b", "text": "Define time horizon"}, {"id": "c", "text": "Understand risk tolerance"}, {"id": "d", "text": "Skip emergency fund and hope for the best"}]',
   'd',
   'Preparation involves goals, time horizon, risk tolerance, and an emergency fund — not skipping safety.',
   11, 15);

-- Q12: Myth or Fact - Goal clarity
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0001-0001-0001-000000000012', 'b9999999-1111-1111-1111-111111111111', 'myth_fact',
   'Defining “why I am investing” is optional and not really important.',
   'Is this a myth or fact?',
   'myth',
   'Clarity of purpose (“why”) is the foundation. Without it, you end up chasing returns instead of building structure.',
   12, 10);

-- ============================================
-- LEVEL 2: CHOOSING THE RIGHT FUND - QUESTIONS
-- ============================================

-- Q1: MCQ - Top performing trap
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'The “top performing fund” trap is dangerous because:',
   NULL,
   '[{"id": "a", "text": "Yesterday’s winner is not tomorrow’s guarantee"}, {"id": "b", "text": "High return means no risk"}, {"id": "c", "text": "Top funds never change"}, {"id": "d", "text": "It is SEBI-mandated"}]',
   'a',
   'Choosing based only on last 1-year returns or popularity creates disappointment. Past outperformance is not a guarantee.',
   1, 10);

-- Q2: MCQ - Category before fund
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'According to this world, selection should be:',
   NULL,
   '[{"id": "a", "text": "Specific fund first, category later"}, {"id": "b", "text": "Category first, specific fund second"}, {"id": "c", "text": "Only brand matters"}, {"id": "d", "text": "Only NAV matters"}]',
   'b',
   'Goal determines category (equity, debt, hybrid). Only after choosing the right category should you choose a specific fund.',
   2, 10);

-- Q3: MCQ - Match fund type to goal
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'For long-term growth (7+ years), the primary mutual fund category is usually:',
   NULL,
   '[{"id": "a", "text": "Debt funds"}, {"id": "b", "text": "Equity funds"}, {"id": "c", "text": "Liquid funds"}, {"id": "d", "text": "Arbitrage only"}]',
   'b',
   'Long-term growth goals typically use equity funds, which can handle volatility over time.',
   3, 10);

-- Q4: MCQ - Consistency vs peaks
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'For disciplined investing, which is usually better?',
   NULL,
   '[{"id": "a", "text": "A fund with extreme highs and lows"}, {"id": "b", "text": "A fund with steady, consistent performance"}, {"id": "c", "text": "A fund that went viral on social media"}, {"id": "d", "text": "A fund with the highest 1-month return"}]',
   'b',
   'Consistency supports discipline more than extreme peaks and crashes.',
   4, 10);

-- Q5: MCQ - Role of cost
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111112', 'mcq',
   'Why does cost (expense ratio) matter especially in passive funds?',
   NULL,
   '[{"id": "a", "text": "Because cost directly reduces compounding power"}, {"id": "b", "text": "Because it increases risk"}, {"id": "c", "text": "Because it sets NAV"}, {"id": "d", "text": "It does not matter"}]',
   'a',
   'Lower cost increases net returns, especially when the strategy is simply to track an index.',
   5, 10);

-- Q6: Fill in the blank - Category match
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111112', 'fill_blank',
   'Short-term stability usually points to ___blank___ funds.',
   '["Equity", "Debt", "International", "Sector"]',
   'Debt',
   'Short-term (1–3 years) goals need stability, which typically comes from debt or low-volatility funds.',
   6, 10);

-- Q7: Matching - Goal to category
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111112', 'matching',
   'Match the goal with the primary category:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Long-term wealth creation", "right": "Equity funds"},
     {"id": "2", "left": "Short-term parking", "right": "Debt / liquid funds"},
     {"id": "3", "left": "Balanced risk and return", "right": "Hybrid funds"},
     {"id": "4", "left": "Emergency money", "right": "Very low-risk debt / liquid"}
   ]',
   'Category choice should follow the goal and time horizon.',
   7, 15);

-- Q8: True or False - Riskometer
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111112', 'true_false',
   'The SEBI-mandated riskometer gives a quick visual sense of a fund’s risk level.',
   'true',
   'The riskometer (Low to Very High) quickly communicates expected volatility and helps prevent mismatch.',
   8, 10);

-- Q9: Swipe Yes/No - Category before fund
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111112', 'swipe_yes_no',
   'You should decide the right fund category (equity, debt, hybrid) before picking a specific scheme.',
   'yes',
   'Goal → Category → Specific fund is a rational order of decision-making.',
   9, 10);

-- Q10: Select Wrong - Choosing fund
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG approach to choosing funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Match fund category to goal"}, {"id": "b", "text": "Check riskometer"}, {"id": "c", "text": "Compare cost within category"}, {"id": "d", "text": "Pick the most popular fund on social media"}]',
   'd',
   'Popularity and hype are not reliable selection criteria.',
   10, 15);

-- Q11: Myth or Fact - Last year’s winner
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000011', 'b9999999-1111-1111-1111-111111111112', 'myth_fact',
   'Last year’s top performing fund is automatically the best choice for the future.',
   'Is this a myth or fact?',
   'myth',
   'Yesterday’s winner is not tomorrow’s guarantee. Focus on suitability, risk, and consistency.',
   11, 10);

-- Q12: Myth or Fact - Cost awareness
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0002-0001-0001-000000000012', 'b9999999-1111-1111-1111-111111111112', 'myth_fact',
   'Cost awareness is a key part of intelligent fund selection.',
   'Is this a myth or fact?',
   'fact',
   'Cost directly affects long-term compounding, especially when performance is similar.',
   12, 10);

-- ============================================
-- LEVEL 3: THE ACTUAL PROCESS - QUESTIONS
-- ============================================

-- Q1: MCQ - KYC requirement
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'In India, before investing in mutual funds, you must complete:',
   NULL,
   '[{"id": "a", "text": "KYC with PAN and Aadhaar"}, {"id": "b", "text": "Only a WhatsApp form"}, {"id": "c", "text": "No process"}, {"id": "d", "text": "Passport verification only"}]',
   'a',
   'Regulations require KYC, typically with PAN, Aadhaar, and verification.',
   1, 10);

-- Q2: MCQ - Platform choices
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'You can invest in mutual funds through:',
   NULL,
   '[{"id": "a", "text": "AMC websites, mutual fund platforms, direct portals, some banks"}, {"id": "b", "text": "Only one government app"}, {"id": "c", "text": "Only stock exchanges"}, {"id": "d", "text": "Only physical forms"}]',
   'a',
   'You can invest via AMC websites, mutual fund platforms, direct plan portals, and banks — but always check cost transparency.',
   2, 10);

-- Q3: MCQ - Direct vs regular
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'Direct plans typically have:',
   NULL,
   '[{"id": "a", "text": "Lower expense ratio and no distributor commission"}, {"id": "b", "text": "Higher expense ratio and commission"}, {"id": "c", "text": "No NAV"}, {"id": "d", "text": "Guaranteed returns"}]',
   'a',
   'Direct plans remove distributor commissions, leading to lower expense ratios over time.',
   3, 10);

-- Q4: MCQ - SIP vs lump sum
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'Which statement about SIP (Systematic Investment Plan) is most accurate?',
   NULL,
   '[{"id": "a", "text": "SIP invests a fixed amount regularly, reducing timing stress and building habit"}, {"id": "b", "text": "SIP guarantees profit"}, {"id": "c", "text": "SIP is only for debt funds"}, {"id": "d", "text": "SIP is a lottery"}]',
   'a',
   'SIP reduces timing anxiety and builds discipline, but does not guarantee returns.',
   4, 10);

-- Q5: MCQ - Allocation strategy
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000005', 'b9999999-1111-1111-1111-111111111113', 'mcq',
   'A sensible allocation strategy usually involves:',
   NULL,
   '[{"id": "a", "text": "Putting everything into one trendy fund"}, {"id": "b", "text": "Diversifying across categories and risk levels aligned to goals"}, {"id": "c", "text": "Changing funds weekly"}, {"id": "d", "text": "Following random tips"}]',
   'b',
   'Allocation should reflect a mix of categories and risk levels instead of betting everything on one idea.',
   5, 10);

-- Q6: Fill in the blank - SIP habit
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000006', 'b9999999-1111-1111-1111-111111111113', 'fill_blank',
   'SIP doesn’t just invest money, it builds an investing ___blank___.',
   '["Risk", "Habit", "Tax", "Bonus"]',
   'Habit',
   'SIP encourages regular investing and builds a habit of consistency.',
   6, 10);

-- Q7: Matching - Process steps
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000007', 'b9999999-1111-1111-1111-111111111113', 'matching',
   'Match the step to its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "KYC", "right": "Regulatory identity verification"},
     {"id": "2", "left": "Platform choice", "right": "Where you execute transactions"},
     {"id": "3", "left": "Direct vs regular", "right": "Decision about ongoing cost"},
     {"id": "4", "left": "SIP vs lump sum", "right": "Decision about contribution pattern"}
   ]',
   'Knowing each step removes fear of the process.',
   7, 15);

-- Q8: True or False - Market timing
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000008', 'b9999999-1111-1111-1111-111111111113', 'true_false',
   'SIP helps reduce the stress of trying to perfectly time the market.',
   'true',
   'By investing regularly, you spread entry points over time and reduce timing anxiety.',
   8, 10);

-- Q9: Swipe Yes/No - One-fund bet
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000009', 'b9999999-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Putting all money into a single “hot” fund is a disciplined long-term strategy.',
   'no',
   'Over-concentrating into one fund increases risk and often reflects emotion rather than structure.',
   9, 10);

-- Q10: Select Wrong - Process view
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000010', 'b9999999-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about the investing process:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Complete KYC"}, {"id": "b", "text": "Choose a transparent platform"}, {"id": "c", "text": "Think about SIP vs lump sum"}, {"id": "d", "text": "Skip all steps and rely only on luck"}]',
   'd',
   'A clear, step-by-step process reduces fear and mistakes. Skipping steps invites trouble.',
   10, 15);

-- Q11: Myth or Fact - Direct vs regular cost
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000011', 'b9999999-1111-1111-1111-111111111113', 'myth_fact',
   'The cost difference between direct and regular plans can matter significantly over long periods.',
   'Is this a myth or fact?',
   'fact',
   'Even a small annual cost difference compounds over years and can materially change outcomes.',
   11, 10);

-- Q12: Myth or Fact - SIP guarantees profit
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0003-0001-0001-000000000012', 'b9999999-1111-1111-1111-111111111113', 'myth_fact',
   'SIP guarantees profit regardless of market behaviour.',
   'Is this a myth or fact?',
   'myth',
   'SIP improves discipline and reduces timing stress but does not guarantee returns. Markets can still go through long weak phases.',
   12, 10);

-- ============================================
-- LEVEL 4: AFTER INVESTING - QUESTIONS
-- ============================================

-- Q1: MCQ - Tracking frequency
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000001', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'Why is checking your portfolio daily usually a bad idea for long-term goals?',
   NULL,
   '[{"id": "a", "text": "It creates emotional noise without changing your long-term goal"}, {"id": "b", "text": "It increases returns"}, {"id": "c", "text": "SEBI bans daily checks"}, {"id": "d", "text": "It reduces risk"}]',
   'a',
   'Daily price moves do not change long-term goals, but they do trigger unnecessary emotions.',
   1, 10);

-- Q2: MCQ - Market falls
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000002', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'If you chose fund type properly for your time horizon, market corrections should:',
   NULL,
   '[{"id": "a", "text": "Still completely shock you"}, {"id": "b", "text": "Not be a surprise, even if they feel uncomfortable"}, {"id": "c", "text": "Never happen"}, {"id": "d", "text": "Force you to exit immediately"}]',
   'b',
   'Volatility and corrections are normal in equity. Good preparation makes them expected, not shocking.',
   2, 10);

-- Q3: MCQ - Review frequency
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000003', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'A reasonable review frequency for long-term investments is:',
   NULL,
   '[{"id": "a", "text": "Once or twice a year, or when goals change"}, {"id": "b", "text": "Every day"}, {"id": "c", "text": "Every hour"}, {"id": "d", "text": "Never"}]',
   'a',
   'Periodic (not constant) reviews align your portfolio with your goals without feeding anxiety.',
   3, 10);

-- Q4: MCQ - Rebalancing purpose
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c9999999-0004-0001-0001-000000000004', 'b9999999-1111-1111-1111-111111111114', 'mcq',
   'Rebalancing mainly helps you:',
   NULL,
   '[{"id": "a", "text": "Maint
