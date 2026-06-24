/**
 * Leaderboard hooks — Short cache since rankings change frequently.
 *
 * Leaderboard data: 2min staleTime for near-realtime rankings.
 */
import { useQuery } from '@tanstack/react-query';
import { leaderboardService } from '../services/leaderboardService';
import { useUserStore } from '../store/userStore';

const LEADERBOARD_STALE_TIME = 2 * 60 * 1000;  // 2 minutes
const LEADERBOARD_GC_TIME = 15 * 60 * 1000;    // 15 minutes

export const useLeaderboard = (
  period: 'daily' | 'weekly' | 'monthly' | 'all_time',
  limit?: number
) => {
  const { data: leaderboard, isLoading, error } = useQuery({
    queryKey: ['leaderboard', period, limit],
    queryFn: async () => {
      const response = await leaderboardService.getLeaderboard(period, limit);
      return response.success ? response.data : [];
    },
    staleTime: LEADERBOARD_STALE_TIME,
    gcTime: LEADERBOARD_GC_TIME,
    placeholderData: (previousData) => previousData,
  });

  return { leaderboard, isLoading, error };
};

export const useUserLeaderboardPosition = (
  period: 'daily' | 'weekly' | 'monthly' | 'all_time'
) => {
  const { user } = useUserStore();

  const { data: position, isLoading } = useQuery({
    queryKey: ['userLeaderboardPosition', user?.id, period],
    queryFn: async () => {
      if (!user) return null;
      const response = await leaderboardService.getUserPosition(user.id, period);
      return response.success ? response.data : null;
    },
    enabled: !!user,
    staleTime: LEADERBOARD_STALE_TIME,
    gcTime: LEADERBOARD_GC_TIME,
  });

  return { position, isLoading };
};

export const useTopUsers = (limit?: number) => {
  const { data: topUsers, isLoading, error } = useQuery({
    queryKey: ['topUsers', limit],
    queryFn: async () => {
      const response = await leaderboardService.getTopUsers(limit);
      return response.success ? response.data : [];
    },
    staleTime: LEADERBOARD_STALE_TIME,
    gcTime: LEADERBOARD_GC_TIME,
    placeholderData: (previousData) => previousData,
  });

  return { topUsers, isLoading, error };
};
