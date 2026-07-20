import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Task, TaskCategory } from '../types/task';

interface TaskState {
  tasks: Task[];
  hasHydrated: boolean;
  addTask: (title: string, category: TaskCategory) => void;
  toggleTask: (taskId: string) => void;
  clearCompleted: () => void;
  setHydrated: (value: boolean) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      hasHydrated: false,
      addTask: (title, category) => {
        const normalized = title.trim();
        if (!normalized) {
          return;
        }

        set((state) => ({
          tasks: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              title: normalized,
              category,
              completed: false,
              createdAt: new Date().toISOString(),
            },
            ...state.tasks,
          ],
        }));
      },
      toggleTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed } : task,
          ),
        }));
      },
      clearCompleted: () => {
        set((state) => ({
          tasks: state.tasks.filter((task) => !task.completed),
        }));
      },
      setHydrated: (value) => {
        set({ hasHydrated: value });
      },
    }),
    {
      name: 'loom-daily-tasks',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ tasks: state.tasks }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
