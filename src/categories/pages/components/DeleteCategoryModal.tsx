
import React from "react";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";
import { useCategoryStore } from "@/categories/store/useCategoryStore";
import { useDeleteCategory } from "@/categories/hooks/useCategories";

export const DeleteCategoryModal: React.FC = () => {
  const { isDeleteCategoryOpen, deleteCategoryId, closeDeleteCategory } = useCategoryStore();
  const deleteCategoryMutation = useDeleteCategory();

  if (!isDeleteCategoryOpen || !deleteCategoryId) return null;

  const handleDelete = async () => {
    try {
      await deleteCategoryMutation.mutateAsync(deleteCategoryId);
      closeDeleteCategory();
    } catch (error) {
      console.error("Error al eliminar categoría:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isDeleteCategoryOpen}
      onClose={closeDeleteCategory}
      title="Eliminar Categoría"
    >
      <div className="space-y-4 text-center py-2">
        <p className="text-sm font-bold text-black leading-relaxed">
          ¿Estás seguro/a de que querés eliminar esta categoría?
        </p>
        <p className="text-xs text-gray-600 font-medium">
          Las tareas o registros asociados a ella conservarán sus datos, pero perderán esta clasificación.
        </p>

        <div className="flex items-center justify-center gap-3 pt-4">
          <Button
            type="button"
            onClick={handleDelete}
            disabled={deleteCategoryMutation.isPending}
            className="flex-1 bg-red-400 hover:bg-red-500 border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {deleteCategoryMutation.isPending ? "Eliminando..." : "Sí, Eliminar"}
          </Button>
          <Button
            type="button"
            onClick={closeDeleteCategory}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </div>
      </div>
    </CustomModal>
  );
};