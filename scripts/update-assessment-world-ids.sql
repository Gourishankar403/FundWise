-- ============================================
-- UPDATE ASSESSMENT WORLD IDs
-- Run this after you have your actual world IDs
-- ============================================

-- Step 1: First, let's see your current world IDs
SELECT 
  id,
  name,
  display_name,
  order_index
FROM worlds 
WHERE is_active = true
ORDER BY order_index;

-- Step 2: Update assessment questions with your actual world IDs
-- Replace the UUIDs below with your actual world IDs from Step 1

-- World 1: Mutual Fund Basics
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-1-ID-HERE>' 
WHERE world_id = 'a1111111-1111-1111-1111-111111111111';

-- World 2: Benefits of Mutual Funds
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-2-ID-HERE>' 
WHERE world_id = 'a2222222-2222-2222-2222-222222222222';

-- World 4: Types of Mutual Funds
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-4-ID-HERE>' 
WHERE world_id = 'a4444444-4444-4444-4444-444444444444';

-- World 5: Active vs Passive & ETFs
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-5-ID-HERE>' 
WHERE world_id = 'a5555555-5555-5555-5555-555555555555';

-- World 6: Open-End vs Closed-End Funds
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-6-ID-HERE>' 
WHERE world_id = 'a6666666-6666-6666-6666-666666666666';

-- World 7: Fees & Expenses
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-7-ID-HERE>' 
WHERE world_id = 'a7777777-7777-7777-7777-777777777777';

-- World 8: Reading Fund Documents
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-8-ID-HERE>' 
WHERE world_id = 'a8888888-8888-8888-8888-888888888888';

-- World 9: How to Invest
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-9-ID-HERE>' 
WHERE world_id = 'a9999999-9999-9999-9999-999999999999';

-- World 10: Systematic Plans & Strategy
UPDATE assessment_questions 
SET world_id = '<YOUR-WORLD-10-ID-HERE>' 
WHERE world_id = 'a1010101-1010-1010-1010-101010101010';

-- Step 3: Verify the updates
SELECT 
  aq.id,
  w.display_name as world_name,
  aq.question_text,
  aq.order_index
FROM assessment_questions aq
JOIN worlds w ON aq.world_id = w.id
WHERE aq.is_active = true
ORDER BY aq.order_index;

-- Step 4: Check question count per world
SELECT 
  w.display_name as world_name,
  COUNT(aq.id) as question_count
FROM worlds w
LEFT JOIN assessment_questions aq ON w.id = aq.world_id AND aq.is_active = true
WHERE w.is_active = true
GROUP BY w.id, w.display_name
ORDER BY w.order_index;

-- Expected output:
-- World 1: 2 questions
-- World 2: 2 questions
-- World 4: 3 questions
-- World 5: 2 questions
-- World 6: 2 questions
-- World 7: 2 questions
-- World 8: 2 questions
-- World 9: 2 questions
-- World 10: 2 questions
-- Total: 19 questions
