import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import { CustomModal } from "@/components/custom/CustomModal";
import type { EvaluationType } from "@/university/domain/entities/academic-evaluation.entity";
import { useEvaluationById } from "@/university/hooks/useEvaluationById";
import { useEvaluation } from "@/university/hooks/useEvaluation";

interface EditEvaluationFormData {
  type: EvaluationType;
  enrollmentId: string;
  date: string;
  status: string;
  topics: string;
  grade: number;
  reflection: string;
}

export const EditEvaluationModal = () => {
  const {
    isEditEvaluationOpen,
    closeEditEvaluation,
    editingEvaluationId,
    openDeleteEvaluation,
  } = useUniversityStore();

  const { data: evaluation, isLoading } = useEvaluationById(
    editingEvaluationId || undefined
  );
  const { saveEvaluation, evaluationMutation } = useEvaluation();
  const { register, handleSubmit, reset } = useForm<EditEvaluationFormData>();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  useEffect(() => {
    if (evaluation) {
      let formattedDate = "";
      if (evaluation.date) {
        try {
          const d = new Date(evaluation.date);
          if (!isNaN(d.getTime())) {
            formattedDate = d.toISOString().split("T")[0];
          }
        } catch {
          formattedDate = "";
        }
      }
      reset({
        type: evaluation.type,
        enrollmentId: evaluation.enrollmentId || "",
        date: formattedDate,
        status: evaluation.status || "PENDING",
        topics: evaluation.topics || "",
        grade: evaluation.grade ?? 0,
        reflection: evaluation.reflection || "",
      });
    }
  }, [evaluation, reset]);

  const handleDeleteClick = () => {
    if (!editingEvaluationId) return;
    closeEditEvaluation();
    openDeleteEvaluation(editingEvaluationId);
  };

  if (!isEditEvaluationOpen) return null;

  const onSubmit = async (data: EditEvaluationFormData) => {
    try {
      await saveEvaluation({
        id: editingEvaluationId || undefined,
        type: data.type,
        enrollmentId: data.enrollmentId,
        date: data.date ? new Date(data.date) : undefined,
        status: data.status || "PENDING",
        topics: data.topics || undefined,
        grade: data.grade !== null && data.grade !== undefined ? Number(data.grade) : undefined,
        reflection: data.reflection || undefined,
      });
      closeEditEvaluation();
    } catch (error) {
      console.error("Error al actualizar la evaluación:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isEditEvaluationOpen}
      onClose={closeEditEvaluation}
      title={
        isLoading
          ? undefined
          : evaluation?.subjectName
          ? `Editar Evaluación - ${evaluation.subjectName}`
          : "Editar Evaluación"
      }
      titleClassName="leading-none"
      headerAccentColor="bg-(--accent-primary)"
      onSubmit={isLoading ? undefined : handleSubmit(onSubmit)}
      actions={
        isLoading ? undefined : (
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Button
              type="submit"
              disabled={evaluationMutation.isPending}
              className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              {evaluationMutation.isPending ? "Guardando..." : "Guardar Cambios"}
            </Button>
            <Button
              type="button"
              onClick={handleDeleteClick}
              className="flex-1 bg-red-500 hover:bg-red-600 border-4 border-black font-black uppercase text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              Eliminar
            </Button>
            <Button
              type="button"
              onClick={closeEditEvaluation}
              className="flex-1 bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              Cancelar
            </Button>
          </div>
        )
      }
    >
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 py-10">
          <CustomSpinner />
          <p className="font-black uppercase text-xs">Cargando evaluación...</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="edit-type-evaluation-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              1. Tipo de Evaluación *
            </label>
            <select
              id="edit-type-evaluation-select"
              title="Seleccionar tipo de evaluación"
              {...register("type", { required: true })}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
            >
              <option value="PARTIAL">Parcial</option>
              <option value="TP">Trabajo Práctico</option>
              <option value="FINAL">Final</option>
              <option value="PROJECT">Proyecto</option>
              <option value="CHALLENGE">Desafío</option>
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="edit-enrollment-evaluation-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              2. Materia *
            </label>
            <select
              id="edit-enrollment-evaluation-select"
              title="Seleccionar Materia"
              {...register("enrollmentId", { required: true })}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
            >
              <option value="">-- Elegir Materia --</option>
              {enrollments.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.subjectName ? `${e.subjectName} (${e.careerName || ""})` : e.id}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="edit-date-evaluation-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              3. Fecha *
            </label>
            <input
              id="edit-date-evaluation-input"
              type="date"
              {...register("date", { required: true })}
              className="w-full border-4 border-black p-3 font-bold text-black bg-white"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="edit-status-evaluation-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              4. Estado
            </label>
            <select
              id="edit-status-evaluation-select"
              title="Seleccionar estado de la evaluación"
              {...register("status")}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
            >
              <option value="PENDING">Pendiente</option>
              <option value="PASSED">Aprobado</option>
              <option value="FAILED">Desaprobado</option>
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="edit-topics-evaluation-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              5. Temas (Opcional)
            </label>
            <input
              id="edit-topics-evaluation-input"
              type="text"
              {...register("topics")}
              placeholder="Ej: Ecuaciones, Matrices, etc."
              className="w-full border-4 border-black p-3 font-bold text-black"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="edit-grade-evaluation-input"
                className="text-[10px] font-black uppercase text-black block"
              >
                Nota (Opcional)
              </label>
              <input
                id="edit-grade-evaluation-input"
                type="number"
                step="0.5"
                min="0"
                max="10"
                {...register("grade")}
                placeholder="0 - 10"
                className="w-full border-4 border-black p-3 font-bold text-black"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="edit-reflection-evaluation-input"
                className="text-[10px] font-black uppercase text-black block"
              >
                Reflexión / Nota
              </label>
              <input
                id="edit-reflection-evaluation-input"
                type="text"
                {...register("reflection")}
                placeholder="Ej: Me fue bien, tuve dificultades con..."
                className="w-full border-4 border-black p-3 font-bold text-black"
              />
            </div>
          </div>
        </div>
      )}
    </CustomModal>
  );
};