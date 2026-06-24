# FundWise Onboarding & Auth Flow Overhaul — Implementation Plan

## Problem Analysis

The current auth/onboarding flow has these issues:

1. **Welcome Screen has 3 confusing auth entry-points:**
   - "Sign in with Google" → goes to Home
   - "Sign in with Email" → opens login form (can toggle to sign up)
   - "Get Started" → goes to [OnboardingScreen](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/OnboardingScreen.tsx#24-159) which is ANOTHER sign-up form (just email) — **this is the weird one**

2. **No onboarding quiz gating for new users** — after sign up, users can skip the assessment entirely or go directly to Home without ever being prompted

3. **No `onboarding_completed` flag** — the app has no way to know if a user is new and hasn't done onboarding yet

---

## Proposed New Flow

```
┌─────────────────────┐
│   WelcomeScreen     │ ← Clean: just Sign In / Sign Up toggle + Google
│   (Auth Only)       │
└─────────┬───────────┘
          │ after sign up OR first login with no assessment
          ▼
┌─────────────────────┐
│  OnboardingScreen   │ ← Swipeable intro slides (what is FundWise, etc.)
│  (Info Slides)      │
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│  PreAssessmentScreen│ ← "Let's find your level" — 3 options:
│                     │    Beginner → World 1 (skip quiz)
│                     │    Some knowledge → take quiz
│                     │    Experienced → take quiz
└──┬──────┬───────────┘
   │      │
   │      ▼
   │  ┌───────────────┐
   │  │AssessmentQuiz  │ → AssessmentResult → Home
   │  └───────────────┘
   │
   ▼
  Home (world 1 unlocked)
```

**For existing users logging in:**
- If `onboarding_completed = true` → go directly to Home  
- If `onboarding_completed = false/null` → show OnboardingScreen first

---

## Changes Required

### 1. Supabase Schema Update
**File:** `supabase/onboarding_migration.sql` (NEW)

```sql
ALTER TABLE users ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS assessment_completed BOOLEAN DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS recommended_world_id UUID REFERENCES worlds(id);
```

### 2. Update [User](file:///c:/Users/HP/Desktop/Projects/FundWise/src/types/index.ts#4-20) type
**File:** [src/types/index.ts](file:///c:/Users/HP/Desktop/Projects/FundWise/src/types/index.ts)

Add fields: `onboarding_completed`, `assessment_completed`, `recommended_world_id`

### 3. Rewrite [EnhancedWelcomeScreen](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/EnhancedWelcomeScreen.tsx#25-302)
**File:** [src/screens/EnhancedWelcomeScreen.tsx](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/EnhancedWelcomeScreen.tsx)

- Remove "Get Started" button (no more orphan sign-up screen)  
- Keep "Sign in with Google" + "Sign in with Email"
- Combine Sign In / Sign Up in a single tabbed auth form
- After successful auth:
  - Check `onboarding_completed` flag
  - If false → navigate to [Onboarding](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/OnboardingScreen.tsx#24-159)
  - If true → navigate to [Home](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/EnhancedHomeScreen.tsx#14-345)

### 4. Rewrite [OnboardingScreen](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/OnboardingScreen.tsx#24-159)
**File:** [src/screens/OnboardingScreen.tsx](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/OnboardingScreen.tsx)

Transform from sign-up form into **swipeable info slides**:
- Slide 1: "Welcome to FundLingo!" — app overview
- Slide 2: "Learn through Worlds" — gamified learning concept  
- Slide 3: "Track & Grow" — portfolio/calculator features
- Final CTA: "Let's find your starting point" → PreAssessmentScreen

### 5. Update [PreAssessmentScreen](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/PreAssessmentScreen.tsx#18-117)
**File:** [src/screens/PreAssessmentScreen.tsx](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/PreAssessmentScreen.tsx)

- Add "Skip for now" option that sends to Home (marks onboarding_completed, assessment skipped)
- Beginner → marks onboarding_completed + sets world 1, goes to Home
- Others → AssessmentQuiz

### 6. Update [AssessmentQuizScreen](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/AssessmentQuizScreen.tsx#43-322)
**File:** [src/screens/AssessmentQuizScreen.tsx](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/AssessmentQuizScreen.tsx)

- After assessment completes, mark `onboarding_completed = true` and `assessment_completed = true` in the user profile

### 7. Update [AssessmentResultScreen](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/AssessmentResultScreen.tsx#28-167)
**File:** [src/screens/AssessmentResultScreen.tsx](file:///c:/Users/HP/Desktop/Projects/FundWise/src/screens/AssessmentResultScreen.tsx)

- "Start Your Journey" → marks onboarding_completed, navigates to Home with `reset` (no back nav)

### 8. Update [authService.ts](file:///c:/Users/HP/Desktop/Projects/FundWise/src/services/authService.ts)
**File:** [src/services/authService.ts](file:///c:/Users/HP/Desktop/Projects/FundWise/src/services/authService.ts)

- Fetch `onboarding_completed`, `assessment_completed`, `recommended_world_id` in profile queries
- Return these in the User object

### 9. Update [App.tsx](file:///c:/Users/HP/Desktop/Projects/FundWise/App.tsx) Navigator
**File:** [App.tsx](file:///c:/Users/HP/Desktop/Projects/FundWise/App.tsx)

- After user detected:
  - If `onboarding_completed` → initial route = Home
  - If not → initial route = Welcome
- Handle redirect logic properly

### 10. Update [userStore.ts](file:///c:/Users/HP/Desktop/Projects/FundWise/src/store/userStore.ts)
- Store `onboarding_completed` field
- Add `markOnboardingComplete()` action

---

## Execution Order

1. Create Supabase SQL migration file
2. Update types
3. Update authService to handle new fields
4. Update userStore
5. Rewrite EnhancedWelcomeScreen
6. Rewrite OnboardingScreen (info slides)
7. Update PreAssessmentScreen
8. Update AssessmentQuiz + Result screens
9. Update App.tsx navigator logic
10. Test full flow
