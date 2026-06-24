# 🧪 Assessment System Testing Guide

## Pre-Testing Setup

### 1. Verify Database Setup
```sql
-- Check tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('assessment_questions', 'user_assessments');

-- Check questions loaded
SELECT COUNT(*) FROM assessment_questions WHERE is_active = true;
-- Expected: 19

-- Check world IDs are correct
SELECT 
  aq.id,
  w.display_name,
  aq.question_text
FROM assessment_questions aq
JOIN worlds w ON aq.world_id = w.id
ORDER BY aq.order_index
LIMIT 5;
```

### 2. Verify Edge Function
```bash
# Check function is deployed
supabase functions list

# View recent logs
supabase functions logs assess-user-level --tail

# Test locally (optional)
supabase functions serve assess-user-level
```

### 3. Build and Run App
```bash
npm start
# or
expo start
```

## Test Cases

### Test 1: Complete Beginner Flow
**Goal**: Verify beginner path skips quiz

1. Open app
2. Tap "Get Started" on Welcome screen
3. Fill signup form and create account
4. **Expected**: PreAssessment screen appears
5. Tap "🌱 Complete Beginner"
6. **Expected**: Navigate directly to Worlds screen
7. **Expected**: World 1 is unlocked
8. **Expected**: First level of World 1 is unlocked

**Verification**:
```sql
SELECT * FROM user_world_progress 
WHERE user_id = '<user-id>' AND unlocked = true;
-- Should show World 1

SELECT * FROM user_level_progress 
WHERE user_id = '<user-id>' AND status = 'unlocked';
-- Should show first level of World 1
```

### Test 2: Assessment Quiz Flow
**Goal**: Complete full assessment

1. Create new account
2. On PreAssessment, tap "🌿 Some Knowledge"
3. **Expected**: AssessmentQuiz screen loads
4. **Expected**: Shows "Question 1 / 19"
5. **Expected**: Progress bar at 0%
6. **Expected**: Professor Finny mascot visible
7. **Expected**: Question text displays
8. **Expected**: 4 options visible

**For each question**:
9. Tap an option
10. **Expected**: Option highlights
11. Tap "Check Answer"
12. **Expected**: Correct option shows green checkmark
13. **Expected**: Wrong option (if selected) shows red X
14. **Expected**: Explanation box appears
15. **Expected**: Button changes to "Continue"
16. Tap "Continue"
17. **Expected**: Smooth fade transition
18. **Expected**: Next question loads
19. **Expected**: Progress bar updates

**After 19 questions**:
20. **Expected**: Button shows "See Results"
21. Tap "See Results"
22. **Expected**: Loading indicator
23. **Expected**: Navigate to Results screen

### Test 3: Results Screen
**Goal**: Verify results display correctly

1. Complete assessment (from Test 2)
2. **Expected**: Results screen loads
3. **Expected**: Mascot image based on score
4. **Expected**: Score circle shows percentage
5. **Expected**: "Overall Score" label visible
6. **Expected**: Personalized message displays
7. **Expected**: Recommended world card shows
8. **Expected**: World name is correct
9. **Expected**: Score breakdown shows all worlds
10. **Expected**: Bar charts display correctly
11. **Expected**: Percentages match scores
12. **Expected**: Insights section visible
13. Tap "Start Your Journey 🚀"
14. **Expected**: Navigate to Worlds screen
15. **Expected**: Recommended world is unlocked

**Verification**:
```sql
-- Check assessment stored
SELECT * FROM user_assessments 
WHERE user_id = '<user-id>' 
ORDER BY completed_at DESC 
LIMIT 1;

-- Check world unlocked
SELECT * FROM user_world_progress 
WHERE user_id = '<user-id>' AND unlocked = true;

-- Check level unlocked
SELECT * FROM user_level_progress 
WHERE user_id = '<user-id>' AND status = 'unlocked';
```

### Test 4: Scoring Algorithm
**Goal**: Verify correct score calculation

**Test Case A: All Correct, Fast**
1. Answer all 19 questions correctly
2. Answer each in < 5 seconds
3. **Expected**: Overall score ~100%
4. **Expected**: Recommended World 10

**Test Case B: All Correct, Slow**
1. Answer all 19 questions correctly
2. Answer each in > 10 seconds
3. **Expected**: Overall score ~100%
4. **Expected**: Recommended World 10

**Test Case C: 50% Correct**
1. Answer ~10 questions correctly
2. Answer ~9 incorrectly
3. **Expected**: Overall score ~50%
4. **Expected**: Recommended World 2 or 4

**Test Case D: All Incorrect**
1. Answer all questions incorrectly
2. **Expected**: Overall score 0%
3. **Expected**: Recommended World 1

### Test 5: Edge Cases

**Test 5A: Network Error During Quiz**
1. Start quiz
2. Turn off internet
3. Answer questions
4. Tap "See Results"
5. **Expected**: Error message
6. Turn on internet
7. **Expected**: Can retry submission

**Test 5B: App Closed During Quiz**
1. Start quiz
2. Answer 5 questions
3. Close app
4. Reopen app
5. **Expected**: Quiz state not saved (starts over)
6. **Note**: This is expected behavior

**Test 5C: Rapid Tapping**
1. Start quiz
2. Rapidly tap options and buttons
3. **Expected**: No crashes
4. **Expected**: Proper state management

**Test 5D: No Questions in Database**
1. Delete all assessment questions
2. Start quiz
3. **Expected**: "No questions available" message
4. **Expected**: No crash

### Test 6: UI/UX Validation

**Test 6A: Animations**
1. Complete quiz
2. **Expected**: Smooth fade between questions
3. **Expected**: Progress bar animates
4. **Expected**: No janky transitions

**Test 6B: Responsive Layout**
1. Test on different screen sizes
2. **Expected**: Text readable on all sizes
3. **Expected**: Buttons accessible
4. **Expected**: No overflow

**Test 6C: Accessibility**
1. Enable screen reader
2. Navigate through quiz
3. **Expected**: All elements announced
4. **Expected**: Buttons have labels

**Test 6D: Color Feedback**
1. Answer correctly
2. **Expected**: Green highlight
3. Answer incorrectly
4. **Expected**: Red highlight
5. **Expected**: Correct answer shows green

### Test 7: Data Persistence

**Test 7A: Assessment History**
```sql
-- User takes assessment twice
-- Check both stored
SELECT 
  id,
  overall_score,
  completed_at
FROM user_assessments 
WHERE user_id = '<user-id>'
ORDER BY completed_at DESC;
-- Should show 2 records
```

**Test 7B: World Unlock Persistence**
1. Complete assessment
2. Close app
3. Reopen app
4. Navigate to Worlds
5. **Expected**: Recommended world still unlocked

### Test 8: Performance

**Test 8A: Load Time**
1. Start quiz
2. **Expected**: Questions load < 2 seconds

**Test 8B: Submission Time**
1. Complete quiz
2. Tap "See Results"
3. **Expected**: Results appear < 3 seconds

**Test 8C: Memory Usage**
1. Complete full quiz
2. **Expected**: No memory leaks
3. **Expected**: Smooth performance throughout

## Automated Testing (Optional)

### Unit Tests
```typescript
// Example test for scoring algorithm
describe('Assessment Scoring', () => {
  it('should calculate correct score for all correct answers', () => {
    const answers = [
      { worldId: 'w1', questionId: 'q1', isCorrect: true, timeTaken: 3000 },
      { worldId: 'w1', questionId: 'q2', isCorrect: true, timeTaken: 4000 },
    ];
    const score = calculateScore(answers);
    expect(score).toBe(100);
  });

  it('should apply speed bonus correctly', () => {
    const fastAnswer = { isCorrect: true, timeTaken: 3000 };
    const slowAnswer = { isCorrect: true, timeTaken: 12000 };
    expect(getSpeedBonus(fastAnswer)).toBe(1.2);
    expect(getSpeedBonus(slowAnswer)).toBe(1.0);
  });
});
```

### Integration Tests
```typescript
// Example test for full flow
describe('Assessment Flow', () => {
  it('should complete full assessment flow', async () => {
    // 1. Load questions
    const questions = await loadQuestions();
    expect(questions).toHaveLength(19);

    // 2. Submit answers
    const result = await submitAssessment(mockAnswers);
    expect(result.success).toBe(true);
    expect(result.overallScore).toBeGreaterThan(0);

    // 3. Verify world unlocked
    const progress = await getUserWorldProgress(userId);
    expect(progress.some(p => p.unlocked)).toBe(true);
  });
});
```

## Bug Reporting Template

When you find a bug, report it with:

```markdown
### Bug Report

**Title**: [Brief description]

**Steps to Reproduce**:
1. 
2. 
3. 

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happened]

**Screenshots**:
[If applicable]

**Environment**:
- Device: [e.g., iPhone 14, Android Pixel 7]
- OS: [e.g., iOS 17, Android 13]
- App Version: [e.g., 1.0.0]

**Console Logs**:
```
[Paste relevant logs]
```

**Database State**:
```sql
-- Relevant queries
```
```

## Success Criteria

✅ All test cases pass
✅ No crashes or errors
✅ Smooth animations
✅ Correct scoring
✅ Proper world unlocking
✅ Data persists correctly
✅ Good performance
✅ Accessible UI

## Common Issues & Solutions

### Issue: Questions not loading
**Solution**: Check database connection and RLS policies

### Issue: Edge function timeout
**Solution**: Check function logs, verify Supabase connection

### Issue: Wrong world unlocked
**Solution**: Verify scoring thresholds in edge function

### Issue: UI elements overlapping
**Solution**: Check responsive styles, test on different screens

### Issue: Slow performance
**Solution**: Check for memory leaks, optimize re-renders

## Testing Checklist

- [ ] Database setup verified
- [ ] Edge function deployed
- [ ] App builds successfully
- [ ] Beginner flow works
- [ ] Quiz loads correctly
- [ ] All 19 questions display
- [ ] Answer selection works
- [ ] Explanations show
- [ ] Progress bar updates
- [ ] Results screen displays
- [ ] Scoring is accurate
- [ ] World unlocks correctly
- [ ] Level unlocks correctly
- [ ] Navigation works
- [ ] Animations smooth
- [ ] No crashes
- [ ] Data persists
- [ ] Performance good
- [ ] Accessible

## Next Steps After Testing

1. Fix any bugs found
2. Gather user feedback
3. Iterate on UX
4. Add analytics tracking
5. Monitor edge function performance
6. Optimize database queries
7. Add more questions
8. Implement retake feature

---

Happy Testing! 🧪✨
