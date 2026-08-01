import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useEnrollment } from "@/university/hooks/useEnrollment";
import { useEnrollmentById } from "@/university/hooks/useEnrollmentById";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { CustomModal } from "@/components/custom/CustomModal";

export const DeleteEnrollmentModal = () => {
  const { isDeleteEnrollmentOpen, closeDeleteEnrollment, deleteEnrollmentId } = useUniversityStore();
  
  const { data: enrollment, isLoading } = useEnrollmentById(deleteEnrollmentId || "");
  const { deleteEnrollment, deleteMutation } = useEnrollment(deleteEnrollmentId || "");

  if (!isDeleteEnrollmentOpen) return null;

  const handleDelete = async () => {
    if (!deleteEnrollmentId) return;

    try {
      await deleteEnrollment(deleteEnrollmentId);
      closeDeleteEnrollment();
    } catch (error) {
      console.error("Error al eliminar la inscripcion", error);
    }
  };

  return (
    <CustomModal
      isOpen={isDeleteEnrollmentOpen}
      onClose={closeDeleteEnrollment}
      title={isLoading ? undefined : "¿Eliminar materia?"}
      titleClassName="text-red-600 leading-none"
      headerAccentColor="bg-red-600"
      actions={
        isLoading ? undefined : (
          <>
            <Button
              type="button"
              disabled={deleteMutation?.isPending}
              onClick={handleDelete}
              className="flex-1 bg-red-500 hover:bg-red-600 border-4 border-black font-black uppercase text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
            >
              {deleteMutation?.isPending ? "Eliminando..." : "Sí, eliminar"}
            </Button>
            <Button
              type="button"
              onClick={closeDeleteEnrollment}
              className="flex-1 bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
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
          <p className="font-black uppercase text-xs">Cargando materia...</p>
        </div>
      ) : (
        <div className="space-y-3 font-bold">
          <p className="text-sm">
            Estás a punto de eliminar tu inscripción a{" "}
            <span className="font-black underline uppercase">
              {enrollment?.subjectName || "esta materia"}
            </span>
            .
          </p>
          <p className="text-xs text-black/70 italic border-l-4 border-black pl-3 py-1 bg-red-50">
            ⚠️ Esta acción no se puede deshacer y se perderá el registro de cursada y notas asociadas.
          </p>
        </div>
      )}
    </CustomModal>
  );
};