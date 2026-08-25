import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PomodoroMode, PomodoroState } from './pomodoro.types';

const DEFAULT_WORK_DURATION = 25 * 60;
const DEFAULT_BREAK_DURATION = 5 * 60;

export const usePomodoroStore = create<PomodoroState>()(
  persist(
    (set, get) => ({
      mode: 'work',
      timeLeft: DEFAULT_WORK_DURATION,
      isRunning: false,
      targetTimestamp: null,
      selectedEntity: null,
      workDuration: DEFAULT_WORK_DURATION,
      breakDuration: DEFAULT_BREAK_DURATION,

      setMode: (mode: PomodoroMode) => {
        set({
          mode,
          isRunning: false,
          targetTimestamp: null,
          timeLeft: mode === 'work' ? get().workDuration : get().breakDuration,
        });
      },

      start: () => {
        const { timeLeft, isRunning } = get();
        if (isRunning || timeLeft <= 0) return;

        set({
          isRunning: true,
          targetTimestamp: Date.now() + timeLeft * 1000,
        });
      },

      pause: () => {
        set({
          isRunning: false,
          targetTimestamp: null,
        });
      },

      reset: () => {
        const mode = get().mode;
        set({
          isRunning: false,
          targetTimestamp: null,
          timeLeft: mode === 'work' ? get().workDuration : get().breakDuration,
        });
      },

      tick: () => {
        const { isRunning, targetTimestamp } = get();
        if (!isRunning || !targetTimestamp) return;

        const now = Date.now();
        const remaining = Math.max(0, Math.floor((targetTimestamp - now) / 1000));

        if (remaining === 0) {
          get().finishSession();
        } else {
          set({ timeLeft: remaining });
        }
      },

      setSelectedEntity: (entity) => {
        set({ selectedEntity: entity });
      },

      finishSession: () => {
        set({
          timeLeft: 0,
          isRunning: false,
          targetTimestamp: null,
        });
      },
    }),
    {
      name: 'pomodoro-storage',
    }
  )
);
