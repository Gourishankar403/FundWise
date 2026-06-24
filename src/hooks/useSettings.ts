/**
 * Settings hooks — Medium cache with optimistic mutation updates.
 *
 * Settings are user-specific and rarely change: 10min staleTime.
 * Mutations use optimistic updates for instant feedback.
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsService } from '../services/settingsService';
import { useUserStore } from '../store/userStore';
import type { UserSettings } from '../types';

const SETTINGS_STALE_TIME = 10 * 60 * 1000;  // 10 minutes
const SETTINGS_GC_TIME = 60 * 60 * 1000;     // 1 hour

export const useSettings = () => {
  const { user } = useUserStore();

  const { data: settings, isLoading, error } = useQuery({
    queryKey: ['settings', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const response = await settingsService.getUserSettings(user.id);
      return response.success ? response.data : null;
    },
    enabled: !!user,
    staleTime: SETTINGS_STALE_TIME,
    gcTime: SETTINGS_GC_TIME,
  });

  return { settings, isLoading, error };
};

export const useUpdateSettings = () => {
  const queryClient = useQueryClient();
  const { user } = useUserStore();

  const mutation = useMutation({
    mutationFn: async (updates: Partial<UserSettings>) => {
      if (!user) throw new Error('User not logged in');
      const response = await settingsService.updateSettings(user.id, updates);
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    // Optimistic update
    onMutate: async (updates) => {
      await queryClient.cancelQueries({ queryKey: ['settings', user?.id] });
      const previous = queryClient.getQueryData(['settings', user?.id]);
      queryClient.setQueryData(['settings', user?.id], (old: any) => ({
        ...old,
        ...updates,
      }));
      return { previous };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(['settings', user?.id], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  return mutation;
};

export const useToggleNotifications = () => {
  const { user } = useUserStore();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (enabled: boolean) => {
      if (!user) throw new Error('User not logged in');
      const response = await settingsService.toggleNotifications(user.id, enabled);
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    // Optimistic update
    onMutate: async (enabled) => {
      await queryClient.cancelQueries({ queryKey: ['settings', user?.id] });
      const previous = queryClient.getQueryData(['settings', user?.id]);
      queryClient.setQueryData(['settings', user?.id], (old: any) => ({
        ...old,
        notifications_enabled: enabled,
      }));
      return { previous };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(['settings', user?.id], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  return mutation;
};

export const useChangeTheme = () => {
  const { user } = useUserStore();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (theme: 'light' | 'dark' | 'auto') => {
      if (!user) throw new Error('User not logged in');
      const response = await settingsService.changeTheme(user.id, theme);
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    // Optimistic update
    onMutate: async (theme) => {
      await queryClient.cancelQueries({ queryKey: ['settings', user?.id] });
      const previous = queryClient.getQueryData(['settings', user?.id]);
      queryClient.setQueryData(['settings', user?.id], (old: any) => ({
        ...old,
        theme,
      }));
      return { previous };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(['settings', user?.id], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  return mutation;
};
