import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { CustomModal } from "@/components/custom/CustomModal";
import { useEvaluationById } from "@/university/hooks/useEvaluationById";
import { useEvaluation } from "@/university/hooks/useEvaluation";

export const DeleteEvaluationModal = () => {
  const { isDeleteEvaluationOpen, closeDeleteEvaluation, deleteEvaluationId } = useUniversityStore();

  const { data: evaluation, isLoading } = useEvaluationById(deleteEvaluationId || undefined);
  const { deleteEvaluation, deleteMutation } = useEvaluation();

  if (!isDeleteEvaluationOpen) return null;

  const handleDelete = async () => {
    if (!deleteEvaluationId) return;
    try {
      await deleteEvaluation(deleteEvaluationId);
      closeDeleteEvaluation();
    } catch (error) {
      console.error("Error al eliminar la fecha de examen", error);
    }
  };

  return (
    <CustomModal
      isOpen={isDeleteEvaluationOpen}
      onClose={closeDeleteEvaluation}
      title={isLoading ? undefined : "¿Eliminar la fecha de examen?"}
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
              onClick={closeDeleteEvaluation}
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
          <p className="font-black uppercase text-xs">Cargando fecha de examen...</p>
        </div>
      ) : (
        <div className="space-y-3 font-bold">
          <p className="text-sm">
            Estás a punto de eliminar la fecha de examen{" "}
            <span className="font-black underline uppercase">
              {evaluation
                ? `${evaluation.typeLabel}${evaluation.subjectName ? ` - ${evaluation.subjectName}` : ""}`
                : "esta fecha de examen"}
            </span>
            .
          </p>
          <p className="text-xs text-black/70 italic border-l-4 border-black pl-3 py-1 bg-red-50">
            ⚠️ Esta acción no se puede deshacer y se perderá el registro de la fecha de examen.
          </p>
        </div>
      )}
    </CustomModal>
  );
};