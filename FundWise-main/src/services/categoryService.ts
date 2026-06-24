import { supabase } from '../lib/supabase';

export interface Category {
  id: string;
  name: string;
  display_name: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  order_index: number;
  is_active: boolean;
  created_at: string;
}

export const categoryService = {
  /**
   * Get all active categories
   */
  async getAllCategories() {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('order_index', { ascending: true });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching categories:', error);
      return { success: false, error: 'Failed to fetch categories' };
    }
  },

  /**
   * Get category by ID
   */
  async getCategoryById(categoryId: string) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', categoryId)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching category:', error);
      return { success: false, error: 'Failed to fetch category' };
    }
  },

  /**
   * Get lessons count by category
   */
  async getLessonCountByCategory() {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('category_id')
        .eq('is_published', true);

      if (error) throw error;

      // Count lessons per category
      const counts = data.reduce((acc: any, lesson) => {
        const catId = lesson.category_id;
        acc[catId] = (acc[catId] || 0) + 1;
        return acc;
      }, {});

      return { success: true, data: counts };
    } catch (error) {
      console.error('Error counting lessons:', error);
      return { success: false, error: 'Failed to count lessons' };
    }
  },
};
