-- ============================================
-- REPLACE WORLD 10: SYSTEMATIC PLANS & INVESTMENT STRATEGY
-- Complete replacement SQL with levels, questions, and intro slides
-- ============================================

-- Step 1: Delete existing World 10 data (if any)
DELETE FROM worlds 
WHERE id = 'a1010101-1010-1010-1010-101010101010'
   OR name = 'systematic_plans_investment_strategy';

-- Step 2: Insert new World 10
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  (
    'a1010101-1010-1010-1010-101010101010',
    'systematic_plans_investment_strategy',
    'Systematic Plans & Investment Strategy',
    '🦊 Wealth is not built by intensity. It is built by consistency — Understand SIP, STP, SWP, asset allocation, and how disciplined systems outperform emotional decisions.',
    '🔄',
    '#9C27B0',
    '#F3E5F5',
    10,
    900
  );

-- Step 3: Insert 6 Levels for World 10
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Why Systems Beat Emotions
  ('b1010101-1111-1111-1111-111111111111', 'a1010101-1010-1010-1010-101010101010',
   'why_systems_beat_emotions', 'Why Systems Beat Emotions',
   'The Human Problem — Understand why emotion-driven investing fails and how systematic strategies protect you from yourself.',
   '🧠', 1, 'easy', 25, 15, 70),

  -- Level 2: SIP — Systematic Investment Plan
  ('b1010101-1111-1111-1111-111111111112', 'a1010101-1010-1010-1010-101010101010',
   'sip_systematic_investment', 'SIP — Systematic Investment Plan',
   'Discipline in Accumulation — Learn how SIP builds habit, reduces timing anxiety, and converts volatility into opportunity.',
   '📈', 2, 'medium', 30, 20, 70),

  -- Level 3: STP — Systematic Transfer Plan
  ('b1010101-1111-1111-1111-111111111113', 'a1010101-1010-1010-1010-101010101010',
   'stp_systematic_transfer', 'STP — Systematic Transfer Plan',
   'Discipline in Transition — Understand how STP smooths entry risk when moving between funds or increasing equity exposure.',
   '🔄', 3, 'medium', 30, 20, 70),

  -- Level 4: SWP — Systematic Withdrawal Plan
  ('b1010101-1111-1111-1111-111111111114', 'a1010101-1010-1010-1010-101010101010',
   'swp_systematic_withdrawal', 'SWP — Systematic Withdrawal Plan',
   'Discipline in Withdrawal — Learn how SWP converts accumulated wealth into structured income without emotional lump-sum exits.',
   '💰', 4, 'hard', 50, 30, 75),

  -- Level 5: Asset Allocation — The True Strategy Engine
  ('b1010101-1111-1111-1111-111111111115', 'a1010101-1010-1010-1010-101010101010',
   'asset_allocation_strategy', 'Asset Allocation — Strategy Engine',
   'Risk Control Through Structure — Understand how allocation determines volatility, why rebalancing matters, and how allocation beats fund selection.',
   '⚖️', 5, 'hard', 50, 30, 75),

  -- Level 6: Long-Term Investment Strategy — Behaviour Over Brilliance
  ('b1010101-1111-1111-1111-111111111116', 'a1010101-1010-1010-1010-101010101010',
   'long_term_strategy_behaviour', 'Long-Term Strategy — Behaviour',
   'Wealth Is Built by Boring Discipline — Learn why consistency compounds silently, why strategy should feel calm, and how systems protect you from yourself.',
   '🌱', 6, 'hard', 50, 30, 75);


-- ============================================
-- LEVEL 1: WHY SYSTEMS BEAT EMOTIONS - QUESTIONS
-- ============================================

-- Q1: MCQ - Human problem with money
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000001', 'b1010101-1111-1111-1111-111111111111', 'mcq',
   'According to Finny, what is the real human problem with money?',
   NULL,
   '[{"id": "a", "text": "People don''t earn enough"}, {"id": "b", "text": "People are bad at managing emotion"}, {"id": "c", "text": "Markets are rigged"}, {"id": "d", "text": "Banks charge too much"}]',
   'b',
   'Humans are not bad at earning money. They are bad at managing emotion. When markets rise, we invest more. When markets fall, we stop investing. That is the opposite of intelligent investing.',
   1, 10);

-- Q2: MCQ - What strategy protects
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000002', 'b1010101-1111-1111-1111-111111111111', 'mcq',
   'A strategy is a rule that protects you from:',
   NULL,
   '[{"id": "a", "text": "Market crashes"}, {"id": "b", "text": "Yourself"}, {"id": "c", "text": "Taxes"}, {"id": "d", "text": "Fund managers"}]',
   'b',
   'Without a strategy, you react emotionally. With a strategy, you execute systematically. Strategy protects you from your own emotional impulses.',
   2, 10);

-- Q3: MCQ - Random vs strategic investing
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000003', 'b1010101-1111-1111-1111-111111111111', 'mcq',
   'What is the key difference between random investing and strategic investing?',
   NULL,
   '[{"id": "a", "text": "Random investing uses more funds"}, {"id": "b", "text": "Strategic investing has fixed schedule and pre-decided allocation"}, {"id": "c", "text": "Random investing is cheaper"}, {"id": "d", "text": "Strategic investing guarantees returns"}]',
   'b',
   'Strategic investing has a fixed schedule, pre-decided allocation, and goal-oriented execution. Random investing reacts to emotions and lacks structure.',
   3, 10);

-- Q4: MCQ - Why systematic plans exist
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000004', 'b1010101-1111-1111-1111-111111111111', 'mcq',
   'Systematic plans exist because:',
   NULL,
   '[{"id": "a", "text": "They guarantee profits"}, {"id": "b", "text": "Emotion is unpredictable, markets are volatile, and discipline must be automated"}, {"id": "c", "text": "SEBI requires them"}, {"id": "d", "text": "They are free"}]',
   'b',
   'Systematic plans automate discipline because emotion is unpredictable, markets are volatile, and humans need structure to avoid reactive decisions.',
   4, 10);

-- Q5: Fill in the blank - Decision fatigue
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000005', 'b1010101-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'SIP, STP, SWP reduce daily ___blank___ and create peace through automation.',
   '["Thinking", "Returns", "Risk", "Taxes"]',
   'Thinking',
   'Every financial decision consumes mental energy. Systematic plans reduce decision fatigue by automating the process.',
   5, 10);

-- Q6: Match the following - Strategy principles
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000006', 'b1010101-1111-1111-1111-111111111111', 'matching',
   'Match the concept with its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Strategy", "right": "Rule that protects you from yourself"},
     {"id": "2", "left": "Random investing", "right": "Reacts to emotions"},
     {"id": "3", "left": "Strategic investing", "right": "Fixed schedule and allocation"},
     {"id": "4", "left": "Systematic plans", "right": "Automate discipline"}
   ]',
   'Understanding these concepts helps you see why systems beat emotions.',
   6, 15);

-- Q7: True or False - Strategy should work on worst day
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000007', 'b1010101-1111-1111-1111-111111111111', 'true_false',
   'According to Finny, your strategy should work even on your worst emotional day.',
   'true',
   'If your plan collapses during panic, it wasn''t a strategy — it was a mood. A real strategy survives emotional stress.',
   7, 10);

-- Q8: Swipe Yes/No - Wealth requires repeatability
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000008', 'b1010101-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Wealth requires repeatability, not random decisions.',
   'yes',
   'Strategic investing with fixed schedules and allocation creates repeatable wealth-building habits.',
   8, 10);

-- Q9: Select Wrong - About systems
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000009', 'b1010101-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement about systems:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Systems reduce decision fatigue"}, {"id": "b", "text": "Systems protect you from emotional reactions"}, {"id": "c", "text": "Systems guarantee profits"}, {"id": "d", "text": "Systems automate discipline"}]',
   'c',
   'Systems don''t guarantee profits. They create structure and discipline, which improves outcomes but doesn''t eliminate market risk.',
   9, 15);

-- Q10: Myth or Fact - Emotion-driven investing
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0001-0001-0001-000000000010', 'b1010101-1111-1111-1111-111111111111', 'myth_fact',
   'Investing more when markets rise and stopping when markets fall is intelligent investing.',
   'Is this a myth or fact?',
   'myth',
   'That is the opposite of intelligent investing. Systematic plans help you invest consistently regardless of market emotions.',
   10, 10);


-- ============================================
-- LEVEL 2: SIP — SYSTEMATIC INVESTMENT PLAN - QUESTIONS
-- ============================================

-- Q1: MCQ - What SIP really is
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000001', 'b1010101-1111-1111-1111-111111111112', 'mcq',
   'SIP is:',
   NULL,
   '[{"id": "a", "text": "A product that guarantees returns"}, {"id": "b", "text": "A method of investing fixed amounts at fixed intervals"}, {"id": "c", "text": "A type of mutual fund"}, {"id": "d", "text": "A tax-saving scheme"}]',
   'b',
   'SIP is not a product. It is a method. You invest a fixed amount at fixed intervals into a selected fund, creating habit.',
   1, 10);

-- Q2: MCQ - Why SIP is powerful
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000002', 'b1010101-1111-1111-1111-111111111112', 'mcq',
   'SIP helps with:',
   NULL,
   '[{"id": "a", "text": "Rupee cost averaging, market timing anxiety, and consistency"}, {"id": "b", "text": "Guaranteeing profits"}, {"id": "c", "text": "Avoiding all risk"}, {"id": "d", "text": "Predicting markets"}]',
   'a',
   'SIP helps with rupee cost averaging, reduces market timing anxiety, and builds consistency. When markets fall, you buy more units. When markets rise, you buy fewer units.',
   2, 10);

-- Q3: MCQ - SIP and volatility
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000003', 'b1010101-1111-1111-1111-111111111112', 'mcq',
   'According to Finny, what happens to volatility with SIP?',
   NULL,
   '[{"id": "a", "text": "Volatility becomes your enemy"}, {"id": "b", "text": "Volatility becomes your friend"}, {"id": "c", "text": "Volatility disappears"}, {"id": "d", "text": "Volatility increases"}]',
   'b',
   'Volatility becomes your friend. Instead of fearing downturns, you accumulate more units. SIP converts fear into opportunity.',
   3, 10);

-- Q4: MCQ - SIP assumption
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000004', 'b1010101-1111-1111-1111-111111111112', 'mcq',
   'SIP assumes:',
   NULL,
   '[{"id": "a", "text": "You can perfectly time markets"}, {"id": "b", "text": "You cannot perfectly time markets"}, {"id": "c", "text": "Markets never fall"}, {"id": "d", "text": "Returns are guaranteed"}]',
   'b',
   'SIP assumes you cannot perfectly time markets. That''s honest. Discipline over prediction is the foundation.',
   4, 10);

-- Q5: Fill in the blank - SIP creates
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000005', 'b1010101-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'SIP builds investing ___blank___ through regular, automated contributions.',
   '["Risk", "Habit", "Tax", "Guarantee"]',
   'Habit',
   'SIP creates habit through fixed amounts at fixed intervals. This builds rhythm and consistency.',
   5, 10);

-- Q6: Match the following - SIP benefits
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000006', 'b1010101-1111-1111-1111-111111111112', 'matching',
   'Match SIP benefit with its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Rupee cost averaging", "right": "Buying more units when prices fall"},
     {"id": "2", "left": "Market timing anxiety", "right": "Reduced by fixed schedule"},
     {"id": "3", "left": "Consistency", "right": "Regular investing builds habit"},
     {"id": "4", "left": "Volatility", "right": "Becomes opportunity, not fear"}
   ]',
   'Understanding these benefits shows why SIP is powerful for disciplined investing.',
   6, 15);

-- Q7: True or False - SIP guarantees returns
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000007', 'b1010101-1111-1111-1111-111111111112', 'true_false',
   'SIP guarantees positive returns regardless of market conditions.',
   'false',
   'SIP doesn''t guarantee returns. It builds discipline, reduces timing stress, and helps with rupee cost averaging, but markets can still decline.',
   7, 10);

-- Q8: Swipe Yes/No - SIP suits salaried individuals
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000008', 'b1010101-1111-1111-1111-111111111112', 'swipe_yes_no',
   'SIP suits salaried individuals, long-term goals, beginners, and emotionally reactive investors.',
   'yes',
   'SIP builds rhythm and discipline, making it ideal for those who need structure and consistency.',
   8, 10);

-- Q9: Select Wrong - About SIP
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000009', 'b1010101-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement about SIP:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "SIP is a method, not a product"}, {"id": "b", "text": "SIP helps with rupee cost averaging"}, {"id": "c", "text": "SIP eliminates all market risk"}, {"id": "d", "text": "SIP builds consistency"}]',
   'c',
   'SIP doesn''t eliminate market risk. It reduces timing anxiety and builds discipline, but markets can still fluctuate.',
   9, 15);

-- Q10: Myth or Fact - SIP timing
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0002-0001-0001-000000000010', 'b1010101-1111-1111-1111-111111111112', 'myth_fact',
   'SIP assumes you cannot perfectly time markets, which is honest.',
   'Is this a myth or fact?',
   'fact',
   'SIP is built on the honest assumption that perfect market timing is impossible. Discipline over prediction is the foundation.',
   10, 10);


-- ============================================
-- LEVEL 3: STP — SYSTEMATIC TRANSFER PLAN - QUESTIONS
-- ============================================

-- Q1: MCQ - What STP does
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000001', 'b1010101-1111-1111-1111-111111111113', 'mcq',
   'STP transfers money:',
   NULL,
   '[{"id": "a", "text": "From one fund to another at regular intervals"}, {"id": "b", "text": "Only from equity to debt"}, {"id": "c", "text": "Only once per year"}, {"id": "d", "text": "Only during market crashes"}]',
   'a',
   'STP transfers money from one fund to another at regular intervals. Example: from debt fund to equity fund gradually.',
   1, 10);

-- Q2: MCQ - Why STP exists
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000002', 'b1010101-1111-1111-1111-111111111113', 'mcq',
   'STP is useful when you receive:',
   NULL,
   '[{"id": "a", "text": "Large bonus, inheritance, or lump sum savings"}, {"id": "b", "text": "Only small monthly income"}, {"id": "c", "text": "No money at all"}, {"id": "d", "text": "Only debt returns"}]',
   'a',
   'STP allows gradual entry into equity when you receive large sums, reducing timing risk compared to investing everything at once.',
   2, 10);

-- Q3: MCQ - STP risk smoothing
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000003', 'b1010101-1111-1111-1111-111111111113', 'mcq',
   'Instead of investing ₹10 lakh in equity today, STP allows you to:',
   NULL,
   '[{"id": "a", "text": "Transfer ₹50,000 monthly into equity, reducing entry timing pressure"}, {"id": "b", "text": "Invest everything immediately"}, {"id": "c", "text": "Avoid equity completely"}, {"id": "d", "text": "Only invest in debt"}]',
   'a',
   'STP spreads risk by transferring smaller amounts regularly, reducing the pressure of picking the perfect entry point.',
   3, 10);

-- Q4: MCQ - STP emotional advantage
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000004', 'b1010101-1111-1111-1111-111111111113', 'mcq',
   'STP reduces fear of:',
   NULL,
   '[{"id": "a", "text": "Wrong timing"}, {"id": "b", "text": "All returns"}, {"id": "c", "text": "Saving money"}, {"id": "d", "text": "Tax benefits"}]',
   'a',
   'STP reduces fear of wrong timing by spreading entry over time, making the transition less emotionally stressful.',
   4, 10);

-- Q5: Fill in the blank - STP is
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000005', 'b1010101-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'STP is a ___blank___ tool for moving between funds or increasing equity exposure.',
   '["Transition", "Tax", "Risk", "Guarantee"]',
   'Transition',
   'STP is a transition tool. It helps when shifting allocation, gradually increasing equity exposure, or when markets feel volatile.',
   5, 10);

-- Q6: Match the following - STP use cases
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000006', 'b1010101-1111-1111-1111-111111111113', 'matching',
   'Match STP use case with its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Shifting allocation", "right": "Moving from debt to equity gradually"},
     {"id": "2", "left": "Gradual equity increase", "right": "Building equity exposure over time"},
     {"id": "3", "left": "Volatile markets", "right": "Reducing timing pressure"},
     {"id": "4", "left": "Large lump sum", "right": "Spreading entry risk"}
   ]',
   'Understanding these use cases shows when STP is strategically valuable.',
   6, 15);

-- Q7: True or False - STP eliminates risk
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000007', 'b1010101-1111-1111-1111-111111111113', 'true_false',
   'STP completely eliminates all investment risk.',
   'false',
   'STP reduces timing risk and emotional stress, but it doesn''t eliminate market risk or guarantee returns.',
   7, 10);

-- Q8: Swipe Yes/No - STP reduces timing pressure
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000008', 'b1010101-1111-1111-1111-111111111113', 'swipe_yes_no',
   'STP reduces entry timing pressure by spreading investments over time.',
   'yes',
   'By transferring smaller amounts regularly instead of investing everything at once, STP reduces the pressure of picking the perfect entry point.',
   8, 10);

-- Q9: Select Wrong - About STP
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000009', 'b1010101-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about STP:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "STP transfers money between funds at regular intervals"}, {"id": "b", "text": "STP reduces timing risk"}, {"id": "c", "text": "STP guarantees higher returns than lump sum"}, {"id": "d", "text": "STP is useful for gradual equity entry"}]',
   'c',
   'STP doesn''t guarantee higher returns. It reduces timing risk and emotional stress, but returns depend on market performance.',
   9, 15);

-- Q10: Myth or Fact - STP purpose
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0003-0001-0001-000000000010', 'b1010101-1111-1111-1111-111111111113', 'myth_fact',
   'STP is a transition tool for moving between funds or gradually increasing equity exposure.',
   'Is this a myth or fact?',
   'fact',
   'STP is strategically used when shifting allocation, gradually increasing equity exposure, or when markets feel volatile.',
   10, 10);


-- ============================================
-- LEVEL 4: SWP — SYSTEMATIC WITHDRAWAL PLAN - QUESTIONS
-- ============================================

-- Q1: MCQ - What SWP allows
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000001', 'b1010101-1111-1111-1111-111111111114', 'mcq',
   'SWP allows:',
   NULL,
   '[{"id": "a", "text": "Fixed withdrawal at regular intervals from your investment"}, {"id": "b", "text": "Only one-time withdrawal"}, {"id": "c", "text": "Only debt fund withdrawals"}, {"id": "d", "text": "Guaranteed income forever"}]',
   'a',
   'SWP allows fixed withdrawal at regular intervals from your investment. It converts accumulated wealth into income.',
   1, 10);

-- Q2: MCQ - SWP retirement application
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000002', 'b1010101-1111-1111-1111-111111111114', 'mcq',
   'According to Finny, SWP is where:',
   NULL,
   '[{"id": "a", "text": "Discipline pays back"}, {"id": "b", "text": "You start investing"}, {"id": "c", "text": "You avoid all risk"}, {"id": "d", "text": "Returns are guaranteed"}]',
   'a',
   'After years of accumulation, SWP helps generate structured withdrawals. Instead of redeeming everything, you withdraw gradually.',
   2, 10);

-- Q3: MCQ - SWP income stability
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000003', 'b1010101-1111-1111-1111-111111111114', 'mcq',
   'SWP provides:',
   NULL,
   '[{"id": "a", "text": "Predictable cash flow, capital preservation potential, and structured distribution"}, {"id": "b", "text": "Guaranteed returns"}, {"id": "c", "text": "No market risk"}, {"id": "d", "text": "Only debt income"}]',
   'a',
   'SWP provides predictable cash flow, capital preservation potential, and structured distribution. It avoids emotional lump sum exit.',
   3, 10);

-- Q4: MCQ - SWP tax efficiency
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000004', 'b1010101-1111-1111-1111-111111111114', 'mcq',
   'In some cases, SWP can be:',
   NULL,
   '[{"id": "a", "text": "More tax-efficient than traditional income products"}, {"id": "b", "text": "Less tax-efficient"}, {"id": "c", "text": "Tax-free"}, {"id": "d", "text": "Only for tax avoidance"}]',
   'a',
   'Understanding structure matters. SWP can be more tax-efficient than traditional income products in some cases.',
   4, 10);

-- Q5: Fill in the blank - SWP transforms
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000005', 'b1010101-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'SWP transforms accumulated ___blank___ into structured income.',
   '["Wealth", "Risk", "Tax", "Debt"]',
   'Wealth',
   'SWP converts accumulated wealth into income. It transforms growth into utility for retirees and income planners.',
   5, 10);

-- Q6: Match the following - SWP benefits
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000006', 'b1010101-1111-1111-1111-111111111114', 'matching',
   'Match SWP benefit with its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Predictable cash flow", "right": "Regular income stream"},
     {"id": "2", "left": "Capital preservation", "right": "Potential to maintain principal"},
     {"id": "3", "left": "Structured distribution", "right": "Avoids emotional lump sum exit"},
     {"id": "4", "left": "Tax efficiency", "right": "Can be better than traditional income"}
   ]',
   'Understanding these benefits shows why SWP is valuable for income planning.',
   6, 15);

-- Q7: True or False - SWP guarantees income
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000007', 'b1010101-1111-1111-1111-111111111114', 'true_false',
   'SWP guarantees income forever regardless of market conditions.',
   'false',
   'SWP provides structured withdrawals but doesn''t guarantee income forever. Market performance and withdrawal rate affect sustainability.',
   7, 10);

-- Q8: Swipe Yes/No - SWP suits retirees
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000008', 'b1010101-1111-1111-1111-111111111114', 'swipe_yes_no',
   'SWP suits retirees, financial independence seekers, and income planners.',
   'yes',
   'SWP transforms growth into utility. It helps those who need structured income from accumulated wealth.',
   8, 10);

-- Q9: Select Wrong - About SWP
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000009', 'b1010101-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement about SWP:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "SWP allows fixed withdrawal at regular intervals"}, {"id": "b", "text": "SWP converts wealth into income"}, {"id": "c", "text": "SWP guarantees income forever"}, {"id": "d", "text": "SWP avoids emotional lump sum exit"}]',
   'c',
   'SWP doesn''t guarantee income forever. It provides structured withdrawals, but sustainability depends on market performance and withdrawal rate.',
   9, 15);

-- Q10: Myth or Fact - SWP discipline
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0004-0001-0001-000000000010', 'b1010101-1111-1111-1111-111111111114', 'myth_fact',
   'SWP is where discipline pays back after years of accumulation.',
   'Is this a myth or fact?',
   'fact',
   'After years of disciplined accumulation, SWP helps generate structured withdrawals, converting growth into utility.',
   10, 10);


-- ============================================
-- LEVEL 5: ASSET ALLOCATION — STRATEGY ENGINE - QUESTIONS
-- ============================================

-- Q1: MCQ - Allocation vs fund selection
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000001', 'b1010101-1111-1111-1111-111111111115', 'mcq',
   'According to Finny, what matters more than fund selection?',
   NULL,
   '[{"id": "a", "text": "Asset allocation"}, {"id": "b", "text": "Fund manager name"}, {"id": "c", "text": "NAV level"}, {"id": "d", "text": "Social media popularity"}]',
   'a',
   'Choosing between two good funds matters less than choosing the right allocation. Asset allocation determines volatility level.',
   1, 10);

-- Q2: MCQ - What allocation means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000002', 'b1010101-1111-1111-1111-111111111115', 'mcq',
   'Asset allocation means:',
   NULL,
   '[{"id": "a", "text": "How much in equity, debt, hybrid, and other assets"}, {"id": "b", "text": "Which fund manager to choose"}, {"id": "c", "text": "What NAV to buy at"}, {"id": "d", "text": "How many funds to own"}]',
   'a',
   'Asset allocation determines how much you invest in equity, debt, hybrid, and other assets. This determines volatility level.',
   2, 10);

-- Q3: MCQ - Risk controlled by allocation
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000003', 'b1010101-1111-1111-1111-111111111115', 'mcq',
   'A portfolio with 80% equity and 20% debt behaves:',
   NULL,
   '[{"id": "a", "text": "Differently from a 40% equity, 60% debt portfolio"}, {"id": "b", "text": "Identically to any other portfolio"}, {"id": "c", "text": "With no volatility"}, {"id": "d", "text": "With guaranteed returns"}]',
   'a',
   'Allocation determines emotional experience. Higher equity allocation means higher volatility and growth potential.',
   3, 10);

-- Q4: MCQ - Time horizon and allocation
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000004', 'b1010101-1111-1111-1111-111111111115', 'mcq',
   'Allocation should align with:',
   NULL,
   '[{"id": "a", "text": "Time horizon"}, {"id": "b", "text": "Fund manager mood"}, {"id": "c", "text": "Daily market trends"}, {"id": "d", "text": "Social media hype"}]',
   'a',
   'Short-term goals need higher debt allocation. Long-term goals can use higher equity allocation. Allocation should align with timeline.',
   4, 10);

-- Q5: MCQ - Rebalancing purpose
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000005', 'b1010101-1111-1111-1111-111111111115', 'mcq',
   'Rebalancing restores:',
   NULL,
   '[{"id": "a", "text": "Original allocation structure"}, {"id": "b", "text": "Fund manager"}, {"id": "c", "text": "NAV levels"}, {"id": "d", "text": "Tax rates"}]',
   'a',
   'Over time, equity may grow faster. Your 60:40 portfolio may become 75:25. Rebalancing restores original structure and prevents unintended risk increase.',
   5, 10);

-- Q6: Fill in the blank - Rebalancing forces
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000006', 'b1010101-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Rebalancing forces you to sell high and buy low without emotional ___blank___.',
   '["Involvement", "Risk", "Tax", "Guarantee"]',
   'Involvement',
   'Rebalancing automates rational behaviour. It forces you to sell high and buy low without emotional involvement.',
   6, 10);

-- Q7: Match the following - Allocation concepts
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000007', 'b1010101-1111-1111-1111-111111111115', 'matching',
   'Match the allocation concept with its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Asset allocation", "right": "Determines volatility level"},
     {"id": "2", "left": "Time horizon", "right": "Should align with allocation"},
     {"id": "3", "left": "Rebalancing", "right": "Restores original structure"},
     {"id": "4", "left": "Allocation", "right": "Acts as guardrail against extremes"}
   ]',
   'Understanding these concepts shows why allocation is the true strategy engine.',
   7, 15);

-- Q8: True or False - Allocation prevents extremes
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000008', 'b1010101-1111-1111-1111-111111111115', 'true_false',
   'Without allocation, investors tend to go all-in during bull markets.',
   'true',
   'Allocation acts as a guardrail. Without it, investors make extreme decisions based on market emotions.',
   8, 10);

-- Q9: Swipe Yes/No - Allocation determines experience
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000009', 'b1010101-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Allocation determines your emotional experience and volatility level.',
   'yes',
   'How much you allocate to equity vs debt determines how volatile your portfolio feels and behaves.',
   9, 10);

-- Q10: Select Wrong - About allocation
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000010', 'b1010101-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement about asset allocation:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Allocation determines volatility level"}, {"id": "b", "text": "Allocation should align with time horizon"}, {"id": "c", "text": "Rebalancing restores original structure"}, {"id": "d", "text": "Fund selection matters more than allocation"}]',
   'd',
   'Asset allocation matters more than fund selection. Choosing between two good funds matters less than choosing the right allocation.',
   10, 15);

-- Q11: Myth or Fact - Rebalancing powerful
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000011', 'b1010101-1111-1111-1111-111111111115', 'myth_fact',
   'Rebalancing forces you to sell high and buy low without emotional involvement.',
   'Is this a myth or fact?',
   'fact',
   'Rebalancing automates rational behaviour. It enforces discipline by selling what has grown and buying what has lagged.',
   11, 10);

-- Q12: Myth or Fact - Allocation vs selection
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0005-0001-0001-000000000012', 'b1010101-1111-1111-1111-111111111115', 'myth_fact',
   'Asset allocation is more important than fund selection.',
   'Is this a myth or fact?',
   'fact',
   'Choosing between two good funds matters less than choosing the right allocation. Allocation determines volatility and emotional experience.',
   12, 10);


-- ============================================
-- LEVEL 6: LONG-TERM STRATEGY — BEHAVIOUR - QUESTIONS
-- ============================================

-- Q1: MCQ - How wealth is built
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000001', 'b1010101-1111-1111-1111-111111111116', 'mcq',
   'According to Finny, wealth is built by:',
   NULL,
   '[{"id": "a", "text": "Boring discipline"}, {"id": "b", "text": "Constant excitement"}, {"id": "c", "text": "Daily trading"}, {"id": "d", "text": "Perfect timing"}]',
   'a',
   'The strategy that feels exciting rarely builds wealth. Wealth is built by regular investing, staying invested, ignoring noise, and rebalancing periodically.',
   1, 10);

-- Q2: MCQ - Market cycles
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000002', 'b1010101-1111-1111-1111-111111111116', 'mcq',
   'Market cycles are:',
   NULL,
   '[{"id": "a", "text": "Inevitable"}, {"id": "b", "text": "Avoidable"}, {"id": "c", "text": "Predictable"}, {"id": "d", "text": "Controllable"}]',
   'a',
   'Bull markets create confidence. Bear markets test conviction. Strategy must survive both. Cycles are inevitable.',
   2, 10);

-- Q3: MCQ - Over-optimization problem
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000003', 'b1010101-1111-1111-1111-111111111116', 'mcq',
   'Constant tweaking of strategy:',
   NULL,
   '[{"id": "a", "text": "Changes allocation, increases cost, and reflects fear"}, {"id": "b", "text": "Guarantees higher returns"}, {"id": "c", "text": "Eliminates all risk"}, {"id": "d", "text": "Is always beneficial"}]',
   'a',
   'A good strategy doesn''t require constant improvement. Over-optimization reflects fear and increases costs.',
   3, 10);

-- Q4: MCQ - What markets reward
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000004', 'b1010101-1111-1111-1111-111111111116', 'mcq',
   'Markets reward:',
   NULL,
   '[{"id": "a", "text": "Time, stability, and emotional control"}, {"id": "b", "text": "Constant action"}, {"id": "c", "text": "Perfect timing"}, {"id": "d", "text": "Daily trading"}]',
   'a',
   'Markets reward time, stability, and emotional control — not constant action. Patience is a structural advantage.',
   4, 10);

-- Q5: Fill in the blank - Strategy should be
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000005', 'b1010101-1111-1111-1111-111111111116', 'fill_blank',
   'Complete the sentence:',
   'A mature investment strategy should feel ___blank___, not dramatic or thrilling.',
   '["Calm", "Exciting", "Urgent", "Complex"]',
   'Calm',
   'If your strategy feels dramatic, thrilling, or urgent, it is probably reactive. A mature strategy feels calm.',
   5, 10);

-- Q6: Match the following - Strategy elements
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000006', 'b1010101-1111-1111-1111-111111111116', 'matching',
   'Match the systematic plan with its purpose:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "SIP", "right": "Discipline in accumulation"},
     {"id": "2", "left": "STP", "right": "Discipline in transition"},
     {"id": "3", "left": "SWP", "right": "Discipline in withdrawal"},
     {"id": "4", "left": "Asset allocation", "right": "Risk control"}
   ]',
   'Understanding these elements shows how systems protect you from yourself.',
   6, 15);

-- Q7: True or False - Consistency compounds
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000007', 'b1010101-1111-1111-1111-111111111116', 'true_false',
   'Consistency compounds silently over time.',
   'true',
   'Wealth is built by regular investing, staying invested, ignoring noise, and rebalancing periodically. Consistency compounds silently.',
   7, 10);

-- Q8: Swipe Yes/No - Wealth by repetition
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000008', 'b1010101-1111-1111-1111-111111111116', 'swipe_yes_no',
   'Wealth is created by repetition, not intensity.',
   'yes',
   'Wealth is not built by intensity. It is built by consistency. Repetition creates compounding over time.',
   8, 10);

-- Q9: Select Wrong - About strategy
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000009', 'b1010101-1111-1111-1111-111111111116', 'select_wrong',
   'Select the WRONG statement about investment strategy:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Wealth is built by boring discipline"}, {"id": "b", "text": "Strategy should feel calm"}, {"id": "c", "text": "Constant tweaking improves outcomes"}, {"id": "d", "text": "Systems protect you from yourself"}]',
   'c',
   'A good strategy doesn''t require constant improvement. Over-optimization reflects fear and increases costs.',
   9, 15);

-- Q10: Myth or Fact - Strategy about structure
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1010101-0006-0001-0001-000000000010', 'b1010101-1111-1111-1111-111111111116', 'myth_fact',
   'Investment strategy is not about intelligence — it is about structure.',
   'Is this a myth or fact?',
   'fact',
   'SIP builds habit. STP reduces timing fear. SWP creates structured income. Asset allocation controls risk. Rebalancing enforces discipline. Strategy is about structure, not intelligence.',
   10, 10);


-- ============================================
-- INTRO SLIDES — LEVEL 1: WHY SYSTEMS BEAT EMOTIONS
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Humans are not bad at earning money.",
    "subtitle": "They are bad at managing emotion.",
    "content": "When markets rise:\\n• We feel confident\\n• We invest more\\n\\nWhen markets fall:\\n• We feel scared\\n• We stop investing\\n\\nThat is the opposite of intelligent investing.",
    "highlights": ["Emotion is unpredictable.", "Discipline must be automated."],
    "mascot_pose": "thinker",
    "accent_color": "#9C27B0",
    "icon": "🧠"
  },
  {
    "title": "A strategy is a rule.",
    "subtitle": "It protects you from yourself.",
    "content": "Without a strategy:\\nYou react.\\n\\nWith a strategy:\\nYou execute.\\n\\nSystematic plans exist because:\\n• Emotion is unpredictable\\n• Markets are volatile\\n• Discipline must be automated",
    "highlights": ["Strategy protects you from emotional impulses.", "Automation creates peace."],
    "mascot_pose": "professor1",
    "accent_color": "#7B1FA2",
    "icon": "🛡️"
  },
  {
    "title": "Your strategy should work even on your worst emotional day.",
    "subtitle": "Finny''s first principle.",
    "content": "If your plan collapses during panic,\\nit wasn''t a strategy.\\n\\nIt was a mood.\\n\\nA real strategy survives emotional stress.",
    "highlights": ["Systems reduce decision fatigue.", "Wealth requires repeatability."],
    "mascot_pose": "zen master",
    "accent_color": "#6A1B9A",
    "icon": "💪"
  }
]'::jsonb
WHERE id = 'b1010101-1111-1111-1111-111111111111';


-- ============================================
-- INTRO SLIDES — LEVEL 2: SIP — SYSTEMATIC INVESTMENT PLAN
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "SIP is not a product.",
    "subtitle": "It is a method.",
    "content": "You invest:\\n• Fixed amount\\n• At fixed intervals\\n• Into a selected fund\\n\\nThis creates habit.\\n\\nSIP builds rhythm.",
    "highlights": ["SIP helps with rupee cost averaging.", "Volatility becomes your friend."],
    "mascot_pose": "guide2",
    "accent_color": "#9C27B0",
    "icon": "📈"
  },
  {
    "title": "When markets fall, you buy more units.",
    "subtitle": "When markets rise, you buy fewer units.",
    "content": "Over time,\\nthis smoothens average cost.\\n\\nInstead of fearing downturns,\\nyou accumulate more units.\\n\\nSIP converts fear into opportunity.",
    "highlights": ["Discipline over prediction.", "SIP assumes you cannot perfectly time markets."],
    "mascot_pose": "cheerleader",
    "accent_color": "#7B1FA2",
    "icon": "🔄"
  }
]'::jsonb
WHERE id = 'b1010101-1111-1111-1111-111111111112';


-- ============================================
-- INTRO SLIDES — LEVEL 3: STP — SYSTEMATIC TRANSFER PLAN
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Imagine receiving a large bonus.",
    "subtitle": "Or inheritance. Or lump sum savings.",
    "content": "Investing everything in equity at once\\nincreases timing risk.\\n\\nSTP allows gradual entry.\\n\\nInstead of ₹10 lakh invested today,\\nyou transfer ₹50,000 monthly into equity.",
    "highlights": ["STP reduces entry timing pressure.", "It spreads risk."],
    "mascot_pose": "thinker",
    "accent_color": "#9C27B0",
    "icon": "🔄"
  },
  {
    "title": "STP is a transition tool.",
    "subtitle": "Discipline in transition.",
    "content": "Useful when:\\n• Shifting allocation\\n• Gradually increasing equity exposure\\n• Markets feel volatile\\n\\nSTP reduces fear of wrong timing.",
    "highlights": ["STP smooths entry risk.", "It automates gradual transition."],
    "mascot_pose": "professor1",
    "accent_color": "#7B1FA2",
    "icon": "📊"
  }
]'::jsonb
WHERE id = 'b1010101-1111-1111-1111-111111111113';


-- ============================================
-- INTRO SLIDES — LEVEL 4: SWP — SYSTEMATIC WITHDRAWAL PLAN
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "SWP is where discipline pays back.",
    "subtitle": "After years of accumulation.",
    "content": "SWP helps generate structured withdrawals.\\n\\nInstead of redeeming everything,\\nyou withdraw gradually.\\n\\nIt converts accumulated wealth into income.",
    "highlights": ["SWP provides predictable cash flow.", "It avoids emotional lump sum exit."],
    "mascot_pose": "zen master",
    "accent_color": "#9C27B0",
    "icon": "💰"
  },
  {
    "title": "SWP transforms growth into utility.",
    "subtitle": "For retirees and income planners.",
    "content": "SWP suits:\\n• Retirees\\n• Financial independence seekers\\n• Income planners\\n\\nIt provides:\\n• Predictable cash flow\\n• Capital preservation potential\\n• Structured distribution",
    "highlights": ["SWP creates structured income.", "Understanding structure matters."],
    "mascot_pose": "cheerleader",
    "accent_color": "#7B1FA2",
    "icon": "🌱"
  }
]'::jsonb
WHERE id = 'b1010101-1111-1111-1111-111111111114';


-- ============================================
-- INTRO SLIDES — LEVEL 5: ASSET ALLOCATION — STRATEGY ENGINE
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Choosing between two good funds matters less than choosing the right allocation.",
    "subtitle": "Finny''s allocation insight.",
    "content": "Asset allocation means:\\n\\nHow much in:\\n• Equity\\n• Debt\\n• Hybrid\\n• Other assets\\n\\nThis determines volatility level.",
    "highlights": ["Allocation determines emotional experience.", "Risk is controlled by allocation."],
    "mascot_pose": "professor1",
    "accent_color": "#9C27B0",
    "icon": "⚖️"
  },
  {
    "title": "Rebalancing restores original structure.",
    "subtitle": "It automates rational behaviour.",
    "content": "Over time, equity may grow faster.\\nYour 60:40 portfolio may become 75:25.\\n\\nRebalancing:\\n• Restores original structure\\n• Prevents unintended risk increase\\n• Forces you to sell high, buy low",
    "highlights": ["Rebalancing enforces discipline.", "Allocation acts as guardrail."],
    "mascot_pose": "guide2",
    "accent_color": "#7B1FA2",
    "icon": "🔄"
  }
]'::jsonb
WHERE id = 'b1010101-1111-1111-1111-111111111115';


-- ============================================
-- INTRO SLIDES — LEVEL 6: LONG-TERM STRATEGY — BEHAVIOUR
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "The strategy that feels exciting rarely builds wealth.",
    "subtitle": "Wealth is built by boring discipline.",
    "content": "Wealth is built by:\\n• Regular investing\\n• Staying invested\\n• Ignoring noise\\n• Rebalancing periodically\\n\\nConsistency compounds silently.",
    "highlights": ["Market cycles are inevitable.", "Strategy must survive both bull and bear markets."],
    "mascot_pose": "thinker",
    "accent_color": "#9C27B0",
    "icon": "🌱"
  },
  {
    "title": "A mature strategy feels calm.",
    "subtitle": "Not dramatic. Not thrilling.",
    "content": "If your investment strategy:\\n• Feels dramatic\\n• Feels thrilling\\n• Feels urgent\\n\\nIt is probably reactive.\\n\\nA mature strategy feels calm.",
    "highlights": ["Patience is structural advantage.", "Markets reward time, stability, emotional control."],
    "mascot_pose": "zen master",
    "accent_color": "#7B1FA2",
    "icon": "🧘"
  },
  {
    "title": "Systems protect you from yourself.",
    "subtitle": "Finny''s closing insight.",
    "content": "SIP builds habit.\\nSTP reduces timing fear.\\nSWP creates structured income.\\nAsset allocation controls risk.\\nRebalancing enforces discipline.\\n\\nInvestment strategy is not about intelligence.\\nIt is about structure.",
    "highlights": ["Wealth is not created by intensity.", "It is created by repetition."],
    "mascot_pose": "cheerleader",
    "accent_color": "#6A1B9A",
    "icon": "🦊"
  }
]'::jsonb
WHERE id = 'b1010101-1111-1111-1111-111111111116';


-- ============================================
-- VERIFICATION QUERIES (uncomment to run)
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a1010101-1010-1010-1010-101010101010';
-- SELECT l.display_name, COUNT(lq.id) as question_count
-- FROM levels l
-- LEFT JOIN level_questions lq ON l.id = lq.level_id
-- WHERE l.world_id = 'a1010101-1010-1010-1010-101010101010'
-- GROUP BY l.id, l.display_name
-- ORDER BY l.order_index;
-- Expected: 6 levels, 10+10+10+10+12+10 = 62 questions total
