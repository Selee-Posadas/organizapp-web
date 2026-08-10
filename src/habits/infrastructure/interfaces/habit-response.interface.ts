export interface HabitResponse {
  id: string;
  name: string;
  description: string | null;
  category: string;
  frequency: string;
  isCompletedToday: boolean;
  currentStreak: number;
  completedDates: string[];
}