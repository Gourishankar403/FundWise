import { supabase } from '../lib/supabase';

export interface Bookmark {
  id: string;
  user_id: string;
  news_article_id: string;
  created_at: string;
}

export const bookmarkService = {
  /**
   * Get user's bookmarked articles
   */
  async getUserBookmarks(userId: string) {
    try {
      const { data, error } = await supabase
        .from('user_bookmarks')
        .select(`
          *,
          news_articles (
            id,
            title,
            summary,
            category,
            image_url,
            published_at
          )
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
      return { success: false, error: 'Failed to fetch bookmarks' };
    }
  },

  /**
   * Add bookmark
   */
  async addBookmark(userId: string, newsArticleId: string) {
    try {
      const { data, error } = await supabase
        .from('user_bookmarks')
        .insert({
          user_id: userId,
          news_article_id: newsArticleId,
        })
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error adding bookmark:', error);
      return { success: false, error: 'Failed to add bookmark' };
    }
  },

  /**
   * Remove bookmark
   */
  async removeBookmark(userId: string, newsArticleId: string) {
    try {
      const { error } = await supabase
        .from('user_bookmarks')
        .delete()
        .eq('user_id', userId)
        .eq('news_article_id', newsArticleId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Error removing bookmark:', error);
      return { success: false, error: 'Failed to remove bookmark' };
    }
  },

  /**
   * Check if article is bookmarked
   */
  async isBookmarked(userId: string, newsArticleId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('user_bookmarks')
        .select('id')
        .eq('user_id', userId)
        .eq('news_article_id', newsArticleId)
        .single();

      return !!data && !error;
    } catch (error) {
      return false;
    }
  },
};
