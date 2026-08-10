import { create } from 'zustand';
import type { Habit } from '../domain/entities/habit.entity';

interface HabitStore {
  isNewHabitOpen: boolean;
  openNewHabit: () => void;
  closeNewHabit: () => void;

  // Modal de Editar
  isEditHabitOpen: boolean;
  editingHabit: Habit | null;
  openEditHabit: (habit: Habit) => void;
  closeEditHabit: () => void;

  // Modal de Eliminar
  isDeleteHabitOpen: boolean;
  deletingHabitId: string | null;
  openDeleteHabit: (id: string) => void;
  closeDeleteHabit: () => void;

  // Sheet de Detalle / Historial
  isDetailSheetOpen: boolean;
  selectedHabitForDetail: Habit | null;
  openDetailSheet: (habit: Habit) => void;
  closeDetailSheet: () => void;
}

export const useHabitStore = create<HabitStore>((set) => ({
  isNewHabitOpen: false,
  openNewHabit: () => set({ isNewHabitOpen: true }),
  closeNewHabit: () => set({ isNewHabitOpen: false }),

  // Editar
  isEditHabitOpen: false,
  editingHabit: null,
  openEditHabit: (habit) => set({ isEditHabitOpen: true, editingHabit: habit }),
  closeEditHabit: () => set({ isEditHabitOpen: false, editingHabit: null }),

  // Eliminar
  isDeleteHabitOpen: false,
  deletingHabitId: null,
  openDeleteHabit: (id) => set({ isDeleteHabitOpen: true, deletingHabitId: id }),
  closeDeleteHabit: () => set({ isDeleteHabitOpen: false, deletingHabitId: null }),

  // Detalle (Sheet)
  isDetailSheetOpen: false,
  selectedHabitForDetail: null,
  openDetailSheet: (habit) => set({ isDetailSheetOpen: true, selectedHabitForDetail: habit }),
  closeDetailSheet: () => set({ isDetailSheetOpen: false, selectedHabitForDetail: null }),
}));