-- ============================================
-- REPLACE WORLD 6: OPEN-END VS CLOSED-END FUNDS
-- Complete replacement SQL
-- ============================================

-- Step 1: Delete existing World 6 data (CASCADE will handle related records)
DELETE FROM worlds 
WHERE id = 'a6666666-6666-6666-6666-666666666666'
   OR name = 'open_end_vs_closed_end_funds';

-- Step 2: Insert new World 6 with updated description
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a6666666-6666-6666-6666-666666666666', 'open_end_vs_closed_end_funds', 'Open-End vs Closed-End Funds', '🦊 How the structure of a fund changes your experience — Understand the structural difference between open-end and closed-end mutual funds, how money flows in and out, how pricing works, and how structure affects liquidity, flexibility, and behaviour', '🌍', '#4CAF50', '#E8F5E9', 6, 500);

-- Step 3: Insert 6 Levels for World 6
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: The Invisible Structure Behind Every Fund
  ('b6666666-1111-1111-1111-111111111111', 'a6666666-6666-6666-6666-666666666666', 'invisible_structure', 'The Invisible Structure', 'What Most Investors Never Notice — Understanding how fund structure affects your experience', '📖', 1, 'easy', 25, 15, 70),
  
  -- Level 2: Open-End Funds — Continuous Flow System
  ('b6666666-1111-1111-1111-111111111112', 'a6666666-6666-6666-6666-666666666666', 'open_end_funds', 'Open-End Funds', 'Continuous Flow System — Understanding how open-end funds work', '🔄', 2, 'medium', 30, 20, 70),
  
  -- Level 3: Closed-End Funds — Fixed Capital Structure
  ('b6666666-1111-1111-1111-111111111113', 'a6666666-6666-6666-6666-666666666666', 'closed_end_funds', 'Closed-End Funds', 'Fixed Capital Structure — Understanding closed-end fund mechanics', '🔒', 3, 'medium', 30, 20, 70),
  
  -- Level 4: Comparing Open-End and Closed-End — Practical Differences
  ('b6666666-1111-1111-1111-111111111114', 'a6666666-6666-6666-6666-666666666666', 'comparing_structures', 'Comparing Structures', 'Practical Differences — Understanding capital flexibility, pricing, liquidity, and volatility', '⚖️', 4, 'hard', 50, 30, 75),
  
  -- Level 5: Why Open-End Dominates in India
  ('b6666666-1111-1111-1111-111111111115', 'a6666666-6666-6666-6666-666666666666', 'open_end_dominance', 'Open-End Dominance', 'Why Open-End Dominates in India — Understanding regulatory comfort and investor preference', '🇮🇳', 5, 'hard', 50, 30, 75),
  
  -- Level 6: The Deeper Lesson — Structure Shapes Experience
  ('b6666666-1111-1111-1111-111111111116', 'a6666666-6666-6666-6666-666666666666', 'structure_shapes_experience', 'Structure Shapes Experience', 'The Deeper Lesson — Understanding how structure affects liquidity, behaviour, and comfort', '💭', 6, 'hard', 50, 30, 75);

-- ============================================
-- LEVEL 1: THE INVISIBLE STRUCTURE - QUESTIONS
-- ============================================

-- Q1: MCQ - What investors focus on
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000001', 'b6666666-1111-1111-1111-111111111111', 'mcq',
   'When investing in mutual funds, most people focus on:',
   NULL,
   '[{"id": "a", "text": "Returns and NAV"}, {"id": "b", "text": "Fund structure"}, {"id": "c", "text": "How money flows in and out"}, {"id": "d", "text": "Pricing mechanisms"}]',
   'a',
   'Most investors ask about returns and NAV, but almost nobody asks about fund structure, which determines how you enter, exit, and how pricing works.',
   1, 10);

-- Q2: MCQ - What structure determines
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000002', 'b6666666-1111-1111-1111-111111111111', 'mcq',
   'Fund structure determines:',
   NULL,
   '[{"id": "a", "text": "Only returns"}, {"id": "b", "text": "How you enter, exit, pricing, and flexibility"}, {"id": "c", "text": "Fund manager name"}, {"id": "d", "text": "Fund color"}]',
   'b',
   'Structure determines how you enter, how you exit, how pricing works, and how flexible the fund is.',
   2, 10);

-- Q3: MCQ - Water tank analogy - open-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000003', 'b6666666-1111-1111-1111-111111111111', 'mcq',
   'In the water tank analogy, open-end funds are like:',
   NULL,
   '[{"id": "a", "text": "A sealed tank"}, {"id": "b", "text": "A tank where water can flow in and out anytime"}, {"id": "c", "text": "An empty tank"}, {"id": "d", "text": "A fixed tank"}]',
   'b',
   'Open-end funds allow continuous inflow and outflow, like a water tank where water can flow in and out anytime.',
   3, 10);

-- Q4: MCQ - Water tank analogy - closed-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000004', 'b6666666-1111-1111-1111-111111111111', 'mcq',
   'In the water tank analogy, closed-end funds are like:',
   NULL,
   '[{"id": "a", "text": "A tank filled once and sealed"}, {"id": "b", "text": "A tank with continuous flow"}, {"id": "c", "text": "An empty tank"}, {"id": "d", "text": "A leaking tank"}]',
   'a',
   'Closed-end funds are filled once, then sealed. Water can only be traded between people, not directly with the fund.',
   4, 10);

-- Q5: MCQ - Why structure exists
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000005', 'b6666666-1111-1111-1111-111111111111', 'mcq',
   'Fund structure exists to manage:',
   NULL,
   '[{"id": "a", "text": "Only returns"}, {"id": "b", "text": "New investors joining and existing investors leaving"}, {"id": "c", "text": "Fund colors"}, {"id": "d", "text": "Manager names"}]',
   'b',
   'Mutual funds deal with thousands of investors and continuous money movement. Structure manages how new investors join and existing investors leave.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000006', 'b6666666-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Structure affects liquidity, emotional response, price stability, and manager ___blank___.',
   '["Returns", "Flexibility", "Names", "Colors"]',
   'Flexibility',
   'Structure affects liquidity, emotional response, price stability, and manager flexibility.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000007', 'b6666666-1111-1111-1111-111111111111', 'matching',
   'Match the fund structure concept with its impact:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Structure", "right": "Determines entry and exit"},
     {"id": "2", "left": "Open-end", "right": "Continuous flow"},
     {"id": "3", "left": "Closed-end", "right": "Fixed capital"},
     {"id": "4", "left": "Structure", "right": "Shapes behaviour"}
   ]',
   'Understanding structure helps you understand how funds operate.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000008', 'b6666666-1111-1111-1111-111111111111', 'true_false',
   'Most investors ask about fund structure when investing.',
   'false',
   'Almost nobody asks about fund structure. Most focus on returns and NAV, missing this crucial aspect.',
   8, 10);

-- Q9: Swipe Yes/No - Structure determines pricing
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000009', 'b6666666-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Fund structure determines how pricing works.',
   'yes',
   'Structure determines how pricing works. Open-end uses NAV-based pricing, while closed-end uses market-driven pricing.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000010', 'b6666666-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Structure determines how you enter and exit"}, {"id": "b", "text": "Structure doesn''t matter"}, {"id": "c", "text": "Structure affects liquidity"}, {"id": "d", "text": "Structure shapes behaviour"}]',
   'b',
   'Structure matters significantly. It determines entry, exit, pricing, liquidity, and behaviour.',
   10, 15);

-- Q11: Myth or Fact - Structure is just technical
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000011', 'b6666666-1111-1111-1111-111111111111', 'myth_fact',
   'Structure is not just technical — it affects liquidity, emotional response, price stability, and manager flexibility.',
   'Is this a myth or fact?',
   'fact',
   'Structure quietly changes the investing experience by affecting liquidity, emotions, price stability, and manager flexibility.',
   11, 10);

-- Q12: Myth or Fact - Everyone asks about structure
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0001-0001-0001-000000000012', 'b6666666-1111-1111-1111-111111111111', 'myth_fact',
   'Most investors ask about fund structure when investing.',
   'Is this a myth or fact?',
   'myth',
   'Almost nobody asks about fund structure. Most focus on returns and NAV, missing this crucial aspect.',
   12, 10);

-- ============================================
-- LEVEL 2: OPEN-END FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - What open-end means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000001', 'b6666666-1111-1111-1111-111111111112', 'mcq',
   'Open-end funds mean:',
   NULL,
   '[{"id": "a", "text": "The door is always closed"}, {"id": "b", "text": "The door is always open"}, {"id": "c", "text": "No entry allowed"}, {"id": "d", "text": "Fixed units only"}]',
   'b',
   'Open-end means the door is always open. Investors can buy or redeem units anytime.',
   1, 10);

-- Q2: MCQ - Open-end unit creation
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000002', 'b6666666-1111-1111-1111-111111111112', 'mcq',
   'In open-end funds, when new money comes in:',
   NULL,
   '[{"id": "a", "text": "Fund creates new units"}, {"id": "b", "text": "Fund rejects the money"}, {"id": "c", "text": "Fund closes"}, {"id": "d", "text": "Units are fixed"}]',
   'a',
   'Open-end funds continuously create new units when money comes in and cancel units when money goes out.',
   2, 10);

-- Q3: MCQ - Open-end pricing basis
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000003', 'b6666666-1111-1111-1111-111111111112', 'mcq',
   'Open-end funds are priced based on:',
   NULL,
   '[{"id": "a", "text": "Market demand"}, {"id": "b", "text": "NAV (Net Asset Value)"}, {"id": "c", "text": "Fund manager mood"}, {"id": "d", "text": "Popularity"}]',
   'b',
   'Open-end funds are priced based on NAV, calculated at the end of each trading day by dividing total assets minus liabilities by total units.',
   3, 10);

-- Q4: MCQ - NAV calculation timing
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000004', 'b6666666-1111-1111-1111-111111111112', 'mcq',
   'NAV for open-end funds is calculated:',
   NULL,
   '[{"id": "a", "text": "Once per day at end of trading"}, {"id": "b", "text": "Throughout the day"}, {"id": "c", "text": "Once per month"}, {"id": "d", "text": "Never"}]',
   'a',
   'NAV is calculated at the end of each trading day. Everyone buying or selling that day transacts at the same NAV.',
   4, 10);

-- Q5: MCQ - What happens when many invest
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000005', 'b6666666-1111-1111-1111-111111111112', 'mcq',
   'When many investors enter an open-end fund:',
   NULL,
   '[{"id": "a", "text": "Fund expands like a breathing system"}, {"id": "b", "text": "Fund closes"}, {"id": "c", "text": "Fund rejects new money"}, {"id": "d", "text": "Units stay fixed"}]',
   'a',
   'When new investors enter, fund receives money, creates units, and invests capital. When investors redeem, fund sells assets and cancels units. It expands and contracts like a breathing system.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000006', 'b6666666-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Open-end funds offer high ___blank___ with daily exit option.',
   '["Cost", "Risk", "Liquidity", "Complexity"]',
   'Liquidity',
   'Open-end funds offer high liquidity with daily exit option and simple transaction process.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000007', 'b6666666-1111-1111-1111-111111111112', 'matching',
   'Match open-end fund characteristics:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Open-end", "right": "Continuous inflow/outflow"},
     {"id": "2", "left": "Pricing", "right": "NAV-based"},
     {"id": "3", "left": "Liquidity", "right": "High"},
     {"id": "4", "left": "Units", "right": "No fixed limit"}
   ]',
   'Understanding these characteristics helps you understand open-end funds.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000008', 'b6666666-1111-1111-1111-111111111112', 'true_false',
   'Open-end funds have a fixed limit on units.',
   'false',
   'Open-end funds have no fixed limit on units. They continuously create new units when money comes in.',
   8, 10);

-- Q9: Swipe Yes/No - Open-end daily exit
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000009', 'b6666666-1111-1111-1111-111111111112', 'swipe_yes_no',
   'Open-end funds offer daily exit option.',
   'yes',
   'Open-end funds offer high liquidity with daily exit option and simple transaction process.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000010', 'b6666666-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement about open-end funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Open-end funds allow continuous inflow/outflow"}, {"id": "b", "text": "Open-end funds have fixed units"}, {"id": "c", "text": "Open-end funds use NAV-based pricing"}, {"id": "d", "text": "Open-end funds offer high liquidity"}]',
   'b',
   'Open-end funds have no fixed limit on units. They continuously create and cancel units based on money flow.',
   10, 15);

-- Q11: Myth or Fact - Open-end psychological comfort
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000011', 'b6666666-1111-1111-1111-111111111112', 'myth_fact',
   'Knowing you can exit anytime gives psychological comfort but can also encourage panic selling.',
   'Is this a myth or fact?',
   'fact',
   'Open-end structure gives freedom to exit anytime, providing comfort but also potentially encouraging impulsive decisions and panic selling.',
   11, 10);

-- Q12: Myth or Fact - Open-end most common in India
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0002-0001-0001-000000000012', 'b6666666-1111-1111-1111-111111111112', 'myth_fact',
   'Most mutual funds in India are open-end.',
   'Is this a myth or fact?',
   'fact',
   'Open-end funds dominate in India due to investor convenience, transparency, and daily NAV clarity.',
   12, 10);

-- ============================================
-- LEVEL 3: CLOSED-END FUNDS - QUESTIONS
-- ============================================

-- Q1: MCQ - What closed-end means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000001', 'b6666666-1111-1111-1111-111111111113', 'mcq',
   'Closed-end funds at launch:',
   NULL,
   '[{"id": "a", "text": "Collect money for limited period, issue fixed units, then stop"}, {"id": "b", "text": "Allow continuous inflow"}, {"id": "c", "text": "Never collect money"}, {"id": "d", "text": "Have unlimited units"}]',
   'a',
   'At launch, closed-end funds collect money for a limited period, issue fixed number of units, then stop issuing new units.',
   1, 10);

-- Q2: MCQ - How investors exit closed-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000002', 'b6666666-1111-1111-1111-111111111113', 'mcq',
   'Investors exit closed-end funds by:',
   NULL,
   '[{"id": "a", "text": "Redeeming directly with the fund"}, {"id": "b", "text": "Selling units on stock exchanges"}, {"id": "c", "text": "Waiting for fund closure"}, {"id": "d", "text": "Converting to open-end"}]',
   'b',
   'Investors cannot redeem units directly with the fund. Instead, units are listed on stock exchanges and investors buy/sell from other investors.',
   2, 10);

-- Q3: MCQ - Closed-end price determination
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000003', 'b6666666-1111-1111-1111-111111111113', 'mcq',
   'Closed-end fund prices are determined by:',
   NULL,
   '[{"id": "a", "text": "NAV only"}, {"id": "b", "text": "Supply and demand"}, {"id": "c", "text": "Fund manager"}, {"id": "d", "text": "Government"}]',
   'b',
   'Closed-end fund prices are determined by supply and demand on stock exchanges, not strictly NAV.',
   3, 10);

-- Q4: MCQ - Premium vs discount
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000004', 'b6666666-1111-1111-1111-111111111113', 'mcq',
   'Closed-end funds can trade:',
   NULL,
   '[{"id": "a", "text": "Only at NAV"}, {"id": "b", "text": "At premium or discount to NAV"}, {"id": "c", "text": "Only at premium"}, {"id": "d", "text": "Only at discount"}]',
   'b',
   'Closed-end funds can trade at premium (above NAV) or discount (below NAV), creating price variation not directly linked to asset value.',
   4, 10);

-- Q5: MCQ - Why managers prefer closed-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000005', 'b6666666-1111-1111-1111-111111111113', 'mcq',
   'Managers may prefer closed-end structure because:',
   NULL,
   '[{"id": "a", "text": "No sudden redemption pressure"}, {"id": "b", "text": "More redemption pressure"}, {"id": "c", "text": "Higher costs"}, {"id": "d", "text": "Less stability"}]',
   'a',
   'Closed-end structure provides stable capital base, no sudden redemption pressure, and allows long-term investment planning.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000006', 'b6666666-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'Closed-end funds have ___blank___ capital after launch.',
   '["Variable", "Fixed", "Growing", "Shrinking"]',
   'Fixed',
   'Closed-end funds issue fixed number of units at launch and then stop issuing new units.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000007', 'b6666666-1111-1111-1111-111111111113', 'matching',
   'Match closed-end fund characteristics:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Closed-end", "right": "Fixed capital"},
     {"id": "2", "left": "Exit method", "right": "Stock exchange trading"},
     {"id": "3", "left": "Pricing", "right": "Supply and demand"},
     {"id": "4", "left": "Price variation", "right": "Premium or discount to NAV"}
   ]',
   'Understanding these characteristics helps you understand closed-end funds.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000008', 'b6666666-1111-1111-1111-111111111113', 'true_false',
   'Investors can redeem closed-end fund units directly with the fund.',
   'false',
   'Investors cannot redeem units directly with the fund. Units must be sold on stock exchanges.',
   8, 10);

-- Q9: Swipe Yes/No - Closed-end reduces panic redemption
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000009', 'b6666666-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Closed-end funds reduce panic redemption.',
   'yes',
   'Because investors cannot redeem directly with the fund, closed-end structure reduces panic redemption pressure.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000010', 'b6666666-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement about closed-end funds:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Closed-end funds have fixed capital"}, {"id": "b", "text": "Investors redeem directly with fund"}, {"id": "c", "text": "Prices determined by supply and demand"}, {"id": "d", "text": "Can trade at premium or discount"}]',
   'b',
   'Investors cannot redeem directly with the fund. They must sell units on stock exchanges.',
   10, 15);

-- Q11: Myth or Fact - Closed-end increases market volatility
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000011', 'b6666666-1111-1111-1111-111111111113', 'myth_fact',
   'Closed-end funds reduce panic redemption but increase market price volatility.',
   'Is this a myth or fact?',
   'fact',
   'Closed-end structure reduces panic redemption but increases market price volatility due to supply-demand dynamics.',
   11, 10);

-- Q12: Myth or Fact - Closed-end always trades at NAV
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0003-0001-0001-000000000012', 'b6666666-1111-1111-1111-111111111113', 'myth_fact',
   'Closed-end funds always trade exactly at NAV.',
   'Is this a myth or fact?',
   'myth',
   'Closed-end funds can trade at premium or discount to NAV, as prices are determined by supply and demand.',
   12, 10);

-- ============================================
-- LEVEL 4: COMPARING STRUCTURES - QUESTIONS
-- ============================================

-- Q1: MCQ - Capital flexibility - open-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000001', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'In open-end funds, capital:',
   NULL,
   '[{"id": "a", "text": "Constantly changes"}, {"id": "b", "text": "Stays fixed"}, {"id": "c", "text": "Never changes"}, {"id": "d", "text": "Only decreases"}]',
   'a',
   'Open-end funds have capital that constantly changes as investors enter and exit.',
   1, 10);

-- Q2: MCQ - Capital flexibility - closed-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000002', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'In closed-end funds, capital:',
   NULL,
   '[{"id": "a", "text": "Constantly changes"}, {"id": "b", "text": "Fixed after launch"}, {"id": "c", "text": "Only increases"}, {"id": "d", "text": "Never exists"}]',
   'b',
   'Closed-end funds have capital fixed after launch, affecting how managers plan investments.',
   2, 10);

-- Q3: MCQ - Pricing mechanism - open-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000003', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'Open-end funds use:',
   NULL,
   '[{"id": "a", "text": "Market-driven pricing"}, {"id": "b", "text": "NAV-based pricing"}, {"id": "c", "text": "Manager pricing"}, {"id": "d", "text": "Fixed pricing"}]',
   'b',
   'Open-end funds use NAV-based pricing, calculated at end of each trading day.',
   3, 10);

-- Q4: MCQ - Pricing mechanism - closed-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000004', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'Closed-end funds use:',
   NULL,
   '[{"id": "a", "text": "NAV-based pricing"}, {"id": "b", "text": "Market-driven pricing"}, {"id": "c", "text": "Fixed pricing"}, {"id": "d", "text": "Manager pricing"}]',
   'b',
   'Closed-end funds use market-driven pricing, which can create discounts or premiums.',
   4, 10);

-- Q5: MCQ - Liquidity - open-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000005', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'Open-end funds offer:',
   NULL,
   '[{"id": "a", "text": "Direct redemption"}, {"id": "b", "text": "Exchange trading only"}, {"id": "c", "text": "No exit option"}, {"id": "d", "text": "Fixed exit date"}]',
   'a',
   'Open-end funds offer direct redemption with the fund, providing high liquidity.',
   5, 10);

-- Q6: MCQ - Liquidity - closed-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000006', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'Closed-end funds require:',
   NULL,
   '[{"id": "a", "text": "Direct redemption"}, {"id": "b", "text": "Selling on exchange"}, {"id": "c", "text": "No exit option"}, {"id": "d", "text": "Waiting for maturity"}]',
   'b',
   'Closed-end funds require selling units on stock exchanges, with liquidity depending on market participation.',
   6, 10);

-- Q7: MCQ - Volatility source - open-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000007', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'Open-end fund volatility comes from:',
   NULL,
   '[{"id": "a", "text": "Asset volatility only"}, {"id": "b", "text": "Asset volatility + market demand"}, {"id": "c", "text": "No volatility"}, {"id": "d", "text": "Manager mood"}]',
   'a',
   'Open-end fund volatility comes from asset volatility, as pricing is NAV-based.',
   7, 10);

-- Q8: MCQ - Volatility source - closed-end
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000008', 'b6666666-1111-1111-1111-111111111114', 'mcq',
   'Closed-end fund volatility comes from:',
   NULL,
   '[{"id": "a", "text": "Asset volatility only"}, {"id": "b", "text": "Asset volatility + market demand volatility"}, {"id": "c", "text": "No volatility"}, {"id": "d", "text": "Manager mood"}]',
   'b',
   'Closed-end funds have two layers of price movement: asset volatility plus market demand volatility.',
   8, 10);

-- Q9: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000009', 'b6666666-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'Closed-end funds can trade at ___blank___ or discount to NAV.',
   '["Premium", "NAV", "Cost", "Loss"]',
   'Premium',
   'Closed-end funds can trade at premium (above NAV) or discount (below NAV) due to market-driven pricing.',
   9, 10);

-- Q10: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000010', 'b6666666-1111-1111-1111-111111111114', 'matching',
   'Match fund structure with its characteristic:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Open-end capital", "right": "Constantly changes"},
     {"id": "2", "left": "Closed-end capital", "right": "Fixed after launch"},
     {"id": "3", "left": "Open-end pricing", "right": "NAV-based"},
     {"id": "4", "left": "Closed-end pricing", "right": "Market-driven"}
   ]',
   'Understanding these differences helps you choose the right structure.',
   10, 15);

-- Q11: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000011', 'b6666666-1111-1111-1111-111111111114', 'true_false',
   'Open-end and closed-end funds work exactly the same way.',
   'false',
   'They differ significantly in capital flexibility, pricing mechanism, liquidity, and volatility sources.',
   11, 10);

-- Q12: Swipe Yes/No - Structure affects behaviour
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000012', 'b6666666-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Fund structure affects investor behaviour.',
   'yes',
   'Open-end easier exit may encourage panic, while closed-end harder redemption may enforce patience. Structure affects behaviour.',
   12, 10);

-- Q13: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000013', 'b6666666-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Open-end has variable capital"}, {"id": "b", "text": "Closed-end has fixed capital"}, {"id": "c", "text": "Open-end uses NAV pricing"}, {"id": "d", "text": "Both structures work identically"}]',
   'd',
   'Open-end and closed-end work very differently in capital flexibility, pricing, liquidity, and volatility.',
   13, 15);

-- Q14: Myth or Fact - Closed-end always better
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0004-0001-0001-000000000014', 'b6666666-1111-1111-1111-111111111114', 'myth_fact',
   'Closed-end funds are always better than open-end funds.',
   'Is this a myth or fact?',
   'myth',
   'Neither is universally better. It depends on investor need, comfort with exchange trading, and liquidity preference.',
   14, 10);

-- ============================================
-- LEVEL 5: OPEN-END DOMINANCE - QUESTIONS
-- ============================================

-- Q1: MCQ - Why open-end dominates
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000001', 'b6666666-1111-1111-1111-111111111115', 'mcq',
   'Most Indian mutual funds are open-end because of:',
   NULL,
   '[{"id": "a", "text": "Investor convenience, transparency, daily NAV clarity"}, {"id": "b", "text": "Higher costs"}, {"id": "c", "text": "Less transparency"}, {"id": "d", "text": "Complexity"}]',
   'a',
   'Open-end funds dominate due to investor convenience, transparency, and daily NAV clarity.',
   1, 10);

-- Q2: MCQ - Retail investor preference
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000002', 'b6666666-1111-1111-1111-111111111115', 'mcq',
   'Retail investors prefer open-end because:',
   NULL,
   '[{"id": "a", "text": "Flexibility, simple buy/sell, no exchange trading"}, {"id": "b", "text": "Complexity"}, {"id": "c", "text": "Higher costs"}, {"id": "d", "text": "Less flexibility"}]',
   'a',
   'Retail investors prefer flexibility, simple buy/sell process, and no exchange trading requirement.',
   2, 10);

-- Q3: MCQ - Why closed-end still exists
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000003', 'b6666666-1111-1111-1111-111111111115', 'mcq',
   'Closed-end funds may suit:',
   NULL,
   '[{"id": "a", "text": "Specific strategies, long-term capital commitment, specialized themes"}, {"id": "b", "text": "All investors"}, {"id": "c", "text": "Short-term traders"}, {"id": "d", "text": "No one"}]',
   'a',
   'Closed-end funds serve niche purposes like specific strategies, long-term capital commitment, and specialized themes.',
   3, 10);

-- Q4: MCQ - Risk perception
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000004', 'b6666666-1111-1111-1111-111111111115', 'mcq',
   'Closed-end feels complex due to:',
   NULL,
   '[{"id": "a", "text": "Market pricing and premium/discount dynamics"}, {"id": "b", "text": "Simplicity"}, {"id": "c", "text": "NAV clarity"}, {"id": "d", "text": "Direct redemption"}]',
   'a',
   'Closed-end feels complex due to market pricing and premium/discount dynamics, which education can reduce.',
   4, 10);

-- Q5: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000005', 'b6666666-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Understanding structure prevents ___blank___ mistakes.',
   '["Emotional", "Financial", "Technical", "Simple"]',
   'Emotional',
   'When you understand structure, you stop being surprised. Understanding prevents emotional mistakes.',
   5, 10);

-- Q6: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000006', 'b6666666-1111-1111-1111-111111111115', 'matching',
   'Match the concept with its characteristic:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Open-end dominance", "right": "Investor convenience"},
     {"id": "2", "left": "Retail preference", "right": "Flexibility and simplicity"},
     {"id": "3", "left": "Closed-end purpose", "right": "Niche strategies"},
     {"id": "4", "left": "Structural awareness", "right": "Prevents confusion"}
   ]',
   'Understanding these factors explains market dynamics.',
   6, 15);

-- Q7: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000007', 'b6666666-1111-1111-1111-111111111115', 'true_false',
   'All mutual funds in India are closed-end.',
   'false',
   'Most mutual funds in India are open-end due to investor convenience and regulatory comfort.',
   7, 10);

-- Q8: Swipe Yes/No - Open-end feels simpler
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000008', 'b6666666-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Open-end funds feel simpler than closed-end funds.',
   'yes',
   'Open-end feels simpler due to direct redemption and NAV clarity, while closed-end feels complex due to market pricing.',
   8, 10);

-- Q9: Swipe Yes/No - Education reduces confusion
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000009', 'b6666666-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Education reduces confusion about closed-end funds.',
   'yes',
   'Understanding market pricing and premium/discount dynamics reduces confusion about closed-end funds.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000010', 'b6666666-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Most Indian funds are open-end"}, {"id": "b", "text": "Open-end offers convenience"}, {"id": "c", "text": "Closed-end has no purpose"}, {"id": "d", "text": "Understanding structure prevents confusion"}]',
   'c',
   'Closed-end funds serve niche purposes like specific strategies, long-term capital commitment, and specialized themes.',
   10, 15);

-- Q11: Myth or Fact - Open-end always better
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000011', 'b6666666-1111-1111-1111-111111111115', 'myth_fact',
   'Open-end funds are always better than closed-end funds.',
   'Is this a myth or fact?',
   'myth',
   'Neither is universally better. Open-end dominates due to convenience, but closed-end serves specific niche purposes.',
   11, 10);

-- Q12: Myth or Fact - Structural awareness creates confidence
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0005-0001-0001-000000000012', 'b6666666-1111-1111-1111-111111111115', 'myth_fact',
   'When you understand structure, you stop being surprised.',
   'Is this a myth or fact?',
   'fact',
   'Understanding structure prevents shock when price differs from NAV and confusion during redemption.',
   12, 10);

-- ============================================
-- LEVEL 6: STRUCTURE SHAPES EXPERIENCE - QUESTIONS
-- ============================================

-- Q1: MCQ - Investing is not just returns
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000001', 'b6666666-1111-1111-1111-111111111116', 'mcq',
   'Investing is not just about growth, it''s also about:',
   NULL,
   '[{"id": "a", "text": "Liquidity, behaviour, structure, comfort"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only popularity"}]',
   'a',
   'Investing involves liquidity, behaviour, structure, and comfort, not just returns.',
   1, 10);

-- Q2: MCQ - Open-end requires
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000002', 'b6666666-1111-1111-1111-111111111116', 'mcq',
   'Open-end structure requires:',
   NULL,
   '[{"id": "a", "text": "Emotional maturity and discipline"}, {"id": "b", "text": "No discipline"}, {"id": "c", "text": "Panic selling"}, {"id": "d", "text": "Impulsive decisions"}]',
   'a',
   'Freedom to exit anytime requires emotional maturity and discipline to avoid panic selling.',
   2, 10);

-- Q3: MCQ - Closed-end structure
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000003', 'b6666666-1111-1111-1111-111111111116', 'mcq',
   'Closed-end structure provides:',
   NULL,
   '[{"id": "a", "text": "More rigid entry/exit but possibly more manager stability"}, {"id": "b", "text": "Complete flexibility"}, {"id": "c", "text": "No structure"}, {"id": "d", "text": "Guaranteed returns"}]',
   'a',
   'Closed-end has more rigid entry/exit but possibly more manager stability due to stable capital base.',
   3, 10);

-- Q4: MCQ - Which is better
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000004', 'b6666666-1111-1111-1111-111111111116', 'mcq',
   'Which structure is better?',
   NULL,
   '[{"id": "a", "text": "Depends on investor need, comfort with exchange trading, liquidity preference"}, {"id": "b", "text": "Open-end always"}, {"id": "c", "text": "Closed-end always"}, {"id": "d", "text": "Neither works"}]',
   'a',
   'Neither is universally better. It depends on investor need, comfort with exchange trading, and liquidity preference.',
   4, 10);

-- Q5: MCQ - Structure determines
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000005', 'b6666666-1111-1111-1111-111111111116', 'mcq',
   'Structure determines:',
   NULL,
   '[{"id": "a", "text": "How money moves, how prices form, how managers operate"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only popularity"}]',
   'a',
   'Structure determines how money moves, how prices form, and how managers operate.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000006', 'b6666666-1111-1111-1111-111111111116', 'fill_blank',
   'Complete the sentence:',
   'Open-end is like a revolving door, closed-end is like a ___blank___ auditorium.',
   '["Fixed", "Moving", "Empty", "Complex"]',
   'Fixed',
   'Open-end is like a revolving door. Closed-end is like a fixed auditorium. Both host the same performance, but entry and exit experience changes.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000007', 'b6666666-1111-1111-1111-111111111116', 'matching',
   'Match the structure with its analogy:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Open-end", "right": "Revolving door"},
     {"id": "2", "left": "Closed-end", "right": "Fixed auditorium"},
     {"id": "3", "left": "Open-end", "right": "Flexibility + responsibility"},
     {"id": "4", "left": "Closed-end", "right": "Structure + market pricing"}
   ]',
   'Understanding these analogies helps visualize the difference.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000008', 'b6666666-1111-1111-1111-111111111116', 'true_false',
   'Ignoring structure leads to misunderstanding.',
   'true',
   'Structure determines how money moves, how prices form, and how managers operate. Ignoring it leads to misunderstanding.',
   8, 10);

-- Q9: Swipe Yes/No - Structure affects experience
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000009', 'b6666666-1111-1111-1111-111111111116', 'swipe_yes_no',
   'Structure affects your investing experience more than most investors realize.',
   'yes',
   'Structure affects liquidity, behaviour, price stability, and manager flexibility, shaping the entire investing experience.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000010', 'b6666666-1111-1111-1111-111111111116', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Structure determines how money moves"}, {"id": "b", "text": "Structure doesn''t matter"}, {"id": "c", "text": "Structure affects behaviour"}, {"id": "d", "text": "Understanding structure makes you smarter"}]',
   'b',
   'Structure matters significantly. It determines how money moves, how prices form, and how managers operate.',
   10, 15);

-- Q11: Myth or Fact - Structure shapes experience
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000011', 'b6666666-1111-1111-1111-111111111116', 'myth_fact',
   'Structure affects behaviour more than most investors realize.',
   'Is this a myth or fact?',
   'fact',
   'Structure quietly changes the investing experience by affecting liquidity, emotions, price stability, and manager flexibility.',
   11, 10);

-- Q12: Myth or Fact - One structure always better
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c6666666-0006-0001-0001-000000000012', 'b6666666-1111-1111-1111-111111111116', 'myth_fact',
   'One structure (open-end or closed-end) is always better than the other.',
   'Is this a myth or fact?',
   'myth',
   'Neither is universally better. It depends on investor need, comfort with exchange trading, and liquidity preference.',
   12, 10);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a6666666-6666-6666-6666-666666666666';
-- SELECT COUNT(*) as question_count FROM level_questions WHERE level_id LIKE 'c6666666-%';
-- SELECT l.display_name, COUNT(lq.id) as question_count 
-- FROM levels l 
-- LEFT JOIN level_questions lq ON l.id = lq.level_id 
-- WHERE l.world_id = 'a6666666-6666-6666-6666-666666666666' 
-- GROUP BY l.id, l.display_name 
-- ORDER BY l.order_index;
