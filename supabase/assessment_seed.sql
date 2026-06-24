-- ============================================
-- ASSESSMENT QUESTIONS SEED DATA
-- Curated questions from each world for onboarding quiz
-- 2-3 questions per world to assess knowledge level
-- ============================================

-- World 1: Mutual Fund Basics (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000001-0001-0001-0001-000000000001', 'a1111111-1111-1111-1111-111111111111', 'mcq',
   'What is a mutual fund?',
   '[{"id": "a", "text": "A type of bank account"}, {"id": "b", "text": "A pooled investment managed by professionals"}, {"id": "c", "text": "A government bond"}, {"id": "d", "text": "A stock trading platform"}]',
   'b',
   'Mutual funds pool money from multiple investors and are managed by professional fund managers.',
   1, 1);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000001-0001-0001-0001-000000000002', 'a1111111-1111-1111-1111-111111111111', 'mcq',
   'What does NAV stand for?',
   '[{"id": "a", "text": "National Asset Value"}, {"id": "b", "text": "Net Asset Value"}, {"id": "c", "text": "New Account Verification"}, {"id": "d", "text": "Non-Active Value"}]',
   'b',
   'NAV (Net Asset Value) is the per-unit price of a mutual fund.',
   2, 2);

-- World 2: Benefits of Mutual Funds (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000002-0002-0002-0002-000000000001', 'a2222222-2222-2222-2222-222222222222', 'mcq',
   'What is the main benefit of diversification in mutual funds?',
   '[{"id": "a", "text": "Higher guaranteed returns"}, {"id": "b", "text": "Reduced risk by spreading investments"}, {"id": "c", "text": "No fees"}, {"id": "d", "text": "Daily profits"}]',
   'b',
   'Diversification spreads your money across different assets, reducing overall risk.',
   2, 3);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000002-0002-0002-0002-000000000002', 'a2222222-2222-2222-2222-222222222222', 'mcq',
   'Can you start investing in mutual funds with a small amount?',
   '[{"id": "a", "text": "No, minimum is ₹1 lakh"}, {"id": "b", "text": "Yes, you can start with as little as ₹500"}, {"id": "c", "text": "Only if you are rich"}, {"id": "d", "text": "Only through banks"}]',
   'b',
   'Mutual funds are accessible to everyone - you can start with as little as ₹500 through SIP.',
   1, 4);

-- World 4: Types of Mutual Funds (3 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000004-0004-0004-0004-000000000001', 'a4444444-4444-4444-4444-444444444444', 'mcq',
   'Which type of mutual fund invests primarily in stocks?',
   '[{"id": "a", "text": "Debt funds"}, {"id": "b", "text": "Equity funds"}, {"id": "c", "text": "Liquid funds"}, {"id": "d", "text": "Gold funds"}]',
   'b',
   'Equity funds invest primarily in company stocks and aim for capital appreciation.',
   2, 5);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000004-0004-0004-0004-000000000002', 'a4444444-4444-4444-4444-444444444444', 'mcq',
   'What are debt funds best suited for?',
   '[{"id": "a", "text": "High risk, high return"}, {"id": "b", "text": "Stable income with lower risk"}, {"id": "c", "text": "Day trading"}, {"id": "d", "text": "Buying property"}]',
   'b',
   'Debt funds invest in bonds and fixed-income securities, offering stable returns with lower risk.',
   2, 6);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000004-0004-0004-0004-000000000003', 'a4444444-4444-4444-4444-444444444444', 'mcq',
   'What is a hybrid fund?',
   '[{"id": "a", "text": "Only invests in technology"}, {"id": "b", "text": "Mixes equity and debt investments"}, {"id": "c", "text": "Only for senior citizens"}, {"id": "d", "text": "A type of insurance"}]',
   'b',
   'Hybrid funds invest in both equity and debt, balancing risk and returns.',
   3, 7);

-- World 5: Active vs Passive & ETFs (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000005-0005-0005-0005-000000000001', 'a5555555-5555-5555-5555-555555555555', 'mcq',
   'What is the main difference between active and passive funds?',
   '[{"id": "a", "text": "Active funds try to beat the market, passive funds track an index"}, {"id": "b", "text": "Active funds are cheaper"}, {"id": "c", "text": "Passive funds guarantee profits"}, {"id": "d", "text": "No difference"}]',
   'a',
   'Active funds have managers making decisions to beat the market, while passive funds simply track an index.',
   3, 8);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000005-0005-0005-0005-000000000002', 'a5555555-5555-5555-5555-555555555555', 'mcq',
   'What does ETF stand for?',
   '[{"id": "a", "text": "Electronic Trading Fund"}, {"id": "b", "text": "Exchange Traded Fund"}, {"id": "c", "text": "Equity Transfer Fund"}, {"id": "d", "text": "Extra Tax Fund"}]',
   'b',
   'ETF stands for Exchange Traded Fund - they trade on stock exchanges like stocks.',
   3, 9);

-- World 6: Open-End vs Closed-End Funds (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000006-0006-0006-0006-000000000001', 'a6666666-6666-6666-6666-666666666666', 'mcq',
   'Can you buy or sell open-ended mutual funds anytime?',
   '[{"id": "a", "text": "Yes, on any business day"}, {"id": "b", "text": "No, only during IPO"}, {"id": "c", "text": "Only on stock exchanges"}, {"id": "d", "text": "Only once a year"}]',
   'a',
   'Open-ended funds allow you to buy or redeem units on any business day at NAV.',
   3, 10);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000006-0006-0006-0006-000000000002', 'a6666666-6666-6666-6666-666666666666', 'mcq',
   'What is a key feature of closed-end funds?',
   '[{"id": "a", "text": "Unlimited units"}, {"id": "b", "text": "Fixed number of units, traded on exchanges"}, {"id": "c", "text": "No lock-in period"}, {"id": "d", "text": "Guaranteed returns"}]',
   'b',
   'Closed-end funds have a fixed number of units and trade on stock exchanges.',
   4, 11);

-- World 7: Fees & Expenses (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000007-0007-0007-0007-000000000001', 'a7777777-7777-7777-7777-777777777777', 'mcq',
   'What is an expense ratio?',
   '[{"id": "a", "text": "Your personal expenses"}, {"id": "b", "text": "Annual fee charged by the fund as % of assets"}, {"id": "c", "text": "Entry load"}, {"id": "d", "text": "Brokerage fee"}]',
   'b',
   'Expense ratio is the annual fee charged by the fund for managing your money, expressed as a percentage.',
   3, 12);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000007-0007-0007-0007-000000000002', 'a7777777-7777-7777-7777-777777777777', 'mcq',
   'What is an exit load?',
   '[{"id": "a", "text": "Fee for entering the fund"}, {"id": "b", "text": "Fee charged when you redeem units before a certain period"}, {"id": "c", "text": "Annual management fee"}, {"id": "d", "text": "Tax on profits"}]',
   'b',
   'Exit load is a fee charged when you redeem your investment before a specified period.',
   3, 13);

-- World 8: Reading Fund Documents (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000008-0008-0008-0008-000000000001', 'a8888888-8888-8888-8888-888888888888', 'mcq',
   'What document provides detailed information about a mutual fund scheme?',
   '[{"id": "a", "text": "Bank statement"}, {"id": "b", "text": "Scheme Information Document (SID)"}, {"id": "c", "text": "Tax return"}, {"id": "d", "text": "Aadhaar card"}]',
   'b',
   'The Scheme Information Document (SID) contains all details about the fund''s objectives, strategy, and risks.',
   4, 14);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000008-0008-0008-0008-000000000002', 'a8888888-8888-8888-8888-888888888888', 'mcq',
   'What does a fund factsheet typically show?',
   '[{"id": "a", "text": "Only the fund manager''s photo"}, {"id": "b", "text": "Performance, holdings, and key metrics"}, {"id": "c", "text": "Your personal investment"}, {"id": "d", "text": "Future guaranteed returns"}]',
   'b',
   'A factsheet provides a snapshot of the fund''s performance, top holdings, and important metrics.',
   4, 15);

-- World 9: How to Invest (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000009-0009-0009-0009-000000000001', 'a9999999-9999-9999-9999-999999999999', 'mcq',
   'What is SIP?',
   '[{"id": "a", "text": "Single Investment Plan"}, {"id": "b", "text": "Systematic Investment Plan"}, {"id": "c", "text": "Stock Investment Portfolio"}, {"id": "d", "text": "Savings Insurance Policy"}]',
   'b',
   'SIP (Systematic Investment Plan) allows you to invest a fixed amount regularly in mutual funds.',
   2, 16);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000009-0009-0009-0009-000000000002', 'a9999999-9999-9999-9999-999999999999', 'mcq',
   'What is KYC in mutual fund investment?',
   '[{"id": "a", "text": "Keep Your Cash"}, {"id": "b", "text": "Know Your Customer - identity verification"}, {"id": "c", "text": "Key Yearly Calculation"}, {"id": "d", "text": "Kilo Yield Certificate"}]',
   'b',
   'KYC (Know Your Customer) is a one-time identity verification process required for investing.',
   3, 17);

-- World 10: Systematic Plans & Strategy (2 questions)
INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000010-0010-0010-0010-000000000001', 'a1010101-1010-1010-1010-101010101010', 'mcq',
   'What is rupee cost averaging?',
   '[{"id": "a", "text": "Buying at the lowest price only"}, {"id": "b", "text": "Investing fixed amounts regularly, averaging out market fluctuations"}, {"id": "c", "text": "Converting rupees to dollars"}, {"id": "d", "text": "Calculating average expenses"}]',
   'b',
   'Rupee cost averaging means investing regularly regardless of market conditions, which averages out your purchase price.',
   4, 18);

INSERT INTO assessment_questions (id, world_id, question_type, question_text, options, correct_answer, explanation, difficulty, order_index) VALUES
  ('d0000010-0010-0010-0010-000000000002', 'a1010101-1010-1010-1010-101010101010', 'mcq',
   'What is SWP?',
   '[{"id": "a", "text": "Systematic Withdrawal Plan"}, {"id": "b", "text": "Stock Wealth Portfolio"}, {"id": "c", "text": "Savings With Profit"}, {"id": "d", "text": "Special Wealth Program"}]',
   'a',
   'SWP (Systematic Withdrawal Plan) allows you to withdraw a fixed amount regularly from your mutual fund investment.',
   4, 19);
