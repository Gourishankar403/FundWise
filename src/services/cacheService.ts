/**
 * CacheService — Enhanced AsyncStorage-backed cache with offline resilience.
 *
 * Multi-layer caching strategy:
 * 1. In-memory LRU cache (instant reads, ~50ms)
 * 2. AsyncStorage persistence (survives app restart, ~100-200ms)
 * 3. Network fetch (fresh data, background refresh)
 *
 * Every read checks memory first, then AsyncStorage, then network.
 * Background refresh keeps cache warm without blocking the UI.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../lib/supabase';
import {
  LearningWorld,
  Level,
  LevelQuestion,
} from '../types';

// --------------- CONFIG ---------------
const CACHE_PREFIX = 'fl_cache_';
const TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_MEMORY_ITEMS = 100;

// --------------- IN-MEMORY CACHE (Layer 1) ---------------
const memoryCache = new Map<string, { data: any; ts: number }>();

function getFromMemory<T>(key: string): { data: T; fresh: boolean } | null {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  return { data: entry.data, fresh: isFresh(entry.ts) };
}

function setInMemory<T>(key: string, data: T): void {
  // Evict oldest entries if cache is too large
  if (memoryCache.size >= MAX_MEMORY_ITEMS) {
    const oldest = memoryCache.keys().next().value;
    if (oldest) memoryCache.delete(oldest);
  }
  memoryCache.set(key, { data, ts: Date.now() });
}

// --------------- ASYNC STORAGE HELPERS (Layer 2) ---------------
interface CacheEntry<T> {
  data: T;
  ts: number; // timestamp
}

async function getCache<T>(key: string): Promise<T | null> {
  // Check memory first
  const mem = getFromMemory<T>(key);
  if (mem) return mem.data;

  try {
    const raw = await AsyncStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const entry: CacheEntry<T> = JSON.parse(raw);
    // Populate memory cache
    setInMemory(key, entry.data);
    return entry.data;
  } catch {
    return null;
  }
}

async function setCache<T>(key: string, data: T): Promise<void> {
  // Always update memory cache
  setInMemory(key, data);

  try {
    const entry: CacheEntry<T> = { data, ts: Date.now() };
    await AsyncStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
  } catch {
    // Silently fail — cache is best-effort
  }
}

function isFresh(ts: number): boolean {
  return Date.now() - ts < TTL_MS;
}

async function getCacheWithMeta<T>(key: string): Promise<{ data: T; fresh: boolean } | null> {
  // Check memory first
  const mem = getFromMemory<T>(key);
  if (mem) return mem;

  try {
    const raw = await AsyncStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const entry: CacheEntry<T> = JSON.parse(raw);
    // Populate memory cache
    setInMemory(key, entry.data);
    return { data: entry.data, fresh: isFresh(entry.ts) };
  } catch {
    return null;
  }
}

// --------------- PARSE QUESTIONS ---------------
function parseQuestions(rows: any[]): LevelQuestion[] {
  return (rows || []).map((q: any) => ({
    ...q,
    options: typeof q.options === 'string' ? JSON.parse(q.options) : q.options,
    matching_pairs: typeof q.matching_pairs === 'string' ? JSON.parse(q.matching_pairs) : q.matching_pairs,
    fill_options: typeof q.fill_options === 'string' ? JSON.parse(q.fill_options) : q.fill_options,
    ordering_items: typeof q.ordering_items === 'string' ? JSON.parse(q.ordering_items) : q.ordering_items,
    ordering_correct: typeof q.ordering_correct === 'string' ? JSON.parse(q.ordering_correct) : q.ordering_correct,
  }));
}

// --------------- PUBLIC API ---------------

export const cacheService = {
  // ---- Worlds ----
  async getWorlds(): Promise<LearningWorld[]> {
    const cached = await getCacheWithMeta<LearningWorld[]>('worlds');
    if (cached) {
      // If stale, refresh in background
      if (!cached.fresh) this._refreshWorlds();
      return cached.data;
    }
    return this._refreshWorlds();
  },

  /** Cache-first: return cached data instantly; try network in background to refresh. Falls back gracefully if offline. */
  async getWorldsFresh(): Promise<LearningWorld[]> {
    // 1. Check cache first for instant offline support
    const cached = await getCache<LearningWorld[]>('worlds');
    if (cached && cached.length > 0) {
      // Kick off background refresh without blocking UI
      this._refreshWorlds().catch(() => {/* silent background refresh failure */});
      return cached;
    }
    // 2. No cache — must try network
    try {
      return await this._refreshWorlds();
    } catch {
      throw new Error('No internet connection and no cached data available.');
    }
  },

  /** Force network refresh (ignores cache completely) */
  async refreshWorlds(): Promise<LearningWorld[]> {
    return this._refreshWorlds();
  },

  async _refreshWorlds(): Promise<LearningWorld[]> {
    const { data, error } = await supabase
      .from('worlds')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });
    if (error) throw error;
    const worlds = data || [];
    await setCache('worlds', worlds);
    return worlds;
  },

  // ---- Levels for a world ----
  async getLevelsByWorld(worldId: string): Promise<Level[]> {
    const key = `levels_${worldId}`;
    const cached = await getCacheWithMeta<Level[]>(key);
    if (cached) {
      if (!cached.fresh) this._refreshLevelsByWorld(worldId);
      return cached.data;
    }
    return this._refreshLevelsByWorld(worldId);
  },

  async _refreshLevelsByWorld(worldId: string): Promise<Level[]> {
    const { data, error } = await supabase
      .from('levels')
      .select('*')
      .eq('world_id', worldId)
      .eq('is_active', true)
      .order('order_index', { ascending: true });
    if (error) throw error;
    const levels = data || [];
    await setCache(`levels_${worldId}`, levels);
    // Also cache individual levels in parallel
    await Promise.allSettled(
      levels.map((l) => setCache(`level_${l.id}`, l))
    );
    return levels;
  },

  // ---- Single level (with intro_slides) ----
  async getLevel(levelId: string): Promise<Level | null> {
    const cached = await getCacheWithMeta<Level>(`level_${levelId}`);
    if (cached) {
      if (!cached.fresh) this._refreshLevel(levelId);
      return cached.data;
    }
    return this._refreshLevel(levelId);
  },

  async _refreshLevel(levelId: string): Promise<Level | null> {
    const { data, error } = await supabase
      .from('levels')
      .select('*')
      .eq('id', levelId)
      .single();
    if (error) throw error;
    if (data) await setCache(`level_${levelId}`, data);
    return data;
  },

  // ---- Questions for a level ----
  async getQuestionsByLevel(levelId: string): Promise<LevelQuestion[]> {
    const key = `questions_${levelId}`;
    const cached = await getCacheWithMeta<LevelQuestion[]>(key);
    if (cached) {
      if (!cached.fresh) this._refreshQuestions(levelId);
      return cached.data;
    }
    return this._refreshQuestions(levelId);
  },

  async _refreshQuestions(levelId: string): Promise<LevelQuestion[]> {
    const { data, error } = await supabase
      .from('level_questions')
      .select('*')
      .eq('level_id', levelId)
      .eq('is_active', true)
      .order('order_index', { ascending: true });
    if (error) throw error;
    const questions = parseQuestions(data || []);
    await setCache(`questions_${levelId}`, questions);
    return questions;
  },

  // ---- Prefetch everything for a world (call on world open) ----
  async prefetchWorld(worldId: string): Promise<void> {
    try {
      const levels = await this.getLevelsByWorld(worldId);
      // Pre-fetch questions and level details for ALL levels in parallel
      await Promise.allSettled(
        levels.map(async (l) => {
          await Promise.allSettled([
            this.getQuestionsByLevel(l.id),
            this.getLevel(l.id),
          ]);
        })
      );
    } catch {
      // best-effort
    }
  },

  // ---- Prefetch a single level fully (slides + questions) ----
  async prefetchLevel(levelId: string): Promise<void> {
    try {
      await Promise.allSettled([
        this.getLevel(levelId),
        this.getQuestionsByLevel(levelId),
      ]);
    } catch {
      // best-effort
    }
  },

  // ---- Generic cache read/write (for any data type) ----
  async get<T>(key: string): Promise<T | null> {
    return getCache<T>(key);
  },

  async set<T>(key: string, data: T): Promise<void> {
    return setCache<T>(key, data);
  },

  async getWithMeta<T>(key: string): Promise<{ data: T; fresh: boolean } | null> {
    return getCacheWithMeta<T>(key);
  },

  // ---- Clear all cache ----
  async clearAll(): Promise<void> {
    // Clear memory cache
    memoryCache.clear();

    try {
      const keys = await AsyncStorage.getAllKeys();
      const cacheKeys = keys.filter((k) => k.startsWith(CACHE_PREFIX));
      if (cacheKeys.length > 0) await AsyncStorage.multiRemove(cacheKeys);
    } catch {
      // ignore
    }
  },

  // ---- Cache stats (for debugging) ----
  async getStats(): Promise<{ memoryItems: number; diskItems: number; diskSizeKB: number }> {
    let diskItems = 0;
    let diskSizeKB = 0;
    try {
      const keys = await AsyncStorage.getAllKeys();
      const cacheKeys = keys.filter((k) => k.startsWith(CACHE_PREFIX));
      diskItems = cacheKeys.length;
      
      const entries = await AsyncStorage.multiGet(cacheKeys);
      for (const [, value] of entries) {
        if (value) diskSizeKB += value.length / 1024;
      }
    } catch {
      // ignore
    }
    return {
      memoryItems: memoryCache.size,
      diskItems,
      diskSizeKB: Math.round(diskSizeKB * 100) / 100,
    };
  },
};
