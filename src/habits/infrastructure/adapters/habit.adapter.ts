import { Habit, type HabitCategory, type HabitFrequency} from '../../domain/entities/habit.entity';
import type { HabitResponse } from '../interfaces/habit-response.interface';

export class HabitAdapter {
  static toDomain(response: HabitResponse): Habit {
    return new Habit(
      response.id,
      response.name,
      response.description,
      response.category as HabitCategory,
      response.frequency as HabitFrequency,
      response.isCompletedToday,
      response.currentStreak,
      response.completedDates || []
    );
  }
}