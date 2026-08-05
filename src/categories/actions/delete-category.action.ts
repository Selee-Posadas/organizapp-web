import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";

export const deleteCategoryAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/category/${id}`);
    toast.success("Categoría eliminada correctamente");
    return true;
  } catch (error) {
    const msg =
      error instanceof Error
        ? error.message
        : "No se pudo eliminar la categoría";
    toast.error(msg);
    return false;
  }
};