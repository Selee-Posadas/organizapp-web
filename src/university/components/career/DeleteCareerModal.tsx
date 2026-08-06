import React from "react";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { toast } from "sonner";
import { useCareerDeleteMutation } from "@/university/hooks/useCareers";

export const DeleteCareerModal: React.FC = () => {
  const { isDeleteCareerOpen, deleteCareerId, closeDeleteCareer } = useUniversityStore();
  const deleteCareerMutation = useCareerDeleteMutation();

  if (!isDeleteCareerOpen || !deleteCareerId) return null;

  const handleDelete = async () => {
    try {
      await deleteCareerMutation.mutateAsync(deleteCareerId);
      toast.success("Carrera eliminada correctamente");
      closeDeleteCareer();
    } catch (error) {
      console.error("Error al eliminar la carrera:", error);
      toast.error("Ocurrió un error al intentar eliminar la carrera");
    }
  };

  return (
    <CustomModal
      isOpen={isDeleteCareerOpen}
      onClose={closeDeleteCareer}
      title="Eliminar Carrera"
    >
      <div className="space-y-4 text-center py-2">
        <p className="text-sm font-bold text-black leading-relaxed">
          ¿Estás segura de que querés eliminar esta carrera?
        </p>
        <p className="text-xs text-gray-600 font-medium">
          Esta acción no se puede deshacer. Se desvincularán o eliminarán las materias asociadas.
        </p>

        <div className="flex items-center justify-center gap-3 pt-4">
          <Button
            type="button"
            onClick={handleDelete}
            disabled={deleteCareerMutation.isPending}
            className="flex-1 bg-red-400 hover:bg-red-500 border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {deleteCareerMutation.isPending ? "Eliminando..." : "Sí, Eliminar"}
          </Button>
          <Button
            type="button"
            onClick={closeDeleteCareer}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </div>
      </div>
    </CustomModal>
  );
};