export type PomodoroMode = 'work' | 'break';

export interface PomodoroEntity {
  id: string;
  type: 'GOAL' | 'HABIT' | 'SUBJECT';
  name: string;
}

export interface PomodoroState {
  mode: PomodoroMode;
  timeLeft: number;
  isRunning: boolean;
  targetTimestamp: number | null;
  selectedEntity: PomodoroEntity | null;
  workDuration: number;
  breakDuration: number;
  
  // Actions
  setMode: (mode: PomodoroMode) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  setSelectedEntity: (entity: PomodoroEntity | null) => void;
  finishSession: () => void;
}
