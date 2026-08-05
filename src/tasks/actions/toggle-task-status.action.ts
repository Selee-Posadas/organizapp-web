import { organizApi } from "@/api/organizapi";
import { Task, type TaskStatus } from "@/tasks/domain/entities/task.entity";
import { toast } from "sonner";
import type { TaskResponse } from "../infrastructure/interfaces/task-response.interface";
import { TaskAdapter } from "../infrastructure/adapters/task.adapter";

export const toggleTaskStatusAction = async (
  id: string,
  currentStatus: TaskStatus | string
): Promise<Task | null> => {
  try {
    const nextStatus: TaskStatus =
      currentStatus === "PENDING" ? "COMPLETED" : "PENDING";

    const { data } = await organizApi.patch<TaskResponse>(`/tasks/${id}`, {
      status: nextStatus,
    });
    return TaskAdapter.toDomain(data);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error("No se pudo actualizar el estado de la tarea");
    return null;
  }
};
