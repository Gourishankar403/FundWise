/**
 * Category hooks — Heavy caching for static data.
 *
 * Categories rarely change, so we cache aggressively:
 * 30min staleTime, 2hr gcTime. Perfect for offline.
 */
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../services/categoryService';

const STATIC_STALE_TIME = 30 * 60 * 1000; // 30 minutes
const STATIC_GC_TIME = 2 * 60 * 60 * 1000; // 2 hours

export const useCategories = () => {
  const { data: categories, isLoading, error } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await categoryService.getAllCategories();
      return response.success ? response.data : [];
    },
    staleTime: STATIC_STALE_TIME,
    gcTime: STATIC_GC_TIME,
  });

  return { categories, isLoading, error };
};

export const useCategory = (categoryId: string) => {
  const { data: category, isLoading, error } = useQuery({
    queryKey: ['category', categoryId],
    queryFn: async () => {
      const response = await categoryService.getCategoryById(categoryId);
      return response.success ? response.data : null;
    },
    enabled: !!categoryId,
    staleTime: STATIC_STALE_TIME,
    gcTime: STATIC_GC_TIME,
  });

  return { category, isLoading, error };
};

export const useLessonCountByCategory = () => {
  const { data: counts, isLoading, error } = useQuery({
    queryKey: ['lessonCounts'],
    queryFn: async () => {
      const response = await categoryService.getLessonCountByCategory();
      return response.success ? response.data : {};
    },
    staleTime: STATIC_STALE_TIME,
    gcTime: STATIC_GC_TIME,
  });

  return { counts, isLoading, error };
};
