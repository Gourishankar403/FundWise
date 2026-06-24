import { create } from 'zustand';
import { World, Lesson } from '../types';

interface ProgressState {
  worlds: World[];
  currentWorld: string | null;
  completedLessons: string[];
  setWorlds: (worlds: World[]) => void;
  completeLesson: (lessonId: string) => void;
  unlockWorld: (worldId: string) => void;
}

export const useProgressStore = create<ProgressState>((set) => ({
  worlds: [],
  currentWorld: null,
  completedLessons: [],
  setWorlds: (worlds) => set({ worlds }),
  completeLesson: (lessonId) => set((state) => ({
    completedLessons: [...state.completedLessons, lessonId]
  })),
  unlockWorld: (worldId) => set((state) => ({
    worlds: state.worlds.map(world =>
      world.id === worldId ? { ...world, unlocked: true } : world
    )
  })),
}));
