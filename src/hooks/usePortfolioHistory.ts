/**
 * usePortfolioHistory — builds a daily portfolio-value series from each
 * holding's NAV history.
 *
 * Each day's value = sum(holding.units * navOnThatDay) over all holdings
 * that already existed by that day. For days before a holding was bought,
 * its contribution is 0.
 */
import { useQuery } from '@tanstack/react-query';
import { virtualPortfolioService } from '../services/virtualPortfolioService';
import type { VirtualPortfolioHolding, MutualFundNAVHistory } from '../types';

export type PortfolioHistoryRange = '1M' | '3M' | '6M' | '1Y' | 'ALL';

export interface PortfolioHistoryPoint {
    date: string;     // YYYY-MM-DD
    timestamp: number;
    value: number;
}

const RANGE_DAYS: Record<PortfolioHistoryRange, number> = {
    '1M': 31,
    '3M': 93,
    '6M': 186,
    '1Y': 366,
    'ALL': 365 * 3, // cap at 3y to keep request reasonable
};

const STALE_TIME = 30 * 60 * 1000; // 30 min
const GC_TIME = 60 * 60 * 1000;    // 1 hour

// Convert "YYYY-MM-DD" → timestamp (ms). Handles either order tolerantly.
const toTimestamp = (date: string): number => {
    const parts = date.split('-');
    if (parts.length !== 3) return Date.now();
    // ISO: 2026-05-24
    if (parts[0].length === 4) return new Date(`${parts[0]}-${parts[1]}-${parts[2]}T00:00:00Z`).getTime();
    // DD-MM-YYYY
    return new Date(`${parts[2]}-${parts[1]}-${parts[0]}T00:00:00Z`).getTime();
};

const normalizeDate = (date: string): string => {
    const parts = date.split('-');
    if (parts.length !== 3) return date;
    if (parts[0].length === 4) return date;
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
};

export const usePortfolioHistory = (
    holdings: VirtualPortfolioHolding[],
    range: PortfolioHistoryRange,
) => {
    const days = RANGE_DAYS[range];
    const holdingsKey = holdings
        .map(h => `${h.schemeCode}:${h.units.toFixed(4)}:${h.purchaseDate}`)
        .join('|');

    return useQuery<PortfolioHistoryPoint[]>({
        queryKey: ['portfolioHistory', holdingsKey, range],
        enabled: holdings.length > 0,
        staleTime: STALE_TIME,
        gcTime: GC_TIME,
        queryFn: async () => {
            // Fetch NAV history for every holding in parallel
            const navByHolding = await Promise.all(
                holdings.map(async (h) => {
                    const history = await virtualPortfolioService.getNAVHistory(h.schemeCode, days);
                    return { holding: h, history };
                }),
            );

            // Build a lookup: scheme_code → { dateISO → nav }
            const navLookup = new Map<string, Map<string, number>>();
            const allDates = new Set<string>();

            for (const { holding, history } of navByHolding) {
                const map = new Map<string, number>();
                for (const point of history as MutualFundNAVHistory[]) {
                    const iso = normalizeDate(point.date);
                    map.set(iso, point.nav);
                    allDates.add(iso);
                }
                navLookup.set(holding.schemeCode, map);
            }

            if (allDates.size === 0) return [];

            // Sort dates ascending
            const sortedDates = Array.from(allDates).sort();

            // For each holding track last-known NAV (forward-fill weekend/holiday gaps)
            const lastNav = new Map<string, number>();
            const purchaseTs = new Map<string, number>();
            for (const h of holdings) {
                purchaseTs.set(h.schemeCode, new Date(h.purchaseDate).getTime());
            }

            const series: PortfolioHistoryPoint[] = [];

            for (const dateISO of sortedDates) {
                const dayTs = toTimestamp(dateISO);
                let total = 0;

                for (const h of holdings) {
                    const map = navLookup.get(h.schemeCode);
                    const nav = map?.get(dateISO);
                    if (nav !== undefined) lastNav.set(h.schemeCode, nav);
                    const useNav = lastNav.get(h.schemeCode);

                    // Skip if holding didn't exist yet (purchaseDate is after this day)
                    const bought = purchaseTs.get(h.schemeCode) ?? 0;
                    if (dayTs < bought - 24 * 60 * 60 * 1000) continue;
                    if (useNav === undefined) continue;

                    total += h.units * useNav;
                }

                series.push({ date: dateISO, timestamp: dayTs, value: total });
            }

            return series;
        },
    });
};
