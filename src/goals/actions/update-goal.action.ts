import { organizApi } from "@/api/organizapi";
import { Goal } from "@/goals/domain/entities/goal.entity";
import { type GoalResponse } from "@/goals/infrastructure/interfaces/goal-response.interface";
import { toast } from "sonner";
import { GoalAdapter } from "../infrastructure/adapters/goal.adapter";

export const updateGoalAction = async (id: string, goalData: Partial<Goal>): Promise<Goal> => {
  try {
    const { data } = await organizApi.patch<GoalResponse>(`/goals/${id}`, goalData);
    toast.success("Meta actualizada correctamente");
    return GoalAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al actualizar la meta:", error);
    const msg = error instanceof Error ? error.message : "No se pudo actualizar la meta";
    toast.error(msg);
    throw error;
  }
};