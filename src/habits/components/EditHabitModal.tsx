import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { CustomModal } from "@/components/custom/CustomModal";
import { Button } from "@/components/ui/button";
import type { Habit, HabitCategory, HabitFrequency } from "../domain/entities/habit.entity";

interface HabitFormData {
  name: string;
  description?: string;
  category: HabitCategory;
  frequency: HabitFrequency;
}

interface Props {
  habit: Habit | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, data: Partial<Habit>) => Promise<void>;
  isPending?: boolean;
}

export const EditHabitModal: React.FC<Props> = ({
  habit,
  isOpen,
  onClose,
  onSave,
  isPending = false,
}) => {
  const { register, handleSubmit, reset, setValue } = useForm<HabitFormData>();

  useEffect(() => {
    if (habit) {
      setValue("name", habit.name);
      setValue("description", habit.description || "");
      setValue("category", habit.category);
      setValue("frequency", habit.frequency);
    }
  }, [habit, setValue]);

  if (!isOpen || !habit) return null;

  const onSubmit = async (data: HabitFormData) => {
    await onSave(habit.id, {
      name: data.name,
      description: data.description || undefined,
      category: data.category,
      frequency: data.frequency,
    });
    onClose();
  };

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      title="Editar Hábito"
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isPending}
            className="flex-1 bg-amber-300 border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {isPending ? "Guardando..." : "Guardar Cambios"}
          </Button>
          <Button
            type="button"
            onClick={onClose}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <label className="block text-[10px] font-black uppercase text-black">
            Nombre del Hábito
          </label>
          <input
            type="text"
            {...register("name", { required: true })}
            className="w-full border-4 border-black p-3 font-bold text-black outline-none bg-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-[10px] font-black uppercase text-black">
              Categoría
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
              Frecuencia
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

        <div className="space-y-1">
          <label className="block text-[10px] font-black uppercase text-black">
            Notas / Detalles
          </label>
          <input
            type="text"
            {...register("description")}
            className="w-full border-4 border-black p-3 font-bold text-black outline-none bg-white"
          />
        </div>
      </div>
    </CustomModal>
  );
};