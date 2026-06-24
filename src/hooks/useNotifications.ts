/**
 * Notification hooks — Short cache with background polling.
 *
 * Notifications are dynamic: 1min staleTime.
 * Unread count polls every 60s (optimized from 30s to save bandwidth).
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationService } from '../services/notificationService';
import { useUserStore } from '../store/userStore';

const NOTIFICATION_STALE_TIME = 60 * 1000;    // 1 minute
const NOTIFICATION_GC_TIME = 15 * 60 * 1000;  // 15 minutes

export const useNotifications = (limit?: number) => {
  const { user } = useUserStore();

  const { data: notifications, isLoading, error } = useQuery({
    queryKey: ['notifications', user?.id, limit],
    queryFn: async () => {
      if (!user) return [];
      const response = await notificationService.getUserNotifications(user.id, limit);
      return response.success ? response.data : [];
    },
    enabled: !!user,
    staleTime: NOTIFICATION_STALE_TIME,
    gcTime: NOTIFICATION_GC_TIME,
  });

  return { notifications, isLoading, error };
};

export const useUnreadNotifications = () => {
  const { user } = useUserStore();

  const { data: unreadCount, isLoading } = useQuery({
    queryKey: ['unreadNotifications', user?.id],
    queryFn: async () => {
      if (!user) return 0;
      const response = await notificationService.getUnreadCount(user.id);
      return response.success ? response.data : 0;
    },
    enabled: !!user,
    staleTime: NOTIFICATION_STALE_TIME,
    gcTime: NOTIFICATION_GC_TIME,
    // Poll every 60s for new notifications (optimized from 30s)
    refetchInterval: 60_000,
    // Don't poll when app is in background
    refetchIntervalInBackground: false,
  });

  return { unreadCount: unreadCount || 0, isLoading };
};

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (notificationId: string) => {
      const response = await notificationService.markAsRead(notificationId);
      if (!response.success) throw new Error(response.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['unreadNotifications'] });
    },
  });

  return mutation;
};

export const useMarkAllAsRead = () => {
  const queryClient = useQueryClient();
  const { user } = useUserStore();

  const mutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User not logged in');
      const response = await notificationService.markAllAsRead(user.id);
      if (!response.success) throw new Error(response.error);
    },
    // Optimistic — assume all read
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['unreadNotifications', user?.id] });
      const previous = queryClient.getQueryData(['unreadNotifications', user?.id]);
      queryClient.setQueryData(['unreadNotifications', user?.id], 0);
      return { previous };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(['unreadNotifications', user?.id], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['unreadNotifications'] });
    },
  });

  return mutation;
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (notificationId: string) => {
      const response = await notificationService.deleteNotification(notificationId);
      if (!response.success) throw new Error(response.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['unreadNotifications'] });
    },
  });

  return mutation;
};
