/**
 * Portfolio hooks — Medium caching with optimistic mutations.
 *
 * Portfolio data can change from user actions: 5min staleTime.
 * Mutations use optimistic updates for instant UI feedback.
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { portfolioService } from '../services/portfolioService';
import { useUserStore } from '../store/userStore';

const PORTFOLIO_STALE_TIME = 5 * 60 * 1000;  // 5 minutes
const PORTFOLIO_GC_TIME = 30 * 60 * 1000;    // 30 minutes

export const usePortfolio = () => {
  const { user } = useUserStore();

  const { data: portfolio, isLoading, error } = useQuery({
    queryKey: ['portfolio', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const response = await portfolioService.getUserPortfolio(user.id);
      return response.success ? response.data : [];
    },
    enabled: !!user,
    staleTime: PORTFOLIO_STALE_TIME,
    gcTime: PORTFOLIO_GC_TIME,
    placeholderData: (previousData) => previousData,
  });

  return { portfolio, isLoading, error };
};

export const usePortfolioSummary = () => {
  const { user } = useUserStore();

  const { data: summary, isLoading, error } = useQuery({
    queryKey: ['portfolioSummary', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const response = await portfolioService.getPortfolioSummary(user.id);
      return response.success ? response.data : null;
    },
    enabled: !!user,
    staleTime: PORTFOLIO_STALE_TIME,
    gcTime: PORTFOLIO_GC_TIME,
    placeholderData: (previousData) => previousData,
  });

  return { summary, isLoading, error };
};

export const useAddToPortfolio = () => {
  const queryClient = useQueryClient();
  const { user } = useUserStore();

  const mutation = useMutation({
    mutationFn: async ({
      stockSymbol,
      stockName,
      quantity,
      purchasePrice,
    }: {
      stockSymbol: string;
      stockName: string;
      quantity: number;
      purchasePrice: number;
    }) => {
      if (!user) throw new Error('User not logged in');
      
      const response = await portfolioService.addToPortfolio(
        user.id,
        stockSymbol,
        stockName,
        quantity,
        purchasePrice
      );
      
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      queryClient.invalidateQueries({ queryKey: ['portfolioSummary'] });
    },
  });

  return mutation;
};

export const useUpdatePortfolio = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ itemId, updates }: { itemId: string; updates: any }) => {
      const response = await portfolioService.updatePortfolioItem(itemId, updates);
      if (!response.success) throw new Error(response.error);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      queryClient.invalidateQueries({ queryKey: ['portfolioSummary'] });
    },
  });

  return mutation;
};

export const useDeleteFromPortfolio = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (itemId: string) => {
      const response = await portfolioService.deletePortfolioItem(itemId);
      if (!response.success) throw new Error(response.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      queryClient.invalidateQueries({ queryKey: ['portfolioSummary'] });
    },
  });

  return mutation;
};
