import { supabase } from '../lib/supabase';

export interface Quiz {
  id: string;
  lesson_id: string | null;
  title: string;
  questions: QuizQuestion[];
  passing_score: number;
  xp_reward: number;
  created_at: string;
  updated_at: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface QuizResult {
  id: string;
  user_id: string;
  quiz_id: string;
  score: number;
  answers: any;
  passed: boolean;
  created_at: string;
}

export const quizService = {
  /**
   * Get all quizzes
   */
  async getAllQuizzes() {
    try {
      const { data, error } = await supabase
        .from('quizzes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching quizzes:', error);
      return { success: false, error: 'Failed to fetch quizzes' };
    }
  },

  /**
   * Get quiz by ID
   */
  async getQuizById(quizId: string) {
    try {
      const { data, error } = await supabase
        .from('quizzes')
        .select('*')
        .eq('id', quizId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching quiz:', error);
      return { success: false, error: 'Failed to fetch quiz' };
    }
  },

  /**
   * Get quizzes for a lesson
   */
  async getQuizzesByLesson(lessonId: string) {
    try {
      const { data, error } = await supabase
        .from('quizzes')
        .select('*')
        .eq('lesson_id', lessonId);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching lesson quizzes:', error);
      return { success: false, error: 'Failed to fetch lesson quizzes' };
    }
  },

  /**
   * Submit quiz results
   */
  async submitQuizResult(
    userId: string,
    quizId: string,
    score: number,
    answers: any,
    passed: boolean
  ) {
    try {
      const { data, error } = await supabase
        .from('quiz_results')
        .insert({
          user_id: userId,
          quiz_id: quizId,
          score,
          answers,
          passed,
        })
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error submitting quiz result:', error);
      return { success: false, error: 'Failed to submit quiz result' };
    }
  },

  /**
   * Get user's quiz results
   */
  async getUserQuizResults(userId: string) {
    try {
      const { data, error } = await supabase
        .from('quiz_results')
        .select(`
          *,
          quizzes (
            title,
            lesson_id
          )
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching user quiz results:', error);
      return { success: false, error: 'Failed to fetch quiz results' };
    }
  },

  /**
   * Get user's result for a specific quiz
   */
  async getUserQuizResult(userId: string, quizId: string) {
    try {
      const { data, error } = await supabase
        .from('quiz_results')
        .select('*')
        .eq('user_id', userId)
        .eq('quiz_id', quizId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows
      return { success: true, data: data || null };
    } catch (error) {
      console.error('Error fetching user quiz result:', error);
      return { success: false, error: 'Failed to fetch quiz result' };
    }
  },

  /**
   * Check if user passed a quiz
   */
  async hasUserPassedQuiz(userId: string, quizId: string): Promise<boolean> {
    try {
      const { data } = await supabase
        .from('quiz_results')
        .select('passed')
        .eq('user_id', userId)
        .eq('quiz_id', quizId)
        .eq('passed', true)
        .limit(1)
        .single();

      return !!data;
    } catch (error) {
      return false;
    }
  },
};
