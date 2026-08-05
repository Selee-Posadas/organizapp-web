import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { getGoalsAction } from "../actions/get-goals.action";
import { getGoalByIdAction } from "../actions/get-goal-by-id.action";
import {
  createGoalAction,
} from "../actions/create-goal.action";
import { updateGoalStatusAction } from "../actions/update-goal-status.action";
import { deleteGoalAction } from "../actions/delete-goal.action";
import { toast } from "sonner";

export const useGoals = () => {
  return useQuery({
    queryKey: ["goals"],
    queryFn: () => getGoalsAction(),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
};

export const useGoalById = (id: string) => {
  return useQuery({
    queryKey: ["goal", id],
    queryFn: () => getGoalByIdAction(id),
    enabled: !!id && id !== 'new',
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
};

export const useCreateGoal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGoalAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });
};

export const useUpdateGoalStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateGoalStatusAction,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["goals"] });
      queryClient.invalidateQueries({ queryKey: ["goal", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

export const useDeleteGoal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGoalAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["goals"] });
      queryClient.invalidateQueries({ queryKey: ["goal"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success(`Meta eliminada correctamente`);
    },
    onError: (error) => {
      toast.error(error.message || "Error al eliminar la meta");
    }
  });
};
