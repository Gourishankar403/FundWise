import { useState, useEffect, useCallback, useRef } from 'react';
import {
  LearningWorldWithProgress,
  LevelWithProgress,
  LevelQuestion,
  Level,
  LevelResult,
  QuestionAnswer,
} from '../types';
import * as learningService from '../services/learningService';
import { cacheService } from '../services/cacheService';
import { useUserStore } from '../store/userStore';

// ============================================
// WORLDS HOOK
// ============================================
export const useWorlds = () => {
  const [worlds, setWorlds] = useState<LearningWorldWithProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUserStore();
  const fetchingRef = useRef(false);

  const fetchWorlds = useCallback(async (forceRefresh = false) => {
    // Prevent concurrent fetches from piling up
    if (fetchingRef.current && !forceRefresh) return;
    fetchingRef.current = true;
    setError(null);

    if (!user?.id) {
      try {
        setLoading(true);
        const data = forceRefresh
          ? await cacheService.refreshWorlds()
          : await cacheService.getWorldsFresh();
        setWorlds(data.map(w => ({ ...w, progress: null, levels_completed: 0, is_unlocked: w.order_index === 1 })));
      } catch (err: any) {
        setError('Could not connect. Pull down to retry.');
      } finally {
        setLoading(false);
        fetchingRef.current = false;
      }
      return;
    }

    try {
      setLoading(true);
      const data = await learningService.getWorldsWithProgress(user.id);
      setWorlds(data);
    } catch (err: any) {
      setError('Could not connect. Pull down to retry.');
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, [user?.id]);

  useEffect(() => {
    fetchWorlds();
  }, [fetchWorlds]);

  const refetch = useCallback((forceRefresh = false) => fetchWorlds(forceRefresh), [fetchWorlds]);

  return { worlds, loading, error, refetch };
};

// ============================================
// LEVELS HOOK
// ============================================
export const useLevels = (worldId: string) => {
  const [levels, setLevels] = useState<LevelWithProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUserStore();

  const fetchLevels = useCallback(async () => {
    if (!worldId) return;

    try {
      setLoading(true);
      if (user?.id) {
        const data = await learningService.getLevelsWithProgress(user.id, worldId);
        setLevels(data);
      } else {
        const data = await cacheService.getLevelsByWorld(worldId);
        setLevels(data.map((l, i) => ({
          ...l,
          progress: null,
          status: i === 0 ? 'unlocked' : 'locked',
          stars: 0,
        })));
      }
      // Prefetch all questions/slides for every level in this world (background)
      cacheService.prefetchWorld(worldId);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [worldId, user?.id]);

  useEffect(() => {
    fetchLevels();
  }, [fetchLevels]);

  return { levels, loading, error, refetch: fetchLevels };
};

// ============================================
// QUESTIONS HOOK
// ============================================
export const useQuestions = (levelId: string) => {
  const [questions, setQuestions] = useState<LevelQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    if (!levelId) return;

    try {
      setLoading(true);
      const data = await learningService.getQuestionsByLevel(levelId);
      setQuestions(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [levelId]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  return { questions, loading, error, refetch: fetchQuestions };
};

// ============================================
// LEVEL PLAY HOOK - Main game logic
// ============================================
interface LevelPlayState {
  sessionId: string | null;
  currentQuestionIndex: number;
  questions: LevelQuestion[];
  answers: QuestionAnswer[];
  hearts: number;
  score: number;
  startTime: number;
  isComplete: boolean;
  result: LevelResult | null;
  pendingAdvance: boolean;
}

export const useLevelPlay = (level: Level | null) => {
  const { user } = useUserStore();
  const [state, setState] = useState<LevelPlayState>({
    sessionId: null,
    currentQuestionIndex: 0,
    questions: [],
    answers: [],
    hearts: 3,
    score: 0,
    startTime: Date.now(),
    isComplete: false,
    result: null,
    pendingAdvance: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize level
  const startLevel = useCallback(async () => {
    if (!level?.id) return;

    try {
      setLoading(true);
      setError(null);

      // Fetch questions from cache (instant if already prefetched)
      const questions = await cacheService.getQuestionsByLevel(level.id);
      
      // Shuffle questions for variety - different order each time
      const shuffledQuestions = learningService.shuffleArray(questions);
      
      // Create session if logged in
      let sessionId = null;
      if (user?.id) {
        const session = await learningService.createLevelSession(user.id, level.id);
        sessionId = session.id;
      }

      setState({
        sessionId,
        currentQuestionIndex: 0,
        questions: shuffledQuestions, // Use shuffled questions
        answers: [],
        hearts: level.hearts_required || 3,
        score: 0,
        startTime: Date.now(),
        isComplete: false,
        result: null,
        pendingAdvance: false,
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [level?.id, user?.id]);

  useEffect(() => {
    startLevel();
  }, [startLevel]);

  // Get current question
  const currentQuestion = state.questions[state.currentQuestionIndex] || null;
  const totalQuestions = state.questions.length;
  const progress = totalQuestions > 0 ? (state.currentQuestionIndex / totalQuestions) * 100 : 0;

  // Submit answer
  const submitAnswer = useCallback(async (answer: any) => {
    if (!currentQuestion || state.isComplete) return;

    const startTime = Date.now();
    const isCorrect = learningService.checkAnswer(currentQuestion, answer);
    const timeTaken = Date.now() - startTime;

    const questionAnswer: QuestionAnswer = {
      question_id: currentQuestion.id,
      answer,
      correct: isCorrect,
      time_ms: timeTaken,
    };

    const newAnswers = [...state.answers, questionAnswer];
    const newHearts = isCorrect ? state.hearts : state.hearts - 1;
    const newScore = state.score + (isCorrect ? currentQuestion.points : 0);
    const isLastQuestion = state.currentQuestionIndex >= state.questions.length - 1;
    const isOutOfHearts = newHearts <= 0;

    // Check if level is complete
    if (isLastQuestion || isOutOfHearts) {
      // Complete the level
      const timeSpent = Math.round((Date.now() - state.startTime) / 1000);
      
      let result: LevelResult;
      if (user?.id && state.sessionId && level) {
        result = await learningService.completeLevelSession(
          state.sessionId,
          user.id,
          level.id,
          level.world_id,
          newAnswers,
          totalQuestions,
          timeSpent,
          level
        );
      } else {
        // Calculate result locally for non-logged-in users
        const questionsCorrect = newAnswers.filter(a => a.correct).length;
        const score = Math.round((questionsCorrect / totalQuestions) * 100);
        const passed = level ? score >= level.passing_score : score >= 70;
        
        // More generous star calculation
        let stars = 0;
        if (passed) {
          const isPerfectScore = questionsCorrect === totalQuestions;
          if (isPerfectScore || score >= 90) {
            stars = 3;
          } else if (score >= 75) {
            stars = 2;
          } else {
            stars = 1;
          }
        }

        result = {
          passed,
          score,
          stars,
          xp_earned: passed ? (level?.xp_reward || 20) : 5,
          coins_earned: passed ? (level?.coins_reward || 10) : 0,
          questions_correct: questionsCorrect,
          total_questions: totalQuestions,
          time_taken_seconds: timeSpent,
          is_perfect: questionsCorrect === totalQuestions,
          is_new_best: true,
        };
      }

      setState(prev => ({
        ...prev,
        answers: newAnswers,
        hearts: newHearts,
        score: newScore,
        isComplete: true,
        result,
        pendingAdvance: false,
      }));
    } else {
      // Hold the next question until the UI confirms continue.
      setState(prev => ({
        ...prev,
        answers: newAnswers,
        hearts: newHearts,
        score: newScore,
        pendingAdvance: true,
      }));
    }

    return isCorrect;
  }, [currentQuestion, state, user?.id, level, totalQuestions]);

  // Restart level
  const restartLevel = useCallback(() => {
    startLevel();
  }, [startLevel]);

  const advanceQuestion = useCallback(() => {
    setState(prev => {
      if (prev.isComplete || !prev.pendingAdvance) return prev;
      return {
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        pendingAdvance: false,
      };
    });
  }, []);

  return {
    ...state,
    currentQuestion,
    totalQuestions,
    progress,
    loading,
    error,
    submitAnswer,
    restartLevel,
    advanceQuestion,
  };
};
