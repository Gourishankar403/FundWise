# 🚀 Deploy Assessment System - Step by Step

## ✅ Pre-Deployment Verification Complete

All tests passed! See `TEST_RESULTS.md` for details.

## 📋 Deployment Steps (15 minutes)

### Step 1: Database Setup (5 minutes)

#### Option A: Using Supabase CLI (Recommended)
```bash
# Make sure you're linked to your project
supabase link --project-ref <your-project-ref>

# Run migrations
supabase db execute < supabase/assessment_schema.sql
supabase db execute < supabase/assessment_seed.sql
```

#### Option B: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy contents of `supabase/assessment_schema.sql`
4. Click "Run"
5. Copy contents of `supabase/assessment_seed.sql`
6. Click "Run"

#### Verify Database Setup
```sql
-- Check tables created
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('assessment_questions', 'user_assessments');

-- Check questions loaded
SELECT COUNT(*) FROM assessment_questions WHERE is_active = true;
-- Should return: 19

-- Check world IDs match
SELECT 
  aq.id,
  w.display_name as world_name,
  aq.question_text
FROM assessment_questions aq
LEFT JOIN worlds w ON aq.world_id = w.id
ORDER BY aq.order_index
LIMIT 5;
-- Should show world names, not NULL
```

### Step 2: Deploy Edge Function (3 minutes)

```bash
# Deploy the function
supabase functions deploy assess-user-level

# Verify deployment
supabase functions list
# Should show: assess-user-level

# Check logs (optional)
supabase functions logs assess-user-level --tail
```

### Step 3: Verify World IDs (2 minutes)

```sql
-- Get your actual world IDs
SELECT id, name, display_name, order_index 
FROM worlds 
WHERE is_active = true 
ORDER BY order_index;

-- Compare with assessment questions
SELECT DISTINCT 
  aq.world_id,
  w.display_name
FROM assessment_questions aq
LEFT JOIN worlds w ON aq.world_id = w.id
ORDER BY w.order_index;
```

**If world IDs don't match:**
1. Open `scripts/update-assessment-world-ids.sql`
2. Replace placeholder IDs with your actual world IDs
3. Run the script

### Step 4: Test in App (5 minutes)

```bash
# Start the app
npm start
# or
expo start
```

#### Test Checklist:
1. **Create New Account**
   - Open app
   - Tap "Get Started"
   - Fill signup form
   - Submit
   - ✅ Should see PreAssessment screen

2. **Test Beginner Path**
   - Tap "🌱 Complete Beginner"
   - ✅ Should navigate to Worlds screen
   - ✅ World 1 should be unlocked

3. **Test Assessment Path**
   - Create another account
   - Tap "🌿 Some Knowledge"
   - ✅ Should see quiz screen
   - ✅ Progress shows "1 / 19"
   - Answer a question
   - ✅ Explanation shows
   - Complete all 19 questions
   - ✅ Results screen appears
   - ✅ Score displays correctly
   - ✅ Recommended world shown
   - Tap "Start Your Journey"
   - ✅ Navigate to Worlds screen
   - ✅ Recommended world is unlocked

### Step 5: Verify Database (2 minutes)

```sql
-- Check assessment was stored
SELECT 
  id,
  user_id,
  overall_score,
  completed_at
FROM user_assessments
ORDER BY completed_at DESC
LIMIT 5;

-- Check world was unlocked
SELECT 
  u.email,
  w.display_name,
  uwp.unlocked,
  uwp.unlocked_at
FROM user_world_progress uwp
JOIN users u ON uwp.user_id = u.id
JOIN worlds w ON uwp.world_id = w.id
WHERE uwp.unlocked = true
ORDER BY uwp.unlocked_at DESC
LIMIT 5;

-- Check level was unlocked
SELECT 
  u.email,
  w.display_name as world,
  l.display_name as level,
  ulp.status
FROM user_level_progress ulp
JOIN users u ON ulp.user_id = u.id
JOIN worlds w ON ulp.world_id = w.id
JOIN levels l ON ulp.level_id = l.id
WHERE ulp.status = 'unlocked'
ORDER BY ulp.created_at DESC
LIMIT 5;
```

## 🐛 Troubleshooting

### Issue: Questions not loading

**Check:**
```sql
SELECT COUNT(*) FROM assessment_questions WHERE is_active = true;
```

**Fix:**
```bash
# Re-run seed
supabase db execute < supabase/assessment_seed.sql
```

### Issue: Edge function error

**Check logs:**
```bash
supabase functions logs assess-user-level
```

**Common fixes:**
- Verify function is deployed: `supabase functions list`
- Check environment variables are set
- Verify database connection

### Issue: World not unlocking

**Check:**
```sql
-- Verify world exists
SELECT * FROM worlds WHERE id = '<world-id>';

-- Check RLS policies
SELECT * FROM pg_policies WHERE tablename = 'user_world_progress';
```

**Manual fix:**
```sql
-- Unlock world manually
INSERT INTO user_world_progress (user_id, world_id, unlocked, unlocked_at)
VALUES ('<user-id>', '<world-id>', true, NOW())
ON CONFLICT (user_id, world_id) 
DO UPDATE SET unlocked = true, unlocked_at = NOW();
```

### Issue: TypeScript errors in app

**Fix:**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install

# Clear Metro bundler cache
npx expo start --clear
```

## ✅ Post-Deployment Verification

### Functional Tests
- [ ] New users see PreAssessment screen
- [ ] Beginner path skips quiz
- [ ] Quiz loads 19 questions
- [ ] Progress bar updates
- [ ] Answers are recorded
- [ ] Explanations show
- [ ] Results screen displays
- [ ] Scores are accurate
- [ ] World unlocks correctly
- [ ] Level unlocks correctly
- [ ] Navigation works smoothly

### Database Tests
- [ ] Assessments are stored
- [ ] World progress is updated
- [ ] Level progress is updated
- [ ] Timestamps are correct
- [ ] User IDs are correct

### Performance Tests
- [ ] Quiz loads in < 2 seconds
- [ ] Results appear in < 3 seconds
- [ ] No memory leaks
- [ ] Smooth animations
- [ ] No lag or jank

## 📊 Monitoring

### Key Metrics to Track

1. **Completion Rate**
   ```sql
   SELECT 
     COUNT(DISTINCT user_id) as total_users,
     COUNT(*) as total_assessments,
     COUNT(*) * 100.0 / COUNT(DISTINCT user_id) as completion_rate
   FROM user_assessments;
   ```

2. **Average Score**
   ```sql
   SELECT 
     AVG(overall_score) as avg_score,
     MIN(overall_score) as min_score,
     MAX(overall_score) as max_score
   FROM user_assessments;
   ```

3. **World Distribution**
   ```sql
   SELECT 
     w.display_name,
     COUNT(*) as recommended_count
   FROM user_assessments ua
   JOIN worlds w ON ua.recommended_world_id = w.id
   GROUP BY w.id, w.display_name
   ORDER BY recommended_count DESC;
   ```

4. **Edge Function Performance**
   ```bash
   supabase functions logs assess-user-level --tail
   ```

## 🎉 Success!

If all tests pass, your assessment system is live! 

### What Users Will Experience:

1. **Sign up** → See PreAssessment screen
2. **Choose experience level** → Beginner or take quiz
3. **Complete quiz** → 19 questions with feedback
4. **See results** → Personalized score and recommendation
5. **Start learning** → Jump to recommended world

### What You Get:

- Smart onboarding that personalizes learning paths
- Data on user knowledge levels
- Higher engagement from personalized experience
- Reduced drop-off from appropriate difficulty
- Analytics on user skill distribution

## 📞 Support

- **Documentation**: See `ASSESSMENT_SYSTEM.md`
- **Testing Guide**: See `ASSESSMENT_TESTING_GUIDE.md`
- **Flow Diagram**: See `ASSESSMENT_FLOW_DIAGRAM.md`
- **Test Results**: See `TEST_RESULTS.md`

## 🔄 Next Steps

After successful deployment:

1. **Monitor** - Watch completion rates and scores
2. **Iterate** - Adjust questions based on data
3. **Enhance** - Add more question types
4. **Expand** - Add retake functionality
5. **Analyze** - Track correlation between assessment and completion

---

**Ready to deploy?** Follow the steps above and you'll be live in 15 minutes! 🚀

**Questions?** Check the troubleshooting section or review the test results.

**All systems go!** ✅
