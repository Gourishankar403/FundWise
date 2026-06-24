-- ============================================
-- REPLACE WORLD 4: TYPES OF MUTUAL FUNDS
-- Complete replacement SQL
-- ============================================

DELETE FROM worlds 
WHERE id = 'a4444444-4444-4444-4444-444444444444'
   OR name = 'types_of_mutual_funds';

-- Step 2: Insert new World 4 with updated description
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a4444444-4444-4444-4444-444444444444', 'types_of_mutual_funds', 'Types of Mutual Funds', '🦊 Not all mutual funds are built the same — Understand why different types exist and how they behave differently', '🌍', '#FF9800', '#FFF3E0', 4, 300);

-- Step 3: Insert 6 Levels for World 4
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Why Different Types of Mutual Funds Exist
  ('b4444444-1111-1111-1111-111111111111', 'a4444444-4444-4444-4444-444444444444', 'why_different_types', 'Why Different Types Exist', 'The Big Misunderstanding — Understanding why fund types matter more than chasing returns', '📖', 1, 'easy', 25, 15, 70),
  
  -- Level 2: Equity Mutual Funds — Ownership & Growth
  ('b4444444-1111-1111-1111-111111111112', 'a4444444-4444-4444-4444-444444444444', 'equity_funds', 'Equity Mutual Funds', 'Ownership & Growth — Understanding equity funds and their volatility', '📈', 2, 'easy', 25, 15, 70),
  
  -- Level 3: Debt Mutual Funds — Lending With Stability
  ('b4444444-1111-1111-1111-111111111113', 'a4444444-4444-4444-4444-444444444444', 'debt_funds', 'Debt Mutual Funds', 'Lending With Stability — Understanding debt funds and interest rate impact', '💼', 3, 'medium', 30, 20, 70),
  
  -- Level 4: Hybrid Funds — Mixing Growth & Stability
  ('b4444444-1111-1111-1111-111111111114', 'a4444444-4444-4444-4444-444444444444', 'hybrid_funds', 'Hybrid Funds', 'Mixing Growth & Stability — Understanding balanced funds', '⚖️', 4, 'medium', 30, 20, 70),
  
  -- Level 5: Specialised Funds — Purpose-Based Investing
  ('b4444444-1111-1111-1111-111111111115', 'a4444444-4444-4444-4444-444444444444', 'specialised_funds', 'Specialised Funds', 'Purpose-Based Investing — Index, sector, international, and thematic funds', '🎯', 5, 'hard', 50, 30, 75),
  
  -- Level 6: Matching Fund Type With Investor Personality
  ('b4444444-1111-1111-1111-111111111116', 'a4444444-4444-4444-4444-444444444444', 'matching_fund_type', 'Matching Fund Type', 'Investor Personality Match — Choosing the right fund type for your goals', '🎭', 6, 'hard', 50, 30, 75);

-- ============================================
-- LEVEL 1: WHY DIFFERENT TYPES EXIST - QUESTIONS
-- ============================================

-- Q1: MCQ - Fund types differ mainly based on
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000001', 'b4444444-1111-1111-1111-111111111111', 'mcq',
   'Fund types differ mainly based on:',
   NULL,
   '[{"id": "a", "text": "Fund manager names"}, {"id": "b", "text": "Assets invested"}, {"id": "c", "text": "Fund colors"}, {"id": "d", "text": "Popularity"}]',
   'b',
   'Fund types are categorized by what they invest in — equity, debt, or a mix.',
   1, 10);

-- Q2: MCQ - Fund type should match
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000002', 'b4444444-1111-1111-1111-111111111111', 'mcq',
   'Fund type should match:',
   NULL,
   '[{"id": "a", "text": "Your goal"}, {"id": "b", "text": "Your favorite color"}, {"id": "c", "text": "Your age only"}, {"id": "d", "text": "Market trends"}]',
   'a',
   'Different goals require different fund types. Retirement needs differ from emergency funds.',
   2, 10);

-- Q3: MCQ - Risk tolerance differs between
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000003', 'b4444444-1111-1111-1111-111111111111', 'mcq',
   'Risk tolerance differs between:',
   NULL,
   '[{"id": "a", "text": "Individuals"}, {"id": "b", "text": "Fund managers"}, {"id": "c", "text": "Market days"}, {"id": "d", "text": "Fund colors"}]',
   'a',
   'Each person has different emotional and financial capacity for risk.',
   3, 10);

-- Q4: MCQ - Time horizon affects
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000004', 'b4444444-1111-1111-1111-111111111111', 'mcq',
   'Time horizon affects:',
   NULL,
   '[{"id": "a", "text": "Suitable fund type"}, {"id": "b", "text": "Fund manager name"}, {"id": "c", "text": "Fund color"}, {"id": "d", "text": "Market opening time"}]',
   'a',
   'Short-term money needs stable funds. Long-term money can handle growth-oriented funds.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000005', 'b4444444-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Different fund types exist because investor ___blank___ vary.',
   '["Salaries", "Moods", "Goals", "Apps"]',
   'Goals',
   'People invest for different reasons — retirement, house purchase, emergency, or growth.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000006', 'b4444444-1111-1111-1111-111111111111', 'matching',
   'Match the terms with their meanings:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Time horizon", "right": "Investment duration"},
     {"id": "2", "left": "Risk tolerance", "right": "Comfort with volatility"},
     {"id": "3", "left": "Asset class", "right": "Investment category"}
   ]',
   'Understanding these concepts helps you choose the right fund type.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000007', 'b4444444-1111-1111-1111-111111111111', 'true_false',
   'All mutual funds behave the same.',
   'false',
   'Different fund types behave differently based on their underlying assets.',
   7, 10);

-- Q8: Swipe Yes/No - Different goals need different types
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000008', 'b4444444-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Different goals need different fund types.',
   'yes',
   'Retirement planning needs different funds than emergency fund or short-term goals.',
   8, 10);

-- Q9: Swipe Yes/No - One fund suits everyone
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000009', 'b4444444-1111-1111-1111-111111111111', 'swipe_yes_no',
   'One fund suits everyone.',
   'no',
   'People have different goals, risk tolerance, and time horizons. One size does not fit all.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000010', 'b4444444-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "NAV defines fund type"}, {"id": "b", "text": "Fund types differ by assets invested"}, {"id": "c", "text": "Fund type should match your goal"}, {"id": "d", "text": "Risk tolerance varies between individuals"}]',
   'a',
   'NAV is just the price per unit. Fund type is defined by what assets the fund invests in.',
   10, 15);

-- Q11: Select Wrong - All funds same risk
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000011', 'b4444444-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "All funds have same risk"}, {"id": "b", "text": "Fund types exist for different goals"}, {"id": "c", "text": "Time horizon affects suitable fund type"}, {"id": "d", "text": "Asset class determines fund behavior"}]',
   'a',
   'Different fund types have different risk levels. Equity funds are riskier than debt funds.',
   11, 15);

-- Q12: Myth or Fact - All funds risky
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000012', 'b4444444-1111-1111-1111-111111111111', 'myth_fact',
   'All mutual funds are equally risky.',
   'Is this a myth or fact?',
   'myth',
   'Risk varies significantly between fund types. Debt funds are generally safer than equity funds.',
   12, 10);

-- Q13: Myth or Fact - Fund type matters
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000013', 'b4444444-1111-1111-1111-111111111111', 'myth_fact',
   'Fund type matters more than chasing returns.',
   'Is this a myth or fact?',
   'fact',
   'Choosing the right fund type for your goal and risk tolerance is more important than chasing the highest returns.',
   13, 10);

-- Q14: Myth or Fact - Risk varies
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0001-0001-0001-000000000014', 'b4444444-1111-1111-1111-111111111111', 'myth_fact',
   'Risk varies between different fund types.',
   'Is this a myth or fact?',
   'fact',
   'Equity funds have higher risk than debt funds. Risk varies based on underlying assets.',
   14, 10);

-- ============================================
-- LEVEL 2: EQUITY MUTUAL FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - Equity funds invest in
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000001', 'b4444444-1111-1111-1111-111111111112', 'mcq',
   'Equity funds invest in:',
   NULL,
   '[{"id": "a", "text": "Company deposits"}, {"id": "b", "text": "Companies"}, {"id": "c", "text": "Government bonds"}, {"id": "d", "text": "Gold"}]',
   'b',
   'Equity funds invest in company stocks, giving you indirect ownership in businesses.',
   1, 10);

-- Q2: MCQ - Higher volatility due to
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000002', 'b4444444-1111-1111-1111-111111111112', 'mcq',
   'Equity funds have higher volatility due to:',
   NULL,
   '[{"id": "a", "text": "Market fluctuations"}, {"id": "b", "text": "Fund manager mood"}, {"id": "c", "text": "Fund color"}, {"id": "d", "text": "Time of day"}]',
   'a',
   'Company stocks fluctuate based on business performance, competition, and market sentiment.',
   2, 10);

-- Q3: MCQ - Small cap funds are
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000003', 'b4444444-1111-1111-1111-111111111112', 'mcq',
   'Small cap equity funds are:',
   NULL,
   '[{"id": "a", "text": "Lower risk"}, {"id": "b", "text": "Higher risk"}, {"id": "c", "text": "No risk"}, {"id": "d", "text": "Fixed returns"}]',
   'b',
   'Small cap funds invest in smaller companies, which are more volatile and riskier than large cap.',
   3, 10);

-- Q4: MCQ - Equity suits
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000004', 'b4444444-1111-1111-1111-111111111112', 'mcq',
   'Equity funds suit:',
   NULL,
   '[{"id": "a", "text": "Short-term emergency money"}, {"id": "b", "text": "Long-term goals"}, {"id": "c", "text": "Daily trading"}, {"id": "d", "text": "Fixed income needs"}]',
   'b',
   'Equity funds need time to absorb volatility and deliver growth. They suit long-term goals like retirement.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000005', 'b4444444-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Equity funds invest mainly in company ___blank___.',
   '["Deposits", "Bonds", "Stocks", "Gold"]',
   'Stocks',
   'Equity means ownership. Equity funds invest in company stocks.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000006', 'b4444444-1111-1111-1111-111111111112', 'matching',
   'Match equity fund types with company types:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Large Cap", "right": "Established companies"},
     {"id": "2", "left": "Mid Cap", "right": "Growing companies"},
     {"id": "3", "left": "Small Cap", "right": "Emerging companies"}
   ]',
   'Different cap sizes represent different company stages and risk levels.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000007', 'b4444444-1111-1111-1111-111111111112', 'true_false',
   'Equity funds are suitable for short-term emergency money.',
   'false',
   'Equity funds are volatile and need time. Emergency funds need stability and easy access.',
   7, 10);

-- Q8: Swipe Yes/No - Equity fluctuates more
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000008', 'b4444444-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Equity funds fluctuate more than debt funds.',
   'yes',
   'Equity funds invest in stocks which are more volatile than bonds.',
   8, 10);

-- Q9: Swipe Yes/No - Equity guarantees profits
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000009', 'b4444444-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Equity funds guarantee profits.',
   'no',
   'No investment guarantees profits. Equity funds can lose value, especially in the short term.',
   9, 10);

-- Q10: Select Wrong - Fixed returns
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000010', 'b4444444-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement about equity funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Equity funds invest in company stocks"}, {"id": "b", "text": "Equity funds offer fixed returns"}, {"id": "c", "text": "Equity funds are volatile"}, {"id": "d", "text": "Equity funds suit long-term goals"}]',
   'b',
   'Equity funds do not offer fixed returns. Returns vary based on market performance.',
   10, 15);

-- Q11: Select Wrong - No volatility
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000011', 'b4444444-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Equity funds have no volatility"}, {"id": "b", "text": "Equity funds invest in companies"}, {"id": "c", "text": "Equity funds can lose value"}, {"id": "d", "text": "Equity funds reward patience"}]',
   'a',
   'Equity funds are volatile by nature. They fluctuate based on market movements.',
   11, 15);

-- Q12: Myth or Fact - Equity is volatile
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000012', 'b4444444-1111-1111-1111-111111111112', 'myth_fact',
   'Equity funds are volatile.',
   'Is this a myth or fact?',
   'fact',
   'Equity funds invest in stocks which fluctuate based on business performance and market sentiment.',
   12, 10);

-- Q13: Myth or Fact - Equity is risk-free
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000013', 'b4444444-1111-1111-1111-111111111112', 'myth_fact',
   'Equity funds are risk-free.',
   'Is this a myth or fact?',
   'myth',
   'Equity funds carry market risk. They can lose value, especially in the short term.',
   13, 10);

-- Q14: Myth or Fact - Equity rewards patience
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0002-0001-0001-000000000014', 'b4444444-1111-1111-1111-111111111112', 'myth_fact',
   'Equity funds reward patience.',
   'Is this a myth or fact?',
   'fact',
   'While volatile in the short term, equity funds historically reward long-term investors who stay patient.',
   14, 10);

-- ============================================
-- LEVEL 3: DEBT MUTUAL FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - What debt means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000001', 'b4444444-1111-1111-1111-111111111113', 'mcq',
   'Debt funds invest in:',
   NULL,
   '[{"id": "a", "text": "Company stocks"}, {"id": "b", "text": "Bonds and lending instruments"}, {"id": "c", "text": "Real estate"}, {"id": "d", "text": "Gold"}]',
   'b',
   'Debt funds lend money to governments and corporations through bonds, earning interest.',
   1, 10);

-- Q2: MCQ - Why debt feels calmer
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000002', 'b4444444-1111-1111-1111-111111111113', 'mcq',
   'Debt funds feel calmer because:',
   NULL,
   '[{"id": "a", "text": "Interest payments are more predictable"}, {"id": "b", "text": "They guarantee profits"}, {"id": "c", "text": "They never change value"}, {"id": "d", "text": "They invest in stocks"}]',
   'a',
   'Interest payments are more stable than company profits, making debt funds less volatile.',
   2, 10);

-- Q3: MCQ - Interest rate impact
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000003', 'b4444444-1111-1111-1111-111111111113', 'mcq',
   'When interest rates rise:',
   NULL,
   '[{"id": "a", "text": "Bond prices rise"}, {"id": "b", "text": "Bond prices fall"}, {"id": "c", "text": "Bond prices stay same"}, {"id": "d", "text": "Stocks rise"}]',
   'b',
   'When interest rates rise, existing bonds with lower rates become less attractive, so their prices fall.',
   3, 10);

-- Q4: MCQ - Credit risk explained
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000004', 'b4444444-1111-1111-1111-111111111113', 'mcq',
   'Even debt funds carry risk because:',
   NULL,
   '[{"id": "a", "text": "Borrowers may struggle"}, {"id": "b", "text": "They invest in stocks"}, {"id": "c", "text": "They guarantee losses"}, {"id": "d", "text": "Interest rates never change"}]',
   'a',
   'If a borrower defaults or struggles, bond value may drop. This is credit risk.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000005', 'b4444444-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'Debt funds earn ___blank___ from lending money.',
   '["Losses", "Interest", "Stocks", "Guarantees"]',
   'Interest',
   'Debt funds lend money and earn interest payments in return.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000006', 'b4444444-1111-1111-1111-111111111113', 'matching',
   'Match debt fund types with their characteristics:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Liquid funds", "right": "Very short duration"},
     {"id": "2", "left": "Gilt funds", "right": "Government bonds"},
     {"id": "3", "left": "Corporate bond funds", "right": "Company bonds"}
   ]',
   'Different debt fund types vary in duration and credit risk.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000007', 'b4444444-1111-1111-1111-111111111113', 'true_false',
   'Debt funds have zero risk.',
   'false',
   'Debt funds carry credit risk and interest rate risk, though generally lower than equity.',
   7, 10);

-- Q8: Swipe Yes/No - Debt more stable
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000008', 'b4444444-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Debt funds are more stable than equity funds.',
   'yes',
   'Debt funds invest in bonds which are generally more stable than stocks.',
   8, 10);

-- Q9: Swipe Yes/No - Debt suits short-term
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000009', 'b4444444-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Debt funds suit short-term goals.',
   'yes',
   'Debt funds provide stability and are suitable for short-term goals like emergency funds or near-term expenses.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000010', 'b4444444-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about debt funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Debt funds invest in bonds"}, {"id": "b", "text": "Debt funds have zero risk"}, {"id": "c", "text": "Debt funds earn interest"}, {"id": "d", "text": "Debt funds are affected by interest rates"}]',
   'b',
   'Debt funds carry credit risk and interest rate risk, though lower than equity.',
   10, 15);

-- Q11: Myth or Fact - Debt is risk-free
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000011', 'b4444444-1111-1111-1111-111111111113', 'myth_fact',
   'Debt funds are completely risk-free.',
   'Is this a myth or fact?',
   'myth',
   'Debt funds carry credit risk and interest rate risk, though generally lower than equity funds.',
   11, 10);

-- Q12: Myth or Fact - Debt provides stability
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0003-0001-0001-000000000012', 'b4444444-1111-1111-1111-111111111113', 'myth_fact',
   'Debt funds provide more stability than equity funds.',
   'Is this a myth or fact?',
   'fact',
   'Debt funds invest in bonds which are generally more stable than stocks.',
   12, 10);

-- ============================================
-- LEVEL 4: HYBRID FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - Hybrid funds mix
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000001', 'b4444444-1111-1111-1111-111111111114', 'mcq',
   'Hybrid funds mix:',
   NULL,
   '[{"id": "a", "text": "Equity and debt"}, {"id": "b", "text": "Stocks and gold"}, {"id": "c", "text": "Bonds and real estate"}, {"id": "d", "text": "Only equity"}]',
   'a',
   'Hybrid funds combine equity and debt to balance growth and stability.',
   1, 10);

-- Q2: MCQ - Why hybrid exists
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000002', 'b4444444-1111-1111-1111-111111111114', 'mcq',
   'Hybrid funds exist for investors who:',
   NULL,
   '[{"id": "a", "text": "Want growth but fear extreme volatility"}, {"id": "b", "text": "Only want equity"}, {"id": "c", "text": "Only want debt"}, {"id": "d", "text": "Want guaranteed returns"}]',
   'a',
   'Hybrid funds balance growth potential with reduced volatility.',
   2, 10);

-- Q3: MCQ - Types of hybrid
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000003', 'b4444444-1111-1111-1111-111111111114', 'mcq',
   'Hybrid funds vary by:',
   NULL,
   '[{"id": "a", "text": "Allocation between equity and debt"}, {"id": "b", "text": "Fund manager name"}, {"id": "c", "text": "Fund color"}, {"id": "d", "text": "Popularity"}]',
   'a',
   'Aggressive hybrid has more equity, conservative hybrid has more debt.',
   3, 10);

-- Q4: MCQ - Volatility dampening
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000004', 'b4444444-1111-1111-1111-111111111114', 'mcq',
   'In hybrid funds, debt cushions:',
   NULL,
   '[{"id": "a", "text": "Equity falls"}, {"id": "b", "text": "Interest rates"}, {"id": "c", "text": "Fund manager"}, {"id": "d", "text": "Returns"}]',
   'a',
   'When equity falls, debt portion provides stability, reducing overall volatility.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000005', 'b4444444-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'Hybrid funds balance growth and ___blank___.',
   '["Losses", "Safety", "Guarantees", "Complexity"]',
   'Safety',
   'Hybrid funds balance equity growth with debt stability.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000006', 'b4444444-1111-1111-1111-111111111114', 'matching',
   'Match hybrid fund types with their allocation:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Aggressive hybrid", "right": "More equity"},
     {"id": "2", "left": "Conservative hybrid", "right": "More debt"},
     {"id": "3", "left": "Balanced advantage", "right": "Dynamic allocation"}
   ]',
   'Different hybrid types vary in equity-debt mix.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000007', 'b4444444-1111-1111-1111-111111111114', 'true_false',
   'Hybrid funds eliminate all volatility.',
   'false',
   'Hybrid funds reduce volatility but do not eliminate it completely.',
   7, 10);

-- Q8: Swipe Yes/No - Hybrid reduces panic
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000008', 'b4444444-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Hybrid funds reduce panic by smoothing volatility.',
   'yes',
   'The debt portion cushions equity falls, reducing extreme swings and emotional stress.',
   8, 10);

-- Q9: Swipe Yes/No - Hybrid suits medium-term
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000009', 'b4444444-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Hybrid funds suit medium-term investors.',
   'yes',
   'Hybrid funds balance growth and stability, making them suitable for medium-term goals.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000010', 'b4444444-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement about hybrid funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Hybrid funds mix equity and debt"}, {"id": "b", "text": "Hybrid funds eliminate all risk"}, {"id": "c", "text": "Hybrid funds reduce volatility"}, {"id": "d", "text": "Hybrid funds suit balanced risk profile"}]',
   'b',
   'Hybrid funds reduce risk but do not eliminate it. They still carry market risk.',
   10, 15);

-- Q11: Myth or Fact - Hybrid eliminates risk
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000011', 'b4444444-1111-1111-1111-111111111114', 'myth_fact',
   'Hybrid funds eliminate all investment risk.',
   'Is this a myth or fact?',
   'myth',
   'Hybrid funds reduce volatility but still carry market risk from both equity and debt portions.',
   11, 10);

-- Q12: Myth or Fact - Hybrid balances growth and stability
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0004-0001-0001-000000000012', 'b4444444-1111-1111-1111-111111111114', 'myth_fact',
   'Hybrid funds balance growth and stability.',
   'Is this a myth or fact?',
   'fact',
   'By mixing equity and debt, hybrid funds provide growth potential while reducing volatility.',
   12, 10);

-- ============================================
-- LEVEL 5: SPECIALISED FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - Index funds track
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000001', 'b4444444-1111-1111-1111-111111111115', 'mcq',
   'Index funds track:',
   NULL,
   '[{"id": "a", "text": "Market index"}, {"id": "b", "text": "Fund manager mood"}, {"id": "c", "text": "Daily trends"}, {"id": "d", "text": "Popular stocks only"}]',
   'a',
   'Index funds replicate a market index like Nifty 50, with no stock picking.',
   1, 10);

-- Q2: MCQ - Sector funds invest in
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000002', 'b4444444-1111-1111-1111-111111111115', 'mcq',
   'Sector funds invest in:',
   NULL,
   '[{"id": "a", "text": "One sector only"}, {"id": "b", "text": "All sectors equally"}, {"id": "c", "text": "Only debt"}, {"id": "d", "text": "Gold only"}]',
   'a',
   'Sector funds focus on one industry like technology or banking, creating higher concentration risk.',
   2, 10);

-- Q3: MCQ - International funds invest
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000003', 'b4444444-1111-1111-1111-111111111115', 'mcq',
   'International funds invest:',
   NULL,
   '[{"id": "a", "text": "Outside India"}, {"id": "b", "text": "Only in India"}, {"id": "c", "text": "Only in gold"}, {"id": "d", "text": "Only in bonds"}]',
   'a',
   'International funds invest in foreign markets, adding currency and global exposure.',
   3, 10);

-- Q4: MCQ - Thematic funds focus on
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000004', 'b4444444-1111-1111-1111-111111111115', 'mcq',
   'Thematic funds focus on:',
   NULL,
   '[{"id": "a", "text": "Specific themes like tech or ESG"}, {"id": "b", "text": "All themes equally"}, {"id": "c", "text": "Only debt"}, {"id": "d", "text": "Fixed returns"}]',
   'a',
   'Thematic funds invest in companies aligned with themes like technology, ESG, or infrastructure.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000005', 'b4444444-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Index funds have ___blank___ cost because they don''t pick stocks.',
   '["Higher", "Lower", "Fixed", "Zero"]',
   'Lower',
   'Index funds passively track an index, requiring less research and management, resulting in lower costs.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000006', 'b4444444-1111-1111-1111-111111111115', 'matching',
   'Match specialised fund types with their characteristics:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Index funds", "right": "Low cost, no stock picking"},
     {"id": "2", "left": "Sector funds", "right": "Higher concentration risk"},
     {"id": "3", "left": "International funds", "right": "Currency + global exposure"},
     {"id": "4", "left": "Thematic funds", "right": "Focused themes, higher volatility"}
   ]',
   'Specialised funds serve specific strategies, not general beginners.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000007', 'b4444444-1111-1111-1111-111111111115', 'true_false',
   'Specialised funds are suitable for all beginners.',
   'false',
   'Specialised funds require understanding of specific strategies and carry higher risk.',
   7, 10);

-- Q8: Swipe Yes/No - Index funds low cost
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000008', 'b4444444-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Index funds have lower costs than actively managed funds.',
   'yes',
   'Index funds passively track an index, requiring less research and management.',
   8, 10);

-- Q9: Swipe Yes/No - Sector funds higher risk
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000009', 'b4444444-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Sector funds have higher concentration risk.',
   'yes',
   'Sector funds invest in one industry, making them more vulnerable to sector-specific risks.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000010', 'b4444444-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement about specialised funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Index funds track market index"}, {"id": "b", "text": "Specialised funds are for emotional investing"}, {"id": "c", "text": "Sector funds have higher concentration risk"}, {"id": "d", "text": "Thematic funds focus on specific themes"}]',
   'b',
   'Specialised funds require understanding and strategy, not emotional investing.',
   10, 15);

-- Q11: Myth or Fact - Specialised funds for beginners
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000011', 'b4444444-1111-1111-1111-111111111115', 'myth_fact',
   'Specialised funds are best for all beginners.',
   'Is this a myth or fact?',
   'myth',
   'Specialised funds require understanding of specific strategies and are not ideal for beginners.',
   11, 10);

-- Q12: Myth or Fact - Index funds low cost
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0005-0001-0001-000000000012', 'b4444444-1111-1111-1111-111111111115', 'myth_fact',
   'Index funds have lower costs than actively managed funds.',
   'Is this a myth or fact?',
   'fact',
   'Index funds passively track an index, requiring less research and management, resulting in lower expense ratios.',
   12, 10);

-- ============================================
-- LEVEL 6: MATCHING FUND TYPE WITH INVESTOR PERSONALITY - QUESTIONS
-- ============================================

-- Q1: MCQ - Biggest mistake
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000001', 'b4444444-1111-1111-1111-111111111116', 'mcq',
   'The biggest mistake in choosing funds is:',
   NULL,
   '[{"id": "a", "text": "Choosing based on popularity"}, {"id": "b", "text": "Matching fund type to your goal"}, {"id": "c", "text": "Considering risk tolerance"}, {"id": "d", "text": "Thinking about time horizon"}]',
   'a',
   'Choosing based on popularity ignores your personal goals, risk tolerance, and time horizon.',
   1, 10);

-- Q2: MCQ - Right question
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000002', 'b4444444-1111-1111-1111-111111111116', 'mcq',
   'The right question to ask is:',
   NULL,
   '[{"id": "a", "text": "What fund is popular?"}, {"id": "b", "text": "What do I need this money for?"}, {"id": "c", "text": "What fund has highest NAV?"}, {"id": "d", "text": "What fund manager is famous?"}]',
   'b',
   'Understanding your goal helps you choose the right fund type for your needs.',
   2, 10);

-- Q3: MCQ - Risk tolerance test
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000003', 'b4444444-1111-1111-1111-111111111116', 'mcq',
   'Risk tolerance is tested by asking:',
   NULL,
   '[{"id": "a", "text": "How do you react to loss?"}, {"id": "b", "text": "What is your favorite color?"}, {"id": "c", "text": "How old are you?"}, {"id": "d", "text": "What is your salary?"}]',
   'a',
   'Understanding your emotional reaction to losses helps determine your risk tolerance.',
   3, 10);

-- Q4: MCQ - Time horizon rule
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000004', 'b4444444-1111-1111-1111-111111111116', 'mcq',
   'For short-term goals, you should choose:',
   NULL,
   '[{"id": "a", "text": "Stable funds"}, {"id": "b", "text": "High-risk equity funds"}, {"id": "c", "text": "Sector funds"}, {"id": "d", "text": "Thematic funds"}]',
   'a',
   'Short-term money cannot handle high volatility. Stable funds like debt are more suitable.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000005', 'b4444444-1111-1111-1111-111111111116', 'fill_blank',
   'Complete the sentence:',
   'Right fund type equals ___blank___ investing.',
   '["Panic", "Calm", "Complex", "Expensive"]',
   'Calm',
   'When fund type matches your personality and goals, investing becomes calm and sustainable.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000006', 'b4444444-1111-1111-1111-111111111116', 'matching',
   'Match investor profiles with suitable fund types:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Short-term goal", "right": "Stable funds"},
     {"id": "2", "left": "Long-term goal", "right": "Growth possible"},
     {"id": "3", "left": "High risk tolerance", "right": "Equity funds"},
     {"id": "4", "left": "Low risk tolerance", "right": "Debt funds"}
   ]',
   'Matching fund type to your profile creates sustainable investing.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000007', 'b4444444-1111-1111-1111-111111111116', 'true_false',
   'You should choose funds based on popularity.',
   'false',
   'Fund selection should be based on your goals, risk tolerance, and time horizon, not popularity.',
   7, 10);

-- Q8: Swipe Yes/No - Fund type mismatch causes damage
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000008', 'b4444444-1111-1111-1111-111111111116', 'swipe_yes_no',
   'Fund type mismatch causes more damage than market volatility.',
   'yes',
   'Choosing the wrong fund type for your goals leads to panic exits and poor decisions.',
   8, 10);

-- Q9: Swipe Yes/No - Emotional discipline matters
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000009', 'b4444444-1111-1111-1111-111111111116', 'swipe_yes_no',
   'Right fund type helps with emotional discipline.',
   'yes',
   'When fund type matches your risk tolerance, you stay calm during market swings.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000010', 'b4444444-1111-1111-1111-111111111116', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Fund type should match your goal"}, {"id": "b", "text": "Choose based on popularity only"}, {"id": "c", "text": "Consider your risk tolerance"}, {"id": "d", "text": "Think about time horizon"}]',
   'b',
   'Popularity should not be the primary factor. Match fund type to your personal needs.',
   10, 15);

-- Q11: Myth or Fact - One size fits all
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000011', 'b4444444-1111-1111-1111-111111111116', 'myth_fact',
   'One fund type works for everyone.',
   'Is this a myth or fact?',
   'myth',
   'Different people need different fund types based on goals, risk tolerance, and time horizon.',
   11, 10);

-- Q12: Myth or Fact - Matching matters
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c4444444-0006-0001-0001-000000000012', 'b4444444-1111-1111-1111-111111111116', 'myth_fact',
   'Matching fund type to your personality matters more than chasing returns.',
   'Is this a myth or fact?',
   'fact',
   'The right fund type keeps you invested and calm, which matters more than chasing the highest returns.',
   12, 10);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a4444444-4444-4444-4444-444444444444';
-- SELECT COUNT(*) as question_count FROM level_questions WHERE level_id LIKE 'c4444444-%';
-- SELECT l.display_name, COUNT(lq.id) as question_count 
-- FROM levels l 
-- LEFT JOIN level_questions lq ON l.id = lq.level_id 
-- WHERE l.world_id = 'a4444444-4444-4444-4444-444444444444' 
-- GROUP BY l.id, l.display_name 
-- ORDER BY l.order_index;
