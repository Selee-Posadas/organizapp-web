import React from "react";
import { useForm } from "react-hook-form";
import { CustomModal } from "@/components/custom/CustomModal";
import { Button } from "@/components/ui/button";
import { useHabits } from "../hooks/useHabits";
import { useHabitStore } from "../store/useHabitStore";
import type { HabitCategory, HabitFrequency } from "../domain/entities/habit.entity";

interface HabitFormData {
  name: string;
  description?: string;
  category: HabitCategory;
  frequency: HabitFrequency;
}

export const NewHabitModal: React.FC = () => {
  const { isNewHabitOpen, closeNewHabit } = useHabitStore();
  const { createHabit, isCreating } = useHabits();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HabitFormData>({
    defaultValues: {
      name: "",
      description: "",
      category: "HEALTH",
      frequency: "DAILY",
    },
  });

  if (!isNewHabitOpen) return null;

  const handleClose = () => {
    reset();
    closeNewHabit();
  };

  const onSubmit = async (data: HabitFormData) => {
    try {
      await createHabit({
        name: data.name,
        description: data.description || undefined,
        category: data.category,
        frequency: data.frequency,
      });
      handleClose();
    } catch (error) {
      console.error("Error al crear el hábito:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isNewHabitOpen}
      onClose={handleClose}
      title="Nuevo Hábito"
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isCreating}
            className="flex-1 bg-[var(--accent-mint)] border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            {isCreating ? "Guardando..." : "Crear Hábito"}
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
      <div className="space-y-4">
        {/* 1. Nombre */}
        <div className="space-y-1">
          <label className="block text-[10px] font-black uppercase text-black">
            1. Nombre del Hábito *
          </label>
          <input
            type="text"
            {...register("name", {
              required: "El nombre es obligatorio",
              minLength: { value: 2, message: "Mínimo 2 caracteres" },
            })}
            placeholder="Ej: Tomar 2L de agua"
            className="w-full border-4 border-black p-3 font-bold text-black outline-none bg-white"
          />
          {errors.name && (
            <span className="text-[10px] text-red-600 font-bold block">
              {errors.name.message}
            </span>
          )}
        </div>

        {/* 2. Categoría y Frecuencia */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-[10px] font-black uppercase text-black">
              2. Categoría
            </label>
            <select
              {...register("category")}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none cursor-pointer"
            >
              <option value="HEALTH">Salud</option>
              <option value="INTELLECTUAL">Intelectual</option>
              <option value="WORK">Trabajo / Estudio</option>
              <option value="PERSONAL">Personal</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-black uppercase text-black">
              3. Frecuencia
            </label>
            <select
              {...register("frequency")}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none cursor-pointer"
            >
              <option value="DAILY">Diaria</option>
              <option value="WEEKLY">Semanal</option>
            </select>
          </div>
        </div>

        {/* 3. Descripción */}
        <div className="space-y-1">
          <label className="block text-[10px] font-black uppercase text-black">
            4. Notas / Meta diaria (Opcional)
          </label>
          <input
            type="text"
            {...register("description")}
            placeholder="Ej: 1 botella a la mañana, 1 a la tarde"
            className="w-full border-4 border-black p-3 font-bold text-black outline-none bg-white"
          />
        </div>
      </div>
    </CustomModal>
  );
};