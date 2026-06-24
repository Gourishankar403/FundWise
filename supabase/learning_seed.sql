-- ============================================
-- FUNDLINGO LEARNING SYSTEM SEED DATA
-- Sample Worlds, Levels, and Questions
-- ============================================

-- ============================================
-- WORLDS
-- ============================================
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a1111111-1111-1111-1111-111111111111', 'mutual_funds_basics', 'Mutual Funds 101', 'Learn the fundamentals of mutual funds - what they are, how they work, and why they matter.', '📊', '#4CAF50', '#E8F5E9', 1, 0),
  ('a2222222-2222-2222-2222-222222222222', 'stock_market', 'Stock Market', 'Understand the stock market, how shares work, and basic trading concepts.', '📈', '#2196F3', '#E3F2FD', 2, 100),
  ('a3333333-3333-3333-3333-333333333333', 'investment_strategies', 'Investment Strategies', 'Learn different investment approaches - SIP, Lumpsum, Value Investing, and more.', '🎯', '#9C27B0', '#F3E5F5', 3, 250),
  ('a4444444-4444-4444-4444-444444444444', 'risk_management', 'Risk & Returns', 'Understand risk, returns, diversification, and how to protect your investments.', '🛡️', '#FF9800', '#FFF3E0', 4, 400),
  ('a5555555-5555-5555-5555-555555555555', 'tax_planning', 'Tax Planning', 'Master tax-saving investments, ELSS, and tax-efficient investment strategies.', '💰', '#F44336', '#FFEBEE', 5, 600);

-- ============================================
-- LEVELS - World 1: Mutual Funds Basics
-- ============================================
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  ('b1111111-1111-1111-1111-111111111111', 'a1111111-1111-1111-1111-111111111111', 'what_is_mf', 'What is a Mutual Fund?', 'Learn the basic definition and concept of mutual funds', '📚', 1, 'easy', 20, 10, 70),
  ('b1111111-1111-1111-1111-111111111112', 'a1111111-1111-1111-1111-111111111111', 'how_mf_works', 'How Mutual Funds Work', 'Understand the mechanics of pooled investments', '⚙️', 2, 'easy', 25, 12, 70),
  ('b1111111-1111-1111-1111-111111111113', 'a1111111-1111-1111-1111-111111111111', 'types_of_mf', 'Types of Mutual Funds', 'Explore equity, debt, and hybrid funds', '🎨', 3, 'medium', 30, 15, 70),
  ('b1111111-1111-1111-1111-111111111114', 'a1111111-1111-1111-1111-111111111111', 'nav_explained', 'Understanding NAV', 'Learn what NAV is and why it matters', '💹', 4, 'medium', 30, 15, 70),
  ('b1111111-1111-1111-1111-111111111115', 'a1111111-1111-1111-1111-111111111111', 'mf_boss', 'Mutual Fund Master', 'Challenge level - prove your knowledge!', '🏆', 5, 'hard', 50, 25, 80);

-- Update the boss level flag
UPDATE levels SET is_boss_level = true WHERE id = 'b1111111-1111-1111-1111-111111111115';

-- ============================================
-- LEVELS - World 2: Stock Market
-- ============================================
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  ('b2222222-2222-2222-2222-222222222221', 'a2222222-2222-2222-2222-222222222222', 'what_are_stocks', 'What are Stocks?', 'Learn about company ownership through shares', '🏢', 1, 'easy', 20, 10, 70),
  ('b2222222-2222-2222-2222-222222222222', 'a2222222-2222-2222-2222-222222222222', 'stock_exchanges', 'Stock Exchanges', 'NSE, BSE, and how markets operate', '🏛️', 2, 'easy', 25, 12, 70),
  ('b2222222-2222-2222-2222-222222222223', 'a2222222-2222-2222-2222-222222222222', 'reading_charts', 'Reading Stock Charts', 'Basic chart patterns and indicators', '📊', 3, 'medium', 30, 15, 70),
  ('b2222222-2222-2222-2222-222222222224', 'a2222222-2222-2222-2222-222222222222', 'market_indices', 'Market Indices', 'Sensex, Nifty, and what they mean', '📈', 4, 'medium', 30, 15, 70);

-- ============================================
-- QUESTIONS - Level 1: What is a Mutual Fund?
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  -- Question 1: MCQ
  ('c1111111-0001-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111111', 'mcq',
   'What is a Mutual Fund?',
   'Choose the best definition',
   '[{"id": "a", "text": "A type of bank account that gives fixed interest"}, {"id": "b", "text": "A pool of money collected from many investors to invest in securities"}, {"id": "c", "text": "A government savings scheme"}, {"id": "d", "text": "A type of insurance policy"}]',
   'b',
   'A mutual fund pools money from many investors to purchase a diversified portfolio of stocks, bonds, or other securities. This allows individual investors to access professionally managed portfolios.',
   1, 10),
  
  -- Question 2: True/False
  ('c1111111-0001-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111111', 'true_false',
   'Mutual funds are managed by professional fund managers.',
   'Think about who makes the investment decisions',
   NULL,
   'true',
   'Yes! Mutual funds are managed by professional fund managers who research and select investments on behalf of all the investors in the fund.',
   2, 10),
  
  -- Question 3: Matching
  ('c1111111-0001-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111111', 'matching',
   'Match the terms with their meanings',
   'Drag to connect',
   NULL,
   NULL,
   'Understanding these basic terms is crucial for your mutual fund journey!',
   3, 15),
  
  -- Question 4: MCQ
  ('c1111111-0001-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111111', 'mcq',
   'Who regulates mutual funds in India?',
   'This organization protects investor interests',
   '[{"id": "a", "text": "RBI (Reserve Bank of India)"}, {"id": "b", "text": "SEBI (Securities and Exchange Board of India)"}, {"id": "c", "text": "IRDAI (Insurance Regulatory and Development Authority)"}, {"id": "d", "text": "Ministry of Finance"}]',
   'b',
   'SEBI (Securities and Exchange Board of India) is the regulatory body that oversees mutual funds in India. It sets rules to protect investors and ensure fair practices.',
   4, 10),
  
  -- Question 5: Fill in the blank
  ('c1111111-0001-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   NULL,
   NULL,
   NULL,
   'AMC stands for Asset Management Company - the organization that manages the mutual fund and makes investment decisions.',
   5, 10),
  
  -- Question 6: MCQ
  ('c1111111-0001-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111111', 'mcq',
   'What is the minimum amount needed to start investing in most mutual funds?',
   'SIP investments have made mutual funds very accessible',
   '[{"id": "a", "text": "₹10,000"}, {"id": "b", "text": "₹5,000"}, {"id": "c", "text": "₹500"}, {"id": "d", "text": "₹1,00,000"}]',
   'c',
   'Most mutual funds today allow you to start with as little as ₹500 per month through SIP (Systematic Investment Plan). This makes investing accessible to everyone!',
   6, 10);

-- Update the matching question with pairs
UPDATE level_questions SET matching_pairs = '[
  {"id": "1", "left": "NAV", "right": "Net Asset Value - price per unit"},
  {"id": "2", "left": "SIP", "right": "Systematic Investment Plan"},
  {"id": "3", "left": "AMC", "right": "Asset Management Company"},
  {"id": "4", "left": "AUM", "right": "Assets Under Management"}
]' WHERE id = 'c1111111-0001-0001-0001-000000000003';

-- Update fill in blank question
UPDATE level_questions SET 
  fill_template = 'A mutual fund is managed by an ___blank___ which is responsible for all investment decisions.',
  fill_options = '["AMC", "RBI", "Bank", "SEBI"]',
  fill_correct = 'AMC'
WHERE id = 'c1111111-0001-0001-0001-000000000005';

-- ============================================
-- QUESTIONS - Level 2: How Mutual Funds Work
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111112', 'mcq',
   'When you invest in a mutual fund, what do you receive?',
   'Think about what represents your ownership',
   '[{"id": "a", "text": "Shares of individual companies"}, {"id": "b", "text": "Units of the mutual fund"}, {"id": "c", "text": "A fixed deposit certificate"}, {"id": "d", "text": "Government bonds"}]',
   'b',
   'When you invest in a mutual fund, you receive "units" of that fund. Each unit represents your proportional ownership in the fund''s portfolio.',
   1, 10),
  
  ('c1111111-0002-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111112', 'true_false',
   'The NAV of a mutual fund is calculated at the end of each trading day.',
   NULL,
   NULL,
   'true',
   'Correct! NAV (Net Asset Value) is calculated at the end of each trading day by dividing the total value of all assets minus liabilities by the number of outstanding units.',
   2, 10),
  
  ('c1111111-0002-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111112', 'mcq',
   'What is the expense ratio in a mutual fund?',
   'This affects your returns directly',
   '[{"id": "a", "text": "The profit made by the fund"}, {"id": "b", "text": "The annual fee charged to manage the fund"}, {"id": "c", "text": "The exit load when you sell"}, {"id": "d", "text": "The tax on your gains"}]',
   'b',
   'Expense ratio is the annual fee (expressed as a percentage of your investment) that covers the fund''s operating expenses including management fees, administrative costs, etc.',
   3, 10),
  
  ('c1111111-0002-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111112', 'ordering',
   'Arrange the steps of investing in a mutual fund in the correct order:',
   'Drag to reorder',
   NULL,
   NULL,
   'Following these steps ensures a smooth investment process!',
   4, 15),
  
  ('c1111111-0002-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111112', 'mcq',
   'What happens to your investment if the NAV increases from ₹100 to ₹110?',
   'You bought 100 units',
   '[{"id": "a", "text": "Your investment value increases by 10%"}, {"id": "b", "text": "You get 10 more units"}, {"id": "c", "text": "Nothing changes"}, {"id": "d", "text": "You lose 10%"}]',
   'a',
   'If NAV increases from ₹100 to ₹110 (a 10% increase), and you own 100 units, your investment grows from ₹10,000 to ₹11,000 - a 10% gain!',
   5, 10);

-- Update ordering question
UPDATE level_questions SET 
  ordering_items = '["Choose a mutual fund based on your goals", "Complete KYC verification", "Invest through SIP or lumpsum", "Monitor your investment periodically"]',
  ordering_correct = '[1, 0, 2, 3]'
WHERE id = 'c1111111-0002-0001-0001-000000000004';

-- ============================================
-- QUESTIONS - Level 3: Types of Mutual Funds
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111113', 'mcq',
   'Which type of mutual fund invests primarily in company shares?',
   'This type has higher risk but potentially higher returns',
   '[{"id": "a", "text": "Debt Fund"}, {"id": "b", "text": "Equity Fund"}, {"id": "c", "text": "Liquid Fund"}, {"id": "d", "text": "Gold Fund"}]',
   'b',
   'Equity funds invest primarily in stocks/shares of companies. They carry higher risk but also have the potential for higher long-term returns.',
   1, 10),
  
  ('c1111111-0003-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111113', 'matching',
   'Match each fund type with its primary investment:',
   'Connect the pairs',
   NULL,
   NULL,
   'Different fund types suit different investment goals and risk appetites.',
   2, 15),
  
  ('c1111111-0003-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111113', 'true_false',
   'Hybrid funds invest in both equity and debt instruments.',
   NULL,
   NULL,
   'true',
   'Hybrid (or balanced) funds invest in a mix of equity and debt instruments, offering a balance between growth potential and stability.',
   3, 10),
  
  ('c1111111-0003-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111113', 'mcq',
   'Which fund type is best for parking money for a few days to weeks?',
   'Consider safety and liquidity',
   '[{"id": "a", "text": "Small Cap Fund"}, {"id": "b", "text": "Liquid Fund"}, {"id": "c", "text": "ELSS Fund"}, {"id": "d", "text": "Sectoral Fund"}]',
   'b',
   'Liquid funds invest in very short-term debt instruments and offer high liquidity with minimal risk - perfect for parking money temporarily.',
   4, 10),
  
  ('c1111111-0003-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   NULL,
   NULL,
   NULL,
   'ELSS (Equity Linked Savings Scheme) funds offer tax benefits under Section 80C with a lock-in period of 3 years.',
   5, 10),
  
  ('c1111111-0003-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111113', 'mcq',
   'What is the lock-in period for ELSS funds?',
   'These funds offer tax benefits',
   '[{"id": "a", "text": "1 year"}, {"id": "b", "text": "3 years"}, {"id": "c", "text": "5 years"}, {"id": "d", "text": "No lock-in"}]',
   'b',
   'ELSS funds have a lock-in period of 3 years - the shortest among all tax-saving options under Section 80C.',
   6, 10);

-- Update matching and fill questions for Level 3
UPDATE level_questions SET matching_pairs = '[
  {"id": "1", "left": "Equity Fund", "right": "Company Stocks"},
  {"id": "2", "left": "Debt Fund", "right": "Bonds & Fixed Income"},
  {"id": "3", "left": "Liquid Fund", "right": "Short-term Money Market"},
  {"id": "4", "left": "Gold Fund", "right": "Gold & Related Assets"}
]' WHERE id = 'c1111111-0003-0001-0001-000000000002';

UPDATE level_questions SET 
  fill_template = '___blank___ funds offer tax benefits under Section 80C with a lock-in period of 3 years.',
  fill_options = '["ELSS", "Liquid", "Debt", "Index"]',
  fill_correct = 'ELSS'
WHERE id = 'c1111111-0003-0001-0001-000000000005';

-- ============================================
-- QUESTIONS - Level 4: Understanding NAV
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111114', 'mcq',
   'What does NAV stand for?',
   'This is a fundamental term in mutual funds',
   '[{"id": "a", "text": "Net Annual Value"}, {"id": "b", "text": "Net Asset Value"}, {"id": "c", "text": "New Asset Value"}, {"id": "d", "text": "National Asset Value"}]',
   'b',
   'NAV stands for Net Asset Value - it represents the per-unit price of a mutual fund.',
   1, 10),
  
  ('c1111111-0004-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111114', 'true_false',
   'A fund with a higher NAV is always better than one with a lower NAV.',
   'Think about what NAV actually represents',
   NULL,
   'false',
   'NAV is just the current price per unit. A higher NAV doesn''t mean better performance - what matters is the percentage returns over time, not the absolute NAV value.',
   2, 10),
  
  ('c1111111-0004-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111114', 'mcq',
   'How is NAV calculated?',
   'Think about assets and units',
   '[{"id": "a", "text": "(Total Assets + Liabilities) ÷ Number of Units"}, {"id": "b", "text": "(Total Assets - Liabilities) ÷ Number of Units"}, {"id": "c", "text": "Total Assets × Number of Units"}, {"id": "d", "text": "Total Assets ÷ Total Liabilities"}]',
   'b',
   'NAV = (Total Assets - Liabilities) ÷ Total Number of Outstanding Units. It represents the true value of each unit.',
   3, 10),
  
  ('c1111111-0004-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the calculation:',
   NULL,
   NULL,
   NULL,
   'If total assets are ₹100 crore, liabilities are ₹1 crore, and there are 99 lakh units, NAV = (100-1)/0.99 crore = ₹100 per unit.',
   4, 10),
  
  ('c1111111-0004-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111114', 'mcq',
   'When is the NAV of a mutual fund declared?',
   'Think about when markets close',
   '[{"id": "a", "text": "Every hour during market hours"}, {"id": "b", "text": "At the start of each trading day"}, {"id": "c", "text": "At the end of each trading day"}, {"id": "d", "text": "Once a week"}]',
   'c',
   'NAV is calculated and declared at the end of each trading day, after markets close and all holdings are valued at their closing prices.',
   5, 10);

UPDATE level_questions SET 
  fill_template = 'If a fund has assets worth ₹100 crore and 1 crore units, the NAV is ₹___blank___ per unit.',
  fill_options = '["50", "100", "200", "10"]',
  fill_correct = '100'
WHERE id = 'c1111111-0004-0001-0001-000000000004';

-- ============================================
-- QUESTIONS - Level 5: Boss Level
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0005-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111115', 'mcq',
   'An investor wants to save tax and is willing to lock in money for 3 years. Which fund is ideal?',
   'Think about tax-saving funds',
   '[{"id": "a", "text": "Liquid Fund"}, {"id": "b", "text": "ELSS Fund"}, {"id": "c", "text": "Ultra Short Duration Fund"}, {"id": "d", "text": "Overnight Fund"}]',
   'b',
   'ELSS (Equity Linked Savings Scheme) is the ideal choice - it offers tax deduction under Section 80C with the shortest lock-in of 3 years among tax-saving options.',
   1, 15),
  
  ('c1111111-0005-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111115', 'mcq',
   'A mutual fund has NAV of ₹50. After one year, it becomes ₹60. What is the return?',
   'Calculate the percentage gain',
   '[{"id": "a", "text": "10%"}, {"id": "b", "text": "20%"}, {"id": "c", "text": "50%"}, {"id": "d", "text": "60%"}]',
   'b',
   'Return = (60-50)/50 × 100 = 20%. The NAV grew by ₹10 on a base of ₹50, which is a 20% return.',
   2, 15),
  
  ('c1111111-0005-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111115', 'matching',
   'Match the investor profile with the suitable fund type:',
   'Think about risk appetite and goals',
   NULL,
   NULL,
   'Matching the right fund to investor profile is crucial for successful investing!',
   3, 20),
  
  ('c1111111-0005-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111115', 'true_false',
   'Direct plans of mutual funds have lower expense ratios than regular plans.',
   'Think about who gets the commission',
   NULL,
   'true',
   'Direct plans have no distributor commission, so their expense ratios are lower. This means higher returns for you over time!',
   4, 15),
  
  ('c1111111-0005-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111115', 'mcq',
   'What is the benefit of SIP over lumpsum investment?',
   'Think about timing the market',
   '[{"id": "a", "text": "Guaranteed higher returns"}, {"id": "b", "text": "Rupee cost averaging"}, {"id": "c", "text": "No risk at all"}, {"id": "d", "text": "Fixed interest rate"}]',
   'b',
   'SIP provides rupee cost averaging - you buy more units when NAV is low and fewer when high, averaging out your cost over time. This removes the need to time the market.',
   5, 15),
  
  ('c1111111-0005-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111115', 'ordering',
   'Rank these funds from LOWEST to HIGHEST risk:',
   'Consider the underlying investments',
   NULL,
   NULL,
   'Understanding the risk hierarchy helps in portfolio allocation!',
   6, 20);

-- Update boss level questions
UPDATE level_questions SET matching_pairs = '[
  {"id": "1", "left": "Retiree seeking stable income", "right": "Debt Fund"},
  {"id": "2", "left": "Young professional with 20-year horizon", "right": "Equity Fund"},
  {"id": "3", "left": "Emergency fund parking", "right": "Liquid Fund"},
  {"id": "4", "left": "Moderate risk, 5-year goal", "right": "Hybrid Fund"}
]' WHERE id = 'c1111111-0005-0001-0001-000000000003';

UPDATE level_questions SET 
  ordering_items = '["Small Cap Equity Fund", "Liquid Fund", "Large Cap Equity Fund", "Debt Fund"]',
  ordering_correct = '[1, 3, 2, 0]'
WHERE id = 'c1111111-0005-0001-0001-000000000006';

-- ============================================
-- QUESTIONS - World 2, Level 1: What are Stocks?
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000001', 'b2222222-2222-2222-2222-222222222221', 'mcq',
   'What does owning a stock represent?',
   'Think about what you''re buying',
   '[{"id": "a", "text": "A loan to the company"}, {"id": "b", "text": "Partial ownership in the company"}, {"id": "c", "text": "A guaranteed return"}, {"id": "d", "text": "Company''s debt"}]',
   'b',
   'When you buy a stock (share), you become a partial owner of that company. You own a tiny piece of the business!',
   1, 10),
  
  ('c2222222-0001-0001-0001-000000000002', 'b2222222-2222-2222-2222-222222222221', 'true_false',
   'Shareholders can receive dividends if the company decides to distribute profits.',
   NULL,
   NULL,
   'true',
   'As a shareholder (owner), you may receive dividends when the company distributes part of its profits to shareholders.',
   2, 10),
  
  ('c2222222-0001-0001-0001-000000000003', 'b2222222-2222-2222-2222-222222222221', 'mcq',
   'What is a dividend?',
   'Companies share their success with investors',
   '[{"id": "a", "text": "A fee you pay to own stocks"}, {"id": "b", "text": "The interest on your investment"}, {"id": "c", "text": "A portion of company profits distributed to shareholders"}, {"id": "d", "text": "The stock price increase"}]',
   'c',
   'A dividend is a portion of a company''s profits distributed to its shareholders. Not all companies pay dividends - some reinvest all profits for growth.',
   3, 10),
  
  ('c2222222-0001-0001-0001-000000000004', 'b2222222-2222-2222-2222-222222222221', 'matching',
   'Match the stock market terms:',
   'Connect each term with its meaning',
   NULL,
   NULL,
   'These are essential terms for any stock market investor!',
   4, 15),
  
  ('c2222222-0001-0001-0001-000000000005', 'b2222222-2222-2222-2222-222222222221', 'mcq',
   'If a company has 1 crore shares and you own 1000 shares, what percentage of the company do you own?',
   'Do the math!',
   '[{"id": "a", "text": "0.001%"}, {"id": "b", "text": "0.01%"}, {"id": "c", "text": "0.1%"}, {"id": "d", "text": "1%"}]',
   'b',
   '1000 ÷ 1,00,00,000 = 0.0001 = 0.01%. Even a small percentage makes you a legitimate part-owner of the company!',
   5, 10);

UPDATE level_questions SET matching_pairs = '[
  {"id": "1", "left": "Bull Market", "right": "Rising stock prices"},
  {"id": "2", "left": "Bear Market", "right": "Falling stock prices"},
  {"id": "3", "left": "IPO", "right": "Company''s first public stock sale"},
  {"id": "4", "left": "Market Cap", "right": "Total value of all shares"}
]' WHERE id = 'c2222222-0001-0001-0001-000000000004';

-- ============================================
-- EXTRA QUESTION TYPES FOR WORLD 1 (Mutual Funds 101)
-- - select_wrong
-- - myth_fact
-- - swipe_yes_no
-- ============================================

-- Add a "Select the wrong statement" question to Level 1
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111111', 'select_wrong',
   'Select the statement that is NOT true about mutual funds.',
   'Read each sentence carefully',
   '[{"id": "a", "text": "Mutual funds allow small investors to access diversified portfolios"}, {"id": "b", "text": "Mutual funds are always guaranteed to give positive returns"}, {"id": "c", "text": "Professional fund managers take decisions for the fund"}, {"id": "d", "text": "You can start investing with small amounts using SIP"}]',
   'b',
   'Mutual funds are market-linked and returns are not guaranteed. Options A, C and D are correct benefits of mutual funds, while B is a myth.',
   7, 15);

-- Add a Myth or Fact question to Level 2
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111112', 'myth_fact',
   '“Mutual funds are only for rich people.”',
   'Decide if this statement is a myth or a fact',
   'myth',
   'This is a myth. Thanks to SIPs, you can start investing in mutual funds with as little as ₹500 per month. They are designed to be accessible for everyone.',
   6, 10);

-- Add a Swipe Yes/No question to Level 3
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Is a liquid fund suitable for keeping your emergency fund?',
   'Swipe right for Yes, left for No',
   'yes',
   'Yes. Liquid funds are generally considered suitable for emergency funds because they invest in very short-term instruments and allow quick redemption with relatively low risk.',
   7, 10);

-- ============================================
-- TIME ATTACK LEVEL (5 MCQs in 25 seconds)
-- World 1: Mutual Funds 101
-- ============================================

INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score, time_limit_seconds)
VALUES
  ('b1111111-1111-1111-1111-111111111116', 'a1111111-1111-1111-1111-111111111111',
   'mf_time_attack', 'Time Attack: Mutual Funds',
   'Answer 5 quick-fire questions about mutual funds before the timer runs out!',
   'T', 6, 'medium', 40, 20, 70, 25);

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0006-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'What does SIP stand for?',
   NULL,
   '[{"id": "a", "text": "Systematic Investment Plan"}, {"id": "b", "text": "Savings Insurance Plan"}, {"id": "c", "text": "Secure Investment Policy"}, {"id": "d", "text": "Simple Investment Plan"}]',
   'a',
   'SIP stands for Systematic Investment Plan - a way to invest a fixed amount regularly into a mutual fund.',
   1, 10),

  ('c1111111-0006-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'Which fund type generally has the lowest risk?',
   NULL,
   '[{"id": "a", "text": "Small Cap Equity Fund"}, {"id": "b", "text": "Liquid Fund"}, {"id": "c", "text": "Sectoral Fund"}, {"id": "d", "text": "Mid Cap Fund"}]',
   'b',
   'Liquid funds usually carry lower risk as they invest in very short-term debt and money market instruments.',
   2, 10),

  ('c1111111-0006-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'Which document tells you the objectives, risks and fees of a mutual fund?',
   NULL,
   '[{"id": "a", "text": "KYC Form"}, {"id": "b", "text": "Offer Letter"}, {"id": "c", "text": "Scheme Information Document (SID)"}, {"id": "d", "text": "Bank Statement"}]',
   'c',
   'The Scheme Information Document (SID) contains details about the fund''s objective, risks, asset allocation and fees.',
   3, 10),

  ('c1111111-0006-0001-0001-000000000004', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'Exit load is charged when you...',
   NULL,
   '[{"id": "a", "text": "Buy units of a mutual fund"}, {"id": "b", "text": "Hold the fund for a long time"}, {"id": "c", "text": "Redeem/sell your units within a specific period"}, {"id": "d", "text": "Switch from one fund to another"}]',
   'c',
   'Exit load is a small fee charged if you redeem your mutual fund units before a minimum holding period.',
   4, 10),

  ('c1111111-0006-0001-0001-000000000005', 'b1111111-1111-1111-1111-111111111116', 'mcq',
   'For long-term wealth creation (10+ years), which fund is generally preferred?',
   NULL,
   '[{"id": "a", "text": "Equity Fund"}, {"id": "b", "text": "Overnight Fund"}, {"id": "c", "text": "Liquid Fund"}, {"id": "d", "text": "Fixed Maturity Plan"}]',
   'a',
   'Equity funds are generally preferred for long-term wealth creation because they participate in the growth of companies over time.',
   5, 10);

-- ============================================
-- THIS OR THAT QUESTIONS
-- World 1: Mutual Funds 101
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0001-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111111', 'this_or_that',
   'Which is better for a 25-year-old saving for retirement?',
   'Consider the investment horizon',
   '[{"id": "a", "text": "Equity Mutual Fund"}, {"id": "b", "text": "Fixed Deposit"}]',
   'a',
   'For long-term goals like retirement 30+ years away, equity mutual funds typically offer better inflation-beating returns despite short-term volatility.',
   8, 12);

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111112', 'this_or_that',
   'For parking money for 2 weeks, which is better?',
   'Think about liquidity and safety',
   '[{"id": "a", "text": "Liquid Fund"}, {"id": "b", "text": "Equity Fund"}]',
   'a',
   'Liquid funds are ideal for short-term parking of money as they offer easy redemption and minimal risk compared to equity funds.',
   7, 12);

-- ============================================
-- STORY MODE LEVEL
-- World 1: Mutual Funds 101 - After completing the world
-- ============================================
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score)
VALUES
  ('b1111111-1111-1111-1111-111111111117', 'a1111111-1111-1111-1111-111111111111',
   'mf_story_mode', 'Story Challenge: First Investment',
   'Apply your knowledge in real-life scenarios!',
   'S', 7, 'medium', 50, 25, 70);

INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0007-0001-0001-000000000001', 'b1111111-1111-1111-1111-111111111117', 'story',
   'What should Priya do?',
   '[{"id": "a", "text": "Invest the entire amount in a single equity fund for maximum returns"}, {"id": "b", "text": "Start a SIP in a diversified equity mutual fund"}, {"id": "c", "text": "Keep all money in savings account for safety"}, {"id": "d", "text": "Wait for the perfect time to invest"}]',
   'b',
   'Starting a SIP is ideal for Priya. It allows her to invest regularly, benefits from rupee cost averaging, and builds a disciplined investing habit for her long-term goal.',
   1, 15);

UPDATE level_questions SET story_content = '{
  "title": "Priya''s First Investment",
  "narrative": "Priya is a 24-year-old software engineer who just got her first job. She earns Rs 50,000 per month and wants to start investing for her future. She has heard about mutual funds but is unsure where to begin. Her goal is to build wealth over the next 20 years for her retirement.",
  "scenario": "With Rs 5,000 to invest monthly, what approach should Priya take?",
  "character": "Financial Advisor"
}' WHERE id = 'c1111111-0007-0001-0001-000000000001';

INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0007-0001-0001-000000000002', 'b1111111-1111-1111-1111-111111111117', 'story',
   'What should Rahul do?',
   '[{"id": "a", "text": "Panic sell all holdings to avoid further losses"}, {"id": "b", "text": "Continue his SIP and see this as an opportunity to buy more units at lower prices"}, {"id": "c", "text": "Stop SIP immediately and wait for market to recover"}, {"id": "d", "text": "Shift everything to fixed deposits"}]',
   'b',
   'Continuing SIP during market downturns is actually beneficial! You buy more units at lower NAV (rupee cost averaging), which can lead to better returns when markets recover.',
   2, 15);

UPDATE level_questions SET story_content = '{
  "title": "The Market Crash",
  "narrative": "Rahul has been investing Rs 10,000 monthly in an equity mutual fund for 2 years. Suddenly, the market crashes by 20% due to global economic concerns. His portfolio value has dropped significantly and he is worried about losing more money.",
  "scenario": "The market has crashed. What is the best course of action?",
  "character": "Investment Mentor"
}' WHERE id = 'c1111111-0007-0001-0001-000000000002';

INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0007-0001-0001-000000000003', 'b1111111-1111-1111-1111-111111111117', 'story',
   'How should Anita allocate her bonus?',
   '[{"id": "a", "text": "Put everything in aggressive small-cap funds for maximum growth"}, {"id": "b", "text": "Split between ELSS for tax saving and a balanced fund for growth with moderate risk"}, {"id": "c", "text": "Keep all in savings account since she might need it"}, {"id": "d", "text": "Invest in the fund with highest returns last year"}]',
   'b',
   'A balanced approach works best: ELSS saves tax under 80C while providing equity exposure, and a balanced fund offers growth with reduced volatility. This diversification matches her moderate risk appetite.',
   3, 15);

UPDATE level_questions SET story_content = '{
  "title": "The Annual Bonus",
  "narrative": "Anita received a Rs 1,00,000 annual bonus. She has no immediate expenses planned and wants to invest wisely. She is in the 30% tax bracket and has not utilized her Section 80C limit yet. She has a moderate risk appetite.",
  "scenario": "How should Anita best utilize her bonus for investing?",
  "character": "Tax Advisor"
}' WHERE id = 'c1111111-0007-0001-0001-000000000003';

-- ============================================
-- ADDITIONAL THIS OR THAT FOR WORLD 2
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000006', 'b2222222-2222-2222-2222-222222222221', 'this_or_that',
   'For a beginner investor, which approach is safer?',
   'Consider risk and knowledge required',
   '[{"id": "a", "text": "Direct stock picking"}, {"id": "b", "text": "Index mutual funds"}]',
   'b',
   'Index mutual funds are safer for beginners as they provide instant diversification and don''t require expertise in analyzing individual companies.',
   6, 12);

-- ============================================
-- ADDITIONAL MYTH/FACT QUESTIONS
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0003-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111113', 'myth_fact',
   '"You need to time the market perfectly to make money in mutual funds."',
   'Decide if this statement is a myth or a fact',
   'myth',
   'This is a myth. Time in the market beats timing the market. Regular investing through SIP helps average out costs and reduces the need for perfect timing.',
   8, 10);

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000006', 'b1111111-1111-1111-1111-111111111114', 'myth_fact',
   '"A mutual fund with NAV of Rs 10 is cheaper than one with NAV of Rs 100."',
   'Think carefully about what NAV represents',
   'myth',
   'This is a myth. NAV is not like stock price. A lower NAV doesn''t mean it''s cheaper or a better deal. What matters is the percentage returns the fund generates, not its absolute NAV.',
   6, 10);

-- ============================================
-- ADDITIONAL SWIPE YES/NO QUESTIONS
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0004-0001-0001-000000000007', 'b1111111-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Should you check your mutual fund NAV daily?',
   'Swipe right for Yes, left for No',
   'no',
   'No. Checking NAV daily can lead to emotional decision-making. For long-term investments, monthly or quarterly reviews are sufficient.',
   7, 10);

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0001-0001-0001-000000000007', 'b2222222-2222-2222-2222-222222222221', 'swipe_yes_no',
   'Can you own a fraction of a company through stocks?',
   'Swipe right for Yes, left for No',
   'yes',
   'Yes. When you buy even one share, you own a fraction of that company. You become a partial owner with rights to vote and receive dividends.',
   7, 10);

-- ============================================
-- ADDITIONAL SELECT WRONG QUESTIONS
-- ============================================
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c1111111-0002-0001-0001-000000000008', 'b1111111-1111-1111-1111-111111111112', 'select_wrong',
   'Select the statement that is INCORRECT about NAV.',
   'One of these statements is false',
   '[{"id": "a", "text": "NAV is calculated at the end of each trading day"}, {"id": "b", "text": "A higher NAV always means better fund performance"}, {"id": "c", "text": "NAV represents the per-unit value of a mutual fund"}, {"id": "d", "text": "NAV is affected by the value of underlying securities"}]',
   'b',
   'Option B is incorrect. A higher NAV does NOT always mean better performance. What matters is the percentage returns over time, not the absolute NAV value.',
   8, 15);

INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0002-0001-0001-000000000001', 'b2222222-2222-2222-2222-222222222222', 'select_wrong',
   'Select the statement that is NOT true about stock exchanges.',
   'Find the incorrect statement',
   '[{"id": "a", "text": "BSE is the oldest stock exchange in Asia"}, {"id": "b", "text": "NSE has a larger trading volume than BSE"}, {"id": "c", "text": "You can buy stocks anytime 24/7 on Indian exchanges"}, {"id": "d", "text": "Both NSE and BSE are regulated by SEBI"}]',
   'c',
   'Option C is incorrect. Indian stock exchanges (NSE, BSE) operate only during market hours (9:15 AM to 3:30 PM on trading days), not 24/7.',
   1, 15);

-- ============================================
-- STORY MODE FOR WORLD 2: Stock Market
-- ============================================
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score)
VALUES
  ('b2222222-2222-2222-2222-222222222225', 'a2222222-2222-2222-2222-222222222222',
   'stock_story_mode', 'Story Challenge: Stock Market Adventures',
   'Navigate real stock market scenarios!',
   'S', 5, 'medium', 50, 25, 70);

INSERT INTO level_questions (id, level_id, question_type, question_text, options, correct_answer, explanation, order_index, points) VALUES
  ('c2222222-0005-0001-0001-000000000001', 'b2222222-2222-2222-2222-222222222225', 'story',
   'What should Vikram do?',
   '[{"id": "a", "text": "Invest all money in Infosys since it''s a well-known IT company"}, {"id": "b", "text": "Buy an IT sector mutual fund for diversified exposure to IT stocks"}, {"id": "c", "text": "Wait for market to correct before investing"}, {"id": "d", "text": "Invest only in the cheapest IT stocks available"}]',
   'b',
   'A sector mutual fund provides diversified exposure to multiple IT companies, reducing the risk of betting on a single stock. This is safer than concentrating all investment in one company.',
   1, 15);

UPDATE level_questions SET story_content = '{
  "title": "The IT Boom",
  "narrative": "Vikram has been reading about the growth of Indian IT companies. He has Rs 50,000 to invest and believes the IT sector will continue to grow. However, he is unsure whether to buy individual IT stocks or take a different approach.",
  "scenario": "How should Vikram invest in the IT sector?",
  "character": "Stock Market Expert"
}' WHERE id = 'c2222222-0005-0001-0001-000000000001';

-- ============================================
-- UPDATE WORLD ICONS (remove emojis)
-- ============================================
UPDATE worlds SET icon = 'MF' WHERE id = 'a1111111-1111-1111-1111-111111111111';
UPDATE worlds SET icon = 'ST' WHERE id = 'a2222222-2222-2222-2222-222222222222';
UPDATE worlds SET icon = 'IS' WHERE id = 'a3333333-3333-3333-3333-333333333333';
UPDATE worlds SET icon = 'RM' WHERE id = 'a4444444-4444-4444-4444-444444444444';
UPDATE worlds SET icon = 'TX' WHERE id = 'a5555555-5555-5555-5555-555555555555';

-- ============================================
-- UPDATE LEVEL ICONS (remove emojis)
-- ============================================
UPDATE levels SET icon = 'B' WHERE id = 'b1111111-1111-1111-1111-111111111111';
UPDATE levels SET icon = 'G' WHERE id = 'b1111111-1111-1111-1111-111111111112';
UPDATE levels SET icon = 'T' WHERE id = 'b1111111-1111-1111-1111-111111111113';
UPDATE levels SET icon = 'N' WHERE id = 'b1111111-1111-1111-1111-111111111114';
UPDATE levels SET icon = 'C' WHERE id = 'b1111111-1111-1111-1111-111111111115';
UPDATE levels SET icon = 'T' WHERE id = 'b1111111-1111-1111-1111-111111111116';
UPDATE levels SET icon = 'S' WHERE id = 'b1111111-1111-1111-1111-111111111117';
UPDATE levels SET icon = 'B' WHERE id = 'b2222222-2222-2222-2222-222222222221';
UPDATE levels SET icon = 'E' WHERE id = 'b2222222-2222-2222-2222-222222222222';
UPDATE levels SET icon = 'C' WHERE id = 'b2222222-2222-2222-2222-222222222223';
UPDATE levels SET icon = 'I' WHERE id = 'b2222222-2222-2222-2222-222222222224';

