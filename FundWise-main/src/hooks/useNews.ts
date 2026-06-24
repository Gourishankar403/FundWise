/**
 * News hooks — Optimized for offline-first with smart caching.
 *
 * News is semi-dynamic: staleTime 2min for fresh content,
 * but cached data is shown instantly from persistence.
 */
import { useQuery } from '@tanstack/react-query';
import { newsService } from '../services/newsService';

const NEWS_STALE_TIME = 2 * 60 * 1000; // 2 minutes
const NEWS_GC_TIME = 15 * 60 * 1000;   // 15 minutes

export const useNews = (limit?: number) => {
  const { data: news, isLoading, error, isFetching } = useQuery({
    queryKey: ['news', limit],
    queryFn: async () => {
      const response = await newsService.getAllNews(limit);
      return response.success ? response.data : [];
    },
    staleTime: NEWS_STALE_TIME,
    gcTime: NEWS_GC_TIME,
    placeholderData: (previousData) => previousData, // Keep old data while fetching new
  });

  return { news, isLoading, isFetching, error };
};

export const useNewsByCategory = (category: string, limit?: number) => {
  const { data: news, isLoading, error } = useQuery({
    queryKey: ['news', category, limit],
    queryFn: async () => {
      const response = await newsService.getNewsByCategory(category, limit);
      return response.success ? response.data : [];
    },
    staleTime: NEWS_STALE_TIME,
    gcTime: NEWS_GC_TIME,
    placeholderData: (previousData) => previousData,
  });

  return { news, isLoading, error };
};

export const useNewsArticle = (newsId: string) => {
  const { data: article, isLoading, error } = useQuery({
    queryKey: ['news', newsId],
    queryFn: async () => {
      const response = await newsService.getNewsById(newsId);
      return response.success ? response.data : null;
    },
    enabled: !!newsId,
    staleTime: 10 * 60 * 1000, // Articles don't change often — 10min
    gcTime: 60 * 60 * 1000,    // Keep in cache for 1 hour
  });

  return { article, isLoading, error };
};

export const useLatestNews = (limit?: number) => {
  const { data: news, isLoading, error } = useQuery({
    queryKey: ['latestNews', limit],
    queryFn: async () => {
      const response = await newsService.getLatestNews(limit);
      return response.success ? response.data : [];
    },
    staleTime: NEWS_STALE_TIME,
    gcTime: NEWS_GC_TIME,
    placeholderData: (previousData) => previousData,
  });

  return { news, isLoading, error };
};

export const useLatestNewsRows = (limit: number = 3) => {
  const { data: news, isLoading, error } = useQuery({
    queryKey: ['latestNewsRows', limit],
    queryFn: async () => {
      const response = await newsService.getLatestNewsRows(limit);
      return response.success ? response.data : [];
    },
    staleTime: NEWS_STALE_TIME,
    gcTime: NEWS_GC_TIME,
    placeholderData: (previousData) => previousData,
  });

  return { news, isLoading, error };
};

export const useSearchNews = (query: string) => {
  const { data: news, isLoading, error } = useQuery({
    queryKey: ['searchNews', query],
    queryFn: async () => {
      if (!query) return [];
      const response = await newsService.searchNews(query);
      return response.success ? response.data : [];
    },
    enabled: !!query && query.length > 2,
    staleTime: 60 * 1000, // Search results stale after 1 min
    gcTime: 5 * 60 * 1000,
  });

  return { news, isLoading, error };
};
