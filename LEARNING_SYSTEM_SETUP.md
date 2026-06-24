# FundLingo Learning System - Duolingo-Style Setup

## Overview

This document explains how to set up the complete Duolingo-style learning system with:
- **Worlds** (Learning categories like "Mutual Funds 101", "Stock Market")
- **Levels** (Individual lessons within each world)
- **Questions** (Multiple question types: MCQ, Matching, True/False, Fill-in-Blank, Ordering)

## Database Setup

### Step 1: Run the Learning Schema SQL

Go to your **Supabase Dashboard** → **SQL Editor** and run the contents of:

```
supabase/learning_schema.sql
```

This creates the following tables:
- `worlds` - Learning worlds/categories
- `levels` - Levels within each world
- `level_questions` - Questions for each level
- `user_world_progress` - User progress per world
- `user_level_progress` - User progress per level
- `level_sessions` - Track each attempt

### Step 2: Run the Seed Data SQL

After the schema is created, run the seed data:

```
supabase/learning_seed.sql
```

This creates sample content:
- **5 Worlds**: Mutual Funds 101, Stock Market, Investment Strategies, Risk & Returns, Tax Planning
- **Multiple Levels per World** with different difficulties
- **Various Question Types** for each level

## Question Types

### 1. MCQ (Multiple Choice Question)
- Standard multiple choice with 4 options
- Supports images in both question and options
- Shows correct answer feedback

### 2. True/False
- Large tappable True/False buttons
- Visual feedback with colors

### 3. Matching
- Connect terms on the left with definitions on the right
- Tap to select, tap to match
- Shows progress as you match pairs

### 4. Fill in the Blank
- Sentence with a missing word
- Select from word options
- Shows correct answer if wrong

### 5. Ordering
- Put items in the correct sequence
- Drag and drop style (tap to add to order)
- Shows correct order after attempt

## File Structure

```
src/
├── components/
│   └── questions/
│       ├── MCQQuestion.tsx
│       ├── TrueFalseQuestion.tsx
│       ├── MatchingQuestion.tsx
│       ├── FillBlankQuestion.tsx
│       ├── OrderingQuestion.tsx
│       └── index.ts
├── screens/
│   ├── WorldsScreen.tsx      # World selection
│   ├── LevelsScreen.tsx      # Level path/map
│   └── LevelPlayScreen.tsx   # Question player
├── hooks/
│   └── useLearning.ts        # React hooks
├── services/
│   └── learningService.ts    # Supabase services
└── types/
    └── index.ts              # TypeScript types

supabase/
├── learning_schema.sql       # Database schema
└── learning_seed.sql         # Sample data
```

## Features

### Progress Tracking
- Stars (0-3) based on score
- Best score tracking
- Perfect run counter
- XP and coins rewards

### Level Unlocking
- Complete one level to unlock the next
- First level of first world is auto-unlocked for new users
- Boss levels for extra challenge

### Hearts System
- 3 hearts per level attempt
- Lose a heart for wrong answers
- Level fails if all hearts lost

### Scoring
- Points per question
- Pass threshold (typically 70%)
- Star ratings:
  - 1 star: 70-79%
  - 2 stars: 80-89%
  - 3 stars: 90-100%

## Navigation Flow

```
Home → Worlds Screen → Levels Screen → Level Play → Results
         ↓                  ↓              ↓
    Select World      Select Level    Answer Questions
```

## Color Theme

The app uses a consistent color scheme:
- **Primary Green**: `#C8ECD0` - Main brand color
- **Success**: `#4CAF50` - Correct answers
- **Error**: `#F44336` - Wrong answers
- **Background**: `#F8FFF8` - Light green tint
- **Text**: `#2C3E50` - Dark text

Each world has its own accent color for visual variety:
- Mutual Funds: `#4CAF50` (Green)
- Stock Market: `#2196F3` (Blue)
- Investment: `#9C27B0` (Purple)
- Risk: `#FF9800` (Orange)
- Tax: `#F44336` (Red)

## Adding New Content

### Adding a New World

```sql
INSERT INTO worlds (name, display_name, description, icon, color, order_index, required_xp) 
VALUES (
  'your_world_name',
  'Display Name',
  'Description text',
  '📚',  -- emoji icon
  '#4CAF50',  -- theme color
  6,  -- order
  1000  -- XP required to unlock
);
```

### Adding a New Level

```sql
INSERT INTO levels (world_id, name, display_name, description, icon, order_index, difficulty, xp_reward, coins_reward) 
VALUES (
  'world-uuid-here',
  'level_name',
  'Level Display Name',
  'Description',
  '📖',
  1,  -- order within world
  'easy',  -- 'easy', 'medium', 'hard'
  20,
  10
);
```

### Adding Questions

**MCQ Question:**
```sql
INSERT INTO level_questions (level_id, question_type, question_text, options, correct_answer, explanation, order_index) 
VALUES (
  'level-uuid',
  'mcq',
  'Your question text?',
  '[{"id": "a", "text": "Option A"}, {"id": "b", "text": "Option B"}, {"id": "c", "text": "Option C"}]',
  'b',  -- correct option id
  'Explanation shown after answering',
  1
);
```

**True/False Question:**
```sql
INSERT INTO level_questions (level_id, question_type, question_text, correct_answer, explanation, order_index) 
VALUES (
  'level-uuid',
  'true_false',
  'Statement to evaluate',
  'true',  -- or 'false'
  'Explanation text',
  1
);
```

**Matching Question:**
```sql
INSERT INTO level_questions (level_id, question_type, question_text, matching_pairs, explanation, order_index) 
VALUES (
  'level-uuid',
  'matching',
  'Match the terms with definitions',
  '[{"id": "1", "left": "Term 1", "right": "Definition 1"}, {"id": "2", "left": "Term 2", "right": "Definition 2"}]',
  'Explanation text',
  1
);
```

**Fill in the Blank Question:**
```sql
INSERT INTO level_questions (level_id, question_type, question_text, fill_template, fill_options, fill_correct, explanation, order_index) 
VALUES (
  'level-uuid',
  'fill_blank',
  'Complete the sentence',
  'The ___blank___ is important.',
  '["answer1", "answer2", "answer3", "correct_answer"]',
  'correct_answer',
  'Explanation text',
  1
);
```

**Ordering Question:**
```sql
INSERT INTO level_questions (level_id, question_type, question_text, ordering_items, ordering_correct, explanation, order_index) 
VALUES (
  'level-uuid',
  'ordering',
  'Put these in order',
  '["First", "Second", "Third", "Fourth"]',
  '[0, 1, 2, 3]',  -- correct indices
  'Explanation text',
  1
);
```

## Testing

1. Run the SQL files in Supabase
2. Start the app: `npx expo start`
3. Navigate to the Journey tab
4. You should see the Worlds screen with sample worlds
5. Tap on "Mutual Funds 101" to see levels
6. Tap on the first level to play

## Troubleshooting

### "No worlds showing"
- Check if the SQL files were run successfully
- Verify the `worlds` table has data in Supabase

### "Questions not loading"
- Check `level_questions` table has data
- Verify the level_id matches

### "Progress not saving"
- User must be logged in for progress to save
- Check user_level_progress table permissions

## Next Steps

1. Add more questions to each level
2. Create additional worlds for more topics
3. Add achievements for completing worlds
4. Implement daily challenges
5. Add leaderboard integration
