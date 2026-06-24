/**
 * Quiz hooks — Static content with aggressive caching.
 *
 * Quiz data is content: 30min staleTime.
 * User results are progress-based: 5min staleTime.
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { quizService } from '../services/quizService';
import { useUserStore } from '../store/userStore';

const CONTENT_STALE_TIME = 30 * 60 * 1000;  // 30 minutes
const CONTENT_GC_TIME = 2 * 60 * 60 * 1000; // 2 hours
const PROGRESS_STALE_TIME = 5 * 60 * 1000;  // 5 minutes

export const useQuizzes = () => {
  const { data: quizzes, isLoading, error } = useQuery({
    queryKey: ['quizzes'],
    queryFn: async () => {
      const response = await quizService.getAllQuizzes();
      return response.success ? response.data : [];
    },
    staleTime: CONTENT_STALE_TIME,
    gcTime: CONTENT_GC_TIME,
  });

  return { quizzes, isLoading, error };
};

export const useQuiz = (quizId: string) => {
  const { data: quiz, isLoading, error } = useQuery({
    queryKey: ['quiz', quizId],
    queryFn: async () => {
      const response = await quizService.getQuizById(quizId);
      return response.success ? response.data : null;
    },
    enabled: !!quizId,
    staleTime: CONTENT_STALE_TIME,
    gcTime: CONTENT_GC_TIME,
  });

  return { quiz, isLoading, error };
};

export const useLessonQuizzes = (lessonId: string) => {
  const { data: quizzes, isLoading, error } = useQuery({
    queryKey: ['lessonQuizzes', lessonId],
    queryFn: async () => {
      const response = await quizService.getQuizzesByLesson(lessonId);
      return response.success ? response.data : [];
    },
    enabled: !!lessonId,
    staleTime: CONTENT_STALE_TIME,
    gcTime: CONTENT_GC_TIME,
  });

  return { quizzes, isLoading, error };
};

export const useUserQuizResults = () => {
  const { user } = useUserStore();

  const { data: results, isLoading, error } = useQuery({
    queryKey: ['userQuizResults', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const response = await quizService.getUserQuizResults(user.id);
      return response.success ? response.data : [];
    },
    enabled: !!user,
    staleTime: PROGRESS_STALE_TIME,
  });

  return { results, isLoading, error };
};

export const useUserQuizResult = (quizId: string) => {
  const { user } = useUserStore();

  const { data: result, isLoading, error } = useQuery({
    queryKey: ['userQuizResult', user?.id, quizId],
    queryFn: async () => {
      if (!user) return null;
      const response = await quizService.getUserQuizResult(user.id, quizId);
      return response.success ? response.data : null;
    },
    enabled: !!user && !!quizId,
    staleTime: PROGRESS_STALE_TIME,
  });

  return { result, isLoading, error };
};

export const useSubmitQuiz = () => {
  const queryClient = useQueryClient();
  const { user, updateXP } = useUserStore();

  const mutation = useMutation({
    mutationFn: async ({
      quizId,
      score,
      answers,
      passed,
      xpReward,
    }: {
      quizId: string;
      score: number;
      answers: any;
      passed: boolean;
      xpReward: number;
    }) => {
      if (!user) throw new Error('User not logged in');

      const response = await quizService.submitQuizResult(
        user.id,
        quizId,
        score,
        answers,
        passed
      );

      if (!response.success) throw new Error(response.error);

      // Award XP if passed
      if (passed) {
        await updateXP(xpReward);
      }

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userQuizResults'] });
      queryClient.invalidateQueries({ queryKey: ['userQuizResult'] });
    },
  });

  return mutation;
};

export const useHasPassedQuiz = (quizId: string) => {
  const { user } = useUserStore();

  const { data: hasPassed, isLoading } = useQuery({
    queryKey: ['hasPassedQuiz', user?.id, quizId],
    queryFn: async () => {
      if (!user) return false;
      return await quizService.hasUserPassedQuiz(user.id, quizId);
    },
    enabled: !!user && !!quizId,
    staleTime: PROGRESS_STALE_TIME,
  });

  return { hasPassed: hasPassed || false, isLoading };
};
