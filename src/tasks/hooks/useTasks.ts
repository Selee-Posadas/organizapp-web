import { useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import { createTaskAction } from "../actions/create-task.action";
import { updateTaskAction } from "../actions/update-task.action";
import { toggleTaskStatusAction } from "../actions/toggle-task-status.action";
import { deleteTaskAction } from "../actions/delete-task.action";
import type { TaskStatus } from "@/tasks/domain/entities/task.entity";
import { getTasksAction, type GetTasksFilters } from "../actions/get-tasks.action";
import { getTaskByIdAction } from "../actions/get-task-by-id.action";

export const useTasks = (filters: GetTasksFilters = {}) => {
  return useQuery({
    queryKey: ["tasks", filters],
    queryFn: () => getTasksAction(filters),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
};

export const useTaskById = (id?: string | null) => {
  return useQuery({
    queryKey: ["task", id],
    queryFn: () => (id ? getTaskByIdAction(id) : null),
    enabled: !!id,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTaskAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
      queryClient.invalidateQueries({ queryKey: ["goal"] });
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTaskAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["task"] });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
      queryClient.invalidateQueries({ queryKey: ["goal"] });
    },
  });
};

export const useToggleTaskStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      currentStatus,
    }: {
      id: string;
      currentStatus: TaskStatus | string;
    }) => toggleTaskStatusAction(id, currentStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["task"] });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
      queryClient.invalidateQueries({ queryKey: ["goal"] });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteTaskAction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["task"] });
      queryClient.invalidateQueries({ queryKey: ["goals"] });
      queryClient.invalidateQueries({ queryKey: ["goal"] });
    },
  });
};

export const useTask = (id?: string | null) => {
  const taskQuery = useTaskById(id);
  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const toggleStatusMutation = useToggleTaskStatus();
  const deleteTaskMutation = useDeleteTask();

  return {
    task: taskQuery.data,
    isLoadingTask: taskQuery.isLoading,

    createTask: createTaskMutation.mutateAsync,
    updateTask: updateTaskMutation.mutateAsync,
    toggleTaskStatus: toggleStatusMutation.mutateAsync,
    deleteTask: deleteTaskMutation.mutateAsync,

    isCreating: createTaskMutation.isPending,
    isUpdating: updateTaskMutation.isPending,
    isToggling: toggleStatusMutation.isPending,
    isDeleting: deleteTaskMutation.isPending,

    createTaskMutation,
    updateTaskMutation,
    toggleStatusMutation,
    deleteTaskMutation,
  };
};
