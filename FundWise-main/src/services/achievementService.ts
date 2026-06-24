import { supabase } from '../lib/supabase';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string | null;
  xp_reward: number;
  criteria: any;
  created_at: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
  achievement?: Achievement;
}

export const achievementService = {
  /**
   * Get all achievements
   */
  async getAllAchievements() {
    try {
      const { data, error } = await supabase
        .from('achievements')
        .select('*')
        .order('xp_reward', { ascending: true });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching achievements:', error);
      return { success: false, error: 'Failed to fetch achievements' };
    }
  },

  /**
   * Get user's unlocked achievements
   */
  async getUserAchievements(userId: string) {
    try {
      const { data, error } = await supabase
        .from('user_achievements')
        .select(`
          *,
          achievements (
            id,
            name,
            description,
            icon,
            xp_reward,
            criteria
          )
        `)
        .eq('user_id', userId)
        .order('unlocked_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching user achievements:', error);
      return { success: false, error: 'Failed to fetch user achievements' };
    }
  },

  /**
   * Get achievements with unlock status for user
   */
  async getAchievementsWithStatus(userId: string) {
    try {
      // Get all achievements
      const { data: achievements, error: achievementsError } = await supabase
        .from('achievements')
        .select('*')
        .order('xp_reward', { ascending: true });

      if (achievementsError) throw achievementsError;

      // Get user's unlocked achievements
      const { data: userAchievements, error: userError } = await supabase
        .from('user_achievements')
        .select('achievement_id, unlocked_at')
        .eq('user_id', userId);

      if (userError) throw userError;

      // Merge the data
      const achievementsWithStatus = achievements.map(achievement => ({
        ...achievement,
        unlocked: userAchievements.some(ua => ua.achievement_id === achievement.id),
        unlockedAt: userAchievements.find(ua => ua.achievement_id === achievement.id)?.unlocked_at || null,
      }));

      return { success: true, data: achievementsWithStatus };
    } catch (error) {
      console.error('Error fetching achievements with status:', error);
      return { success: false, error: 'Failed to fetch achievements' };
    }
  },

  /**
   * Unlock an achievement for a user
   */
  async unlockAchievement(userId: string, achievementId: string) {
    try {
      // Check if already unlocked
      const { data: existing } = await supabase
        .from('user_achievements')
        .select('id')
        .eq('user_id', userId)
        .eq('achievement_id', achievementId)
        .single();

      if (existing) {
        return { success: false, error: 'Achievement already unlocked' };
      }

      // Unlock the achievement
      const { data, error } = await supabase
        .from('user_achievements')
        .insert({
          user_id: userId,
          achievement_id: achievementId,
        })
        .select(`
          *,
          achievements (
            id,
            name,
            description,
            icon,
            xp_reward
          )
        `)
        .single();

      if (error) throw error;

      // Award XP to user
      if (data.achievements && data.achievements.xp_reward) {
        await supabase.rpc('increment_user_xp', {
          user_id: userId,
          xp_amount: data.achievements.xp_reward,
        });
      }

      return { success: true, data };
    } catch (error) {
      console.error('Error unlocking achievement:', error);
      return { success: false, error: 'Failed to unlock achievement' };
    }
  },

  /**
   * Check and award achievements based on criteria
   */
  async checkAndAwardAchievements(userId: string) {
    try {
      // Get user stats
      const { data: user } = await supabase
        .from('users')
        .select('xp, streak')
        .eq('id', userId)
        .single();

      if (!user) return { success: false, error: 'User not found' };

      // Get completed lessons count
      const { count: lessonsCompleted } = await supabase
        .from('user_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('completed', true);

      // Get passed quizzes count
      const { count: quizzesPassed } = await supabase
        .from('quiz_results')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('passed', true);

      // Get all achievements
      const { data: achievements } = await supabase
        .from('achievements')
        .select('*');

      if (!achievements) return { success: false, error: 'No achievements found' };

      // Get already unlocked achievements
      const { data: unlockedAchievements } = await supabase
        .from('user_achievements')
        .select('achievement_id')
        .eq('user_id', userId);

      const unlockedIds = unlockedAchievements?.map(ua => ua.achievement_id) || [];
      const newlyUnlocked: Achievement[] = [];

      // Check each achievement
      for (const achievement of achievements) {
        if (unlockedIds.includes(achievement.id)) continue;

        const criteria = achievement.criteria;
        let shouldUnlock = false;

        if (criteria.type === 'lessons_completed') {
          shouldUnlock = (lessonsCompleted || 0) >= criteria.count;
        } else if (criteria.type === 'quizzes_passed') {
          shouldUnlock = (quizzesPassed || 0) >= criteria.count;
        } else if (criteria.type === 'streak') {
          shouldUnlock = user.streak >= criteria.days;
        } else if (criteria.type === 'total_xp') {
          shouldUnlock = user.xp >= criteria.amount;
        }

        if (shouldUnlock) {
          const result = await this.unlockAchievement(userId, achievement.id);
          if (result.success) {
            newlyUnlocked.push(achievement);
          }
        }
      }

      return { success: true, data: newlyUnlocked };
    } catch (error) {
      console.error('Error checking achievements:', error);
      return { success: false, error: 'Failed to check achievements' };
    }
  },

  /**
   * Get achievement progress for user
   */
  async getAchievementProgress(userId: string) {
    try {
      // Get user stats
      const { data: user } = await supabase
        .from('users')
        .select('xp, streak')
        .eq('id', userId)
        .single();

      // Get completed lessons
      const { count: lessonsCompleted } = await supabase
        .from('user_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('completed', true);

      // Get passed quizzes
      const { count: quizzesPassed } = await supabase
        .from('quiz_results')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('passed', true);

      // Get portfolio items
      const { count: portfolioItems } = await supabase
        .from('user_portfolio')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

      return {
        success: true,
        data: {
          lessonsCompleted: lessonsCompleted || 0,
          quizzesPassed: quizzesPassed || 0,
          totalXP: user?.xp || 0,
          streak: user?.streak || 0,
          portfolioItems: portfolioItems || 0,
        },
      };
    } catch (error) {
      console.error('Error fetching achievement progress:', error);
      return { success: false, error: 'Failed to fetch progress' };
    }
  },
};
