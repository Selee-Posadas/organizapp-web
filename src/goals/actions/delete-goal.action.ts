import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";

export const deleteGoalAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/goals/${id}`);
    toast.success("Meta eliminada correctamente");
    return true;
  } catch (error) {
    console.error("Error al eliminar la meta:", error);
    const msg = error instanceof Error ? error.message : "No se pudo eliminar la meta";
    toast.error(msg);
    throw error;
  }
};
