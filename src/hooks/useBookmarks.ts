/**
 * Bookmark hooks — With optimistic updates for instant toggle feedback.
 *
 * Bookmarks are user-specific: 5min staleTime.
 * Toggle uses optimistic update for zero-latency UX.
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookmarkService } from '../services/bookmarkService';
import { useUserStore } from '../store/userStore';

const BOOKMARK_STALE_TIME = 5 * 60 * 1000;  // 5 minutes
const BOOKMARK_GC_TIME = 30 * 60 * 1000;    // 30 minutes

export const useBookmarks = () => {
  const { user } = useUserStore();

  const { data: bookmarks, isLoading, error } = useQuery({
    queryKey: ['bookmarks', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const response = await bookmarkService.getUserBookmarks(user.id);
      return response.success ? response.data : [];
    },
    enabled: !!user,
    staleTime: BOOKMARK_STALE_TIME,
    gcTime: BOOKMARK_GC_TIME,
  });

  return { bookmarks, isLoading, error };
};

export const useBookmark = (newsArticleId: string) => {
  const queryClient = useQueryClient();
  const { user } = useUserStore();

  // Check if bookmarked
  const { data: isBookmarked, isLoading } = useQuery({
    queryKey: ['bookmark', user?.id, newsArticleId],
    queryFn: async () => {
      if (!user) return false;
      return await bookmarkService.isBookmarked(user.id, newsArticleId);
    },
    enabled: !!user && !!newsArticleId,
    staleTime: BOOKMARK_STALE_TIME,
    gcTime: BOOKMARK_GC_TIME,
  });

  // Add bookmark mutation with optimistic update
  const addBookmark = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User not logged in');
      const response = await bookmarkService.addBookmark(user.id, newsArticleId);
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    // Optimistic update
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['bookmark', user?.id, newsArticleId] });
      const previous = queryClient.getQueryData(['bookmark', user?.id, newsArticleId]);
      queryClient.setQueryData(['bookmark', user?.id, newsArticleId], true);
      return { previous };
    },
    onError: (_err, _vars, context) => {
      // Rollback on error
      queryClient.setQueryData(['bookmark', user?.id, newsArticleId], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
      queryClient.invalidateQueries({ queryKey: ['bookmark', user?.id, newsArticleId] });
    },
  });

  // Remove bookmark mutation with optimistic update
  const removeBookmark = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User not logged in');
      const response = await bookmarkService.removeBookmark(user.id, newsArticleId);
      if (!response.success) throw new Error(response.error);
    },
    // Optimistic update
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['bookmark', user?.id, newsArticleId] });
      const previous = queryClient.getQueryData(['bookmark', user?.id, newsArticleId]);
      queryClient.setQueryData(['bookmark', user?.id, newsArticleId], false);
      return { previous };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(['bookmark', user?.id, newsArticleId], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
      queryClient.invalidateQueries({ queryKey: ['bookmark', user?.id, newsArticleId] });
    },
  });

  // Toggle bookmark
  const toggleBookmark = async () => {
    if (isBookmarked) {
      await removeBookmark.mutateAsync();
    } else {
      await addBookmark.mutateAsync();
    }
  };

  return {
    isBookmarked: isBookmarked || false,
    isLoading,
    addBookmark: addBookmark.mutate,
    removeBookmark: removeBookmark.mutate,
    toggleBookmark,
  };
};
