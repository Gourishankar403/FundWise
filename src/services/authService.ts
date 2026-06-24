import { supabase } from '../lib/supabase';
import { User } from '../types';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
  requiresEmailConfirmation?: boolean;
  email?: string;
}

/** Maps raw network/auth errors to clean, user-facing messages */
function friendlyError(err: any): string {
  const msg: string = err?.message || err?.toString() || '';
  if (
    msg.includes('Network request failed') ||
    msg.includes('Failed to fetch') ||
    msg.includes('NetworkError') ||
    err?.name === 'TypeError'
  ) {
    return 'No internet connection. Please check your network and try again.';
  }
  if (msg.includes('Invalid login credentials') || msg.includes('invalid_credentials')) {
    return 'Incorrect email or password. Please try again.';
  }
  if (msg.includes('Email not confirmed')) {
    return 'Please verify your email before signing in.';
  }
  if (msg.includes('rate limit') || msg.includes('Too many')) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  return msg || 'Something went wrong. Please try again.';
}

export const authService = {
  isEmailVerified(authUser: any): boolean {
    return !!authUser?.email_confirmed_at;
  },
  async ensureUserProfile(authUser: any, fallbackEmail?: string): Promise<{ success: boolean; error?: string }> {
    if (!authUser?.id) {
      return { success: false, error: 'Invalid auth user' };
    }

    const userEmail = authUser.email || fallbackEmail || '';
    const userName =
      authUser.user_metadata?.name ||
      authUser.user_metadata?.full_name ||
      (userEmail ? userEmail.split('@')[0] : 'Learner');

    const { error } = await supabase
      .from('users')
      .upsert(
        {
          id: authUser.id,
          email: userEmail,
          name: userName,
          xp: 0,
          streak: 0,
          level: 1,
          coins: 0,
        },
        { onConflict: 'id' }
      );

    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  },
  /**
   * Sign up a new user with email and password
   */
  async signUp(email: string, password: string, name: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            full_name: name,
          },
        },
      });

      if (error) {
        if (error.message.includes('Database error saving new user')) {
          return {
            success: false,
            error: 'Sign up could not be completed due to a database issue. Please try again.',
          };
        }
        return { success: false, error: friendlyError(error) };
      }

      if (!data.user) {
        return { success: false, error: 'Failed to create user' };
      }

      // If email confirmation is enabled in Supabase, session is null until verified.
      if (!data.session) {
        return {
          success: true,
          requiresEmailConfirmation: true,
          email,
        };
      }

      // Profile is auto-created by database trigger (see supabase/auth_trigger.sql)
      // Fallback: try to create if trigger wasn't run
      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: data.user.id,
          email: data.user.email || email,
          name,
          xp: 0,
          streak: 0,
          level: 1,
          coins: 0,
        });

      if (profileError) {
        console.warn('Profile insert:', profileError.message, '- Run supabase/auth_trigger.sql if not done');
      }

      const user: User = {
        id: data.user.id,
        email: data.user.email || email,
        name,
        avatar_url: null,
        xp: 0,
        streak: 0,
        level: 1,
        coins: 0,
        onboarding_completed: false,
        assessment_completed: false,
        recommended_world_id: null,
      };

      return { success: true, user };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },

  /**
   * Resend signup confirmation email
   */
  async resendSignupConfirmation(email: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      });

      if (error) {
        const msg = error.message || '';
        if (msg.toLowerCase().includes('rate limit')) {
          return { success: false, error: 'Too many attempts. Please wait 60 seconds before resending.' };
        }
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error?.message || 'An unexpected error occurred' };
    }
  },

  /**
   * Sign in an existing user
   */
  async signIn(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { success: false, error: friendlyError(error) };
      }

      if (!data.user) {
        return { success: false, error: 'Failed to sign in' };
      }

      if (!this.isEmailVerified(data.user)) {
        await supabase.auth.signOut();
        return {
          success: false,
          error: 'Email not confirmed. Please verify your email before signing in.',
          requiresEmailConfirmation: true,
          email,
        };
      }

      // Fetch user profile
      let { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single();

      if (profileError || !profile) {
        const ensured = await this.ensureUserProfile(data.user, email);
        if (!ensured.success) {
          return { success: false, error: ensured.error || 'Failed to create user profile' };
        }

        ({ data: profile, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .single());

        if (profileError || !profile) {
          return { success: false, error: 'Failed to fetch user profile' };
        }
      }

      const user: User = {
        id: profile.id,
        email: profile.email,
        name: profile.name,
        avatar_url: profile.avatar_url ?? null,
        xp: profile.xp,
        streak: profile.streak,
        level: profile.level,
        coins: profile.coins ?? 0,
        onboarding_completed: profile.onboarding_completed ?? false,
        assessment_completed: profile.assessment_completed ?? false,
        recommended_world_id: profile.recommended_world_id ?? null,
      };

      return { success: true, user };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },

  /**
   * Sign out the current user
   */
  async signOut(): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },

  /**
   * Get the current session
   */
  async getSession() {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        return { session: null, error: error.message };
      }
      return { session: data.session, error: null };
    } catch (error) {
      return { session: null, error: 'An unexpected error occurred' };
    }
  },

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<AuthResponse> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { success: false, error: 'No user logged in' };
      }

      if (!this.isEmailVerified(user)) {
        await supabase.auth.signOut();
        return { success: false, error: 'Email not confirmed. Please sign in after verification.' };
      }

      // Fetch user profile
      let { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError || !profile) {
        const ensured = await this.ensureUserProfile(user);
        if (!ensured.success) {
          return { success: false, error: ensured.error || 'Failed to create user profile' };
        }

        ({ data: profile, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single());

        if (profileError || !profile) {
          return { success: false, error: 'Failed to fetch user profile' };
        }
      }

      const userData: User = {
        id: profile.id,
        email: profile.email,
        name: profile.name,
        avatar_url: profile.avatar_url ?? null,
        xp: profile.xp,
        streak: profile.streak,
        level: profile.level,
        coins: profile.coins ?? 0,
        onboarding_completed: profile.onboarding_completed ?? false,
        assessment_completed: profile.assessment_completed ?? false,
        recommended_world_id: profile.recommended_world_id ?? null,
      };

      return { success: true, user: userData };
    } catch (error: any) {
      // Supabase can throw when a persisted refresh token is stale/invalid.
      // In that case, clear local session so the app can continue normally.
      const msg = typeof error?.message === 'string' ? error.message : '';
      const isInvalidRefresh =
        msg.includes('Invalid Refresh Token') ||
        msg.includes('Refresh Token Not Found') ||
        msg.includes('refresh_token_not_found');

      if (isInvalidRefresh) {
        try {
          // Clear local auth session (AsyncStorage) so the next app load is clean.
          await supabase.auth.signOut();
        } catch {
          // ignore
        }
        return { success: false, error: 'Session expired. Please sign in again.' };
      }

      return { success: false, error: msg || 'An unexpected error occurred' };
    }
  },

  /**
   * Update user XP
   */
  async updateUserXP(userId: string, xpToAdd: number): Promise<{ success: boolean; error?: string }> {
    try {
      const { data: currentUser } = await supabase
        .from('users')
        .select('xp, level')
        .eq('id', userId)
        .single();

      if (!currentUser) {
        return { success: false, error: 'User not found' };
      }

      const newXP = currentUser.xp + xpToAdd;
      const newLevel = Math.floor(newXP / 100) + 1; // Simple level calculation

      const { error } = await supabase
        .from('users')
        .update({ xp: newXP, level: newLevel })
        .eq('id', userId);

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },

  /**
   * Sign in with Google via Supabase OAuth
   */
  async signInWithGoogle(): Promise<AuthResponse> {
    try {
      const redirectTo = AuthSession.makeRedirectUri();

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      });

      if (error || !data?.url) {
        return { success: false, error: error?.message || 'Failed to start Google sign in' };
      }

      // Open the OAuth URL in an in-app browser
      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

      if (result.type !== 'success' || !('url' in result)) {
        return { success: false, error: 'Google sign in was cancelled' };
      }

      // Extract tokens from the returned URL
      const url = result.url;
      // Supabase returns tokens in the URL fragment (#access_token=...&refresh_token=...)
      const hashPart = url.includes('#') ? url.split('#')[1] : url.split('?')[1];
      if (!hashPart) {
        return { success: false, error: 'No authentication data received' };
      }

      const params = new URLSearchParams(hashPart);
      const access_token = params.get('access_token');
      const refresh_token = params.get('refresh_token');

      if (!access_token || !refresh_token) {
        return { success: false, error: 'Missing authentication tokens' };
      }

      // Set the session in Supabase
      const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      if (sessionError || !sessionData.user) {
        return { success: false, error: sessionError?.message || 'Failed to set session' };
      }

      // Get or create user profile
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', sessionData.user.id)
        .single();

      if (profile) {
        return {
          success: true,
          user: {
            id: profile.id,
            email: profile.email,
            name: profile.name,
            avatar_url: profile.avatar_url ?? null,
            xp: profile.xp,
            streak: profile.streak,
            level: profile.level,
            coins: profile.coins || 0,
            onboarding_completed: profile.onboarding_completed ?? false,
            assessment_completed: profile.assessment_completed ?? false,
            recommended_world_id: profile.recommended_world_id ?? null,
          },
        };
      }

      // Profile doesn't exist yet — create it
      const userName =
        sessionData.user.user_metadata?.full_name ||
        sessionData.user.user_metadata?.name ||
        sessionData.user.email?.split('@')[0] ||
        'Learner';

      const { error: insertError } = await supabase.from('users').insert({
        id: sessionData.user.id,
        email: sessionData.user.email || '',
        name: userName,
        xp: 0,
        streak: 0,
        level: 1,
      });

      if (insertError) {
        console.warn('Profile create after Google sign in:', insertError.message);
      }

      return {
        success: true,
        user: {
          id: sessionData.user.id,
          email: sessionData.user.email || '',
          name: userName,
          avatar_url: null,
          xp: 0,
          streak: 0,
          level: 1,
          coins: 0,
          onboarding_completed: false,
          assessment_completed: false,
          recommended_world_id: null,
        },
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'An unexpected error occurred' };
    }
  },

  /**
   * Update user streak
   */
  async updateUserStreak(userId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { data: currentUser } = await supabase
        .from('users')
        .select('streak')
        .eq('id', userId)
        .single();

      if (!currentUser) {
        return { success: false, error: 'User not found' };
      }

      const { error } = await supabase
        .from('users')
        .update({ streak: currentUser.streak + 1 })
        .eq('id', userId);

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },

  /**
   * Mark onboarding as complete for a user
   */
  async markOnboardingComplete(
    userId: string,
    assessmentCompleted: boolean = false,
    recommendedWorldId?: string | null
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const updateData: any = {
        onboarding_completed: true,
        assessment_completed: assessmentCompleted,
      };
      if (recommendedWorldId) {
        updateData.recommended_world_id = recommendedWorldId;
      }

      const { error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', userId);

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },
};
