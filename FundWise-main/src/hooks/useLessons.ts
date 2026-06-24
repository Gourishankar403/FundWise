/**
 * Lesson hooks — Cached aggressively since lesson content rarely changes.
 *
 * Lesson data is essentially static content: 30min staleTime.
 * User progress is more dynamic: 5min staleTime.
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { lessonsService } from '../services/lessonsService';
import { useUserStore } from '../store/userStore';

const CONTENT_STALE_TIME = 30 * 60 * 1000; // 30 minutes
const CONTENT_GC_TIME = 2 * 60 * 60 * 1000; // 2 hours
const PROGRESS_STALE_TIME = 5 * 60 * 1000;  // 5 minutes

export const useLessons = () => {
  const { user } = useUserStore();

  const { data: lessons, isLoading, error } = useQuery({
    queryKey: ['lessons'],
    queryFn: async () => {
      const response = await lessonsService.getAllLessons();
      return response.success ? response.data : [];
    },
    staleTime: CONTENT_STALE_TIME,
    gcTime: CONTENT_GC_TIME,
  });

  return { lessons, isLoading, error };
};

export const useLessonsByCategory = (category: string) => {
  const { data: lessons, isLoading, error } = useQuery({
    queryKey: ['lessons', category],
    queryFn: async () => {
      const response = await lessonsService.getLessonsByCategory(category);
      return response.success ? response.data : [];
    },
    staleTime: CONTENT_STALE_TIME,
    gcTime: CONTENT_GC_TIME,
  });

  return { lessons, isLoading, error };
};

export const useLesson = (lessonId: string) => {
  const { data: lesson, isLoading, error } = useQuery({
    queryKey: ['lesson', lessonId],
    queryFn: async () => {
      const response = await lessonsService.getLessonById(lessonId);
      return response.success ? response.data : null;
    },
    enabled: !!lessonId,
    staleTime: CONTENT_STALE_TIME,
    gcTime: CONTENT_GC_TIME,
  });

  return { lesson, isLoading, error };
};

export const useLessonsWithProgress = () => {
  const { user } = useUserStore();

  const { data: lessons, isLoading, error } = useQuery({
    queryKey: ['lessonsWithProgress', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const response = await lessonsService.getLessonsWithProgress(user.id);
      return response.success ? response.data : [];
    },
    enabled: !!user,
    staleTime: PROGRESS_STALE_TIME,
  });

  return { lessons, isLoading, error };
};

export const useCompleteLesson = () => {
  const queryClient = useQueryClient();
  const { user, updateXP } = useUserStore();

  const mutation = useMutation({
    mutationFn: async ({ lessonId, score, xpReward }: { lessonId: string; score?: number; xpReward: number }) => {
      if (!user) throw new Error('User not logged in');
      
      const response = await lessonsService.completeLesson(user.id, lessonId, score);
      if (!response.success) throw new Error(response.error);
      
      // Update user XP
      await updateXP(xpReward);
      
      return response.data;
    },
    onSuccess: () => {
      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey: ['lessonsWithProgress'] });
      queryClient.invalidateQueries({ queryKey: ['userProgress'] });
    },
  });

  return mutation;
};
