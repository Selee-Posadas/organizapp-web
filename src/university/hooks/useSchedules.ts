import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getTodaySchedulesAction } from "../actions/schedules.actions";
import { createUpdateScheduleAction, deleteScheduleAction, getSchedulesAction } from "../actions/schedule.action";
import { toast } from "sonner";

export const useSchedules = () => {
  return useQuery({
    queryKey: ['schedules'],
    queryFn: () => getSchedulesAction(),
    staleTime: 1000 * 60 * 10,
  });
}

export const useTodaySchedules = () => {
  return useQuery({
    queryKey: ['schedules', 'today'],
    queryFn: () => getTodaySchedulesAction(),
    staleTime: 1000 * 60 * 10, 
  });
};

export const useScheduleMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createUpdateScheduleAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrollments'] }); // Refresca las materias
      queryClient.invalidateQueries({ queryKey: ['enrollment'] });
      toast.success("Horario guardado");
    }
  });
};

export const useDeleteScheduleMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteScheduleAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrollments'] });
      queryClient.invalidateQueries({ queryKey: ['enrollment'] });
      toast.success("Horario eliminado");
    }
  });
};