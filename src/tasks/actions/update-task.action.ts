import { organizApi } from "@/api/organizapi";
import { Task } from "@/tasks/domain/entities/task.entity";
import { toast } from "sonner";
import type { TaskResponse } from "../infrastructure/interfaces/task-response.interface";
import { TaskAdapter } from "../infrastructure/adapters/task.adapter";

export type UpdateTaskInput =
  | { id: string; payload: Partial<Omit<Task, "id" | "createdAt">> }
  | (Partial<Task> & { id: string });

export const updateTaskAction = async (
  input: UpdateTaskInput
): Promise<Task | null> => {
  try {
    const id = "payload" in input && input.payload ? input.id : input.id;
    const rawPayload =
      "payload" in input && input.payload ? input.payload : { ...input };

      const nullableFields = [
      "description",
      "goalId",
      "categoryId",
      "enrollmentId",
      "dueDate",
      "startTime",
      "endTime",
    ];

    const sanitizedPayload = Object.entries(rawPayload).reduce(
      (acc, [key, value]) => {

        if (key === "id") return acc;
        if (value === undefined) return acc;
        if (nullableFields.includes(key) && (value === '' || value === null)){
          acc[key] = null;
        } else if (value !== "") {
          acc[key] = value;
        }

        return acc;
      },
      {} as Record<string, unknown>
    );

    const { data } = await organizApi.patch<TaskResponse>(
      `/tasks/${id}`,
      sanitizedPayload
    );
    return TaskAdapter.toDomain(data);
  } catch (error) {
    const msg =
      error instanceof Error ? error.message : "No se pudo actualizar la tarea";
    toast.error(msg);
    throw error;
  }
};
