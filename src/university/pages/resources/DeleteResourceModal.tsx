import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useResource } from "@/university/hooks/useResource";
import { useResourceById } from "@/university/hooks/useResourceById";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { CustomModal } from "@/components/custom/CustomModal";

export const DeleteResourceModal = () => {
  const { isDeleteResourceOpen, closeDeleteResource, deleteResourceId } = useUniversityStore();

  const { data: resource, isLoading } = useResourceById(deleteResourceId || undefined);
  const { deleteResource, deleteMutation } = useResource();

  if (!isDeleteResourceOpen) return null;

  const handleDelete = async () => {
    if (!deleteResourceId) return;
    try {
      await deleteResource(deleteResourceId);
      closeDeleteResource();
    } catch (error) {
      console.error("Error al eliminar el recurso", error);
    }
  };

  return (
    <CustomModal
      isOpen={isDeleteResourceOpen}
      onClose={closeDeleteResource}
      title={isLoading ? undefined : "¿Eliminar el recurso?"}
      titleClassName="text-red-600 leading-none"
      headerAccentColor="bg-red-600"
      actions={
        isLoading ? undefined : (
          <>
            <Button
              type="button"
              disabled={deleteMutation?.isPending}
              onClick={handleDelete}
              className="flex-1 bg-red-500 hover:bg-red-600 border-4 border-black font-black uppercase text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              {deleteMutation?.isPending ? "Eliminando..." : "Sí, eliminar"}
            </Button>
            <Button
              type="button"
              onClick={closeDeleteResource}
              className="flex-1 bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              Cancelar
            </Button>
          </>
        )
      }
    >
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 py-10">
          <CustomSpinner />
          <p className="font-black uppercase text-xs">Cargando recurso...</p>
        </div>
      ) : (
        <div className="space-y-3 font-bold">
          <p className="text-sm">
            Estás a punto de eliminar el recurso{" "}
            <span className="font-black underline uppercase">
              {resource?.name || "este recurso"}
            </span>
            .
          </p>
          <p className="text-xs text-black/70 italic border-l-4 border-black pl-3 py-1 bg-red-50">
            ⚠️ Esta acción no se puede deshacer y se perderá el registro del recurso.
          </p>
        </div>
      )}
    </CustomModal>
  );
};