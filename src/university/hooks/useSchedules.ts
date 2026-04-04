import { useQuery } from "@tanstack/react-query";
import { getTodaySchedulesAction } from "../actions/schedules.actions";

export const useTodaySchedules = () => {
  return useQuery({
    queryKey: ['schedules', 'today'],
    queryFn: () => getTodaySchedulesAction(),
    staleTime: 1000 * 60 * 10, 
  });
};