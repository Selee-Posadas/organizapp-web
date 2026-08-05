import { organizApi } from "@/api/organizapi";
import { Goal } from "@/goals/domain/entities/goal.entity";
import { toast } from "sonner";
import { GoalAdapter } from "../infrastructure/adapters/goal.adapter";
import type { GoalResponse } from "../infrastructure/interfaces/goal-response.interface";

export const getGoalByIdAction = async (id: string): Promise<Goal | null> => {
  try {
    const { data } = await organizApi.get<GoalResponse>(`/goals/${id}`);
    if (!data) return null;
    return GoalAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al obtener el detalle de la meta:", error);
    const msg = error instanceof Error ? error.message : "No se pudo obtener el detalle de la meta";
    toast.error(msg);
    return null;
  }
};
