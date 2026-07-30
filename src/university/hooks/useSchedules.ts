import { useQuery } from "@tanstack/react-query";
import { getTodaySchedulesAction } from "../actions/schedules.actions";
import { getSchedulesAction } from "../actions/schedule.action";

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