import { supabase } from '../lib/supabase';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  content: any;
  xp_reward: number;
  order_index: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  completed: boolean;
  score: number | null;
  completed_at: string | null;
}

export const lessonsService = {
  /**
   * Get all published lessons
   */
  async getAllLessons() {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('is_published', true)
        .order('order_index', { ascending: true });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching lessons:', error);
      return { success: false, error: 'Failed to fetch lessons' };
    }
  },

  /**
   * Get lessons by category
   */
  async getLessonsByCategory(category: string) {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('category', category)
        .eq('is_published', true)
        .order('order_index', { ascending: true });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching lessons by category:', error);
      return { success: false, error: 'Failed to fetch lessons' };
    }
  },

  /**
   * Get a single lesson by ID
   */
  async getLessonById(lessonId: string) {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('id', lessonId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching lesson:', error);
      return { success: false, error: 'Failed to fetch lesson' };
    }
  },

  /**
   * Get user progress for all lessons
   */
  async getUserProgress(userId: string) {
    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', userId);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching user progress:', error);
      return { success: false, error: 'Failed to fetch progress' };
    }
  },

  /**
   * Mark a lesson as completed
   */
  async completeLesson(userId: string, lessonId: string, score?: number) {
    try {
      const { data, error } = await supabase
        .from('user_progress')
        .upsert({
          user_id: userId,
          lesson_id: lessonId,
          completed: true,
          score: score || null,
          completed_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error completing lesson:', error);
      return { success: false, error: 'Failed to complete lesson' };
    }
  },

  /**
   * Get lessons with user progress
   */
  async getLessonsWithProgress(userId: string) {
    try {
      const { data: lessons, error: lessonsError } = await supabase
        .from('lessons')
        .select('*')
        .eq('is_published', true)
        .order('order_index', { ascending: true });

      if (lessonsError) throw lessonsError;

      const { data: progress, error: progressError } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', userId);

      if (progressError) throw progressError;

      // Merge lessons with progress
      const lessonsWithProgress = lessons.map(lesson => ({
        ...lesson,
        progress: progress.find(p => p.lesson_id === lesson.id) || null,
      }));

      return { success: true, data: lessonsWithProgress };
    } catch (error) {
      console.error('Error fetching lessons with progress:', error);
      return { success: false, error: 'Failed to fetch lessons with progress' };
    }
  },
};
