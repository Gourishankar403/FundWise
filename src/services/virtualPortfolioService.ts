import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../lib/supabase';
import {
    MutualFund,
    MutualFundNAVHistory,
    MutualFundSearchResult,
    VirtualPortfolioHolding,
    VirtualPortfolioTransaction,
    VirtualPortfolioSummary,
} from '../types';

// MFAPI.in - Free Indian Mutual Fund API (fallback only)
const MFAPI_BASE_URL = 'https://api.mfapi.in/mf';

// Storage keys
const STORAGE_KEYS = {
    HOLDINGS: 'virtual_portfolio_holdings',
    TRANSACTIONS: 'virtual_portfolio_transactions',
    CASH_BALANCE: 'virtual_portfolio_cash',
    INITIALIZED: 'virtual_portfolio_initialized',
};

// Initial virtual cash
const INITIAL_CASH = 1000000; // ₹10,00,000

// Popular mutual funds for quick access (curated top-performing Direct Growth funds)
export const POPULAR_FUNDS: MutualFundSearchResult[] = [
    // Large Cap (7)
    { schemeCode: '118556', schemeName: 'Franklin India Bluechip Fund - Direct - Growth', schemeCategory: 'Large Cap' },
    { schemeCode: '119551', schemeName: 'Axis Bluechip Fund - Direct Plan - Growth', schemeCategory: 'Large Cap' },
    { schemeCode: '120503', schemeName: 'Mirae Asset Large Cap Fund - Direct Plan - Growth', schemeCategory: 'Large Cap' },
    { schemeCode: '118989', schemeName: 'ICICI Prudential Bluechip Fund - Direct Plan - Growth', schemeCategory: 'Large Cap' },
    { schemeCode: '120505', schemeName: 'SBI Blue Chip Fund - Direct Plan - Growth', schemeCategory: 'Large Cap' },
    { schemeCode: '100034', schemeName: 'Nippon India Large Cap Fund - Direct Plan - Growth', schemeCategory: 'Large Cap' },
    { schemeCode: '119597', schemeName: 'Canara Robeco Bluechip Equity Fund - Direct Plan - Growth', schemeCategory: 'Large Cap' },
    // Mid Cap (5)
    { schemeCode: '118778', schemeName: 'HDFC Mid-Cap Opportunities Fund - Direct Plan - Growth', schemeCategory: 'Mid Cap' },
    { schemeCode: '120504', schemeName: 'Kotak Emerging Equity Fund - Direct Plan - Growth', schemeCategory: 'Mid Cap' },
    { schemeCode: '119775', schemeName: 'Axis Midcap Fund - Direct Plan - Growth', schemeCategory: 'Mid Cap' },
    { schemeCode: '101539', schemeName: 'DSP Midcap Fund - Direct Plan - Growth', schemeCategory: 'Mid Cap' },
    { schemeCode: '119307', schemeName: 'SBI Magnum Midcap Fund - Direct Plan - Growth', schemeCategory: 'Mid Cap' },
    // Small Cap (4)
    { schemeCode: '119062', schemeName: 'Axis Small Cap Fund - Direct Plan - Growth', schemeCategory: 'Small Cap' },
    { schemeCode: '119598', schemeName: 'SBI Small Cap Fund - Direct Plan - Growth', schemeCategory: 'Small Cap' },
    { schemeCode: '125494', schemeName: 'Quant Small Cap Fund - Direct Plan - Growth', schemeCategory: 'Small Cap' },
    { schemeCode: '118774', schemeName: 'HDFC Small Cap Fund - Direct Plan - Growth', schemeCategory: 'Small Cap' },
    // Flexi Cap (4)
    { schemeCode: '125354', schemeName: 'Parag Parikh Flexi Cap Fund - Direct Plan - Growth', schemeCategory: 'Flexi Cap' },
    { schemeCode: '118834', schemeName: 'HDFC Flexi Cap Fund - Direct Plan - Growth', schemeCategory: 'Flexi Cap' },
    { schemeCode: '118825', schemeName: 'UTI Flexi Cap Fund - Direct Plan - Growth', schemeCategory: 'Flexi Cap' },
    { schemeCode: '135781', schemeName: 'Quant Flexi Cap Fund - Direct Plan - Growth', schemeCategory: 'Flexi Cap' },
    // Index Funds (4)
    { schemeCode: '119243', schemeName: 'UTI Nifty 50 Index Fund - Direct Plan - Growth', schemeCategory: 'Index Fund' },
    { schemeCode: '120716', schemeName: 'HDFC Index Fund - Nifty 50 Plan - Direct Plan', schemeCategory: 'Index Fund' },
    { schemeCode: '140420', schemeName: 'Motilal Oswal Nifty Midcap 150 Index Fund - Direct Plan', schemeCategory: 'Index Fund' },
    { schemeCode: '147610', schemeName: 'Navi Nifty 50 Index Fund - Direct Plan - Growth', schemeCategory: 'Index Fund' },
    // ELSS / Tax Saving (3)
    { schemeCode: '119770', schemeName: 'Axis Long Term Equity Fund - Direct Plan - Growth', schemeCategory: 'ELSS' },
    { schemeCode: '120356', schemeName: 'Mirae Asset Tax Saver Fund - Direct Plan - Growth', schemeCategory: 'ELSS' },
    { schemeCode: '125307', schemeName: 'Quant Tax Plan - Direct Plan - Growth', schemeCategory: 'ELSS' },
    // Debt / Liquid (4)
    { schemeCode: '119455', schemeName: 'HDFC Short Term Debt Fund - Direct Plan - Growth', schemeCategory: 'Debt' },
    { schemeCode: '120837', schemeName: 'ICICI Prudential Short Term Fund - Direct Plan - Growth', schemeCategory: 'Debt' },
    { schemeCode: '119184', schemeName: 'Axis Liquid Fund - Direct Plan - Growth', schemeCategory: 'Debt' },
    { schemeCode: '120269', schemeName: 'SBI Liquid Fund - Direct Plan - Growth', schemeCategory: 'Debt' },
];

// Helper to generate unique ID
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// ============================================
// SMART RANKING HELPERS
// ============================================

/**
 * Rank and filter search results intelligently:
 * 1. Filter out IDCW/Dividend plans (most users want Growth)
 * 2. Prioritize Direct Plan - Growth variants
 * 3. Sort by relevance to search query
 */
const rankSearchResults = (results: MutualFundSearchResult[], query: string): MutualFundSearchResult[] => {
    const queryLower = query.toLowerCase();

    // Filter out IDCW/Dividend/Institutional plans unless explicitly searched
    const filtered = results.filter(fund => {
        const name = fund.schemeName.toLowerCase();
        // Keep all if user explicitly searched for IDCW
        if (queryLower.includes('idcw') || queryLower.includes('dividend')) return true;
        // Filter out IDCW/Dividend/Institutional
        if (name.includes('idcw') || name.includes('dividend')) return false;
        if (name.includes('institutional') && !queryLower.includes('institutional')) return false;
        return true;
    });

    // Score each result
    const scored = filtered.map(fund => {
        let score = 0;
        const name = fund.schemeName.toLowerCase();

        // Direct Plan - Growth is highest priority
        if (name.includes('direct plan') && name.includes('growth')) score += 100;
        else if (name.includes('direct') && name.includes('growth')) score += 90;
        else if (name.includes('growth')) score += 50;
        else if (name.includes('direct')) score += 40;

        // Exact match with query gets bonus
        if (name.startsWith(queryLower)) score += 30;

        // Has NAV data = more useful
        if (fund.nav && fund.nav > 0) score += 20;

        // Has daily change data
        if (fund.dayChange !== undefined) score += 10;

        return { fund, score };
    });

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);

    return scored.map(s => s.fund);
};

// ============================================
// API FUNCTIONS - Supabase first, MFAPI fallback
// ============================================

/**
 * Search for mutual funds by name
 * Returns NAV + previous NAV + category for rich search cards
 * Smart ranking: Direct Growth first, IDCW filtered out
 */
export const searchMutualFunds = async (query: string): Promise<MutualFundSearchResult[]> => {
    try {
        // Try Supabase first - search active funds with NAV data + previous_nav
        const { data: funds, error } = await supabase
            .from('mutual_funds')
            .select('scheme_code, scheme_name, scheme_category, last_nav, previous_nav, last_nav_date')
            .ilike('scheme_name', `%${query}%`)
            .eq('is_active', true)
            .not('last_nav', 'is', null)
            .order('scheme_name')
            .limit(50); // Fetch more, we'll filter and rank

        if (!error && funds && funds.length > 0) {
            const results: MutualFundSearchResult[] = funds.map(f => {
                const nav = f.last_nav ? parseFloat(f.last_nav) : undefined;
                const previousNav = f.previous_nav ? parseFloat(f.previous_nav) : undefined;
                const dayChange = (nav && previousNav) ? nav - previousNav : undefined;
                const dayChangePercent = (nav && previousNav && previousNav > 0)
                    ? ((nav - previousNav) / previousNav) * 100
                    : undefined;

                return {
                    schemeCode: f.scheme_code,
                    schemeName: f.scheme_name,
                    schemeCategory: f.scheme_category || undefined,
                    nav,
                    previousNav,
                    navDate: f.last_nav_date || undefined,
                    dayChange,
                    dayChangePercent,
                };
            });

            return rankSearchResults(results, query).slice(0, 20);
        }

        // If no results with NAV filter, try without
        const { data: fundsNoNav, error: error2 } = await supabase
            .from('mutual_funds')
            .select('scheme_code, scheme_name, scheme_category')
            .ilike('scheme_name', `%${query}%`)
            .eq('is_active', true)
            .order('scheme_name')
            .limit(50);

        if (!error2 && fundsNoNav && fundsNoNav.length > 0) {
            const results: MutualFundSearchResult[] = fundsNoNav.map(f => ({
                schemeCode: f.scheme_code,
                schemeName: f.scheme_name,
                schemeCategory: f.scheme_category || undefined,
            }));

            return rankSearchResults(results, query).slice(0, 20);
        }

        // Fallback to MFAPI.in
        console.log(`No Supabase results for "${query}", falling back to MFAPI`);
        const response = await fetch(`${MFAPI_BASE_URL}/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('Failed to search funds');

        const data = await response.json();
        const apiResults: MutualFundSearchResult[] = data.map((item: any) => ({
            schemeCode: item.schemeCode.toString(),
            schemeName: item.schemeName,
        }));

        return rankSearchResults(apiResults, query).slice(0, 20);
    } catch (error) {
        console.error('Error searching mutual funds:', error);
        return [];
    }
};

/**
 * Get mutual fund details and current NAV
 * First checks Supabase tables, then falls back to MFAPI.in
 */
export const getMutualFundDetails = async (schemeCode: string): Promise<MutualFund | null> => {
    try {
        // Try fetching from Supabase first
        const { data: fundData, error: fundError } = await supabase
            .from('mutual_funds')
            .select('scheme_code, scheme_name, scheme_category, scheme_type, last_nav, last_nav_date, previous_nav')
            .eq('scheme_code', schemeCode)
            .single();

        if (!fundError && fundData && fundData.last_nav) {
            return {
                schemeCode: fundData.scheme_code,
                schemeName: fundData.scheme_name || 'Unknown Fund',
                schemeCategory: fundData.scheme_category || 'Unknown',
                schemeType: fundData.scheme_type || 'Open Ended',
                nav: parseFloat(fundData.last_nav),
                navDate: fundData.last_nav_date || '',
                lastUpdated: new Date().toISOString(),
            };
        }

        // Fallback to MFAPI.in
        console.log(`NAV not in Supabase for ${schemeCode}, falling back to API`);
        return await fetchMutualFundFromAPI(schemeCode);
    } catch (error) {
        console.error('Error fetching fund details:', error);
        return await fetchMutualFundFromAPI(schemeCode);
    }
};

/**
 * Fetch from MFAPI.in directly (fallback)
 */
const fetchMutualFundFromAPI = async (schemeCode: string): Promise<MutualFund | null> => {
    try {
        const response = await fetch(`${MFAPI_BASE_URL}/${schemeCode}`);
        if (!response.ok) return null;

        const data = await response.json();

        if (!data.data || data.data.length === 0) {
            // No NAV data available for this scheme — not an error, just missing data
            return null;
        }

        const latestNAV = data.data[0];

        return {
            schemeCode: schemeCode,
            schemeName: data.meta?.scheme_name || 'Unknown Fund',
            schemeCategory: data.meta?.scheme_category || 'Unknown',
            schemeType: data.meta?.scheme_type || 'Open Ended',
            nav: parseFloat(latestNAV.nav),
            navDate: latestNAV.date,
            lastUpdated: new Date().toISOString(),
        };
    } catch (error) {
        console.log('Fund API fallback unavailable for', schemeCode);
        return null;
    }
};

/**
 * Get NAV history for a fund (for charts)
 * LAZY CACHING: Tries Supabase first, if missing fetches from MFAPI 
 * and saves to Supabase in background for future reads
 */
export const getNAVHistory = async (schemeCode: string, days: number = 30): Promise<MutualFundNAVHistory[]> => {
    try {
        // Try Supabase first
        const { data: navHistory, error } = await supabase
            .from('mutual_fund_nav')
            .select('nav_date, nav')
            .eq('scheme_code', schemeCode)
            .order('nav_date', { ascending: false })
            .limit(days);

        if (!error && navHistory && navHistory.length >= Math.min(days, 5)) {
            // We have enough data in Supabase
            return navHistory.map(item => ({
                date: item.nav_date,
                nav: parseFloat(item.nav),
            })).reverse();
        }

        // Fallback to MFAPI.in + lazy cache to Supabase
        const response = await fetch(`${MFAPI_BASE_URL}/${schemeCode}`);
        if (!response.ok) throw new Error('Failed to fetch NAV history');

        const data = await response.json();
        if (!data.data) return [];

        const historyData: MutualFundNAVHistory[] = data.data.slice(0, days).map((item: any) => ({
            date: item.date,
            nav: parseFloat(item.nav),
        })).reverse();

        // LAZY CACHE: Save to Supabase in background (don't await)
        cacheNAVHistoryToSupabase(schemeCode, data.data).catch(err =>
            console.log('Background NAV cache error (non-critical):', err)
        );

        return historyData;
    } catch (error) {
        console.error('Error fetching NAV history:', error);
        return [];
    }
};

/**
 * Background function to cache NAV history from API to Supabase
 * Saves up to 365 days of data for future fast reads
 */
const cacheNAVHistoryToSupabase = async (schemeCode: string, apiData: any[]) => {
    try {
        // Take last 365 days of data
        const records = apiData.slice(0, 365).map((item: any) => {
            // Parse date from DD-MM-YYYY to YYYY-MM-DD
            const parts = item.date.split('-');
            const navDate = parts.length === 3
                ? `${parts[2]}-${parts[1]}-${parts[0]}`
                : item.date;

            return {
                scheme_code: schemeCode,
                nav_date: navDate,
                nav: parseFloat(item.nav),
            };
        });

        if (records.length === 0) return;

        // Batch upsert in chunks of 100
        const chunkSize = 100;
        for (let i = 0; i < records.length; i += chunkSize) {
            const chunk = records.slice(i, i + chunkSize);
            await supabase
                .from('mutual_fund_nav')
                .upsert(chunk, { onConflict: 'scheme_code,nav_date' });
        }

        console.log(`Cached ${records.length} NAV records for ${schemeCode}`);
    } catch (error) {
        console.error('Error caching NAV history:', error);
    }
};

/**
 * Trigger NAV update for all tracked funds
 */
export const triggerNAVUpdate = async (): Promise<{ success: boolean; message: string }> => {
    try {
        const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
        const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            throw new Error('Supabase credentials not configured');
        }

        const response = await fetch(`${supabaseUrl}/functions/v1/bulk-update-nav`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${supabaseKey}`,
                'apikey': supabaseKey,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ offset: 0, limit: 1000 }),
        });

        if (!response.ok) {
            throw new Error(`Update failed: ${response.status}`);
        }

        const result = await response.json();
        return {
            success: result.success,
            message: `Updated ${result.processed || 0} funds, ${result.failed || 0} failed`,
        };
    } catch (error: any) {
        console.error('Error triggering NAV update:', error);
        return {
            success: false,
            message: error.message || 'Failed to trigger NAV update',
        };
    }
};

/**
 * Track a fund for daily NAV updates
 */
export const trackFundForUpdates = async (schemeCode: string, schemeName: string, category?: string): Promise<void> => {
    try {
        await supabase
            .from('mutual_funds')
            .upsert({
                scheme_code: schemeCode,
                scheme_name: schemeName,
                scheme_category: category || null,
                is_tracked: true,
                is_active: true,
            }, {
                onConflict: 'scheme_code'
            });
    } catch (error) {
        console.error('Error tracking fund:', error);
    }
};

// ============================================
// PORTFOLIO STORAGE FUNCTIONS
// ============================================

export const initializePortfolio = async (): Promise<void> => {
    try {
        const initialized = await AsyncStorage.getItem(STORAGE_KEYS.INITIALIZED);
        if (!initialized) {
            await AsyncStorage.setItem(STORAGE_KEYS.CASH_BALANCE, INITIAL_CASH.toString());
            await AsyncStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify([]));
            await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify([]));
            await AsyncStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
        }
    } catch (error) {
        console.error('Error initializing portfolio:', error);
    }
};

export const resetPortfolio = async (): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.CASH_BALANCE, INITIAL_CASH.toString());
        await AsyncStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify([]));
        await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify([]));
    } catch (error) {
        console.error('Error resetting portfolio:', error);
    }
};

export const getCashBalance = async (): Promise<number> => {
    try {
        const balance = await AsyncStorage.getItem(STORAGE_KEYS.CASH_BALANCE);
        return balance ? parseFloat(balance) : INITIAL_CASH;
    } catch (error) {
        console.error('Error getting cash balance:', error);
        return INITIAL_CASH;
    }
};

export const getHoldings = async (): Promise<VirtualPortfolioHolding[]> => {
    try {
        const holdingsJson = await AsyncStorage.getItem(STORAGE_KEYS.HOLDINGS);
        return holdingsJson ? JSON.parse(holdingsJson) : [];
    } catch (error) {
        console.error('Error getting holdings:', error);
        return [];
    }
};

export const getTransactions = async (): Promise<VirtualPortfolioTransaction[]> => {
    try {
        const transactionsJson = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
        return transactionsJson ? JSON.parse(transactionsJson) : [];
    } catch (error) {
        console.error('Error getting transactions:', error);
        return [];
    }
};

export const updateHoldingsWithCurrentNAV = async (
    holdings: VirtualPortfolioHolding[]
): Promise<VirtualPortfolioHolding[]> => {
    const updatedHoldings = await Promise.all(
        holdings.map(async (holding) => {
            try {
                const fundDetails = await getMutualFundDetails(holding.schemeCode);
                if (fundDetails) {
                    const currentValue = holding.units * fundDetails.nav;
                    const profitLoss = currentValue - holding.investedAmount;
                    const profitLossPercent = (profitLoss / holding.investedAmount) * 100;

                    return {
                        ...holding,
                        currentNav: fundDetails.nav,
                        currentValue,
                        profitLoss,
                        profitLossPercent,
                        lastUpdated: new Date().toISOString(),
                    };
                }
                return holding;
            } catch (error) {
                return holding;
            }
        })
    );

    await AsyncStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify(updatedHoldings));
    return updatedHoldings;
};

export const buyMutualFund = async (
    schemeCode: string,
    schemeName: string,
    schemeCategory: string,
    amount: number
): Promise<{ success: boolean; error?: string }> => {
    try {
        const cashBalance = await getCashBalance();
        if (amount > cashBalance) return { success: false, error: 'Insufficient cash balance' };
        if (amount < 100) return { success: false, error: 'Minimum investment is ₹100' };

        const fundDetails = await getMutualFundDetails(schemeCode);
        if (!fundDetails) return { success: false, error: 'Unable to fetch fund details' };

        const nav = fundDetails.nav;
        const units = amount / nav;

        // Track this fund for daily NAV updates
        await trackFundForUpdates(schemeCode, schemeName, schemeCategory);

        const holdings = await getHoldings();
        const existingHoldingIndex = holdings.findIndex(h => h.schemeCode === schemeCode);

        if (existingHoldingIndex >= 0) {
            const existing = holdings[existingHoldingIndex];
            const newUnits = existing.units + units;
            const newInvestedAmount = existing.investedAmount + amount;
            const newAvgBuyNav = newInvestedAmount / newUnits;
            const currentValue = newUnits * nav;

            holdings[existingHoldingIndex] = {
                ...existing,
                units: newUnits,
                avgBuyNav: newAvgBuyNav,
                currentNav: nav,
                investedAmount: newInvestedAmount,
                currentValue,
                profitLoss: currentValue - newInvestedAmount,
                profitLossPercent: ((currentValue - newInvestedAmount) / newInvestedAmount) * 100,
                lastUpdated: new Date().toISOString(),
            };
        } else {
            const newHolding: VirtualPortfolioHolding = {
                id: generateId(),
                userId: 'virtual_user',
                schemeCode,
                schemeName,
                schemeCategory,
                units,
                avgBuyNav: nav,
                currentNav: nav,
                investedAmount: amount,
                currentValue: amount,
                profitLoss: 0,
                profitLossPercent: 0,
                purchaseDate: new Date().toISOString(),
                lastUpdated: new Date().toISOString(),
            };
            holdings.push(newHolding);
        }

        const transactions = await getTransactions();
        const newTransaction: VirtualPortfolioTransaction = {
            id: generateId(),
            userId: 'virtual_user',
            schemeCode,
            schemeName,
            type: 'BUY',
            units,
            nav,
            amount,
            transactionDate: new Date().toISOString(),
            createdAt: new Date().toISOString(),
        };
        transactions.unshift(newTransaction);

        const newBalance = cashBalance - amount;

        await AsyncStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify(holdings));
        await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
        await AsyncStorage.setItem(STORAGE_KEYS.CASH_BALANCE, newBalance.toString());

        return { success: true };
    } catch (error) {
        console.error('Error buying mutual fund:', error);
        return { success: false, error: 'Transaction failed. Please try again.' };
    }
};

export const sellMutualFund = async (
    schemeCode: string,
    units: number
): Promise<{ success: boolean; error?: string }> => {
    try {
        const holdings = await getHoldings();
        const holdingIndex = holdings.findIndex(h => h.schemeCode === schemeCode);

        if (holdingIndex < 0) return { success: false, error: 'Holding not found' };

        const holding = holdings[holdingIndex];
        if (units > holding.units) return { success: false, error: 'Insufficient units' };

        const fundDetails = await getMutualFundDetails(schemeCode);
        if (!fundDetails) return { success: false, error: 'Unable to fetch fund details' };

        const nav = fundDetails.nav;
        const amount = units * nav;

        if (units >= holding.units * 0.9999) {
            holdings.splice(holdingIndex, 1);
        } else {
            const newUnits = holding.units - units;
            const proportionSold = units / holding.units;
            const investedSold = holding.investedAmount * proportionSold;
            const newInvestedAmount = holding.investedAmount - investedSold;
            const currentValue = newUnits * nav;

            holdings[holdingIndex] = {
                ...holding,
                units: newUnits,
                currentNav: nav,
                investedAmount: newInvestedAmount,
                currentValue,
                profitLoss: currentValue - newInvestedAmount,
                profitLossPercent: ((currentValue - newInvestedAmount) / newInvestedAmount) * 100,
                lastUpdated: new Date().toISOString(),
            };
        }

        const transactions = await getTransactions();
        const newTransaction: VirtualPortfolioTransaction = {
            id: generateId(),
            userId: 'virtual_user',
            schemeCode,
            schemeName: holding.schemeName,
            type: 'SELL',
            units,
            nav,
            amount,
            transactionDate: new Date().toISOString(),
            createdAt: new Date().toISOString(),
        };
        transactions.unshift(newTransaction);

        const cashBalance = await getCashBalance();
        const newBalance = cashBalance + amount;

        await AsyncStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify(holdings));
        await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
        await AsyncStorage.setItem(STORAGE_KEYS.CASH_BALANCE, newBalance.toString());

        return { success: true };
    } catch (error) {
        console.error('Error selling mutual fund:', error);
        return { success: false, error: 'Transaction failed. Please try again.' };
    }
};

export const getPortfolioSummary = async (): Promise<VirtualPortfolioSummary> => {
    try {
        await initializePortfolio();

        const cashBalance = await getCashBalance();
        let holdings = await getHoldings();

        if (holdings.length > 0) {
            holdings = await updateHoldingsWithCurrentNAV(holdings);
        }

        const totalInvested = holdings.reduce((sum, h) => sum + h.investedAmount, 0);
        const currentValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
        const totalProfitLoss = currentValue - totalInvested;
        const totalProfitLossPercent = totalInvested > 0 ? (totalProfitLoss / totalInvested) * 100 : 0;

        const todayChange = totalProfitLoss * 0.01;
        const todayChangePercent = totalProfitLossPercent * 0.01;

        return {
            totalInvested,
            currentValue,
            totalProfitLoss,
            totalProfitLossPercent,
            cashBalance,
            holdings,
            todayChange,
            todayChangePercent,
        };
    } catch (error) {
        console.error('Error getting portfolio summary:', error);
        return {
            totalInvested: 0,
            currentValue: 0,
            totalProfitLoss: 0,
            totalProfitLossPercent: 0,
            cashBalance: INITIAL_CASH,
            holdings: [],
            todayChange: 0,
            todayChangePercent: 0,
        };
    }
};

export const virtualPortfolioService = {
    searchMutualFunds,
    getMutualFundDetails,
    getNAVHistory,
    initializePortfolio,
    resetPortfolio,
    getCashBalance,
    getHoldings,
    getTransactions,
    buyMutualFund,
    sellMutualFund,
    getPortfolioSummary,
    updateHoldingsWithCurrentNAV,
    triggerNAVUpdate,
    trackFundForUpdates,
    POPULAR_FUNDS,
};
