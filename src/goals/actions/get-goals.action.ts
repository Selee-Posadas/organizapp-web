import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";
import type { Goal } from "../domain/entities/goal.entity";
import type { GoalResponse } from "../infrastructure/interfaces/goal-response.interface";
import { GoalAdapter } from "../infrastructure/adapters/goal.adapter";

export const getGoalsAction = async (): Promise<Goal[]> => {
  try {
    const { data } = await organizApi.get<GoalResponse[]>("/goals");
    return (data || []).map((item) => GoalAdapter.toDomain(item));
  } catch (error) {
    console.error("Error al obtener las metas:", error);
    const msg = error instanceof Error ? error.message : "No se pudieron obtener las metas";
    toast.error(msg);
    return [];
  }
};
