import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getHabitsAction, toggleHabitAction, createHabitAction, deleteHabitAction, updateHabitAction } from "../actions/habit.actions";
import type { Habit } from "../domain/entities/habit.entity";

export const useHabits = () => {
  const queryClient = useQueryClient();

  const habitsQuery = useQuery({
    queryKey: ["habits"],
    queryFn: getHabitsAction,
    staleTime: 1000 * 60 * 5,
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, dateStr }: { id: string; dateStr?: string }) => toggleHabitAction(id, dateStr),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] }); 
    },
  });

  const createMutation = useMutation({
    mutationFn: createHabitAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Habit> }) => updateHabitAction(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["habits"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteHabitAction(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["habits"] }),
  });

  return {
    habits: habitsQuery.data ?? [],
    isLoading: habitsQuery.isLoading,
    toggleHabit: toggleMutation.mutateAsync,
    isToggling: toggleMutation.isPending,
    createHabit: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    updateHabit: updateMutation.mutateAsync,
    deleteHabit: deleteMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};