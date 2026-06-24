import { supabase } from '../lib/supabase';

export interface UserSettings {
  id: string;
  user_id: string;
  notifications_enabled: boolean;
  email_notifications: boolean;
  daily_reminder_time: string | null;
  theme: 'light' | 'dark' | 'auto';
  language: string;
  currency: string;
  created_at: string;
  updated_at: string;
}

export const settingsService = {
  /**
   * Get user settings
   */
  async getUserSettings(userId: string) {
    try {
      const { data, error } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code === 'PGRST116') {
        // No settings found, create default
        return await this.createDefaultSettings(userId);
      }

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching settings:', error);
      return { success: false, error: 'Failed to fetch settings' };
    }
  },

  /**
   * Create default settings for new user
   */
  async createDefaultSettings(userId: string) {
    const defaultSettings = {
      user_id: userId,
      notifications_enabled: true,
      email_notifications: true,
      theme: 'light',
      language: 'en',
      currency: 'INR',
    };

    try {
      const { data, error } = await supabase
        .from('user_settings')
        .upsert(defaultSettings, { onConflict: 'user_id' })
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error creating settings:', error);
      return { success: true, data: { id: 'local-default', ...defaultSettings, daily_reminder_time: null, created_at: '', updated_at: '' } };
    }
  },

  /**
   * Update user settings
   */
  async updateSettings(userId: string, settings: Partial<UserSettings>) {
    try {
      let { data, error } = await supabase
        .from('user_settings')
        .update(settings)
        .eq('user_id', userId)
        .select()
        .single();

      if (error && error.code === 'PGRST116') {
        await this.createDefaultSettings(userId);
        ({ data, error } = await supabase
          .from('user_settings')
          .update(settings)
          .eq('user_id', userId)
          .select()
          .single());
      }

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error updating settings:', error);
      return { success: false, error: 'Failed to update settings' };
    }
  },

  /**
   * Toggle notifications
   */
  async toggleNotifications(userId: string, enabled: boolean) {
    return this.updateSettings(userId, { notifications_enabled: enabled });
  },

  /**
   * Change theme
   */
  async changeTheme(userId: string, theme: 'light' | 'dark' | 'auto') {
    return this.updateSettings(userId, { theme });
  },
};
