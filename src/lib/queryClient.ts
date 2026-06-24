/**
 * Optimized React Query Client with full offline persistence.
 *
 * Features:
 * - All query data persisted to AsyncStorage (survives app restarts)
 * - Smart staleTime/gcTime defaults for minimal network usage
 * - offlineFirst networkMode — reads from cache first, fetches in background
 * - Exponential backoff retry for failed queries
 * - Structural sharing enabled for minimal re-renders
 * - Dedup interval to prevent duplicate requests
 */
import { QueryClient } from '@tanstack/react-query';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ────────────────────────────────────────────────────────────────────────────
// QUERY CLIENT — Shared across the entire app
// ────────────────────────────────────────────────────────────────────────────
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // ── Caching ──────────────────────────────────────────────────────
      // Data is "fresh" for 5 minutes — no refetch within this window
      staleTime: 5 * 60 * 1000,

      // Keep unused data in memory for 30 minutes before GC
      gcTime: 30 * 60 * 1000,

      // ── Offline ──────────────────────────────────────────────────────
      // offlineFirst: return cached data instantly, fetch in background
      networkMode: 'offlineFirst',

      // ── Refetch strategy ─────────────────────────────────────────────
      // Don't hammer the server every time the user switches tabs
      refetchOnWindowFocus: false,

      // But DO refetch when we come back online after being offline
      refetchOnReconnect: 'always',

      // Don't refetch when remounting if data is still fresh
      refetchOnMount: true,

      // ── Retry ────────────────────────────────────────────────────────
      // Don't retry network errors (offline) — only retry server errors
      retry: (failureCount, error: any) => {
        const isNetworkError =
          error?.message?.includes('Network request failed') ||
          error?.message?.includes('Failed to fetch') ||
          error?.name === 'TypeError';
        // Never retry pure network/offline errors — they will all fail too
        if (isNetworkError) return false;
        // Retry server errors up to 1 time
        return failureCount < 1;
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
    },

    mutations: {
      // Don't retry mutations if we're offline
      retry: (failureCount, error: any) => {
        const isNetworkError =
          error?.message?.includes('Network request failed') ||
          error?.name === 'TypeError';
        if (isNetworkError) return false;
        return failureCount < 1;
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 15_000),

      // Queue mutations when offline, execute when back online
      networkMode: 'offlineFirst',
    },
  },
});

// ────────────────────────────────────────────────────────────────────────────
// PERSISTER — Saves the React Query cache to AsyncStorage
// ────────────────────────────────────────────────────────────────────────────
export const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'FUNDWISE_QUERY_CACHE',
  // Throttle writes — don't write to disk on every single cache update
  throttleTime: 2000,
});

// ────────────────────────────────────────────────────────────────────────────
// PERSISTENCE CONFIG — Used by PersistQueryClientProvider in App.tsx
// ────────────────────────────────────────────────────────────────────────────
export const persistOptions = {
  persister: asyncStoragePersister,
  // Keep persisted cache valid for 7 days
  maxAge: 7 * 24 * 60 * 60 * 1000,
  // Bump this string when you ship breaking data-shape changes
  buster: 'v1.0.0',
  // Don't block the UI while hydrating — show cached data progressively
  dehydrateOptions: {
    shouldDehydrateQuery: (query: any) => {
      // Only persist successful queries (not errors or loading states)
      return query.state.status === 'success';
    },
  },
};

// ────────────────────────────────────────────────────────────────────────────
// QUERY KEY FACTORY — Centralized key management for better cache control
// ────────────────────────────────────────────────────────────────────────────
export const queryKeys = {
  // News
  news: {
    all: ['news'] as const,
    list: (limit?: number) => ['news', limit] as const,
    byCategory: (category: string, limit?: number) => ['news', category, limit] as const,
    detail: (id: string) => ['news', id] as const,
    latest: (limit?: number) => ['latestNews', limit] as const,
    latestRows: (limit: number) => ['latestNewsRows', limit] as const,
    search: (query: string) => ['searchNews', query] as const,
  },

  // Portfolio
  portfolio: {
    all: ['portfolio'] as const,
    user: (userId?: string) => ['portfolio', userId] as const,
    summary: (userId?: string) => ['portfolioSummary', userId] as const,
  },

  // Learning
  learning: {
    worlds: ['worlds'] as const,
    levels: (worldId: string) => ['levels', worldId] as const,
    questions: (levelId: string) => ['questions', levelId] as const,
  },

  // Achievements
  achievements: {
    all: ['achievements'] as const,
    user: (userId?: string) => ['userAchievements', userId] as const,
    withStatus: (userId?: string) => ['achievementsWithStatus', userId] as const,
    progress: (userId?: string) => ['achievementProgress', userId] as const,
  },

  // Bookmarks
  bookmarks: {
    all: (userId?: string) => ['bookmarks', userId] as const,
    single: (userId?: string, newsId?: string) => ['bookmark', userId, newsId] as const,
  },

  // Leaderboard
  leaderboard: {
    byPeriod: (period: string) => ['leaderboard', period] as const,
    userPosition: (userId?: string, period?: string) => ['userLeaderboardPosition', userId, period] as const,
  },

  // Categories
  categories: {
    all: ['categories'] as const,
    single: (id: string) => ['category', id] as const,
  },

  // Settings
  settings: {
    user: (userId?: string) => ['settings', userId] as const,
  },

  // Notifications
  notifications: {
    all: (userId?: string) => ['notifications', userId] as const,
    unreadCount: (userId?: string) => ['unreadCount', userId] as const,
  },

  // Virtual Portfolio
  virtualPortfolio: {
    summary: ['virtualPortfolio'] as const,
    transactions: ['virtualTransactions'] as const,
    fundSearch: (query: string) => ['mutualFundSearch', query] as const,
    fundDetail: (id: string) => ['mutualFundDetail', id] as const,
    navHistory: (schemeCode: string) => ['navHistory', schemeCode] as const,
  },

  // Lessons
  lessons: {
    all: ['lessons'] as const,
    byCategory: (category: string) => ['lessons', category] as const,
    single: (id: string) => ['lesson', id] as const,
    withProgress: (userId?: string) => ['lessonsWithProgress', userId] as const,
  },

  // Quizzes
  quizzes: {
    all: ['quizzes'] as const,
    single: (id: string) => ['quiz', id] as const,
    forLesson: (lessonId: string) => ['lessonQuizzes', lessonId] as const,
    results: (userId?: string) => ['quizResults', userId] as const,
    result: (userId?: string, quizId?: string) => ['quizResult', userId, quizId] as const,
  },
};
