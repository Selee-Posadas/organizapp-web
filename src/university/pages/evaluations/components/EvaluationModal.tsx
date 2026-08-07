import React, { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";


import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import { useEvaluation } from "@/university/hooks/useEvaluation";
import { useEvaluationById } from "@/university/hooks/useEvaluationById";
import type { EvaluationType } from "@/university/domain/entities/academic-evaluation.entity";

interface EvaluationFormData {
  type: EvaluationType;
  enrollmentId: string;
  status: string;
  topics?: string;
  grade?: number;
  reflection?: string;
  date: string;
}

export const EvaluationModal: React.FC = () => {
  const {
    isNewEvaluationOpen,
    isEditEvaluationOpen,
    closeNewEvaluation,
    closeEditEvaluation,
    editingEvaluationId,
  } = useUniversityStore();

  const isOpen = isNewEvaluationOpen || isEditEvaluationOpen;
  const isEditing = Boolean(isEditEvaluationOpen && editingEvaluationId);

  const { data: enrollments = [] } = useEnrollments({ withDetails: true });
  const { data: evaluation, isLoading } = useEvaluationById(
    editingEvaluationId || undefined
  );
  const { saveEvaluation, evaluationMutation } = useEvaluation();

  const { register, handleSubmit, reset, control } = useForm<EvaluationFormData>({
    defaultValues: {
      type: "PARTIAL",
      status: "PENDING",
      date: new Date().toISOString().split("T")[0],
    },
  });

  const selectedStatus = useWatch({ control, name: "status" });

  useEffect(() => {
    if (isEditing && evaluation) {
      let formattedDate = new Date().toISOString().split("T")[0];
      if (evaluation.date) {
        try {
          const d = new Date(evaluation.date);
          if (!isNaN(d.getTime())) {
            formattedDate = d.toISOString().split("T")[0];
          }
        } catch (e){
            console.log('errorr', e)
        }
      }

      reset({
        type: evaluation.type,
        enrollmentId: evaluation.enrollmentId,
        status: evaluation.status,
        topics: evaluation.topics || "",
        grade: evaluation.grade ?? undefined,
        reflection: evaluation.reflection || "",
        date: formattedDate,
      });
    } else if (!isEditing) {
      reset({
        type: "PARTIAL",
        enrollmentId: "",
        status: "PENDING",
        topics: "",
        reflection: "",
        date: new Date().toISOString().split("T")[0],
      });
    }
  }, [isEditing, evaluation, reset]);

  const handleClose = () => {
    if (isEditing) closeEditEvaluation();
    else closeNewEvaluation();
    reset();
  };

  const onSubmit = async (data: EvaluationFormData) => {
    try {
      const safeGrade = (typeof data.grade === 'number' && !isNaN(data.grade)) 
                        ? data.grade 
                        : null;

      const payload = {
        enrollmentId: data.enrollmentId,
        type: data.type,
        status: data.status,
        date: data.date,
        topics: data.topics?.trim() || undefined,
        reflection: data.reflection?.trim() || undefined,
        grade: safeGrade,
      };

      if (isEditing && editingEvaluationId) {
        await saveEvaluation({ 
            id: editingEvaluationId,
             ...payload,
             date: new Date(data.date),
            });
      } else {
        await saveEvaluation({
             id: undefined,
              ...payload,
              date: new Date(data.date),
            });
      }

      handleClose();
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Editar Evaluación" : "Nueva Evaluación"}
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={evaluationMutation.isPending}
            className="flex-1 bg-[var(--accent-mint)] border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            {evaluationMutation.isPending ? "Guardando..." : isEditing ? "Guardar Cambios" : "Crear Evaluación"}
          </Button>
          <Button
            type="button"
            onClick={handleClose}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      {isLoading && isEditing && !evaluation ? (
        <div className="flex justify-center py-10"><CustomSpinner /></div>
      ) : (
        <div className="space-y-5">
          <div className="space-y-1">
            <label className="block font-black uppercase text-[10px]">1. Materia</label>
            <select
              {...register("enrollmentId", { required: true })}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none cursor-pointer"
            >
              <option value="">-- Elegir Materia --</option>
              {enrollments.map((e) => (
                <option key={e.id} value={e.id}>{e.subjectName}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block font-black uppercase text-[10px]">Tipo</label>
              <select
                {...register("type")}
                className="w-full border-4 border-black p-3 font-bold bg-white outline-none cursor-pointer"
              >
                <option value="PARTIAL">Parcial</option>
                <option value="TP">Trabajo Práctico</option>
                <option value="FINAL">Examen Final</option>
                <option value="PROJECT">Proyecto</option>
                <option value="CHALLENGE">Desafío</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block font-black uppercase text-[10px]">Fecha</label>
              <input
                type="date"
                {...register("date", { required: true })}
                className="w-full border-4 border-black p-3 font-bold bg-white outline-none cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block font-black uppercase text-[10px]">Estado</label>
              <select
                {...register("status")}
                className="w-full border-4 border-black p-3 font-bold bg-white outline-none cursor-pointer"
              >
                <option value="PENDING">Pendiente</option>
                <option value="PASSED">Aprobado</option>
                <option value="FAILED">Desaprobado</option>
              </select>
            </div>

            {(selectedStatus === "PASSED" || selectedStatus === "FAILED") && (
              <div className="space-y-1 animate-in fade-in zoom-in duration-200">
                <label className="block font-black uppercase text-[10px]">Nota</label>
                <input
                  type="number" step="0.5" min="0" max="10"
                  {...register("grade", { valueAsNumber: true })}
                  className="w-full border-4 border-black p-3 font-black text-xl text-center bg-emerald-100 outline-none"
                  placeholder="Ej: 8"
                />
              </div>
            )}
          </div>

          <div className="space-y-1">
            <label className="block font-black uppercase text-[10px]">Temas a Evaluar (Opcional)</label>
            <input
              type="text"
              {...register("topics")}
              placeholder="Ej: Unidad 1, 2 y 3..."
              className="w-full border-4 border-black p-3 font-bold text-black outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-black uppercase text-[10px]">Reflexión / Notas (Opcional)</label>
            <textarea
              {...register("reflection")}
              rows={2}
              placeholder="Ej: Repasar más la unidad 2..."
              className="w-full border-4 border-black p-3 font-bold text-black outline-none resize-none"
            />
          </div>
        </div>
      )}
    </CustomModal>
  );
};