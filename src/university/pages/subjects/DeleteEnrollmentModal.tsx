import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useEnrollment } from "@/university/hooks/useEnrollment";
import { useEnrollmentById } from "@/university/hooks/useEnrollmentById";
import { useUniversityStore } from "@/university/store/useUniversityStore";


export const DeleteEnrollmentModal = () => {
  const { isDeleteEnrollmentOpen, closeDeleteEnrollment, deleteEnrollmentId } = useUniversityStore();
  

  const { data: enrollment, isLoading } = useEnrollmentById(deleteEnrollmentId || "");
  const { deleteEnrollment, deleteMutation } = useEnrollment(deleteEnrollmentId || "");


  if (!isDeleteEnrollmentOpen) return null;

  const handleDelete = async () => {
    if (!deleteEnrollmentId) return;

    try {
      await deleteEnrollment(deleteEnrollmentId );
      closeDeleteEnrollment();
    } catch (error) {
      console.error("Error al eliminar la inscripcion", error);
    }
  };


  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-(--color-bg) border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full text-black space-y-6">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 py-10">
            <CustomSpinner />
            <p className="font-black uppercase text-xs">Cargando materia...</p>
          </div>
        ) : (
          <>
            <header className="space-y-2">
              <h2 className="text-3xl font-black uppercase italic leading-none text-red-600">
                ¿Eliminar materia?
              </h2>
              <div className="h-2 w-20 bg-red-600 border-2 border-black" />
            </header>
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
            <div className="flex gap-4 pt-4">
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
            </div>
          </>
        )}
      </div>
    </div>
  );
};