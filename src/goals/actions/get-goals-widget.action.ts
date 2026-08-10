import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";

export interface GoalsWidgetResponse {
  totalActiveGoals: number;
  averageProgressPercentage: number;
  upcomingGoals: any[];
  dailyGoals: any[];
}

export const getGoalsWidgetAction = async (): Promise<GoalsWidgetResponse | null> => {
  try {
    const { data } = await organizApi.get<GoalsWidgetResponse>("/goals/widget");
    return data;
  } catch (error) {
    console.error("Error al obtener el widget de metas:", error);
    toast.error("No se pudo cargar el resumen de metas");
    return null;
  }
};