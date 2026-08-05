import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";

export const deleteTaskAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/tasks/${id}`);
    toast.success("Tarea eliminada correctamente");
    return true;
  } catch (error) {
    console.error("Error al eliminar la tarea:", error);
    const msg =
      error instanceof Error ? error.message : "No se pudo eliminar la tarea";
    toast.error(msg);
    throw error;
  }
};
