-- ============================================
-- REPLACE WORLD 2: BENEFITS OF MUTUAL FUNDS
-- Complete replacement SQL with levels, questions, and intro slides
-- ============================================

-- Step 1: Delete existing World 2 data (CASCADE handles levels → questions → progress)
DELETE FROM worlds WHERE id = 'a2222222-2222-2222-2222-222222222222';

-- Step 2: Insert new World 2
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a2222222-2222-2222-2222-222222222222', 'benefits_of_mutual_funds', 'Benefits of Mutual Funds', '🦊 Why millions of people choose mutual funds — even when markets scare them', 'BM', '#2196F3', '#E3F2FD', 2, 100);

-- Step 3: Insert 5 Levels for World 2
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Diversification
  ('b2222222-1111-1111-1111-111111111111', 'a2222222-2222-2222-2222-222222222222', 'diversification', 'Diversification', 'Survival Before Growth — Why spreading risk is the first rule', 'D', 1, 'easy', 25, 15, 70),

  -- Level 2: Professional Management
  ('b2222222-1111-1111-1111-111111111112', 'a2222222-2222-2222-2222-222222222222', 'professional_management', 'Professional Management', 'Borrowing Expertise, Not Stress — Why fund managers matter', 'P', 2, 'easy', 25, 15, 70),

  -- Level 3: Convenience & Accessibility
  ('b2222222-1111-1111-1111-111111111113', 'a2222222-2222-2222-2222-222222222222', 'convenience_accessibility', 'Convenience & Accessibility', 'Investing Without Complexity — How mutual funds simplify everything', 'C', 3, 'medium', 30, 20, 70),

  -- Level 4: Liquidity & Transparency
  ('b2222222-1111-1111-1111-111111111114', 'a2222222-2222-2222-2222-222222222222', 'liquidity_transparency', 'Liquidity & Transparency', 'Control Without Panic — Know your investments, trust the process', 'L', 4, 'medium', 30, 20, 70),

  -- Level 5: Cost Efficiency & Long-Term Discipline
  ('b2222222-1111-1111-1111-111111111115', 'a2222222-2222-2222-2222-222222222222', 'cost_efficiency_discipline', 'Cost Efficiency & Discipline', 'The Silent Advantage — How costs and discipline build wealth', 'E', 5, 'hard', 50, 30, 75);


-- ============================================
-- LEVEL 1: DIVERSIFICATION — QUESTIONS (13)
-- ============================================

-- Q1: MCQ - What diversification does
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000001', 'b2222222-1111-1111-1111-111111111111', 'mcq',
   'Diversification mainly helps investors by:',
   NULL,
   '[{"id": "a", "text": "Guaranteeing profits"}, {"id": "b", "text": "Reducing dependence on one investment"}, {"id": "c", "text": "Timing the market"}, {"id": "d", "text": "Increasing excitement"}]',
   'b',
   'Diversification spreads risk so that one failure does not ruin the entire portfolio.',
   1, 10);

-- Q2: MCQ - Biggest risk reduced
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000002', 'b2222222-1111-1111-1111-111111111111', 'mcq',
   'The biggest risk diversification reduces is:',
   NULL,
   '[{"id": "a", "text": "Inflation risk"}, {"id": "b", "text": "Concentration risk"}, {"id": "c", "text": "Interest rate risk"}, {"id": "d", "text": "Liquidity risk"}]',
   'b',
   'Concentration risk arises when too much money is invested in one asset.',
   2, 10);

-- Q3: MCQ - How MF diversify
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000003', 'b2222222-1111-1111-1111-111111111111', 'mcq',
   'Mutual funds provide diversification by:',
   NULL,
   '[{"id": "a", "text": "Predicting markets"}, {"id": "b", "text": "Holding many securities together"}, {"id": "c", "text": "Avoiding equity"}, {"id": "d", "text": "Fixing prices"}]',
   'b',
   'Mutual funds invest in multiple assets at the same time.',
   3, 10);

-- Q4: MCQ - What diversification improves
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000004', 'b2222222-1111-1111-1111-111111111111', 'mcq',
   'Diversification mainly improves:',
   NULL,
   '[{"id": "a", "text": "Speed of returns"}, {"id": "b", "text": "Emotional stability"}, {"id": "c", "text": "Tax savings"}, {"id": "d", "text": "Daily profits"}]',
   'b',
   'Diversification smoothens ups and downs, reducing panic.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000005', 'b2222222-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Diversification reduces ___blank___ risk.',
   '["Market", "Tax", "Concentration", "Timing"]',
   'Concentration',
   'Concentration risk is the danger of relying on one investment.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000006', 'b2222222-1111-1111-1111-111111111111', 'matching',
   'Match the terms with their meanings:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Diversification", "right": "Risk spreading"},
     {"id": "2", "left": "Concentration", "right": "Too much in one asset"},
     {"id": "3", "left": "Mutual Fund", "right": "Built-in diversification"},
     {"id": "4", "left": "Portfolio", "right": "Group of investments"}
   ]',
   'These terms explain why diversification protects investors.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000007', 'b2222222-1111-1111-1111-111111111111', 'true_false',
   'Diversification guarantees positive returns.',
   'false',
   'Diversification reduces risk but does not eliminate losses.',
   7, 10);

-- Q8: Swipe Yes/No - Reduces impact
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000008', 'b2222222-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Diversification reduces the impact of one investment failing.',
   'yes',
   'Losses in one asset can be balanced by gains or stability in others.',
   8, 10);

-- Q9: Swipe Yes/No - One stock safer
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000009', 'b2222222-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Putting all money in one stock is safer than diversifying.',
   'no',
   'High concentration increases risk. Spreading across assets is safer.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000010', 'b2222222-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement about diversification:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Diversification spreads risk across many assets"}, {"id": "b", "text": "Diversification means you will never have losses"}, {"id": "c", "text": "Mutual funds provide built-in diversification"}, {"id": "d", "text": "Diversification reduces emotional stress"}]',
   'b',
   'Diversification lowers risk but cannot eliminate all losses. Markets can still go down.',
   10, 15);

-- Q11: Myth or Fact - Reduces volatility
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000011', 'b2222222-1111-1111-1111-111111111111', 'myth_fact',
   'Diversification reduces volatility.',
   'Is this a myth or fact?',
   'fact',
   'Diversification smoothens the ups and downs, making the journey less volatile.',
   11, 10);

-- Q12: Myth or Fact - Guarantees returns
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000012', 'b2222222-1111-1111-1111-111111111111', 'myth_fact',
   'Diversification guarantees returns.',
   'Is this a myth or fact?',
   'myth',
   'Diversification reduces risk, not eliminates it. Returns are never guaranteed.',
   12, 10);

-- Q13: Myth or Fact - MF diversify automatically
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000013', 'b2222222-1111-1111-1111-111111111111', 'myth_fact',
   'Mutual funds diversify automatically.',
   'Is this a myth or fact?',
   'fact',
   'Mutual funds invest in multiple securities by design, providing built-in diversification.',
   13, 10);


-- ============================================
-- LEVEL 2: PROFESSIONAL MANAGEMENT — QUESTIONS (13)
-- ============================================

-- Q1: MCQ - Who are fund managers
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000001', 'b2222222-1111-1111-1111-111111111112', 'mcq',
   'Fund managers are:',
   NULL,
   '[{"id": "a", "text": "Random stock pickers"}, {"id": "b", "text": "Trained financial professionals"}, {"id": "c", "text": "Government officials"}, {"id": "d", "text": "Bank clerks"}]',
   'b',
   'Fund managers are trained professionals who follow structured processes to manage investments.',
   1, 10);

-- Q2: MCQ - Investment basis
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000002', 'b2222222-1111-1111-1111-111111111112', 'mcq',
   'Fund managers invest based on:',
   NULL,
   '[{"id": "a", "text": "Personal feelings"}, {"id": "b", "text": "The fund''s objective and strategy"}, {"id": "c", "text": "Social media tips"}, {"id": "d", "text": "Daily mood swings"}]',
   'b',
   'Every fund has a written objective that the manager must follow — not personal opinions.',
   2, 10);

-- Q3: MCQ - Research support
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000003', 'b2222222-1111-1111-1111-111111111112', 'mcq',
   'Research support for fund managers comes from:',
   NULL,
   '[{"id": "a", "text": "Social media influencers"}, {"id": "b", "text": "Fortune tellers"}, {"id": "c", "text": "Professional analyst teams"}, {"id": "d", "text": "Random algorithms"}]',
   'c',
   'Research teams study financial statements, track industries, and monitor risks to support managers.',
   3, 10);

-- Q4: MCQ - Investor benefit
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000004', 'b2222222-1111-1111-1111-111111111112', 'mcq',
   'Investors benefit from professional management by:',
   NULL,
   '[{"id": "a", "text": "Doing everything themselves"}, {"id": "b", "text": "Ignoring their investments completely"}, {"id": "c", "text": "Delegating investment decisions to experts"}, {"id": "d", "text": "Timing the market perfectly"}]',
   'c',
   'Professional management frees investors from the burden of constant decision-making.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000005', 'b2222222-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Professional management saves the investor''s ___blank___.',
   '["Time", "Luck", "Guarantees", "Taxes"]',
   'Time',
   'Managing investments requires full-time effort — fund managers do this so investors don''t have to.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000006', 'b2222222-1111-1111-1111-111111111112', 'matching',
   'Match the roles with their responsibilities:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Fund Manager", "right": "Investment decisions"},
     {"id": "2", "left": "Analyst", "right": "Research support"},
     {"id": "3", "left": "Investor", "right": "Provides capital"},
     {"id": "4", "left": "Objective", "right": "Written investment goal"}
   ]',
   'This structure ensures accountability and protects investors.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000007', 'b2222222-1111-1111-1111-111111111112', 'true_false',
   'Fund managers remove all risk from investments.',
   'false',
   'Managers follow strategy and reduce risk, but cannot guarantee market outcomes.',
   7, 10);

-- Q8: Swipe Yes/No - Follow rules
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000008', 'b2222222-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Fund managers follow strict rules and regulations.',
   'yes',
   'Regulations protect investors and prevent misuse of funds.',
   8, 10);

-- Q9: Swipe Yes/No - Invest emotionally
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000009', 'b2222222-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Fund managers invest based on emotions and feelings.',
   'no',
   'Professionals rely on rules, discipline, and long-term thinking — not emotions.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000010', 'b2222222-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement about fund managers:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Managers study financial statements"}, {"id": "b", "text": "Managers gamble with investors'' money"}, {"id": "c", "text": "Managers follow written objectives"}, {"id": "d", "text": "Managers are supported by research teams"}]',
   'b',
   'Managers follow systematic research and strategy, not random gambling.',
   10, 15);

-- Q11: Myth or Fact - Experts
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000011', 'b2222222-1111-1111-1111-111111111112', 'myth_fact',
   'Fund managers are financial experts with certifications and experience.',
   'Is this a myth or fact?',
   'fact',
   'Fund managers have deep expertise, professional certifications, and years of market experience.',
   11, 10);

-- Q12: Myth or Fact - Guarantee profits
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000012', 'b2222222-1111-1111-1111-111111111112', 'myth_fact',
   'Fund managers guarantee profits for investors.',
   'Is this a myth or fact?',
   'myth',
   'No one can guarantee market returns. Managers optimize decisions but markets are uncertain.',
   12, 10);

-- Q13: Myth or Fact - Work alone
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000013', 'b2222222-1111-1111-1111-111111111112', 'myth_fact',
   'Fund managers work completely alone without any team.',
   'Is this a myth or fact?',
   'myth',
   'Fund managers are backed by research analysts, risk teams, and compliance officers.',
   13, 10);


-- ============================================
-- LEVEL 3: CONVENIENCE & ACCESSIBILITY — QUESTIONS (12)
-- ============================================

-- Q1: MCQ - Why people avoid investing
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000001', 'b2222222-1111-1111-1111-111111111113', 'mcq',
   'Most people avoid investing because:',
   NULL,
   '[{"id": "a", "text": "They hate money"}, {"id": "b", "text": "It looks complicated and overwhelming"}, {"id": "c", "text": "Banks don''t allow it"}, {"id": "d", "text": "Markets are always falling"}]',
   'b',
   'Complexity and the feeling of being overwhelmed push most people away from investing.',
   1, 10);

-- Q2: MCQ - What MF handle
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000002', 'b2222222-1111-1111-1111-111111111113', 'mcq',
   'Mutual funds simplify investing by:',
   NULL,
   '[{"id": "a", "text": "Removing all risk"}, {"id": "b", "text": "Handling buying, selling, and tracking"}, {"id": "c", "text": "Guaranteeing returns"}, {"id": "d", "text": "Predicting the future"}]',
   'b',
   'Mutual funds handle the heavy lifting — buying, selling, tracking values, and reporting performance.',
   2, 10);

-- Q3: MCQ - Starting amount
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000003', 'b2222222-1111-1111-1111-111111111113', 'mcq',
   'You can start investing in mutual funds with:',
   NULL,
   '[{"id": "a", "text": "At least ₹1,00,000"}, {"id": "b", "text": "As little as ₹500"}, {"id": "c", "text": "Only large amounts"}, {"id": "d", "text": "Government permission"}]',
   'b',
   'Most mutual funds allow starting with just ₹500 through SIP, making investing accessible to everyone.',
   3, 10);

-- Q4: MCQ - What SIP enables
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000004', 'b2222222-1111-1111-1111-111111111113', 'mcq',
   'Systematic Investment Plans (SIP) make investing accessible because they allow:',
   NULL,
   '[{"id": "a", "text": "Investing large sums only"}, {"id": "b", "text": "Regular small investments over time"}, {"id": "c", "text": "Guaranteed daily profits"}, {"id": "d", "text": "Avoiding market exposure"}]',
   'b',
   'SIP lets you invest small, regular amounts — building the habit without needing a large lump sum.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000005', 'b2222222-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'Mutual funds reduce ___blank___ in investing.',
   '["Profits", "Complexity", "Returns", "Growth"]',
   'Complexity',
   'By handling research, trading, and tracking, mutual funds remove the complexity that scares people.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000006', 'b2222222-1111-1111-1111-111111111113', 'matching',
   'Match the convenience features:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "SIP", "right": "Regular small investing"},
     {"id": "2", "left": "Low minimum", "right": "Accessibility for all"},
     {"id": "3", "left": "Automation", "right": "Reduced effort"},
     {"id": "4", "left": "One product", "right": "Simplicity"}
   ]',
   'These features make mutual funds the simplest way to start investing.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000007', 'b2222222-1111-1111-1111-111111111113', 'true_false',
   'You need a large sum of money to start investing in mutual funds.',
   'false',
   'You can start with as little as ₹500 per month through SIP. Mutual funds are designed to be accessible.',
   7, 10);

-- Q8: Swipe Yes/No - Simplify
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000008', 'b2222222-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Mutual funds make investing simpler for ordinary people.',
   'yes',
   'By handling all the heavy lifting, mutual funds let anyone invest without expertise.',
   8, 10);

-- Q9: Swipe Yes/No - Expert knowledge needed
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000009', 'b2222222-1111-1111-1111-111111111113', 'swipe_yes_no',
   'You need expert market knowledge to invest in mutual funds.',
   'no',
   'Mutual funds are designed for everyone. The fund manager handles the expertise part.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000010', 'b2222222-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about mutual fund convenience:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Mutual funds handle buying and selling for you"}, {"id": "b", "text": "You must be a market expert to invest in mutual funds"}, {"id": "c", "text": "You can start with small amounts"}, {"id": "d", "text": "SIP automates regular investing"}]',
   'b',
   'You do NOT need to be an expert. That''s the whole point of professional management.',
   10, 15);

-- Q11: Myth or Fact - Only for wealthy
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000011', 'b2222222-1111-1111-1111-111111111113', 'myth_fact',
   'Mutual funds are only for wealthy people.',
   'Is this a myth or fact?',
   'myth',
   'Anyone can start investing with as little as ₹500. Mutual funds are for everyone.',
   11, 10);

-- Q12: Myth or Fact - Small amounts possible
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0003-0001-0001-000000000012', 'b2222222-1111-1111-1111-111111111113', 'myth_fact',
   'SIP allows investing with very small amounts regularly.',
   'Is this a myth or fact?',
   'fact',
   'SIP is designed for regular, small investments — making mutual funds accessible to everyone.',
   12, 10);


-- ============================================
-- LEVEL 4: LIQUIDITY & TRANSPARENCY — QUESTIONS (12)
-- ============================================

-- Q1: MCQ - What liquidity means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000001', 'b2222222-1111-1111-1111-111111111114', 'mcq',
   'Liquidity in mutual funds means:',
   NULL,
   '[{"id": "a", "text": "Your money is locked forever"}, {"id": "b", "text": "You can access your money when needed"}, {"id": "c", "text": "You get free bonus units"}, {"id": "d", "text": "Returns are guaranteed"}]',
   'b',
   'Liquidity means you can redeem (withdraw) your investment when you need it.',
   1, 10);

-- Q2: MCQ - NAV disclosure
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000002', 'b2222222-1111-1111-1111-111111111114', 'mcq',
   'The NAV of a mutual fund is disclosed:',
   NULL,
   '[{"id": "a", "text": "Once a year"}, {"id": "b", "text": "Every day"}, {"id": "c", "text": "Only on request"}, {"id": "d", "text": "Never publicly"}]',
   'b',
   'NAV is calculated and published daily, giving investors full visibility of their investment value.',
   2, 10);

-- Q3: MCQ - What transparency provides
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000003', 'b2222222-1111-1111-1111-111111111114', 'mcq',
   'Transparency in mutual funds helps investors by:',
   NULL,
   '[{"id": "a", "text": "Guaranteeing profits"}, {"id": "b", "text": "Reducing fear and building trust"}, {"id": "c", "text": "Hiding losses"}, {"id": "d", "text": "Avoiding taxes"}]',
   'b',
   'When information is visible, fear reduces. Transparency builds confidence in the investment.',
   3, 10);

-- Q4: MCQ - Portfolio disclosure
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000004', 'b2222222-1111-1111-1111-111111111114', 'mcq',
   'Portfolio disclosure in mutual funds means:',
   NULL,
   '[{"id": "a", "text": "You can see what the fund holds"}, {"id": "b", "text": "The fund hides its investments"}, {"id": "c", "text": "Only the manager knows the portfolio"}, {"id": "d", "text": "The portfolio is secret"}]',
   'a',
   'Mutual funds regularly disclose their holdings so investors know exactly where their money is invested.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000005', 'b2222222-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'Mutual funds provide ___blank___ by showing their holdings regularly.',
   '["Profits", "Transparency", "Excitement", "Guarantees"]',
   'Transparency',
   'Regular disclosure of portfolio, NAV, and performance ensures investors are never in the dark.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000006', 'b2222222-1111-1111-1111-111111111114', 'matching',
   'Match the transparency and liquidity concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "NAV", "right": "Daily value disclosure"},
     {"id": "2", "left": "Liquidity", "right": "Easy exit when needed"},
     {"id": "3", "left": "Portfolio disclosure", "right": "Know what you own"},
     {"id": "4", "left": "Regulation", "right": "Ensures fair practices"}
   ]',
   'These features create trust and reduce fear for investors.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000007', 'b2222222-1111-1111-1111-111111111114', 'true_false',
   'Once you invest in a mutual fund, your money is locked forever.',
   'false',
   'Most open-ended mutual funds allow you to redeem your investment at any time.',
   7, 10);

-- Q8: Swipe Yes/No - Check value
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000008', 'b2222222-1111-1111-1111-111111111114', 'swipe_yes_no',
   'You can check your mutual fund value daily.',
   'yes',
   'NAV is published every day, so you always know the current value of your investment.',
   8, 10);

-- Q9: Swipe Yes/No - Hidden portfolio
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000009', 'b2222222-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Mutual funds hide their portfolio from investors.',
   'no',
   'Mutual funds are required to disclose their holdings regularly. No blind faith needed.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000010', 'b2222222-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement about mutual fund transparency:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "NAV is disclosed daily"}, {"id": "b", "text": "Investors cannot see what the fund holds"}, {"id": "c", "text": "Portfolio is disclosed regularly"}, {"id": "d", "text": "Regulations ensure fair practices"}]',
   'b',
   'Investors CAN see what the fund holds. Mutual funds are required to disclose their portfolio.',
   10, 15);

-- Q11: Myth or Fact - Easy exit
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000011', 'b2222222-1111-1111-1111-111111111114', 'myth_fact',
   'Open-ended mutual funds allow easy exit whenever you need.',
   'Is this a myth or fact?',
   'fact',
   'Open-ended funds can be redeemed at any time at the current NAV. That''s what liquidity means.',
   11, 10);

-- Q12: Myth or Fact - Money locked
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0004-0001-0001-000000000012', 'b2222222-1111-1111-1111-111111111114', 'myth_fact',
   'Mutual funds lock your money for years with no access.',
   'Is this a myth or fact?',
   'myth',
   'Most mutual funds are open-ended and allow redemption anytime. Only a few like ELSS have lock-in periods.',
   12, 10);


-- ============================================
-- LEVEL 5: COST EFFICIENCY & DISCIPLINE — QUESTIONS (13)
-- ============================================

-- Q1: MCQ - How MF reduce costs
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000001', 'b2222222-1111-1111-1111-111111111115', 'mcq',
   'Mutual funds reduce individual investment costs by:',
   NULL,
   '[{"id": "a", "text": "Avoiding all fees"}, {"id": "b", "text": "Spreading costs across many investors"}, {"id": "c", "text": "Charging nothing"}, {"id": "d", "text": "Using free resources"}]',
   'b',
   'When thousands of investors pool money, the research, trading, and management costs are shared.',
   1, 10);

-- Q2: MCQ - Biggest benefit
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000002', 'b2222222-1111-1111-1111-111111111115', 'mcq',
   'The biggest long-term benefit of mutual funds is:',
   NULL,
   '[{"id": "a", "text": "Daily excitement"}, {"id": "b", "text": "Discipline in investing"}, {"id": "c", "text": "Guaranteed returns"}, {"id": "d", "text": "Tax avoidance"}]',
   'b',
   'Regular investing, staying invested, and avoiding emotional exits — discipline is the real wealth builder.',
   2, 10);

-- Q3: MCQ - What SIP builds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000003', 'b2222222-1111-1111-1111-111111111115', 'mcq',
   'Regular investing through SIP primarily builds:',
   NULL,
   '[{"id": "a", "text": "Instant wealth"}, {"id": "b", "text": "Long-term discipline"}, {"id": "c", "text": "Market timing skills"}, {"id": "d", "text": "Daily profits"}]',
   'b',
   'SIP creates a habit of consistent investing, which is the foundation of long-term wealth creation.',
   3, 10);

-- Q4: MCQ - How wealth compounds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000004', 'b2222222-1111-1111-1111-111111111115', 'mcq',
   'Wealth compounds best when you:',
   NULL,
   '[{"id": "a", "text": "Trade frequently"}, {"id": "b", "text": "Stay invested for long periods"}, {"id": "c", "text": "Sell when markets drop"}, {"id": "d", "text": "Chase daily trends"}]',
   'b',
   'Compounding needs time. The longer you stay invested, the more your wealth grows on itself.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000005', 'b2222222-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Mutual funds spread ___blank___ across all investors.',
   '["Returns", "Costs", "Risks only", "Profits"]',
   'Costs',
   'Research, trading, and management costs are shared among thousands of investors, reducing individual burden.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000006', 'b2222222-1111-1111-1111-111111111115', 'matching',
   'Match the long-term investing concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Expense Ratio", "right": "Annual fund cost"},
     {"id": "2", "left": "SIP", "right": "Disciplined investing"},
     {"id": "3", "left": "Compounding", "right": "Growth on growth"},
     {"id": "4", "left": "Patience", "right": "Key investor quality"}
   ]',
   'Understanding costs and discipline is the foundation of successful long-term investing.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000007', 'b2222222-1111-1111-1111-111111111115', 'true_false',
   'Managing all your investments yourself is always cheaper than mutual funds.',
   'false',
   'DIY investing has hidden costs — research time, trading fees, and costly mistakes. Mutual funds share these costs.',
   7, 10);

-- Q8: Swipe Yes/No - Discipline > timing
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000008', 'b2222222-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Discipline matters more than market timing in investing.',
   'yes',
   'Consistent investing over time beats trying to time the perfect entry and exit.',
   8, 10);

-- Q9: Swipe Yes/No - Sell when markets drop
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000009', 'b2222222-1111-1111-1111-111111111115', 'swipe_yes_no',
   'You should sell your mutual funds every time the market drops.',
   'no',
   'Panic selling locks in losses. Staying invested allows recovery and compounding.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000010', 'b2222222-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement about mutual fund costs:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Mutual funds charge an expense ratio"}, {"id": "b", "text": "Costs are shared among all investors"}, {"id": "c", "text": "Mutual funds are expensive because they charge for everything separately"}, {"id": "d", "text": "DIY investing has hidden costs too"}]',
   'c',
   'Mutual funds bundle costs into one expense ratio. They don''t charge separately for everything.',
   10, 15);

-- Q11: Myth or Fact - DIY no hidden costs
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000011', 'b2222222-1111-1111-1111-111111111115', 'myth_fact',
   'Managing investments yourself has no hidden costs.',
   'Is this a myth or fact?',
   'myth',
   'DIY investing costs time, research effort, trading fees, and expensive mistakes — all hidden costs.',
   11, 10);

-- Q12: Myth or Fact - Discipline builds wealth
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000012', 'b2222222-1111-1111-1111-111111111115', 'myth_fact',
   'Long-term discipline in investing creates wealth.',
   'Is this a myth or fact?',
   'fact',
   'Regular investing + staying invested + avoiding panic = wealth compounding over years.',
   12, 10);

-- Q13: Myth or Fact - Only about returns
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000013', 'b2222222-1111-1111-1111-111111111115', 'myth_fact',
   'Mutual funds are only about getting the highest returns.',
   'Is this a myth or fact?',
   'myth',
   'Mutual funds offer structure, discipline, and peace of mind — not just returns. The process matters as much as the outcome.',
   13, 10);


-- ============================================
-- INTRO SLIDES — LEVEL 1: DIVERSIFICATION
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Let me tell you a truth...",
    "subtitle": "Most people learn this the hard way",
    "content": "Markets don''t fail people.\nConcentration does.\n\nImagine this: You invest all your money in one company.\nThat company faces a scandal.\nThe stock crashes.\nYour entire investment crashes with it.",
    "highlights": ["Not because you were unlucky —", "but because you were exposed."],
    "mascot_pose": "thinker",
    "accent_color": "#FF6B6B",
    "icon": "⚠️"
  },
  {
    "title": "The world is uncertain.",
    "subtitle": "Why Diversification Is Not Optional",
    "content": "No one knows:\nWhich company will dominate\nWhich industry will struggle\nWhich event will change everything",
    "highlights": ["Diversification doesn''t ask: Which one is best?", "It asks: What if I''m wrong about one?"],
    "mascot_pose": "professor1",
    "accent_color": "#2196F3",
    "icon": "🌍"
  },
  {
    "title": "You don''t choose one company.",
    "subtitle": "How Mutual Funds Build Diversification",
    "content": "When you invest in a mutual fund, you indirectly invest in:",
    "bullets": ["Many companies at once", "Across different sectors", "Sometimes across market sizes", "Even with a small amount"],
    "highlights": ["This is something most individuals cannot do on their own."],
    "mascot_pose": "guide2",
    "accent_color": "#4CAF50",
    "icon": "🎯"
  },
  {
    "title": "Diversification does something important.",
    "subtitle": "The Emotional Benefit",
    "content": "It reduces:",
    "three_cards": [
      {"emoji": "😰", "title": "Less Panic", "desc": "During bad news\nyou don''t spiral"},
      {"emoji": "😤", "title": "Less Overconfidence", "desc": "During good news\nyou stay grounded"},
      {"emoji": "😌", "title": "More Stability", "desc": "Emotional swings\nbecome survivable"}
    ],
    "highlights": ["Diversification doesn''t remove volatility —", "it makes it survivable."],
    "mascot_pose": "zen master",
    "accent_color": "#9C27B0",
    "icon": "🧠"
  }
]'::jsonb
WHERE id = 'b2222222-1111-1111-1111-111111111111';


-- ============================================
-- INTRO SLIDES — LEVEL 2: PROFESSIONAL MANAGEMENT
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Let me ask you honestly.",
    "subtitle": "Time Is Also a Resource",
    "content": "Do you have time to:",
    "bullets": ["Read annual reports?", "Track industries?", "Monitor global events?", "Rebalance portfolios?"],
    "highlights": ["Most people don''t.", "And that''s not laziness. That''s life."],
    "mascot_pose": "thinker",
    "accent_color": "#FF9800",
    "icon": "⏰"
  },
  {
    "title": "Markets reward preparation.",
    "subtitle": "Why Professional Management Exists",
    "content": "Fund managers:",
    "bullets": ["Work full-time on investing", "Use dedicated research teams", "Follow structured processes", "Manage risk continuously"],
    "highlights": ["You''re not paying them to be perfect.", "You''re paying them to be prepared."],
    "mascot_pose": "professor1",
    "accent_color": "#2196F3",
    "icon": "🧑‍💼"
  },
  {
    "title": "Humans react emotionally.",
    "subtitle": "Process Over Emotion",
    "content": "When markets crash, people panic.\nWhen markets rise, people get greedy.\n\nProfessionals rely on:",
    "three_cards": [
      {"emoji": "📏", "title": "Rules", "desc": "Clear guidelines\nnot gut feelings"},
      {"emoji": "🎯", "title": "Discipline", "desc": "Consistent process\nnot random bets"},
      {"emoji": "🔭", "title": "Long-term View", "desc": "Years not days\npatience not panic"}
    ],
    "mascot_pose": "guide2",
    "accent_color": "#4CAF50",
    "icon": "🧠"
  },
  {
    "title": "The silent burden.",
    "subtitle": "Emotional Relief — Underrated Benefit",
    "content": "Professional management removes one silent burden:\n\n→ Constant decision-making.",
    "highlights": ["You don''t wake up asking: Should I buy?", "You don''t sleep wondering: Should I sell?", "That mental peace matters."],
    "mascot_pose": "zen master",
    "accent_color": "#9C27B0",
    "icon": "😌"
  }
]'::jsonb
WHERE id = 'b2222222-1111-1111-1111-111111111112';


-- ============================================
-- INTRO SLIDES — LEVEL 3: CONVENIENCE & ACCESSIBILITY
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Most people don''t hate money.",
    "subtitle": "Complexity Pushes People Away",
    "content": "They avoid investing because:",
    "bullets": ["It looks complicated", "It feels overwhelming", "It demands constant attention"],
    "highlights": ["Mutual funds simplify this."],
    "mascot_pose": "thinker",
    "accent_color": "#E91E63",
    "icon": "😵"
  },
  {
    "title": "Mutual funds handle the heavy lifting.",
    "subtitle": "Convenience in Real Life",
    "content": "They take care of everything:",
    "three_cards": [
      {"emoji": "🔄", "title": "Trading", "desc": "Buying and selling\nhandled for you"},
      {"emoji": "📊", "title": "Tracking", "desc": "Values tracked\nautomatically"},
      {"emoji": "📋", "title": "Reporting", "desc": "Performance reports\ndelivered to you"}
    ],
    "highlights": ["You interact with one product,", "not dozens of decisions."],
    "mascot_pose": "guide2",
    "accent_color": "#2196F3",
    "icon": "✨"
  },
  {
    "title": "Earlier, investing felt exclusive.",
    "subtitle": "Accessibility Changes Everything",
    "content": "Now everything has changed:",
    "bullets": ["Small amounts can start the journey", "Systematic investing is possible with SIP", "Learning happens gradually along the way"],
    "highlights": ["Investing is now open to everyone,", "not just experts and the wealthy."],
    "mascot_pose": "cheerleader",
    "accent_color": "#4CAF50",
    "icon": "🚀"
  }
]'::jsonb
WHERE id = 'b2222222-1111-1111-1111-111111111113';


-- ============================================
-- INTRO SLIDES — LEVEL 4: LIQUIDITY & TRANSPARENCY
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "One fear people carry...",
    "subtitle": "Knowing You''re Not Trapped",
    "content": "The fear of being stuck.\n\nMutual funds reduce that fear.",
    "bullets": ["Check your value daily", "Understand your holdings", "Exit when you need to"],
    "highlights": ["This creates trust.", "Trust keeps investors calm."],
    "mascot_pose": "thinker",
    "accent_color": "#FF6B6B",
    "icon": "🔓"
  },
  {
    "title": "When information is visible, fear reduces.",
    "subtitle": "Transparency Builds Confidence",
    "content": "Mutual funds provide:",
    "three_cards": [
      {"emoji": "📊", "title": "NAV Disclosure", "desc": "Daily value\nalways visible"},
      {"emoji": "📂", "title": "Portfolio Disclosure", "desc": "Holdings published\nregularly"},
      {"emoji": "📋", "title": "Clear Reporting", "desc": "Performance tracked\nand shared"}
    ],
    "highlights": ["No guessing.", "No blind faith.", "Just clear information."],
    "mascot_pose": "professor1",
    "accent_color": "#2196F3",
    "icon": "👁️"
  }
]'::jsonb
WHERE id = 'b2222222-1111-1111-1111-111111111114';


-- ============================================
-- INTRO SLIDES — LEVEL 5: COST EFFICIENCY & DISCIPLINE
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Doing everything yourself sounds cheap.",
    "subtitle": "Costs You Don''t See",
    "content": "But it isn''t.",
    "bullets": ["Research costs money", "Time costs money", "Mistakes cost money", "Stress costs health"],
    "highlights": ["Mutual funds spread costs across thousands of investors.", "That''s efficiency."],
    "mascot_pose": "professor1",
    "accent_color": "#FF9800",
    "icon": "💰"
  },
  {
    "title": "The biggest benefit isn''t returns.",
    "subtitle": "Discipline Beats Intelligence",
    "content": "The real benefit of mutual funds is discipline:",
    "three_cards": [
      {"emoji": "🔄", "title": "Regular Investing", "desc": "Consistent habit\nnot random moves"},
      {"emoji": "🏠", "title": "Staying Invested", "desc": "Patience through\nmarket cycles"},
      {"emoji": "🧘", "title": "No Panic Exits", "desc": "Avoiding emotional\ndecisions"}
    ],
    "highlights": ["This is how wealth compounds.", "Not through excitement. Through consistency."],
    "mascot_pose": "guide2",
    "accent_color": "#4CAF50",
    "icon": "💪"
  },
  {
    "title": "World 2 Complete!",
    "subtitle": "The Final Takeaway",
    "content": "Mutual funds don''t promise shortcuts.\n\nThey offer:",
    "bullets": ["Structure over chaos", "Discipline over impulse", "Peace of mind over anxiety"],
    "highlights": ["Structure, discipline, and peace of mind.", "That is the real benefit of mutual funds."],
    "mascot_pose": "cheerleader",
    "accent_color": "#2196F3",
    "icon": "🏆"
  }
]'::jsonb
WHERE id = 'b2222222-1111-1111-1111-111111111115';


-- ============================================
-- VERIFICATION QUERIES (uncomment to run)
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a2222222-2222-2222-2222-222222222222';
-- SELECT l.display_name, COUNT(lq.id) as question_count
-- FROM levels l
-- LEFT JOIN level_questions lq ON l.id = lq.level_id
-- WHERE l.world_id = 'a2222222-2222-2222-2222-222222222222'
-- GROUP BY l.id, l.display_name
-- ORDER BY l.order_index;
-- Expected: 5 levels, 13+13+12+12+13 = 63 questions total
