import { organizApi } from "@/api/organizapi";
import { Task, type TaskStatus } from "@/tasks/domain/entities/task.entity";
import { toast } from "sonner";
import type { TaskResponse } from "../infrastructure/interfaces/task-response.interface";
import { TaskAdapter } from "../infrastructure/adapters/task.adapter";

export interface GetTasksFilters {
  categoryId?: string;
  goalId?: string;
  status?: TaskStatus | string;
  enrollmentId?: string;
  priority?: string;
}

export const getTasksAction = async (
  filters: GetTasksFilters = {}
): Promise<Task[]> => {
  try {
    const params: Record<string, string> = {};
    if (filters.categoryId) params.categoryId = filters.categoryId;
    if (filters.goalId) params.goalId = filters.goalId;
    if (
      filters.status &&
      filters.status !== "ALL" &&
      filters.status !== "all"
    ) {
      params.status = filters.status;
    }
    if (filters.enrollmentId) params.enrollmentId = filters.enrollmentId;
    if (filters.priority) params.priority = filters.priority;

    const { data } = await organizApi.get<TaskResponse[]>("/tasks", {
      params: Object.keys(params).length > 0 ? params : undefined,
    });

    return (data || []).map(TaskAdapter.toDomain);
  } catch (error) {
    console.error("Error al obtener las tareas:", error);
    toast.error("No se pudieron obtener las tareas");
    return [];
  }
};
