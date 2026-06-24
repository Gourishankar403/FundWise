import { supabase } from '../lib/supabase';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  source: string | null;
  image_url: string | null;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export const newsService = {
  /**
   * Get all news articles
   */
  async getAllNews(limit: number = 50) {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .order('published_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching news:', error);
      return { success: false, error: 'Failed to fetch news' };
    }
  },

  /**
   * Get news by category
   */
  async getNewsByCategory(category: string, limit: number = 20) {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .eq('category', category)
        .order('published_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching news by category:', error);
      return { success: false, error: 'Failed to fetch news' };
    }
  },

  /**
   * Get a single news article
   */
  async getNewsById(newsId: string) {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .eq('id', newsId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching news article:', error);
      return { success: false, error: 'Failed to fetch news article' };
    }
  },

  /**
   * Get latest news (for homepage)
   */
  async getLatestNews(limit: number = 5) {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .order('published_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching latest news:', error);
      return { success: false, error: 'Failed to fetch latest news' };
    }
  },

  /**
   * Get latest rows from the "news" table
   */
  async getLatestNewsRows(limit: number = 3) {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (!error) {
        return { success: true, data };
      }

      // Fallback if created_at is not present
      const fallback = await supabase
        .from('news')
        .select('*')
        .order('published_at', { ascending: false })
        .limit(limit);

      if (fallback.error) throw fallback.error;
      return { success: true, data: fallback.data };
    } catch (error) {
      console.error('Error fetching latest news rows:', error);
      return { success: false, error: 'Failed to fetch latest news rows' };
    }
  },

  /**
   * Search news articles
   */
  async searchNews(query: string) {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .or(`title.ilike.%${query}%,summary.ilike.%${query}%,content.ilike.%${query}%`)
        .order('published_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error searching news:', error);
      return { success: false, error: 'Failed to search news' };
    }
  },
};
