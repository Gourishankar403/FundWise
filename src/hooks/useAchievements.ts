/**
 * Achievement hooks — Cached aggressively since achievements rarely change.
 *
 * Static achievements list: 30min stale.
 * User-specific achievements: 10min stale (updates after level completions).
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { achievementService } from '../services/achievementService';
import { useUserStore } from '../store/userStore';

const STATIC_STALE_TIME = 30 * 60 * 1000;  // 30 minutes
const USER_STALE_TIME = 10 * 60 * 1000;     // 10 minutes
const LONG_GC_TIME = 2 * 60 * 60 * 1000;    // 2 hours

export const useAchievements = () => {
  const { data: achievements, isLoading, error } = useQuery({
    queryKey: ['achievements'],
    queryFn: async () => {
      const response = await achievementService.getAllAchievements();
      return response.success ? response.data : [];
    },
    staleTime: STATIC_STALE_TIME,
    gcTime: LONG_GC_TIME,
  });

  return { achievements, isLoading, error };
};

export const useUserAchievements = () => {
  const { user } = useUserStore();

  const { data: userAchievements, isLoading, error } = useQuery({
    queryKey: ['userAchievements', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const response = await achievementService.getUserAchievements(user.id);
      return response.success ? response.data : [];
    },
    enabled: !!user,
    staleTime: USER_STALE_TIME,
    gcTime: LONG_GC_TIME,
  });

  return { userAchievements, isLoading, error };
};

export const useAchievementsWithStatus = () => {
  const { user } = useUserStore();

  const { data: achievements, isLoading, error } = useQuery({
    queryKey: ['achievementsWithStatus', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const response = await achievementService.getAchievementsWithStatus(user.id);
      return response.success ? response.data : [];
    },
    enabled: !!user,
    staleTime: USER_STALE_TIME,
    gcTime: LONG_GC_TIME,
  });

  return { achievements, isLoading, error };
};

export const useAchievementProgress = () => {
  const { user } = useUserStore();

  const { data: progress, isLoading, error } = useQuery({
    queryKey: ['achievementProgress', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const response = await achievementService.getAchievementProgress(user.id);
      return response.success ? response.data : null;
    },
    enabled: !!user,
    staleTime: USER_STALE_TIME,
    gcTime: LONG_GC_TIME,
  });

  return { progress, isLoading, error };
};

export const useUnlockAchievement = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({
      achievementId,
      userId,
    }: {
      achievementId: string;
      userId: string;
    }) => {
      const response = await achievementService.unlockAchievement(userId, achievementId);
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userAchievements'] });
      queryClient.invalidateQueries({ queryKey: ['achievementsWithStatus'] });
    },
  });

  return mutation;
};

export const useCheckAchievements = () => {
  const queryClient = useQueryClient();
  const { user } = useUserStore();

  const mutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User not logged in');
      const response = await achievementService.checkAndAwardAchievements(user.id);
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    onSuccess: (newAchievements) => {
      queryClient.invalidateQueries({ queryKey: ['userAchievements'] });
      queryClient.invalidateQueries({ queryKey: ['achievementsWithStatus'] });
      return newAchievements;
    },
  });

  return mutation;
};
