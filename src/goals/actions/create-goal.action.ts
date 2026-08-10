import { organizApi } from "@/api/organizapi";
import { Goal } from "@/goals/domain/entities/goal.entity";
import { type GoalResponse } from "@/goals/infrastructure/interfaces/goal-response.interface";
import { toast } from "sonner";
import { GoalAdapter } from "../infrastructure/adapters/goal.adapter";

export const createGoalAction = async (goal: Partial<Goal>): Promise<Goal> => {
  try {
    const { data } = await organizApi.post<GoalResponse>("/goals", goal);
    return GoalAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al crear la meta:", error);
    const msg = error instanceof Error ? error.message : "No se pudo crear la meta";
    toast.error(msg);
    throw error;
  }
};
