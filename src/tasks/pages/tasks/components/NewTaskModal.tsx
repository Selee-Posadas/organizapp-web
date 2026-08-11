import React from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { useTask } from "@/tasks/hooks/useTasks";
import { useGoals } from "@/goals/hooks/useGoals";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import type {
  TaskPriority,
  EnergyLevel,
} from "@/tasks/domain/entities/task.entity";
import { toast } from "sonner";
import { useCategories } from "@/categories/hooks/useCategories";

export interface NewTaskFormData {
  title: string;
  description?: string;
  priority: TaskPriority;
  energyRequired: EnergyLevel;
  dueDate?: string;
  startTime?: string;
  endTime?: string;
  categoryId?: string;
  goalId?: string;
  enrollmentId?: string;
}

export const NewTaskModal: React.FC = () => {
  const { isCreateTaskOpen, closeCreateTask, isNewTaskOpen, closeNewTask, preselectedGoalId } = useTaskStore();
  const { createTask, isCreating } = useTask();
  const { data: goals = [] } = useGoals();
  const { data: categories = [] } = useCategories();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewTaskFormData>({
    defaultValues: {
      title: "",
      description: "",
      priority: "MEDIUM",
      energyRequired: "MEDIUM",
      dueDate: new Date().toISOString().split("T")[0],
      startTime: "",
      endTime: "",
      categoryId: "",
      goalId: preselectedGoalId || "",
      enrollmentId: "",
    },
  });

  if (!isCreateTaskOpen) return null;

  const handleFormSubmit = async (data: NewTaskFormData) => {
    try {
      // MAGIA ANTI-ZONA HORARIA (Fix de UTC-3)
      // Agregamos "T12:00:00.000Z" a la fecha para que caiga justo al mediodía UTC.
      // Así, al restarle las 3 horas de Argentina, queda a las 09:00 AM del mismo día correcto.
      const safeDueDate = data.dueDate ? `${data.dueDate}T12:00:00.000Z` : undefined;

      await createTask({
        ...data,
        description: data.description?.trim() || undefined,
        // Usamos nuestro string formateado o undefined si no eligió fecha
        dueDate: safeDueDate as any, // "any" por si tu DTO o tipo de createTask espera un Date estricto. Si acepta string ISO, quitá el "as any"
        categoryId: data.categoryId || undefined,
        goalId: data.goalId || undefined,
        enrollmentId: data.enrollmentId || undefined,
        startTime: data.startTime || undefined,
        endTime: data.endTime || undefined,
      });

      toast.success("Tarea creada correctamente");
      reset();
      closeCreateTask();
    } catch (error) {
      console.error("Error al crear tarea:", error);
      toast.error("Hubo un error al crear la tarea.");
    }
  };

  return (
    <CustomModal
      isOpen={isCreateTaskOpen}
      onClose={closeCreateTask}
      title="Nueva Tarea"
      onSubmit={handleSubmit(handleFormSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isCreating}
            className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {isCreating ? "Guardando..." : "Crear Tarea"}
          </Button>
          <Button
            type="button"
            onClick={closeCreateTask}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
        <div className="space-y-1">
          <label
            htmlFor="new-task-title-input"
            className="text-[10px] font-black uppercase text-black block"
          >
            Título de la Tarea *
          </label>
          <input
            id="new-task-title-input"
            type="text"
            {...register("title", {
              required: "El título es obligatorio",
              minLength: {
                value: 3,
                message: "Mínimo 3 caracteres",
              },
            })}
            placeholder="Ej: Completar reporte de proyecto"
            className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
          />
          {errors.title && (
            <span className="text-[10px] text-red-600 font-bold block">
              {errors.title.message}
            </span>
          )}
        </div>

        <div className="space-y-1">
          <label
            htmlFor="new-task-category-select"
            className="text-[10px] font-black uppercase text-black block"
          >
            Categoría (Opcional)
          </label>
          <select
            id="new-task-category-select"
            {...register("categoryId")}
            className="w-full border-4 border-black p-2.5 font-bold bg-white text-black outline-none cursor-pointer"
          >
            <option value="">-- Sin Categoría --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="new-task-enrollment-select"
            className="text-[10px] font-black uppercase text-black block"
          >
            Materia / Universidad (Opcional)
          </label>
          <select
            id="new-task-enrollment-select"
            {...register("enrollmentId")}
            className="w-full border-4 border-black p-2.5 font-bold bg-white text-black outline-none cursor-pointer"
          >
            <option value="">-- Sin Materia --</option>
            {enrollments.map((e) => (
              <option key={e.id} value={e.id}>
                {e.subjectName
                  ? `${e.subjectName} (${e.careerName || ""})`
                  : e.id}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="new-task-goal-select"
            className="text-[10px] font-black uppercase text-black block"
          >
            Meta Asociada (Opcional)
          </label>
          <select
            id="new-task-goal-select"
            {...register("goalId")}
            className="w-full border-4 border-black p-2.5 font-bold bg-white text-black outline-none cursor-pointer"
          >
            <option value="">-- Sin Meta --</option>
            {goals.map((goal) => (
              <option key={goal.id} value={goal.id}>
                {goal.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label
              htmlFor="new-task-priority-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              Prioridad
            </label>
            <select
              id="new-task-priority-select"
              {...register("priority")}
              className="w-full border-4 border-black p-2.5 font-bold bg-white text-black outline-none cursor-pointer"
            >
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
              <option value="URGENT">Urgente</option>
              <option value="LOW">Baja</option>
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="new-task-energy-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              Energía Requerida
            </label>
            <select
              id="new-task-energy-select"
              {...register("energyRequired")}
              className="w-full border-4 border-black p-2.5 font-bold bg-white text-black outline-none cursor-pointer"
            >
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
              <option value="LOW">Baja</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label
              htmlFor="new-task-duedate-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Fecha Límite
            </label>
            <input
              id="new-task-duedate-input"
              type="date"
              {...register("dueDate")}
              className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="new-task-starttime-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Hora Inicio
            </label>
            <input
              id="new-task-starttime-input"
              type="time"
              {...register("startTime")}
              className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="new-task-endtime-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Hora Fin
            </label>
            <input
              id="new-task-endtime-input"
              type="time"
              {...register("endTime")}
              className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="new-task-description-input"
            className="text-[10px] font-black uppercase text-black block"
          >
            Descripción / Notas
          </label>
          <textarea
            id="new-task-description-input"
            rows={2}
            {...register("description")}
            placeholder="Ej: Detalles o checklist para la tarea..."
            className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
          />
        </div>
      </div>
    </CustomModal>
  );
};
