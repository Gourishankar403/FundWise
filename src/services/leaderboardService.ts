import { supabase } from '../lib/supabase';

export interface LeaderboardEntry {
  id: string;
  user_id: string;
  period: 'daily' | 'weekly' | 'monthly' | 'all_time';
  rank: number;
  xp: number;
  lessons_completed: number;
  quizzes_passed: number;
  period_start: string;
  period_end: string;
  user?: {
    name: string;
    avatar_url: string | null;
  };
}

export const leaderboardService = {
  /**
   * Get leaderboard for a period
   */
  async getLeaderboard(
    period: 'daily' | 'weekly' | 'monthly' | 'all_time',
    limit: number = 50
  ) {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('leaderboard_entries')
        .select(`
          *,
          users (
            name,
            avatar_url
          )
        `)
        .eq('period', period)
        .eq('period_start', today)
        .order('rank', { ascending: true })
        .limit(limit);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      return { success: false, error: 'Failed to fetch leaderboard' };
    }
  },

  /**
   * Get user's leaderboard position
   */
  async getUserPosition(
    userId: string,
    period: 'daily' | 'weekly' | 'monthly' | 'all_time'
  ) {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('leaderboard_entries')
        .select('*')
        .eq('user_id', userId)
        .eq('period', period)
        .eq('period_start', today)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data: data || null };
    } catch (error) {
      console.error('Error fetching user position:', error);
      return { success: false, error: 'Failed to fetch position' };
    }
  },

  /**
   * Get top users (simplified, without period)
   */
  async getTopUsers(limit: number = 10) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, name, avatar_url, xp, level')
        .order('xp', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching top users:', error);
      return { success: false, error: 'Failed to fetch top users' };
    }
  },
};
