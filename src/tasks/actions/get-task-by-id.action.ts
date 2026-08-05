import { organizApi } from "@/api/organizapi";
import { Task } from "@/tasks/domain/entities/task.entity";
import { toast } from "sonner";
import type { TaskResponse } from "../infrastructure/interfaces/task-response.interface";
import { TaskAdapter } from "../infrastructure/adapters/task.adapter";

export const getTaskByIdAction = async (id: string): Promise<Task | null> => {
  try {
    const { data } = await organizApi.get<TaskResponse>(`/tasks/${id}`);
    return TaskAdapter.toDomain(data);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error("No se pudo obtener la información de la tarea");
    return null;
  }
};
