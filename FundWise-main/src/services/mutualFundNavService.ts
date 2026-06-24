/**
 * Mutual Fund NAV Service
 * 
 * This service fetches NAV data from Supabase (which is updated daily by the edge function).
 * Falls back to MFAPI.in if data is not available in Supabase.
 */

import { supabase } from '../lib/supabase';

const MFAPI_BASE_URL = 'https://api.mfapi.in/mf';

export interface MutualFundNAV {
    schemeCode: string;
    schemeName: string;
    schemeCategory: string | null;
    schemeType: string | null;
    nav: number;
    navDate: string;
}

export interface NAVHistory {
    date: string;
    nav: number;
}

/**
 * Get the latest NAV for a mutual fund
 * First tries Supabase, falls back to MFAPI.in
 */
export const getLatestNAV = async (schemeCode: string): Promise<MutualFundNAV | null> => {
    try {
        // Try fetching from Supabase first
        const { data: navData, error } = await supabase
            .from('mutual_fund_nav')
            .select(`
        scheme_code,
        nav,
        nav_date,
        mutual_funds (
          scheme_name,
          scheme_category,
          scheme_type
        )
      `)
            .eq('scheme_code', schemeCode)
            .order('nav_date', { ascending: false })
            .limit(1)
            .single();

        if (!error && navData) {
            const fund = navData.mutual_funds as any;
            return {
                schemeCode: navData.scheme_code,
                schemeName: fund?.scheme_name || 'Unknown Fund',
                schemeCategory: fund?.scheme_category,
                schemeType: fund?.scheme_type,
                nav: parseFloat(navData.nav),
                navDate: navData.nav_date,
            };
        }

        // Fallback to MFAPI.in
        console.log(`NAV not in Supabase, fetching from API for ${schemeCode}`);
        return await fetchNAVFromAPI(schemeCode);
    } catch (error) {
        console.error('Error getting latest NAV:', error);
        // Try API as fallback
        return await fetchNAVFromAPI(schemeCode);
    }
};

/**
 * Fetch NAV directly from MFAPI.in
 */
const fetchNAVFromAPI = async (schemeCode: string): Promise<MutualFundNAV | null> => {
    try {
        const response = await fetch(`${MFAPI_BASE_URL}/${schemeCode}/latest`);
        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();
        if (!data.data || data.data.length === 0) return null;

        const latestNAV = data.data[0];
        const [day, month, year] = latestNAV.date.split('-');
        const navDate = `${year}-${month}-${day}`;

        return {
            schemeCode,
            schemeName: data.meta?.scheme_name || 'Unknown Fund',
            schemeCategory: data.meta?.scheme_category || null,
            schemeType: data.meta?.scheme_type || null,
            nav: parseFloat(latestNAV.nav),
            navDate,
        };
    } catch (error) {
        console.error('Error fetching NAV from API:', error);
        return null;
    }
};

/**
 * Get NAV history for a mutual fund
 * First tries Supabase, falls back to MFAPI.in
 */
export const getNAVHistory = async (schemeCode: string, days: number = 30): Promise<NAVHistory[]> => {
    try {
        // Try fetching from Supabase first
        const { data: navHistory, error } = await supabase
            .from('mutual_fund_nav')
            .select('nav_date, nav')
            .eq('scheme_code', schemeCode)
            .order('nav_date', { ascending: false })
            .limit(days);

        if (!error && navHistory && navHistory.length > 0) {
            return navHistory.map(item => ({
                date: item.nav_date,
                nav: parseFloat(item.nav),
            })).reverse();
        }

        // Fallback to MFAPI.in
        console.log(`NAV history not in Supabase, fetching from API for ${schemeCode}`);
        return await fetchNAVHistoryFromAPI(schemeCode, days);
    } catch (error) {
        console.error('Error getting NAV history:', error);
        return await fetchNAVHistoryFromAPI(schemeCode, days);
    }
};

/**
 * Fetch NAV history directly from MFAPI.in
 */
const fetchNAVHistoryFromAPI = async (schemeCode: string, days: number): Promise<NAVHistory[]> => {
    try {
        const response = await fetch(`${MFAPI_BASE_URL}/${schemeCode}`);
        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();
        if (!data.data) return [];

        return data.data.slice(0, days).map((item: any) => {
            const [day, month, year] = item.date.split('-');
            return {
                date: `${year}-${month}-${day}`,
                nav: parseFloat(item.nav),
            };
        }).reverse();
    } catch (error) {
        console.error('Error fetching NAV history from API:', error);
        return [];
    }
};

/**
 * Search for mutual funds
 */
export const searchMutualFunds = async (query: string): Promise<{ schemeCode: string; schemeName: string }[]> => {
    try {
        // Try searching in Supabase first (full text search on scheme_name)
        const { data: funds, error } = await supabase
            .from('mutual_funds')
            .select('scheme_code, scheme_name')
            .ilike('scheme_name', `%${query}%`)
            .eq('is_active', true)
            .limit(20);

        if (!error && funds && funds.length > 0) {
            return funds.map(f => ({
                schemeCode: f.scheme_code,
                schemeName: f.scheme_name,
            }));
        }

        // Fallback to MFAPI.in
        const response = await fetch(`${MFAPI_BASE_URL}/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();
        return data.map((item: any) => ({
            schemeCode: item.schemeCode.toString(),
            schemeName: item.schemeName,
        }));
    } catch (error) {
        console.error('Error searching mutual funds:', error);
        return [];
    }
};

/**
 * Get fund details with latest NAV
 */
export const getMutualFundDetails = async (schemeCode: string): Promise<MutualFundNAV | null> => {
    return getLatestNAV(schemeCode);
};

/**
 * Track a fund (mark it for daily NAV updates)
 */
export const trackFund = async (
    schemeCode: string,
    schemeName: string,
    schemeCategory?: string,
    schemeType?: string
): Promise<boolean> => {
    try {
        // Add fund to mutual_funds table with is_tracked = true
        const { error } = await supabase
            .from('mutual_funds')
            .upsert({
                scheme_code: schemeCode,
                scheme_name: schemeName,
                scheme_category: schemeCategory || null,
                scheme_type: schemeType || null,
                is_tracked: true,
                is_active: true,
            }, {
                onConflict: 'scheme_code'
            });

        if (error) {
            console.error('Error tracking fund:', error);
            return false;
        }

        return true;
    } catch (error) {
        console.error('Error tracking fund:', error);
        return false;
    }
};

/**
 * Get all tracked funds with their latest NAV
 */
export const getTrackedFundsWithNAV = async (): Promise<MutualFundNAV[]> => {
    try {
        const { data, error } = await supabase
            .from('mutual_funds')
            .select(`
        scheme_code,
        scheme_name,
        scheme_category,
        scheme_type,
        mutual_fund_nav (
          nav,
          nav_date
        )
      `)
            .eq('is_tracked', true)
            .eq('is_active', true)
            .order('scheme_name');

        if (error) throw error;

        return (data || []).map(fund => {
            const latestNav = fund.mutual_fund_nav?.[0];
            return {
                schemeCode: fund.scheme_code,
                schemeName: fund.scheme_name,
                schemeCategory: fund.scheme_category,
                schemeType: fund.scheme_type,
                nav: latestNav ? parseFloat(latestNav.nav) : 0,
                navDate: latestNav?.nav_date || '',
            };
        });
    } catch (error) {
        console.error('Error getting tracked funds:', error);
        return [];
    }
};

/**
 * Get the last NAV update log
 */
export const getLastUpdateLog = async (): Promise<{
    status: string;
    completedAt: string;
    fundsUpdated: number;
    fundsFailed: number;
} | null> => {
    try {
        const { data, error } = await supabase
            .from('nav_update_logs')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

        if (error) throw error;

        return {
            status: data.status,
            completedAt: data.completed_at,
            fundsUpdated: data.funds_updated,
            fundsFailed: data.funds_failed,
        };
    } catch (error) {
        console.error('Error getting update log:', error);
        return null;
    }
};

export const mutualFundNavService = {
    getLatestNAV,
    getNAVHistory,
    searchMutualFunds,
    getMutualFundDetails,
    trackFund,
    getTrackedFundsWithNAV,
    getLastUpdateLog,
};
