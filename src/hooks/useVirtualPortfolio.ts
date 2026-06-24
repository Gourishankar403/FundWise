/**
 * Virtual Portfolio hooks — Medium caching with optimistic mutations.
 *
 * Portfolio summary: 2min staleTime (prices can change).
 * Fund details: 10min staleTime (static info).
 * NAV history: 30min staleTime (historical data).
 */
import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { virtualPortfolioService } from '../services/virtualPortfolioService';
import type {
    VirtualPortfolioSummary,
    VirtualPortfolioTransaction,
    MutualFundSearchResult,
    MutualFund,
    MutualFundNAVHistory,
} from '../types';

const PORTFOLIO_STALE_TIME = 2 * 60 * 1000;  // 2 minutes
const FUND_STALE_TIME = 10 * 60 * 1000;       // 10 minutes
const NAV_HISTORY_STALE_TIME = 30 * 60 * 1000; // 30 minutes
const LONG_GC_TIME = 60 * 60 * 1000;          // 1 hour

/**
 * Hook to get portfolio summary with holdings
 */
export const useVirtualPortfolio = () => {
    const queryClient = useQueryClient();

    const {
        data: portfolio,
        isLoading,
        error,
        refetch,
    } = useQuery<VirtualPortfolioSummary>({
        queryKey: ['virtualPortfolio'],
        queryFn: virtualPortfolioService.getPortfolioSummary,
        staleTime: PORTFOLIO_STALE_TIME,
        gcTime: LONG_GC_TIME,
        placeholderData: (previousData) => previousData,
    });

    const refreshPortfolio = useCallback(async () => {
        await queryClient.invalidateQueries({ queryKey: ['virtualPortfolio'] });
    }, [queryClient]);

    return {
        portfolio,
        isLoading,
        error,
        refetch,
        refreshPortfolio,
    };
};

/**
 * Hook to get transaction history
 */
export const useVirtualTransactions = () => {
    const {
        data: transactions,
        isLoading,
        error,
        refetch,
    } = useQuery<VirtualPortfolioTransaction[]>({
        queryKey: ['virtualTransactions'],
        queryFn: virtualPortfolioService.getTransactions,
        staleTime: PORTFOLIO_STALE_TIME,
        gcTime: LONG_GC_TIME,
    });

    return {
        transactions: transactions || [],
        isLoading,
        error,
        refetch,
    };
};

/**
 * Hook to search mutual funds
 */
export const useMutualFundSearch = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<MutualFundSearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    const search = useCallback(async (searchQuery: string) => {
        setQuery(searchQuery);

        if (searchQuery.length < 2) {
            setResults([]);
            return;
        }

        setIsSearching(true);
        try {
            const searchResults = await virtualPortfolioService.searchMutualFunds(searchQuery);
            setResults(searchResults.slice(0, 20)); // Limit to 20 results
        } catch (error) {
            console.error('Search error:', error);
            setResults([]);
        } finally {
            setIsSearching(false);
        }
    }, []);

    const clearSearch = useCallback(() => {
        setQuery('');
        setResults([]);
    }, []);

    return {
        query,
        results,
        isSearching,
        search,
        clearSearch,
        popularFunds: virtualPortfolioService.POPULAR_FUNDS,
    };
};

/**
 * Hook to get mutual fund details — cached longer since fund info is static
 */
export const useMutualFundDetails = (schemeCode: string) => {
    const {
        data: fund,
        isLoading,
        error,
        refetch,
    } = useQuery<MutualFund | null>({
        queryKey: ['mutualFund', schemeCode],
        queryFn: () => virtualPortfolioService.getMutualFundDetails(schemeCode),
        enabled: !!schemeCode,
        staleTime: FUND_STALE_TIME,
        gcTime: LONG_GC_TIME,
    });

    return {
        fund,
        isLoading,
        error,
        refetch,
    };
};

/**
 * Hook to get NAV history — cached aggressively since it's historical data
 */
export const useNAVHistory = (schemeCode: string, days: number = 30) => {
    const {
        data: navHistory,
        isLoading,
        error,
    } = useQuery<MutualFundNAVHistory[]>({
        queryKey: ['navHistory', schemeCode, days],
        queryFn: () => virtualPortfolioService.getNAVHistory(schemeCode, days),
        enabled: !!schemeCode,
        staleTime: NAV_HISTORY_STALE_TIME,
        gcTime: LONG_GC_TIME,
    });

    return {
        navHistory: navHistory || [],
        isLoading,
        error,
    };
};

/**
 * Hook to buy mutual fund
 */
export const useBuyMutualFund = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async ({
            schemeCode,
            schemeName,
            schemeCategory,
            amount,
        }: {
            schemeCode: string;
            schemeName: string;
            schemeCategory: string;
            amount: number;
        }) => {
            const result = await virtualPortfolioService.buyMutualFund(
                schemeCode,
                schemeName,
                schemeCategory,
                amount
            );
            if (!result.success) {
                throw new Error(result.error);
            }
            return result;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['virtualPortfolio'] });
            queryClient.invalidateQueries({ queryKey: ['virtualTransactions'] });
        },
    });

    return mutation;
};

/**
 * Hook to sell mutual fund
 */
export const useSellMutualFund = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async ({
            schemeCode,
            units,
        }: {
            schemeCode: string;
            units: number;
        }) => {
            const result = await virtualPortfolioService.sellMutualFund(schemeCode, units);
            if (!result.success) {
                throw new Error(result.error);
            }
            return result;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['virtualPortfolio'] });
            queryClient.invalidateQueries({ queryKey: ['virtualTransactions'] });
        },
    });

    return mutation;
};

/**
 * Hook to reset portfolio
 */
export const useResetPortfolio = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: virtualPortfolioService.resetPortfolio,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['virtualPortfolio'] });
            queryClient.invalidateQueries({ queryKey: ['virtualTransactions'] });
        },
    });

    return mutation;
};

/**
 * Hook to trigger NAV update from the app
 */
export const useNAVUpdate = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: virtualPortfolioService.triggerNAVUpdate,
        onSuccess: () => {
            // Refresh portfolio data after NAV update
            queryClient.invalidateQueries({ queryKey: ['virtualPortfolio'] });
            queryClient.invalidateQueries({ queryKey: ['mutualFund'] });
        },
    });

    return mutation;
};
