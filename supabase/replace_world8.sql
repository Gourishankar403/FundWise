-- ============================================
-- REPLACE WORLD 8: READING FUND DOCUMENTS
-- Complete replacement SQL
-- ============================================

-- Step 1: Delete existing World 8 data (CASCADE will handle related records)
DELETE FROM worlds 
WHERE id = 'a8888888-8888-8888-8888-888888888888'
   OR name = 'reading_fund_documents';

-- Step 2: Insert new World 8 with updated description
INSERT INTO worlds (id, name, display_name, description, icon, color, background_color, order_index, required_xp) VALUES
  ('a8888888-8888-8888-8888-888888888888', 'reading_fund_documents', 'Reading Fund Documents', '🦊 The document is not there to confuse you. It is there to protect you. — Feel confident opening and understanding mutual fund documents, knowing what matters and what doesn''t', '📄', '#2196F3', '#E3F2FD', 8, 700);

-- Step 3: Insert 6 Levels for World 8
INSERT INTO levels (id, world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward, passing_score) VALUES
  -- Level 1: Why Fund Documents Exist — The Trust Foundation
  ('b8888888-1111-1111-1111-111111111111', 'a8888888-8888-8888-8888-888888888888', 'why_documents_exist', 'Why Documents Exist', 'The Trust Foundation — Understanding why fund documents exist and their role', '📖', 1, 'easy', 25, 15, 70),
  
  -- Level 2: The Key Documents — What Actually Matters
  ('b8888888-1111-1111-1111-111111111112', 'a8888888-8888-8888-8888-888888888888', 'key_documents', 'Key Documents', 'What Actually Matters — Understanding SID, KIM, SAI, Factsheet, and Annual Report', '📋', 2, 'medium', 30, 20, 70),
  
  -- Level 3: Understanding Investment Objective — The Contract
  ('b8888888-1111-1111-1111-111111111113', 'a8888888-8888-8888-8888-888888888888', 'investment_objective', 'Investment Objective', 'The Contract — Understanding investment objective, asset allocation, and benchmark', '🎯', 3, 'medium', 30, 20, 70),
  
  -- Level 4: Risk Factors — The Section Most People Skip
  ('b8888888-1111-1111-1111-111111111114', 'a8888888-8888-8888-8888-888888888888', 'risk_factors', 'Risk Factors', 'The Section Most People Skip — Understanding risk disclosure and riskometer', '⚠️', 4, 'hard', 50, 30, 75),
  
  -- Level 5: Fees, Loads & Other Critical Sections
  ('b8888888-1111-1111-1111-111111111115', 'a8888888-8888-8888-8888-888888888888', 'fees_loads', 'Fees & Loads', 'Other Critical Sections — Understanding expense ratio, exit load, minimum investment, and taxation', '💰', 5, 'hard', 50, 30, 75),
  
  -- Level 6: How to Read Smartly — Not Everything, Just What Matters
  ('b8888888-1111-1111-1111-111111111116', 'a8888888-8888-8888-8888-888888888888', 'read_smartly', 'Read Smartly', 'Not Everything, Just What Matters — Understanding how to focus on essential sections', '🧠', 6, 'hard', 50, 30, 75);

-- ============================================
-- LEVEL 1: WHY DOCUMENTS EXIST - QUESTIONS
-- ============================================

-- Q1: MCQ - Why documents exist
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000001', 'b8888888-1111-1111-1111-111111111111', 'mcq',
   'Mutual fund documents are written to:',
   NULL,
   '[{"id": "a", "text": "Confuse investors"}, {"id": "b", "text": "Protect investors"}, {"id": "c", "text": "Impress investors"}, {"id": "d", "text": "Hide information"}]',
   'b',
   'Mutual fund documents are not written to impress you. They are written to protect you. Every investor deserves full information before investing.',
   1, 10);

-- Q2: MCQ - Trust should come from
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000002', 'b8888888-1111-1111-1111-111111111111', 'mcq',
   'Trust in finance should come from:',
   NULL,
   '[{"id": "a", "text": "Advertisements and influencers"}, {"id": "b", "text": "Disclosure and documents"}, {"id": "c", "text": "Friends only"}, {"id": "d", "text": "Popularity"}]',
   'b',
   'Trust should not come from advertisements, influencers, or friends. It should come from disclosure. Fund documents provide this disclosure.',
   2, 10);

-- Q3: MCQ - SEBI requires disclosure
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000003', 'b8888888-1111-1111-1111-111111111111', 'mcq',
   'SEBI requires mutual funds to disclose:',
   NULL,
   '[{"id": "a", "text": "Strategy, risks, costs, portfolio structure, investment limits"}, {"id": "b", "text": "Nothing"}, {"id": "c", "text": "Only returns"}, {"id": "d", "text": "Only NAV"}]',
   'a',
   'SEBI requires mutual funds to disclose strategy, risks, costs, portfolio structure, and investment limits. This prevents hidden surprises.',
   3, 10);

-- Q4: MCQ - Documents prevent
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000004', 'b8888888-1111-1111-1111-111111111111', 'mcq',
   'Fund documents prevent:',
   NULL,
   '[{"id": "a", "text": "Hidden surprises and misuse"}, {"id": "b", "text": "Returns"}, {"id": "c", "text": "Transparency"}, {"id": "d", "text": "Investing"}]',
   'a',
   'Without documents, misuse would be easy. With documents, everything must be declared. This prevents hidden surprises.',
   4, 10);

-- Q5: MCQ - How to see documents
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000005', 'b8888888-1111-1111-1111-111111111111', 'mcq',
   'You should see fund documents as:',
   NULL,
   '[{"id": "a", "text": "Complicated paperwork"}, {"id": "b", "text": "Safety manuals, investment contracts, transparency tools"}, {"id": "c", "text": "Unnecessary"}, {"id": "d", "text": "Optional"}]',
   'b',
   'Stop seeing documents as complicated. Start seeing them as safety manuals, investment contracts, and transparency tools. They exist so you can invest confidently.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000006', 'b8888888-1111-1111-1111-111111111111', 'fill_blank',
   'Complete the sentence:',
   'Fund documents exist so that every investor deserves full ___blank___ before investing.',
   '["Confusion", "Information", "Risk", "Cost"]',
   'Information',
   'Every investor deserves full information before investing, not after. Fund documents provide this disclosure.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000007', 'b8888888-1111-1111-1111-111111111111', 'matching',
   'Match the concept with its purpose:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Fund documents", "right": "Protect investors"},
     {"id": "2", "left": "Trust", "right": "Comes from disclosure"},
     {"id": "3", "left": "SEBI", "right": "Requires disclosure"},
     {"id": "4", "left": "Documents", "right": "Prevent misuse"}
   ]',
   'Understanding these concepts helps you appreciate why documents exist.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000008', 'b8888888-1111-1111-1111-111111111111', 'true_false',
   'Fund documents are written to confuse investors.',
   'false',
   'Fund documents are not written to confuse or impress you. They are written to protect you and provide transparency.',
   8, 10);

-- Q9: Swipe Yes/No - Documents protect investors
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000009', 'b8888888-1111-1111-1111-111111111111', 'swipe_yes_no',
   'Fund documents exist to protect investors.',
   'yes',
   'Fund documents are written to protect investors. They provide disclosure and transparency, preventing hidden surprises.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000010', 'b8888888-1111-1111-1111-111111111111', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Documents protect investors"}, {"id": "b", "text": "Documents are written to confuse"}, {"id": "c", "text": "SEBI requires disclosure"}, {"id": "d", "text": "Documents prevent misuse"}]',
   'b',
   'Documents are not written to confuse. They are written to protect investors and provide transparency.',
   10, 15);

-- Q11: Myth or Fact - Documents are unnecessary
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000011', 'b8888888-1111-1111-1111-111111111111', 'myth_fact',
   'Fund documents are unnecessary and can be skipped.',
   'Is this a myth or fact?',
   'myth',
   'Fund documents are essential. They protect investors, provide transparency, and prevent misuse. Every investor deserves full information before investing.',
   11, 10);

-- Q12: Myth or Fact - Documents provide transparency
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0001-0001-0001-000000000012', 'b8888888-1111-1111-1111-111111111111', 'myth_fact',
   'Fund documents provide transparency and disclosure.',
   'Is this a myth or fact?',
   'fact',
   'Fund documents provide transparency by disclosing strategy, risks, costs, portfolio structure, and investment limits.',
   12, 10);

-- ============================================
-- LEVEL 2: KEY DOCUMENTS - QUESTIONS
-- ============================================

-- Q1: MCQ - What is SID
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000001', 'b8888888-1111-1111-1111-111111111112', 'mcq',
   'Scheme Information Document (SID) is:',
   NULL,
   '[{"id": "a", "text": "The most detailed document containing investment objective, asset allocation, risk factors, strategy, benchmark, fees"}, {"id": "b", "text": "A simple summary"}, {"id": "c", "text": "Only about returns"}, {"id": "d", "text": "Optional"}]',
   'a',
   'SID is the most detailed document. It contains investment objective, asset allocation pattern, risk factors, investment strategy, benchmark index, fees and expenses, and exit load details. Think of it as the blueprint of the fund.',
   1, 10);

-- Q2: MCQ - What is KIM
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000002', 'b8888888-1111-1111-1111-111111111112', 'mcq',
   'Key Information Memorandum (KIM) is:',
   NULL,
   '[{"id": "a", "text": "The simplified summary of SID"}, {"id": "b", "text": "The most detailed document"}, {"id": "c", "text": "Only about returns"}, {"id": "d", "text": "Not important"}]',
   'a',
   'KIM is the simplified summary. If SID is 100 pages, KIM is the condensed version. It highlights objective, risk level, expense ratio, load structure, and minimum investment. For beginners, KIM is often the best starting point.',
   2, 10);

-- Q3: MCQ - What is SAI
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000003', 'b8888888-1111-1111-1111-111111111112', 'mcq',
   'Statement of Additional Information (SAI) explains:',
   NULL,
   '[{"id": "a", "text": "AMC details, sponsor information, trustee structure, operational framework"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'SAI explains AMC details, sponsor information, trustee structure, and operational framework. It focuses more on the fund house structure.',
   3, 10);

-- Q4: MCQ - What is Factsheet
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000004', 'b8888888-1111-1111-1111-111111111112', 'mcq',
   'Factsheet shows:',
   NULL,
   '[{"id": "a", "text": "Portfolio holdings, sector allocation, past performance, risk metrics"}, {"id": "b", "text": "Only future returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Factsheet is not a regulatory document, but a periodic performance summary. It shows portfolio holdings, sector allocation, past performance, and risk metrics. This helps track ongoing progress.',
   4, 10);

-- Q5: MCQ - What is Annual Report
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000005', 'b8888888-1111-1111-1111-111111111112', 'mcq',
   'Annual Report includes:',
   NULL,
   '[{"id": "a", "text": "Detailed financial statements, auditor reports, portfolio disclosures, management commentary"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Annual report includes detailed financial statements, auditor reports, portfolio disclosures, and management commentary. It gives a deeper understanding of fund governance.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000006', 'b8888888-1111-1111-1111-111111111112', 'fill_blank',
   'Complete the sentence:',
   'Think of SID as the ___blank___ of the fund.',
   '["Summary", "Blueprint", "Report", "Factsheet"]',
   'Blueprint',
   'SID explains exactly how the fund intends to operate. Think of SID as the blueprint of the fund.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000007', 'b8888888-1111-1111-1111-111111111112', 'matching',
   'Match the document with its description:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "SID", "right": "Most detailed document"},
     {"id": "2", "left": "KIM", "right": "Simplified summary"},
     {"id": "3", "left": "SAI", "right": "Fund house structure"},
     {"id": "4", "left": "Factsheet", "right": "Periodic performance summary"}
   ]',
   'Understanding these documents helps you navigate fund information.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000008', 'b8888888-1111-1111-1111-111111111112', 'true_false',
   'Factsheet is a regulatory document.',
   'false',
   'Factsheet is not a regulatory document, but a periodic performance summary showing portfolio holdings, sector allocation, past performance, and risk metrics.',
   8, 10);

-- Q9: Swipe Yes/No - KIM is best for beginners
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000009', 'b8888888-1111-1111-1111-111111111112', 'swipe_yes_no',
   'KIM is often the best starting point for beginners.',
   'yes',
   'KIM is the simplified summary of SID. It highlights key information like objective, risk level, expense ratio, load structure, and minimum investment. For beginners, KIM is often the best starting point.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000010', 'b8888888-1111-1111-1111-111111111112', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "SID is the most detailed document"}, {"id": "b", "text": "KIM is only about returns"}, {"id": "c", "text": "SAI explains fund house structure"}, {"id": "d", "text": "Factsheet shows portfolio holdings"}]',
   'b',
   'KIM is the simplified summary highlighting objective, risk level, expense ratio, load structure, and minimum investment. It is not only about returns.',
   10, 15);

-- Q11: Myth or Fact - SID is blueprint
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000011', 'b8888888-1111-1111-1111-111111111112', 'myth_fact',
   'SID is the blueprint of the fund explaining how it intends to operate.',
   'Is this a myth or fact?',
   'fact',
   'SID is the most detailed document containing investment objective, asset allocation, risk factors, strategy, benchmark, fees, and exit load details. Think of it as the blueprint of the fund.',
   11, 10);

-- Q12: Myth or Fact - All documents same
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0002-0001-0001-000000000012', 'b8888888-1111-1111-1111-111111111112', 'myth_fact',
   'All fund documents serve the same purpose and contain the same information.',
   'Is this a myth or fact?',
   'myth',
   'Different documents serve different purposes. SID is detailed, KIM is simplified summary, SAI focuses on fund house structure, Factsheet shows periodic performance, and Annual Report provides deeper governance understanding.',
   12, 10);

-- ============================================
-- LEVEL 3: INVESTMENT OBJECTIVE - QUESTIONS
-- ============================================

-- Q1: MCQ - Investment objective is
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000001', 'b8888888-1111-1111-1111-111111111113', 'mcq',
   'Investment objective is:',
   NULL,
   '[{"id": "a", "text": "Marketing language"}, {"id": "b", "text": "A declared commitment defining asset type, time orientation, and risk nature"}, {"id": "c", "text": "Optional"}, {"id": "d", "text": "Only about returns"}]',
   'b',
   'Investment objective is not marketing. It is a declared commitment. Example: "To generate long-term capital appreciation by investing predominantly in equity" defines asset type, time orientation, and risk nature.',
   1, 10);

-- Q2: MCQ - Why objective is critical
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000002', 'b8888888-1111-1111-1111-111111111113', 'mcq',
   'Investment objective is critical because:',
   NULL,
   '[{"id": "a", "text": "It tells you what the fund is designed to do"}, {"id": "b", "text": "It guarantees returns"}, {"id": "c", "text": "It is optional"}, {"id": "d", "text": "It doesn''t matter"}]',
   'a',
   'Objective tells you what the fund is designed to do. If you choose a long-term equity fund for short-term emergency money, the problem is mismatch, not the fund.',
   2, 10);

-- Q3: MCQ - Asset allocation pattern shows
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000003', 'b8888888-1111-1111-1111-111111111113', 'mcq',
   'Asset allocation pattern shows:',
   NULL,
   '[{"id": "a", "text": "Minimum and maximum percentage in each asset class"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Asset allocation pattern shows minimum and maximum percentage in each asset class. Example: Equity 65-100%, Debt 0-35%. This range defines flexibility. The manager must operate within it.',
   3, 10);

-- Q4: MCQ - What benchmark shows
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000004', 'b8888888-1111-1111-1111-111111111113', 'mcq',
   'Benchmark shows:',
   NULL,
   '[{"id": "a", "text": "What the fund compares itself against"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Benchmark shows what the fund compares itself against. Example: Nifty 50 TRI, Sensex TRI. Benchmark is your measuring tool. Without benchmark, performance has no context.',
   4, 10);

-- Q5: MCQ - If fund deviates from objective
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000005', 'b8888888-1111-1111-1111-111111111113', 'mcq',
   'If a fund deviates significantly from its objective:',
   NULL,
   '[{"id": "a", "text": "It must disclose"}, {"id": "b", "text": "It doesn''t matter"}, {"id": "c", "text": "It is illegal"}, {"id": "d", "text": "It is optional"}]',
   'a',
   'Investment objective is a declared commitment. If a fund deviates significantly, it must disclose. This protects investors.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000006', 'b8888888-1111-1111-1111-111111111113', 'fill_blank',
   'Complete the sentence:',
   'Without ___blank___, performance has no context.',
   '["Returns", "Benchmark", "NAV", "Fees"]',
   'Benchmark',
   'Benchmark is your measuring tool. Without benchmark, performance has no context.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000007', 'b8888888-1111-1111-1111-111111111113', 'matching',
   'Match the concept with its purpose:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Investment objective", "right": "Declared commitment"},
     {"id": "2", "left": "Asset allocation", "right": "Defines flexibility"},
     {"id": "3", "left": "Benchmark", "right": "Measuring tool"},
     {"id": "4", "left": "Objective", "right": "Tells what fund is designed to do"}
   ]',
   'Understanding these concepts helps you understand the fund contract.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000008', 'b8888888-1111-1111-1111-111111111113', 'true_false',
   'Investment objective is just marketing language.',
   'false',
   'Investment objective is not marketing. It is a declared commitment that defines asset type, time orientation, and risk nature.',
   8, 10);

-- Q9: Swipe Yes/No - Objective defines fund purpose
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000009', 'b8888888-1111-1111-1111-111111111113', 'swipe_yes_no',
   'Investment objective tells you what the fund is designed to do.',
   'yes',
   'Objective tells you what the fund is designed to do. This helps you match the fund to your goals and avoid mismatch.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000010', 'b8888888-1111-1111-1111-111111111113', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Objective is a declared commitment"}, {"id": "b", "text": "Objective is just marketing"}, {"id": "c", "text": "Asset allocation defines flexibility"}, {"id": "d", "text": "Benchmark provides context"}]',
   'b',
   'Investment objective is not marketing. It is a declared commitment that defines asset type, time orientation, and risk nature.',
   10, 15);

-- Q11: Myth or Fact - Objective doesn't matter
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000011', 'b8888888-1111-1111-1111-111111111113', 'myth_fact',
   'Investment objective doesn''t matter when choosing funds.',
   'Is this a myth or fact?',
   'myth',
   'Investment objective is critical. It tells you what the fund is designed to do. Mismatch between objective and your goal leads to problems.',
   11, 10);

-- Q12: Myth or Fact - Benchmark provides context
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0003-0001-0001-000000000012', 'b8888888-1111-1111-1111-111111111113', 'myth_fact',
   'Benchmark provides context for performance evaluation.',
   'Is this a myth or fact?',
   'fact',
   'Benchmark shows what the fund compares itself against. Without benchmark, performance has no context. Benchmark is your measuring tool.',
   12, 10);

-- ============================================
-- LEVEL 4: RISK FACTORS - QUESTIONS
-- ============================================

-- Q1: MCQ - Why risk factors exist
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000001', 'b8888888-1111-1111-1111-111111111114', 'mcq',
   'Risk factors section exists to:',
   NULL,
   '[{"id": "a", "text": "Scare investors"}, {"id": "b", "text": "Warn, clarify, and set expectations"}, {"id": "c", "text": "Hide information"}, {"id": "d", "text": "Confuse investors"}]',
   'b',
   'Risk factors are not there to scare you. They are there to warn, clarify, and set expectations. Reading this prepares your mind.',
   1, 10);

-- Q2: MCQ - Risk factors describe
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000002', 'b8888888-1111-1111-1111-111111111114', 'mcq',
   'Risk factors section describes:',
   NULL,
   '[{"id": "a", "text": "Market risk, credit risk, liquidity risk, sector risk, interest rate risk"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Risk factors section describes market risk, credit risk, liquidity risk, sector risk, and interest rate risk. Reading this prepares your mind.',
   2, 10);

-- Q3: MCQ - Why reading risk builds confidence
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000003', 'b8888888-1111-1111-1111-111111111114', 'mcq',
   'Reading risk factors builds confidence because:',
   NULL,
   '[{"id": "a", "text": "Expectation reduces fear"}, {"id": "b", "text": "It guarantees returns"}, {"id": "c", "text": "It eliminates risk"}, {"id": "d", "text": "It doesn''t help"}]',
   'a',
   'When markets fall, investors panic because they feel surprised. But if you read risk factors earlier, nothing feels shocking. Expectation reduces fear.',
   3, 10);

-- Q4: MCQ - What is riskometer
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000004', 'b8888888-1111-1111-1111-111111111114', 'mcq',
   'Riskometer displays:',
   NULL,
  '[{"id": "a", "text": "Low, Moderate, High, Very High"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Mutual funds display riskometer showing Low, Moderate, High, Very High. This visual tool quickly communicates volatility expectation and simplifies risk communication.',
   4, 10);

-- Q5: MCQ - Risk means
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000005', 'b8888888-1111-1111-1111-111111111114', 'mcq',
   'Risk means:',
   NULL,
   '[{"id": "a", "text": "Variability, not guaranteed loss"}, {"id": "b", "text": "Guaranteed loss"}, {"id": "c", "text": "No variability"}, {"id": "d", "text": "Only returns"}]',
   'a',
   'Risk means variability, not guaranteed loss. Understanding this changes emotional response.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000006', 'b8888888-1111-1111-1111-111111111114', 'fill_blank',
   'Complete the sentence:',
   'Expectation reduces ___blank___.',
   '["Returns", "Fear", "Risk", "Cost"]',
   'Fear',
   'When markets fall, investors panic because they feel surprised. But if you read risk factors earlier, nothing feels shocking. Expectation reduces fear.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000007', 'b8888888-1111-1111-1111-111111111114', 'matching',
   'Match risk concepts:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Risk factors", "right": "Warn and clarify"},
     {"id": "2", "left": "Reading risk", "right": "Builds confidence"},
     {"id": "3", "left": "Riskometer", "right": "Visual risk tool"},
     {"id": "4", "left": "Risk", "right": "Variability, not loss"}
   ]',
   'Understanding these concepts helps you understand risk disclosure.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000008', 'b8888888-1111-1111-1111-111111111114', 'true_false',
   'Risk factors are there to scare investors.',
   'false',
   'Risk factors are not there to scare you. They are there to warn, clarify, and set expectations. Reading this prepares your mind.',
   8, 10);

-- Q9: Swipe Yes/No - Reading risk reduces panic
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000009', 'b8888888-1111-1111-1111-111111111114', 'swipe_yes_no',
   'Reading risk factors earlier reduces panic when markets fall.',
   'yes',
   'When markets fall, investors panic because they feel surprised. But if you read risk factors earlier, nothing feels shocking. Expectation reduces fear.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000010', 'b8888888-1111-1111-1111-111111111114', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Risk factors warn and clarify"}, {"id": "b", "text": "Risk factors are to scare investors"}, {"id": "c", "text": "Risk means variability"}, {"id": "d", "text": "Riskometer shows risk level"}]',
   'b',
   'Risk factors are not there to scare you. They are there to warn, clarify, and set expectations.',
   10, 15);

-- Q11: Myth or Fact - Risk section can be skipped
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000011', 'b8888888-1111-1111-1111-111111111114', 'myth_fact',
   'Risk factors section can be skipped as it is not important.',
   'Is this a myth or fact?',
   'myth',
   'Risk factors section is critical. It warns, clarifies, and sets expectations. Reading this prepares your mind and reduces panic when markets fall.',
   11, 10);

-- Q12: Myth or Fact - Risk means guaranteed loss
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0004-0001-0001-000000000012', 'b8888888-1111-1111-1111-111111111114', 'myth_fact',
   'Risk means variability, not guaranteed loss.',
   'Is this a myth or fact?',
   'fact',
   'Risk means variability, not guaranteed loss. Understanding this changes emotional response and helps you invest with confidence.',
   12, 10);

-- ============================================
-- LEVEL 5: FEES & LOADS - QUESTIONS
-- ============================================

-- Q1: MCQ - Expense ratio disclosure
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000001', 'b8888888-1111-1111-1111-111111111115', 'mcq',
   'Documents clearly state expense ratio:',
   NULL,
   '[{"id": "a", "text": "Current expense ratio and maximum permissible limit"}, {"id": "b", "text": "Only future expense ratio"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only returns"}]',
   'a',
   'Documents clearly state current expense ratio and maximum permissible limit. Transparency ensures no hidden charges.',
   1, 10);

-- Q2: MCQ - Exit load conditions explain
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000002', 'b8888888-1111-1111-1111-111111111115', 'mcq',
   'Exit load conditions explain:',
   NULL,
   '[{"id": "a", "text": "How long you must stay invested and what penalty applies for early exit"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Documents explain how long you must stay invested and what penalty applies for early exit. This prevents confusion during redemption.',
   2, 10);

-- Q3: MCQ - Minimum investment shows
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000003', 'b8888888-1111-1111-1111-111111111115', 'mcq',
   'Minimum investment section shows:',
   NULL,
   '[{"id": "a", "text": "Lump sum minimum and SIP minimum"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only fees"}]',
   'a',
   'Minimum investment section shows lump sum minimum and SIP minimum. This is important for beginners and helps plan affordability.',
   3, 10);

-- Q4: MCQ - Taxation note
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000004', 'b8888888-1111-1111-1111-111111111115', 'mcq',
   'Taxation note in documents:',
   NULL,
   '[{"id": "a", "text": "Mentions general tax rules and gives awareness"}, {"id": "b", "text": "Guarantees tax savings"}, {"id": "c", "text": "Only about returns"}, {"id": "d", "text": "Only about NAV"}]',
   'a',
   'Documents mention general tax rules, but detailed tax interpretation requires updated rules. Still, this section gives awareness.',
   4, 10);

-- Q5: MCQ - Funds can update
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000005', 'b8888888-1111-1111-1111-111111111115', 'mcq',
   'Funds can update:',
   NULL,
   '[{"id": "a", "text": "Expense ratio, exit load, strategy (with approval)"}, {"id": "b", "text": "Nothing"}, {"id": "c", "text": "Only returns"}, {"id": "d", "text": "Only NAV"}]',
   'a',
   'Funds can update expense ratio, exit load, and strategy (with approval). Documents explain how investors are informed. This protects rights.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000006', 'b8888888-1111-1111-1111-111111111115', 'fill_blank',
   'Complete the sentence:',
   'Transparency ensures no ___blank___ charges.',
   '["Visible", "Hidden", "Low", "High"]',
   'Hidden',
   'Documents clearly state expense ratio and other costs. Transparency ensures no hidden charges.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000007', 'b8888888-1111-1111-1111-111111111115', 'matching',
   'Match the section with its purpose:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Expense ratio", "right": "Current and maximum limit"},
     {"id": "2", "left": "Exit load", "right": "Early exit penalty"},
     {"id": "3", "left": "Minimum investment", "right": "Lump sum and SIP minimum"},
     {"id": "4", "left": "Taxation", "right": "General tax awareness"}
   ]',
   'Understanding these sections helps you understand costs and requirements.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000008', 'b8888888-1111-1111-1111-111111111115', 'true_false',
   'Documents hide expense ratio information.',
   'false',
   'Documents clearly state current expense ratio and maximum permissible limit. Transparency ensures no hidden charges.',
   8, 10);

-- Q9: Swipe Yes/No - Exit load prevents confusion
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000009', 'b8888888-1111-1111-1111-111111111115', 'swipe_yes_no',
   'Exit load conditions in documents prevent confusion during redemption.',
   'yes',
   'Documents explain how long you must stay invested and what penalty applies for early exit. This prevents confusion during redemption.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000010', 'b8888888-1111-1111-1111-111111111115', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Documents state expense ratio"}, {"id": "b", "text": "Documents hide costs"}, {"id": "c", "text": "Exit load conditions are explained"}, {"id": "d", "text": "Minimum investment is shown"}]',
   'b',
   'Documents clearly state expense ratio and other costs. Transparency ensures no hidden charges.',
   10, 15);

-- Q11: Myth or Fact - Documents hide costs
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000011', 'b8888888-1111-1111-1111-111111111115', 'myth_fact',
   'Documents hide cost information from investors.',
   'Is this a myth or fact?',
   'myth',
   'Documents clearly state expense ratio, exit load conditions, and other costs. Transparency ensures no hidden charges.',
   11, 10);

-- Q12: Myth or Fact - Documents protect rights
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0005-0001-0001-000000000012', 'b8888888-1111-1111-1111-111111111115', 'myth_fact',
   'Documents explain how investors are informed about changes, protecting their rights.',
   'Is this a myth or fact?',
   'fact',
   'Funds can update expense ratio, exit load, and strategy (with approval). Documents explain how investors are informed. This protects rights.',
   12, 10);

-- ============================================
-- LEVEL 6: READ SMARTLY - QUESTIONS
-- ============================================

-- Q1: MCQ - Essential sections to focus on
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000001', 'b8888888-1111-1111-1111-111111111116', 'mcq',
   'You only need to focus on essential sections like:',
   NULL,
   '[{"id": "a", "text": "Investment Objective, Asset Allocation, Risk Factors, Expense Ratio, Exit Load, Benchmark"}, {"id": "b", "text": "Everything in detail"}, {"id": "c", "text": "Nothing"}, {"id": "d", "text": "Only returns"}]',
   'a',
   'You don''t need to read everything. Focus on Investment Objective, Asset Allocation, Risk Factors, Expense Ratio, Exit Load, and Benchmark. These sections give 90% clarity.',
   1, 10);

-- Q2: MCQ - How to compare funds
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000002', 'b8888888-1111-1111-1111-111111111116', 'mcq',
   'Instead of asking "Which fund is best?", compare:',
   NULL,
   '[{"id": "a", "text": "Objective, cost, risk level, allocation flexibility"}, {"id": "b", "text": "Only returns"}, {"id": "c", "text": "Only NAV"}, {"id": "d", "text": "Only popularity"}]',
   'a',
   'Instead of asking "Which fund is best?", compare objective, cost, risk level, and allocation flexibility. Documents help you compare rationally.',
   2, 10);

-- Q3: MCQ - Reading documents empowers
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000003', 'b8888888-1111-1111-1111-111111111116', 'mcq',
   'When you read documents:',
   NULL,
   '[{"id": "a", "text": "You stop depending blindly on advice, make informed decisions, reduce regret"}, {"id": "b", "text": "You become confused"}, {"id": "c", "text": "You panic"}, {"id": "d", "text": "You ignore everything"}]',
   'a',
   'When you read documents, you stop depending blindly on advice, make informed decisions, and reduce regret. Knowledge reduces anxiety.',
   3, 10);

-- Q4: MCQ - Why documents exist
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000004', 'b8888888-1111-1111-1111-111111111116', 'mcq',
   'Documents exist so that:',
   NULL,
   '[{"id": "a", "text": "Nothing is hidden, nothing is secret, nothing surprises you later"}, {"id": "b", "text": "To confuse investors"}, {"id": "c", "text": "To hide information"}, {"id": "d", "text": "To impress investors"}]',
   'a',
   'Documents don''t exist to overwhelm you. They exist so that nothing is hidden, nothing is secret, nothing surprises you later.',
   4, 10);

-- Q5: MCQ - Reading transforms you
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000005', 'b8888888-1111-1111-1111-111111111116', 'mcq',
   'Understanding documents transforms you from:',
   NULL,
   '[{"id": "a", "text": "A follower into a conscious investor"}, {"id": "b", "text": "Confident to confused"}, {"id": "c", "text": "Informed to uninformed"}, {"id": "d", "text": "Smart to foolish"}]',
   'a',
   'Understanding documents transforms you from a follower into a conscious investor. Not to become an expert, but to become confident.',
   5, 10);

-- Q6: Fill in the blank
INSERT INTO level_questions (id, level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000006', 'b8888888-1111-1111-1111-111111111116', 'fill_blank',
   'Complete the sentence:',
   'Essential sections give ___blank___ clarity.',
   '["10%", "50%", "90%", "100%"]',
   '90%',
   'Focus on essential sections: Investment Objective, Asset Allocation, Risk Factors, Expense Ratio, Exit Load, and Benchmark. These sections give 90% clarity.',
   6, 10);

-- Q7: Match the following
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, matching_pairs, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000007', 'b8888888-1111-1111-1111-111111111116', 'matching',
   'Match the benefit with reading documents:',
   'Connect the pairs',
   '[
     {"id": "1", "left": "Reading documents", "right": "Reduces anxiety"},
     {"id": "2", "left": "Reading documents", "right": "Makes informed decisions"},
     {"id": "3", "left": "Reading documents", "right": "Prevents surprises"},
     {"id": "4", "left": "Understanding documents", "right": "Makes you conscious investor"}
   ]',
   'Understanding these benefits helps you appreciate reading documents.',
   7, 15);

-- Q8: True or False
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000008', 'b8888888-1111-1111-1111-111111111116', 'true_false',
   'You need to read every single word in fund documents.',
   'false',
   'You don''t need to read everything. Focus on essential sections: Investment Objective, Asset Allocation, Risk Factors, Expense Ratio, Exit Load, and Benchmark. These give 90% clarity.',
   8, 10);

-- Q9: Swipe Yes/No - Reading reduces anxiety
INSERT INTO level_questions (id, level_id, question_type, question_text, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000009', 'b8888888-1111-1111-1111-111111111116', 'swipe_yes_no',
   'Reading documents reduces anxiety and helps make informed decisions.',
   'yes',
   'When you read documents, you stop depending blindly on advice, make informed decisions, and reduce regret. Knowledge reduces anxiety.',
   9, 10);

-- Q10: Select Wrong
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, options, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000010', 'b8888888-1111-1111-1111-111111111116', 'select_wrong',
   'Select the WRONG statement:',
   'Pick the incorrect one',
   '[{"id": "a", "text": "Focus on essential sections"}, {"id": "b", "text": "Read every single word"}, {"id": "c", "text": "Compare funds using documents"}, {"id": "d", "text": "Reading reduces anxiety"}]',
   'b',
   'You don''t need to read everything. Focus on essential sections that give 90% clarity. You are not studying for an exam.',
   10, 15);

-- Q11: Myth or Fact - Must read everything
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000011', 'b8888888-1111-1111-1111-111111111116', 'myth_fact',
   'You must read every single word in fund documents to understand them.',
   'Is this a myth or fact?',
   'myth',
   'You don''t need to read everything. Focus on essential sections: Investment Objective, Asset Allocation, Risk Factors, Expense Ratio, Exit Load, and Benchmark. These give 90% clarity.',
   11, 10);

-- Q12: Myth or Fact - Documents prevent surprises
INSERT INTO level_questions (id, level_id, question_type, question_text, question_subtext, correct_answer, explanation, order_index, points) VALUES
  ('c8888888-0006-0001-0001-000000000012', 'b8888888-1111-1111-1111-111111111116', 'myth_fact',
   'Reading documents prevents surprises later.',
   'Is this a myth or fact?',
   'fact',
   'Documents exist so that nothing is hidden, nothing is secret, nothing surprises you later. Smart investors read at least the essential sections.',
   12, 10);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- SELECT COUNT(*) as level_count FROM levels WHERE world_id = 'a8888888-8888-8888-8888-888888888888';
-- SELECT COUNT(*) as question_count FROM level_questions WHERE level_id LIKE 'c8888888-%';
-- SELECT l.display_name, COUNT(lq.id) as question_count 
-- FROM levels l 
-- LEFT JOIN level_questions lq ON l.id = lq.level_id 
-- WHERE l.world_id = 'a8888888-8888-8888-8888-888888888888' 
-- GROUP BY l.id, l.display_name 
-- ORDER BY l.order_index;
