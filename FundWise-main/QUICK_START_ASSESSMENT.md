# 🚀 Quick Start: Assessment System

## What You Get

A complete onboarding system that:
- Asks users about their experience level
- Runs a 19-question quiz covering all 10 worlds
- Uses AI-like scoring to predict the best starting world
- Automatically unlocks the recommended world and first level
- Shows beautiful results with personalized feedback

## Installation (5 Minutes)

### Step 1: Run Setup Script

```powershell
# Windows PowerShell
.\scripts\setup-assessment-system.ps1
```

You'll need:
- Your Supabase project reference ID
- Your database password

### Step 2: Update World IDs

The seed data uses placeholder UUIDs. Update them:

```sql
-- 1. Get your actual world IDs
SELECT id, name, order_index FROM worlds ORDER BY order_index;

-- 2. Update assessment questions (run this for each world)
UPDATE assessment_questions 
SET world_id = '<your-actual-world-1-id>' 
WHERE world_id = 'a1111111-1111-1111-1111-111111111111';

UPDATE assessment_questions 
SET world_id = '<your-actual-world-2-id>' 
WHERE world_id = 'a2222222-2222-2222-2222-222222222222';

-- Continue for worlds 4-10...
```

### Step 3: Test It

1. Run your app: `npm start`
2. Create a new account
3. You'll see the PreAssessment screen
4. Choose "Some Knowledge" or "Experienced"
5. Complete the quiz
6. See your personalized results!

## How It Works

### User Flow

```
New User Signs Up
    ↓
PreAssessment Screen
"What's your experience level?"
    ↓
    ├─→ Complete Beginner
    │   └─→ Skip quiz, start World 1
    │
    └─→ Some/Experienced
        └─→ Take 19-question quiz
            └─→ See results & recommended world
                └─→ Start learning!
```

### Scoring Logic

```javascript
// Each question tracks:
- Correct/Incorrect
- Time taken

// Scoring:
Correct answer = 1 point
Speed bonus:
  - Under 5 seconds: 1.2x multiplier
  - Under 10 seconds: 1.1x multiplier
  - Over 10 seconds: 1.0x multiplier

// World recommendation:
0-30%   → World 1 (Beginner)
31-50%  → World 2 (Some knowledge)
51-70%  → World 4 (Intermediate)
71-85%  → World 7 (Advanced)
86-100% → World 10 (Expert)
```

## Files Created

### Database
- `supabase/assessment_schema.sql` - Tables for assessments
- `supabase/assessment_seed.sql` - 19 curated questions

### Backend
- `supabase/functions/assess-user-level/index.ts` - Scoring algorithm

### Frontend
- `src/screens/PreAssessmentScreen.tsx` - Experience level selector
- `src/screens/AssessmentQuizScreen.tsx` - Interactive quiz
- `src/screens/AssessmentResultScreen.tsx` - Beautiful results

### Navigation
- Updated `src/navigation/types.ts` - New screen types
- Updated `App.tsx` - Added screens to stack
- Updated `src/screens/OnboardingScreen.tsx` - Navigate to assessment
- Updated `src/screens/EnhancedWelcomeScreen.tsx` - Navigate to assessment

## Customization

### Change Scoring Thresholds

Edit `supabase/functions/assess-user-level/index.ts`:

```typescript
// Line ~90
if (overallScore <= 30) {
  recommendedWorldIndex = 0; // Change this
} else if (overallScore <= 50) {
  recommendedWorldIndex = 1; // Change this
}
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
  'Your new question?',
  '[{"id": "a", "text": "Option A"}, {"id": "b", "text": "Option B"}]',
  'a',
  'Why this is correct',
  2,
  20
);
```

### Change UI Colors

Edit the screen files:
- `PreAssessmentScreen.tsx` - Line ~150+ (styles)
- `AssessmentQuizScreen.tsx` - Line ~250+ (styles)
- `AssessmentResultScreen.tsx` - Line ~200+ (styles)

## Troubleshooting

### "No questions available"

```sql
-- Check if questions exist
SELECT COUNT(*) FROM assessment_questions WHERE is_active = true;

-- Should return 19
```

### Edge function error

```bash
# Check logs
supabase functions logs assess-user-level

# Test locally
supabase functions serve assess-user-level
```

### World not unlocking

```sql
-- Check user progress
SELECT * FROM user_world_progress WHERE user_id = '<user-id>';

-- Manually unlock if needed
INSERT INTO user_world_progress (user_id, world_id, unlocked, unlocked_at)
VALUES ('<user-id>', '<world-id>', true, NOW());
```

## Testing Checklist

- [ ] New user can sign up
- [ ] PreAssessment screen appears
- [ ] "Complete Beginner" skips quiz and starts World 1
- [ ] "Some/Experienced" shows quiz
- [ ] Quiz shows 19 questions
- [ ] Progress bar updates
- [ ] Explanations show after each answer
- [ ] Results screen shows scores
- [ ] Recommended world is displayed
- [ ] User is navigated to Worlds screen
- [ ] Recommended world is unlocked
- [ ] First level of world is unlocked

## Support

Check the full documentation: `ASSESSMENT_SYSTEM.md`

## What's Next?

After setup, you can:
1. Customize the questions for your content
2. Adjust scoring thresholds
3. Add more worlds to the assessment
4. Implement retake functionality
5. Add analytics tracking

---

Built for FundLingo 🦊
