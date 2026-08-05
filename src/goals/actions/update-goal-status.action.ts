import { organizApi } from "@/api/organizapi";
import { Goal } from "@/goals/domain/entities/goal.entity";
import { toast } from "sonner";
import type { GoalResponse } from "../infrastructure/interfaces/goal-response.interface";
import { GoalAdapter } from "../infrastructure/adapters/goal.adapter";

export const updateGoalStatusAction = async (goal: Partial<Goal>): Promise<Goal | null> => {
  try {
    const { data } = await organizApi.patch<GoalResponse>(
      `/goals/${goal.id}/status`,
      { status: goal.status }
    );
    return GoalAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al actualizar el estado de la meta:", error);
    const msg = error instanceof Error ? error.message : "No se pudo actualizar el estado de la meta";
    toast.error(msg);
    throw error;
  }
};
