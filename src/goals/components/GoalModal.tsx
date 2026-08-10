import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { CustomModal } from "@/components/custom/CustomModal";
import { Button } from "@/components/ui/button";
import { useGoals, useCreateGoal, useUpdateGoal } from "../hooks/useGoals";
import { useGoalStore } from "../store/useGoalStore";
import { Goal, type GoalType } from "../domain/entities/goal.entity";

interface GoalFormData {
  title: string;
  description: string;
  type: GoalType;
  targetDate: string;
}

export const GoalModal: React.FC = () => {
  const { isEditGoalOpen, editingGoalId, closeEditGoal } = useGoalStore();
  const { data: goals } = useGoals();
  
  const createMutation = useCreateGoal();
  const updateMutation = useUpdateGoal();

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<GoalFormData>();

  useEffect(() => {
    if (isEditGoalOpen && editingGoalId && goals) {
      const goalToEdit = goals.find(g => g.id === editingGoalId);
      if (goalToEdit) {
        setValue("title", goalToEdit.title);
        setValue("description", goalToEdit.description || "");
        setValue("type", goalToEdit.type);
        setValue(
          "targetDate",
          goalToEdit.targetDate ? new Date(goalToEdit.targetDate).toISOString().split('T')[0] : ""
        );
      }
    } else if (isEditGoalOpen && !editingGoalId) {
      reset({ title: "", description: "", type: "MONTHLY", targetDate: "" });
    }
  }, [isEditGoalOpen, editingGoalId, goals, setValue, reset]);

  if (!isEditGoalOpen) return null;

  const handleClose = () => {
    reset();
    closeEditGoal();
  };

  const onSubmit = async (data: GoalFormData) => {
    try {
      const payload = {
        title: data.title,
        description: data.description || undefined,
        type: data.type,
        targetDate: data.targetDate ? data.targetDate : undefined,
      };

      if (editingGoalId) {
        await updateMutation.mutateAsync({ id: editingGoalId, data: payload as Partial<Goal> });
      } else {
        await createMutation.mutateAsync(payload as Partial<Goal>);
      }
      handleClose();
    } catch (error) {
      console.error(error);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <CustomModal
      isOpen={isEditGoalOpen}
      onClose={handleClose}
      title={editingGoalId ? "Editar Meta" : "Nueva Meta"}
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button type="submit" disabled={isPending} className="flex-1 bg-[var(--accent-mint)] border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer">
            {isPending ? "Guardando..." : "Guardar Meta"}
          </Button>
          <Button type="button" onClick={handleClose} className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer">
            Cancelar
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-black uppercase text-black">1. Título de la Meta *</label>
          <input type="text" {...register("title", { required: "El título es obligatorio", minLength: 3 })} className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none" placeholder="Ej: Aprobar 3 finales" />
          {errors.title && <span className="text-[10px] text-red-600 font-bold">{errors.title.message}</span>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] font-black uppercase text-black">2. Tipo</label>
            <select {...register("type")} className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none cursor-pointer">
              <option value="WEEKLY">Semanal</option>
              <option value="MONTHLY">Mensual</option>
              <option value="ANNUAL">Anual</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-black">3. Fecha Límite</label>
            <input type="date" {...register("targetDate")} className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none cursor-pointer" />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase text-black">4. Descripción (Opcional)</label>
          <textarea {...register("description")} className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none resize-none" rows={3} placeholder="Motivación o detalles..." />
        </div>
      </div>
    </CustomModal>
  );
};