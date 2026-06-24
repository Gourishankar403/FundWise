/**
 * User Store — Zustand store with AsyncStorage persistence.
 *
 * The user object is persisted to disk so the app starts instantly
 * with cached user data (no loading spinner on warm starts).
 * Fresh data is still fetched from Supabase in the background.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';
import { authService } from '../services/authService';
import { offlineQueue } from '../lib/offlineQueue';
import NetInfo from '@react-native-community/netinfo';

interface UserState {
  user: User | null;
  isLoading: boolean;
  _hasHydrated: boolean;
  setUser: (user: User) => void;
  updateXP: (xp: number) => Promise<void>;
  incrementStreak: () => Promise<void>;
  logout: () => Promise<void>;
  initializeUser: () => Promise<void>;
  setHasHydrated: (hydrated: boolean) => void;
  markOnboardingComplete: (assessmentCompleted?: boolean, recommendedWorldId?: string | null) => Promise<void>;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: true,
      _hasHydrated: false,

      setHasHydrated: (hydrated: boolean) => set({ _hasHydrated: hydrated }),

      setUser: (user) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...user } : user,
          isLoading: false,
        })),

      updateXP: async (xp) => {
        const { user } = get();
        if (!user) return;

        // Optimistic update (instant UI feedback)
        set((state) => ({
          user: state.user ? { ...state.user, xp: state.user.xp + xp } : null,
        }));

        // Check connectivity
        const netState = await NetInfo.fetch();
        if (!netState.isConnected) {
          // Queue for later sync
          await offlineQueue.enqueue('updateXP', { userId: user.id, xp });
          return;
        }

        // Update in Supabase
        const result = await authService.updateUserXP(user.id, xp);
        if (!result.success) {
          console.error('Failed to update XP:', result.error);
          // Revert on error (fetch fresh data)
          const response = await authService.getCurrentUser();
          if (response.success && response.user) {
            set({ user: response.user });
          }
        }
      },

      incrementStreak: async () => {
        const { user } = get();
        if (!user) return;

        // Optimistic update
        set((state) => ({
          user: state.user
            ? { ...state.user, streak: state.user.streak + 1 }
            : null,
        }));

        // Check connectivity
        const netState = await NetInfo.fetch();
        if (!netState.isConnected) {
          await offlineQueue.enqueue('incrementStreak', { userId: user.id });
          return;
        }

        // Update in Supabase
        const result = await authService.updateUserStreak(user.id);
        if (!result.success) {
          console.error('Failed to update streak:', result.error);
          const response = await authService.getCurrentUser();
          if (response.success && response.user) {
            set({ user: response.user });
          }
        }
      },

      markOnboardingComplete: async (assessmentCompleted = false, recommendedWorldId = null) => {
        const { user } = get();
        if (!user) return;

        // Optimistic update
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                onboarding_completed: true,
                assessment_completed: assessmentCompleted,
                recommended_world_id: recommendedWorldId,
              }
            : null,
        }));

        // Persist to Supabase
        const result = await authService.markOnboardingComplete(
          user.id,
          assessmentCompleted,
          recommendedWorldId
        );
        if (!result.success) {
          console.error('Failed to mark onboarding complete:', result.error);
        }
      },

      logout: async () => {
        await authService.signOut();
        set({ user: null });
        // Clear offline queue on logout
        await offlineQueue.clear();
      },

      initializeUser: async () => {
        const { _hasHydrated, user: cachedUser } = get();

        // If we already have a cached user from Zustand persist,
        // show it immediately and refresh in the background
        if (cachedUser) {
          set({ isLoading: false });

          // Background refresh
          try {
            const response = await authService.getCurrentUser();
            if (response.success && response.user) {
              set({ user: response.user });
            } else {
              // Session expired — clear cached user
              set({ user: null });
            }
          } catch {
            // Offline — keep using cached user (this is fine!)
          }
          return;
        }

        // No cached user — full loading state
        set({ isLoading: true });
        try {
          const response = await authService.getCurrentUser();
          if (response.success && response.user) {
            set({ user: response.user, isLoading: false });
          } else {
            set({ user: null, isLoading: false });
          }
        } catch (e) {
          // Never let auth restore crash the app
          set({ user: null, isLoading: false });
        }
      },
    }),
    {
      name: 'fundwise-user-store',
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist the user object, not loading/hydration state
      partialize: (state) => ({ user: state.user }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

// ────────────────────────────────────────────────────────────────────────────
// Register offline queue handlers for user mutations
// ────────────────────────────────────────────────────────────────────────────
offlineQueue.registerHandlers({
  updateXP: async (payload: { userId: string; xp: number }) => {
    const result = await authService.updateUserXP(payload.userId, payload.xp);
    if (!result.success) throw new Error(result.error);
  },
  incrementStreak: async (payload: { userId: string }) => {
    const result = await authService.updateUserStreak(payload.userId);
    if (!result.success) throw new Error(result.error);
  },
});
