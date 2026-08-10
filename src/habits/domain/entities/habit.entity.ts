export type HabitCategory = 'HEALTH' | 'INTELLECTUAL' | 'PERSONAL' | 'WORK';
export type HabitFrequency = 'DAILY' | 'WEEKLY';

export interface HabitLogItem {
  id: string;
  date: Date;
  completed: boolean;
}

export class Habit {
  public id: string;
  public name: string;
  public description: string | null;
  public category: HabitCategory;
  public frequency: HabitFrequency;
  public isCompletedToday: boolean;
  public currentStreak: number;
  public completedDates: string[];

  constructor(
    id: string,
    name: string,
    description: string | null = null,
    category: HabitCategory = 'HEALTH',
    frequency: HabitFrequency = 'DAILY',
    isCompletedToday: boolean = false,
    currentStreak: number = 0,
    completedDates: string[] = []
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.category = category;
    this.frequency = frequency;
    this.isCompletedToday = isCompletedToday;
    this.currentStreak = currentStreak;
    this.completedDates = completedDates;
  }

  get categoryLabel(): string {
    const labels: Record<HabitCategory, string> = {
      HEALTH: 'Salud',
      INTELLECTUAL: 'Intelectual',
      PERSONAL: 'Personal',
      WORK: 'Trabajo / Estudio'
    };
    return labels[this.category];
  }
}