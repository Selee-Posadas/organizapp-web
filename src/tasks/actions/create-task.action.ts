import { organizApi } from "@/api/organizapi";
import { Task } from "@/tasks/domain/entities/task.entity";
import { toast } from "sonner";
import type { TaskResponse } from "@/tasks/infrastructure/interfaces/task-response.interface";
import { TaskAdapter } from "@/tasks/infrastructure/adapters/task.adapter";

export type CreateTaskInput = Partial<Omit<Task, "id" | "createdAt">> & {
  title: string;
};

export const createTaskAction = async (
  task: CreateTaskInput
): Promise<Task | null> => {
  try {
    //Elimina los campos vacios o nulos del payload antes de enviarlo al servidor
    const sanitizedPayload = Object.entries(task).reduce(
      (acc, [key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          acc[key] = value;
        }
        return acc;
      },
      {} as Record<string, unknown>
    );

    const { data } = await organizApi.post<TaskResponse>(
      "/tasks",
      sanitizedPayload
    );
    return TaskAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al crear la tarea:", error);
    const msg =
      error instanceof Error ? error.message : "No se pudo crear la tarea";
    toast.error(msg);
    throw error;
  }
};
