# 🎯 Assessment System Flow Diagram

## User Journey Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                     NEW USER SIGNS UP                            │
│                  (EnhancedWelcomeScreen)                         │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                  PRE-ASSESSMENT SCREEN                           │
│                                                                  │
│  "What's your experience level?"                                │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   🌱 Complete │  │  🌿 Some      │  │  🚀 Experienced│        │
│  │   Beginner   │  │  Knowledge   │  │              │         │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
│         │                  │                  │                 │
└─────────┼──────────────────┼──────────────────┼─────────────────┘
          │                  │                  │
          │                  └──────┬───────────┘
          │                         │
          │                         ▼
          │         ┌─────────────────────────────────────────────┐
          │         │      ASSESSMENT QUIZ SCREEN                 │
          │         │                                             │
          │         │  📊 Progress: Question 1/19                 │
          │         │  🦊 Professor Finny guides                  │
          │         │                                             │
          │         │  Question: "What is a mutual fund?"         │
          │         │                                             │
          │         │  ○ Option A                                 │
          │         │  ○ Option B                                 │
          │         │  ○ Option C                                 │
          │         │  ○ Option D                                 │
          │         │                                             │
          │         │  [Check Answer]                             │
          │         │                                             │
          │         │  ⏱️  Timer tracking per question            │
          │         └────────────────┬────────────────────────────┘
          │                          │
          │                          │ After each answer
          │                          ▼
          │         ┌─────────────────────────────────────────────┐
          │         │      EXPLANATION SHOWN                      │
          │         │                                             │
          │         │  ✓ Correct! / ✗ Incorrect                  │
          │         │                                             │
          │         │  💡 Explanation text here...                │
          │         │                                             │
          │         │  [Continue]                                 │
          │         └────────────────┬────────────────────────────┘
          │                          │
          │                          │ Repeat for 19 questions
          │                          ▼
          │         ┌─────────────────────────────────────────────┐
          │         │    SUBMIT TO EDGE FUNCTION                  │
          │         │                                             │
          │         │  POST /assess-user-level                    │
          │         │  {                                          │
          │         │    userId: "...",                           │
          │         │    answers: [                               │
          │         │      {worldId, questionId, isCorrect, time} │
          │         │    ]                                        │
          │         │  }                                          │
          │         └────────────────┬────────────────────────────┘
          │                          │
          │                          ▼
          │         ┌─────────────────────────────────────────────┐
          │         │    EDGE FUNCTION PROCESSING                 │
          │         │                                             │
          │         │  1. Group answers by world                  │
          │         │  2. Calculate per-world scores              │
          │         │  3. Apply speed bonuses                     │
          │         │  4. Calculate overall score                 │
          │         │  5. Determine recommended world             │
          │         │  6. Store in user_assessments               │
          │         │  7. Unlock recommended world                │
          │         │  8. Unlock first level                      │
          │         │  9. Return results                          │
          │         └────────────────┬────────────────────────────┘
          │                          │
          │                          ▼
          │         ┌─────────────────────────────────────────────┐
          │         │    ASSESSMENT RESULT SCREEN                 │
          │         │                                             │
          │         │  🦊 Mascot (based on score)                 │
          │         │                                             │
          │         │      ┌─────────┐                            │
          │         │      │   75%   │  Overall Score             │
          │         │      └─────────┘                            │
          │         │                                             │
          │         │  🎯 Recommended: World 7                    │
          │         │                                             │
          │         │  📊 Score Breakdown:                        │
          │         │  World 1: ████████░░ 80%                    │
          │         │  World 2: ███████░░░ 70%                    │
          │         │  World 4: █████████░ 90%                    │
          │         │  ...                                        │
          │         │                                             │
          │         │  💡 Insights                                │
          │         │                                             │
          │         │  [Start Your Journey 🚀]                    │
          │         └────────────────┬────────────────────────────┘
          │                          │
          └──────────────────────────┼──────────────────────────────┐
                                     │                              │
                                     ▼                              │
                    ┌─────────────────────────────────────────┐    │
                    │         WORLDS SCREEN                   │    │
                    │                                         │    │
                    │  🔓 World 1 (Always unlocked)          │    │
                    │  🔓 World 7 (Recommended - unlocked)   │◄───┘
                    │  🔒 World 2 (Locked)                   │
                    │  🔒 World 3 (Locked)                   │
                    │  ...                                    │
                    │                                         │
                    │  User can now start learning!          │
                    └─────────────────────────────────────────┘
```

## Data Flow

```
┌──────────────────┐
│  React Native    │
│  Frontend        │
└────────┬─────────┘
         │
         │ 1. Fetch questions
         ▼
┌──────────────────────────────────┐
│  Supabase Database               │
│                                  │
│  assessment_questions table      │
│  - 19 questions                  │
│  - Grouped by world              │
│  - With correct answers          │
└────────┬─────────────────────────┘
         │
         │ 2. User answers
         │
         ▼
┌──────────────────┐
│  React Native    │
│  Tracks:         │
│  - Selected ans  │
│  - Time taken    │
│  - Correct/wrong │
└────────┬─────────┘
         │
         │ 3. Submit all answers
         ▼
┌──────────────────────────────────┐
│  Supabase Edge Function          │
│  assess-user-level               │
│                                  │
│  Scoring Algorithm:              │
│  - Group by world                │
│  - Calculate scores              │
│  - Apply speed bonus             │
│  - Determine recommendation      │
└────────┬─────────────────────────┘
         │
         │ 4. Store results
         ▼
┌──────────────────────────────────┐
│  Supabase Database               │
│                                  │
│  user_assessments table          │
│  - Overall score                 │
│  - Per-world scores              │
│  - Recommended world             │
│  - Timestamp                     │
└────────┬─────────────────────────┘
         │
         │ 5. Unlock world/level
         ▼
┌──────────────────────────────────┐
│  Supabase Database               │
│                                  │
│  user_world_progress             │
│  - Unlock recommended world      │
│                                  │
│  user_level_progress             │
│  - Unlock first level            │
└────────┬─────────────────────────┘
         │
         │ 6. Return results
         ▼
┌──────────────────┐
│  React Native    │
│  Shows results   │
│  Navigates user  │
└──────────────────┘
```

## Scoring Algorithm Flow

```
For each question answered:

┌─────────────────────┐
│  User Answer        │
│  - Selected option  │
│  - Time taken       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Is answer correct?             │
└──────┬──────────────────┬───────┘
       │ Yes              │ No
       ▼                  ▼
┌──────────────┐   ┌──────────────┐
│ Base = 1     │   │ Base = 0     │
└──────┬───────┘   └──────┬───────┘
       │                  │
       ▼                  │
┌──────────────────────┐  │
│  Check time taken    │  │
│                      │  │
│  < 5s  → 1.2x       │  │
│  < 10s → 1.1x       │  │
│  > 10s → 1.0x       │  │
└──────┬───────────────┘  │
       │                  │
       ▼                  ▼
┌─────────────────────────────────┐
│  Question Score =               │
│  Base × Speed Multiplier        │
└──────────┬──────────────────────┘
           │
           ▼
    ┌──────────────┐
    │ Add to world │
    │ total score  │
    └──────┬───────┘
           │
           ▼ (After all questions)
┌─────────────────────────────────┐
│  Calculate per-world scores:    │
│                                 │
│  World Score =                  │
│  (Correct / Total) × 100        │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Calculate overall score:       │
│                                 │
│  Overall =                      │
│  Average of all world scores    │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Determine recommendation:      │
│                                 │
│  0-30%   → World 1              │
│  31-50%  → World 2              │
│  51-70%  → World 4              │
│  71-85%  → World 7              │
│  86-100% → World 10             │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Return results to user         │
└─────────────────────────────────┘
```

## Database Schema Relationships

```
┌──────────────────────┐
│      users           │
│  - id (PK)          │
│  - name             │
│  - email            │
└──────────┬───────────┘
           │
           │ 1:N
           ▼
┌──────────────────────────────────┐
│    user_assessments              │
│  - id (PK)                       │
│  - user_id (FK) ──────────────┐  │
│  - answers (JSONB)            │  │
│  - world_scores (JSONB)       │  │
│  - overall_score              │  │
│  - recommended_world_id (FK)  │  │
│  - completed_at               │  │
└───────────────────────────────┼──┘
                                │
                                │
┌───────────────────────────────┼──┐
│      worlds                   │  │
│  - id (PK) ◄──────────────────┘  │
│  - name                          │
│  - display_name                  │
│  - order_index                   │
└──────────┬───────────────────────┘
           │
           │ 1:N
           ▼
┌──────────────────────────────────┐
│    assessment_questions          │
│  - id (PK)                       │
│  - world_id (FK)                 │
│  - question_type                 │
│  - question_text                 │
│  - options (JSONB)               │
│  - correct_answer                │
│  - explanation                   │
│  - difficulty                    │
│  - order_index                   │
└──────────────────────────────────┘

┌──────────────────────┐
│  user_world_progress │
│  - user_id (FK)      │
│  - world_id (FK)     │
│  - unlocked          │◄─── Updated by edge function
│  - unlocked_at       │
└──────────────────────┘

┌──────────────────────┐
│  user_level_progress │
│  - user_id (FK)      │
│  - level_id (FK)     │
│  - world_id (FK)     │
│  - status            │◄─── Updated by edge function
└──────────────────────┘
```

## Component Hierarchy

```
App.tsx
  └─ NavigationContainer
      └─ Stack.Navigator
          ├─ EnhancedWelcomeScreen
          │   └─ (Sign up flow)
          │       └─ Navigate to PreAssessment
          │
          ├─ PreAssessmentScreen
          │   ├─ Experience level cards
          │   │   ├─ Beginner → Worlds
          │   │   ├─ Some → AssessmentQuiz
          │   │   └─ Experienced → AssessmentQuiz
          │   └─ Info box
          │
          ├─ AssessmentQuizScreen
          │   ├─ Header (progress counter)
          │   ├─ Progress bar
          │   ├─ Question card
          │   │   ├─ Mascot image
          │   │   ├─ Question text
          │   │   ├─ Options list
          │   │   └─ Explanation (conditional)
          │   └─ Action button
          │       ├─ Check Answer
          │       └─ Continue / See Results
          │
          ├─ AssessmentResultScreen
          │   ├─ Header card
          │   │   ├─ Mascot (score-based)
          │   │   ├─ Score circle
          │   │   └─ Message
          │   ├─ Recommended world card
          │   ├─ Score breakdown
          │   │   └─ Per-world bars
          │   ├─ Insights
          │   └─ CTA button
          │
          └─ WorldsScreen
              └─ (Recommended world unlocked)
```

## State Management

```
React Query Cache
  ├─ assessment-questions
  │   └─ 19 questions from DB
  │
  ├─ user-assessments
  │   └─ User's assessment history
  │
  ├─ user-world-progress
  │   └─ Unlocked worlds
  │
  └─ user-level-progress
      └─ Unlocked levels

Local Component State
  ├─ AssessmentQuizScreen
  │   ├─ currentIndex
  │   ├─ selectedOption
  │   ├─ answers[]
  │   ├─ questionStartTime
  │   └─ showExplanation
  │
  └─ AssessmentResultScreen
      └─ (Receives via route params)
```

---

This diagram shows the complete flow from user signup through assessment to personalized world recommendation! 🎯
