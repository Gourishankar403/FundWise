import { supabase } from '../lib/supabase';
import {
  LearningWorld,
  LearningWorldWithProgress,
  Level,
  LevelWithProgress,
  LevelQuestion,
  UserWorldProgress,
  UserLevelProgress,
  LevelSession,
  LevelResult,
  QuestionAnswer,
} from '../types';

// ============================================
// WORLDS SERVICE
// ============================================

export const getWorlds = async (): Promise<LearningWorld[]> => {
  const { data, error } = await supabase
    .from('worlds')
    .select('*')
    .eq('is_active', true)
    .order('order_index', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getWorldsWithProgress = async (userId: string): Promise<LearningWorldWithProgress[]> => {
  const [worldsResult, progressResult, userResult] = await Promise.all([
    supabase
      .from('worlds')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true }),
    supabase
      .from('user_world_progress')
      .select('*')
      .eq('user_id', userId),
    supabase
      .from('users')
      .select('xp')
      .eq('id', userId)
      .maybeSingle(),
  ]);

  if (worldsResult.error) throw worldsResult.error;

  const worlds = worldsResult.data || [];
  const progress = progressResult.data || [];
  const userXp = userResult.data?.xp || 0;

  return worlds.map((world) => {
    const worldProgress = progress.find((p) => p.world_id === world.id);
    const isUnlocked = worldProgress?.unlocked || userXp >= world.required_xp;
    
    return {
      ...world,
      progress: worldProgress || null,
      levels_completed: worldProgress?.levels_completed || 0,
      is_unlocked: isUnlocked,
    };
  });
};

export const getWorldById = async (worldId: string): Promise<LearningWorld | null> => {
  const { data, error } = await supabase
    .from('worlds')
    .select('*')
    .eq('id', worldId)
    .single();

  if (error) throw error;
  return data;
};

export const unlockWorld = async (userId: string, worldId: string): Promise<UserWorldProgress> => {
  const { data, error } = await supabase
    .from('user_world_progress')
    .upsert({
      user_id: userId,
      world_id: worldId,
      unlocked: true,
      unlocked_at: new Date().toISOString(),
    }, { onConflict: 'user_id,world_id' })
    .select()
    .single();

  if (error) throw error;
  return data;
};

// ============================================
// LEVELS SERVICE
// ============================================

export const getLevelsByWorld = async (worldId: string): Promise<Level[]> => {
  const { data, error } = await supabase
    .from('levels')
    .select('*')
    .eq('world_id', worldId)
    .eq('is_active', true)
    .order('order_index', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getLevelsWithProgress = async (
  userId: string,
  worldId: string
): Promise<LevelWithProgress[]> => {
  const [levelsResult, progressResult] = await Promise.all([
    supabase
      .from('levels')
      .select('*')
      .eq('world_id', worldId)
      .eq('is_active', true)
      .order('order_index', { ascending: true }),
    supabase
      .from('user_level_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('world_id', worldId),
  ]);

  if (levelsResult.error) throw levelsResult.error;

  const levels = levelsResult.data || [];
  const progress = progressResult.data || [];

  return levels.map((level, index) => {
    const levelProgress = progress.find((p) => p.level_id === level.id);
    
    // Determine status
    let status: 'locked' | 'unlocked' | 'in_progress' | 'completed' = 'locked';
    
    if (levelProgress) {
      status = levelProgress.status;
    } else if (index === 0) {
      // First level is always unlocked
      status = 'unlocked';
    } else {
      // Check if previous level is completed
      const prevLevel = levels[index - 1];
      const prevProgress = progress.find((p) => p.level_id === prevLevel.id);
      if (prevProgress?.status === 'completed') {
        status = 'unlocked';
      }
    }

    return {
      ...level,
      progress: levelProgress || null,
      status,
      stars: levelProgress?.stars || 0,
    };
  });
};

export const getLevelById = async (levelId: string): Promise<Level | null> => {
  const { data, error } = await supabase
    .from('levels')
    .select('*')
    .eq('id', levelId)
    .single();

  if (error) throw error;
  return data;
};

export const updateLevelProgress = async (
  userId: string,
  levelId: string,
  worldId: string,
  updates: Partial<UserLevelProgress>
): Promise<UserLevelProgress> => {
  const { data, error } = await supabase
    .from('user_level_progress')
    .upsert({
      user_id: userId,
      level_id: levelId,
      world_id: worldId,
      ...updates,
    }, { onConflict: 'user_id,level_id' })
    .select()
    .single();

  if (error) throw error;
  return data;
};

// ============================================
// QUESTIONS SERVICE
// ============================================

export const getQuestionsByLevel = async (levelId: string): Promise<LevelQuestion[]> => {
  const { data, error } = await supabase
    .from('level_questions')
    .select('*')
    .eq('level_id', levelId)
    .eq('is_active', true)
    .order('order_index', { ascending: true });

  if (error) throw error;
  
  // Parse JSON fields
  return (data || []).map((q) => ({
    ...q,
    options: typeof q.options === 'string' ? JSON.parse(q.options) : q.options,
    matching_pairs: typeof q.matching_pairs === 'string' ? JSON.parse(q.matching_pairs) : q.matching_pairs,
    fill_options: typeof q.fill_options === 'string' ? JSON.parse(q.fill_options) : q.fill_options,
    ordering_items: typeof q.ordering_items === 'string' ? JSON.parse(q.ordering_items) : q.ordering_items,
    ordering_correct: typeof q.ordering_correct === 'string' ? JSON.parse(q.ordering_correct) : q.ordering_correct,
  }));
};

// ============================================
// LEVEL SESSION SERVICE
// ============================================

export const createLevelSession = async (
  userId: string,
  levelId: string
): Promise<LevelSession> => {
  const { data, error } = await supabase
    .from('level_sessions')
    .insert({
      user_id: userId,
      level_id: levelId,
      status: 'active',
      hearts_remaining: 3,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateLevelSession = async (
  sessionId: string,
  updates: Partial<LevelSession>
): Promise<LevelSession> => {
  const { data, error } = await supabase
    .from('level_sessions')
    .update(updates)
    .eq('id', sessionId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const completeLevelSession = async (
  sessionId: string,
  userId: string,
  levelId: string,
  worldId: string,
  answers: QuestionAnswer[],
  totalQuestions: number,
  timeSpent: number,
  level: Level
): Promise<LevelResult> => {
  const questionsCorrect = answers.filter((a) => a.correct).length;
  const score = Math.round((questionsCorrect / totalQuestions) * 100);
  const passed = score >= level.passing_score;
  const isPerfect = questionsCorrect === totalQuestions;
  
  // Calculate stars (1-3 based on performance) - More generous calculation
  let stars = 0;
  if (passed) {
    if (isPerfect || score >= 90) {
      stars = 3;
    } else if (score >= 75) {
      stars = 2;
    } else {
      stars = 1;
    }
  }

  // Calculate rewards
  const xpEarned = passed ? level.xp_reward : Math.round(level.xp_reward * 0.25);
  const coinsEarned = passed ? level.coins_reward : 0;

  // Get current best score
  const { data: currentProgress } = await supabase
    .from('user_level_progress')
    .select('best_score, stars, perfect_runs')
    .eq('user_id', userId)
    .eq('level_id', levelId)
    .single();

  const isNewBest = !currentProgress || score > (currentProgress.best_score || 0);
  const newStars = Math.max(stars, currentProgress?.stars || 0);
  const perfectRuns = (currentProgress?.perfect_runs || 0) + (isPerfect ? 1 : 0);

  // Update session
  await supabase
    .from('level_sessions')
    .update({
      ended_at: new Date().toISOString(),
      score,
      questions_answered: totalQuestions,
      questions_correct: questionsCorrect,
      time_spent_seconds: timeSpent,
      answers,
      status: passed ? 'completed' : 'failed',
      xp_earned: xpEarned,
      coins_earned: coinsEarned,
    })
    .eq('id', sessionId);

  // Update level progress
  await supabase
    .from('user_level_progress')
    .upsert({
      user_id: userId,
      level_id: levelId,
      world_id: worldId,
      status: passed ? 'completed' : 'in_progress',
      stars: newStars,
      best_score: isNewBest ? score : (currentProgress?.best_score || 0),
      attempts: (currentProgress ? 1 : 0) + 1,
      total_time_seconds: (currentProgress ? 0 : 0) + timeSpent,
      last_attempt_at: new Date().toISOString(),
      completed_at: passed ? new Date().toISOString() : null,
      xp_earned: (currentProgress ? 0 : 0) + xpEarned,
      coins_earned: (currentProgress ? 0 : 0) + coinsEarned,
      perfect_runs: perfectRuns,
    }, { onConflict: 'user_id,level_id' });

  // Unlock next level if passed
  if (passed) {
    const { data: nextLevel } = await supabase
      .from('levels')
      .select('id')
      .eq('world_id', worldId)
      .gt('order_index', level.order_index)
      .order('order_index', { ascending: true })
      .limit(1)
      .single();

    if (nextLevel) {
      await supabase
        .from('user_level_progress')
        .upsert({
          user_id: userId,
          level_id: nextLevel.id,
          world_id: worldId,
          status: 'unlocked',
        }, { onConflict: 'user_id,level_id' });
    }

    // Update user XP and coins
    await supabase.rpc('increment_user_xp', { user_id: userId, xp_amount: xpEarned });
    
    // Update world progress
    await supabase
      .from('user_world_progress')
      .upsert({
        user_id: userId,
        world_id: worldId,
        unlocked: true,
        levels_completed: await getLevelsCompletedCount(userId, worldId),
        total_xp_earned: xpEarned,
        last_played_at: new Date().toISOString(),
      }, { onConflict: 'user_id,world_id' });
  }

  return {
    passed,
    score,
    stars,
    xp_earned: xpEarned,
    coins_earned: coinsEarned,
    questions_correct: questionsCorrect,
    total_questions: totalQuestions,
    time_taken_seconds: timeSpent,
    is_perfect: isPerfect,
    is_new_best: isNewBest,
  };
};

const getLevelsCompletedCount = async (userId: string, worldId: string): Promise<number> => {
  const { count } = await supabase
    .from('user_level_progress')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('world_id', worldId)
    .eq('status', 'completed');
  
  return count || 0;
};

// ============================================
// HELPER FUNCTIONS
// ============================================

export const checkAnswer = (
  question: LevelQuestion,
  answer: any
): boolean => {
  switch (question.question_type) {
    case 'mcq':
    case 'image_mcq':
    case 'select_wrong':
      // For select_wrong, store the wrong option id as correct_answer
      return answer === question.correct_answer;
    
    case 'true_false':
    case 'myth_fact':
    case 'swipe_yes_no':
      // true_false:   'true' | 'false'
      // myth_fact:    'myth' | 'fact'
      // swipe_yes_no: 'yes'  | 'no'
      return answer === question.correct_answer;
    
    case 'fill_blank':
      return answer?.toLowerCase().trim() === question.fill_correct?.toLowerCase().trim();
    
    case 'matching':
      // Answer should be an object mapping left to right
      if (!question.matching_pairs || !answer) return false;
      return question.matching_pairs.every(
        (pair) => answer[pair.left] === pair.right
      );
    
    case 'ordering':
      // Answer should be an array of indices
      if (!question.ordering_correct || !answer) return false;
      return JSON.stringify(answer) === JSON.stringify(question.ordering_correct);
    
    default:
      return false;
  }
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
