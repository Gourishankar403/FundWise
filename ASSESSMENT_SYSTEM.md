# 🎯 FundLingo Assessment System

## Overview

The Assessment System is an intelligent onboarding feature that predicts which world/level a user should start from based on their existing knowledge of mutual funds and investing. It uses a quiz-based approach with a scoring algorithm to personalize the learning journey.

## Architecture

### 1. Database Schema (`supabase/assessment_schema.sql`)

#### Tables Created:

**`user_assessments`**
- Stores completed assessment results
- Fields: user_id, answers (JSONB), world_scores (JSONB), overall_score, recommended_world_id
- Tracks when assessment was completed

**`assessment_questions`**
- Curated questions from all worlds for the onboarding quiz
- 2-3 questions per world (19 total questions covering 10 worlds)
- Fields: world_id, question_type, question_text, options, correct_answer, explanation, difficulty

### 2. Seed Data (`supabase/assessment_seed.sql`)

Pre-populated with 19 carefully selected questions covering:
- World 1: Mutual Fund Basics (2 questions)
- World 2: Benefits of Mutual Funds (2 questions)
- World 4: Types of Mutual Funds (3 questions)
- World 5: Active vs Passive & ETFs (2 questions)
- World 6: Open-End vs Closed-End Funds (2 questions)
- World 7: Fees & Expenses (2 questions)
- World 8: Reading Fund Documents (2 questions)
- World 9: How to Invest (2 questions)
- World 10: Systematic Plans & Strategy (2 questions)

### 3. Edge Function (`supabase/functions/assess-user-level/index.ts`)

**Scoring Algorithm:**
```
For each answer:
- Correct answer = 1 point
- Speed bonus: 
  - < 5 seconds = 1.2x multiplier
  - < 10 seconds = 1.1x multiplier
  - > 10 seconds = 1.0x multiplier

World Score = (correct_count / total_count) * 100
Overall Score = Average of all world scores

Recommendation Logic:
- 0-30%: Start at World 1 (Complete Beginner)
- 31-50%: Start at World 2 (Some Knowledge)
- 51-70%: Start at World 4 (Intermediate)
- 71-85%: Start at World 7 (Advanced)
- 86-100%: Start at World 10 (Expert)
```

**Actions Performed:**
1. Calculates scores per world and overall
2. Determines recommended starting world
3. Stores assessment result in database
4. Unlocks recommended world for user
5. Unlocks first level of recommended world
6. Returns personalized message and results

### 4. React Native Screens

#### `PreAssessmentScreen.tsx`
- First screen after signup
- Asks user about their experience level
- Options:
  - 🌱 Complete Beginner → Skip quiz, start World 1
  - 🌿 Some Knowledge → Take assessment quiz
  - 🚀 Experienced → Take assessment quiz

#### `AssessmentQuizScreen.tsx`
- Interactive quiz interface
- Features:
  - Progress bar showing completion
  - Timer tracking per question
  - Immediate feedback with explanations
  - Smooth animations between questions
  - Mascot guidance (Professor Finny)
- Submits answers to edge function on completion

#### `AssessmentResultScreen.tsx`
- Beautiful results display
- Shows:
  - Overall score with circular progress
  - Recommended starting world
  - Breakdown of scores per world
  - Personalized message based on performance
  - Visual insights about learning path
- CTA button to start learning journey

### 5. Navigation Flow

```
Welcome Screen (New User)
    ↓
Sign Up
    ↓
PreAssessment Screen
    ↓
    ├─→ Complete Beginner → Worlds Screen (World 1 unlocked)
    │
    └─→ Some/Experienced → AssessmentQuiz Screen
                              ↓
                         AssessmentResult Screen
                              ↓
                         Worlds Screen (Recommended world unlocked)
```

## Setup Instructions

### 1. Run Database Migrations

```bash
# Connect to your Supabase project
psql -h <your-supabase-host> -U postgres -d postgres

# Run schema
\i supabase/assessment_schema.sql

# Run seed data
\i supabase/assessment_seed.sql
```

### 2. Deploy Edge Function

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref <your-project-ref>

# Deploy the function
supabase functions deploy assess-user-level

# Set environment variables (if needed)
supabase secrets set SUPABASE_URL=<your-url>
supabase secrets set SUPABASE_ANON_KEY=<your-key>
```

### 3. Update World IDs in Seed Data

The seed data uses placeholder UUIDs. Update them to match your actual world IDs:

```sql
-- Get your world IDs
SELECT id, name, display_name, order_index FROM worlds ORDER BY order_index;

-- Update assessment_questions with correct world_ids
UPDATE assessment_questions 
SET world_id = '<actual-world-1-id>' 
WHERE world_id = 'a1111111-1111-1111-1111-111111111111';

-- Repeat for all worlds
```

### 4. Test the System

1. Create a new user account
2. Complete the assessment quiz
3. Verify:
   - Assessment is stored in `user_assessments` table
   - Recommended world is unlocked in `user_world_progress`
   - First level is unlocked in `user_level_progress`
   - User is navigated to correct starting point

## Customization

### Adjust Scoring Thresholds

Edit `supabase/functions/assess-user-level/index.ts`:

```typescript
if (overallScore <= 30) {
  recommendedWorldIndex = 0; // Change starting world
} else if (overallScore <= 50) {
  recommendedWorldIndex = 1;
}
// ... etc
```

### Add More Questions

Edit `supabase/assessment_seed.sql`:

```sql
INSERT INTO assessment_questions (
  id, world_id, question_type, question_text, 
  options, correct_answer, explanation, difficulty, order_index
) VALUES (
  uuid_generate_v4(),
  '<world-id>',
  'mcq',
  'Your question text?',
  '[{"id": "a", "text": "Option A"}, {"id": "b", "text": "Option B"}]',
  'a',
  'Explanation text',
  2,
  20
);
```

### Customize Messages

Edit the `getPersonalizedMessage()` function in the edge function:

```typescript
function getPersonalizedMessage(score: number): string {
  if (score <= 30) {
    return "Your custom message for beginners";
  }
  // ... etc
}
```

## Features

✅ Intelligent skill assessment
✅ Personalized learning path
✅ Speed-based scoring (rewards quick, confident answers)
✅ Immediate feedback with explanations
✅ Beautiful UI with animations
✅ Mascot guidance throughout
✅ Detailed results breakdown
✅ Automatic world/level unlocking
✅ Skip option for complete beginners
✅ Persistent assessment history

## Future Enhancements

- [ ] Adaptive quiz (adjust difficulty based on answers)
- [ ] Retake assessment option
- [ ] Compare scores with other users
- [ ] Achievement badges for assessment completion
- [ ] Export assessment report as PDF
- [ ] Multi-language support
- [ ] Voice-based quiz option
- [ ] Analytics dashboard for admins

## Troubleshooting

### Edge Function Not Working

```bash
# Check function logs
supabase functions logs assess-user-level

# Test locally
supabase functions serve assess-user-level
```

### Questions Not Loading

```sql
-- Verify questions exist
SELECT COUNT(*) FROM assessment_questions WHERE is_active = true;

-- Check RLS policies
SELECT * FROM pg_policies WHERE tablename = 'assessment_questions';
```

### World Not Unlocking

```sql
-- Check user progress
SELECT * FROM user_world_progress WHERE user_id = '<user-id>';
SELECT * FROM user_level_progress WHERE user_id = '<user-id>';

-- Manually unlock if needed
INSERT INTO user_world_progress (user_id, world_id, unlocked, unlocked_at)
VALUES ('<user-id>', '<world-id>', true, NOW());
```

## Credits

Built with ❤️ for FundLingo
- React Native + Expo
- Supabase (Database + Edge Functions)
- TypeScript
- Expo Linear Gradient

---

**Note:** This is an educational tool. The assessment provides recommendations but users can always explore any world at any time.
