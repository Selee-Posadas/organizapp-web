import React, { useEffect } from "react";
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
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useCategories } from "@/categories/hooks/useCategories";

export interface EditTaskFormData {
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

export const EditTaskModal: React.FC = () => {
  const { isEditTaskOpen, editingTaskId, closeEditTask } = useTaskStore();
  const { task, isLoadingTask, updateTask, isUpdating } = useTask(editingTaskId);

  const { data: goals = [] } = useGoals();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });
  const { data: categories = [] } = useCategories();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditTaskFormData>({
    defaultValues: {
      title: "",
      description: "",
      priority: "MEDIUM",
      energyRequired: "MEDIUM",
      dueDate: "",
      startTime: "",
      endTime: "",
      categoryId: "",
      goalId: "",
      enrollmentId: "",
    },
  });

  useEffect(() => {
    if (isEditTaskOpen && task) {
      reset({
        title: task.title || "",
        description: task.description || "",
        priority: task.priority || "MEDIUM",
        energyRequired: task.energyRequired || "MEDIUM",
        dueDate: task.dueDate
          ? new Date(task.dueDate).toISOString().split("T")[0]
          : "",
        startTime: task.startTime || "",
        endTime: task.endTime || "",
        categoryId: task.categoryId || "",
        goalId: task.goalId || "",
        enrollmentId: task.enrollmentId || "",
      });
    }
  }, [isEditTaskOpen, task, reset]);

  if (!isEditTaskOpen || !editingTaskId) return null;

  const handleFormSubmit = async (data: EditTaskFormData) => {

    const safeDueDate = data.dueDate ? `${data.dueDate}T12:00:00.000Z` : undefined;

    try {
      await updateTask({
        id: editingTaskId,
        payload: {
          title: data.title,
          description: data.description?.trim() || null,
          priority: data.priority,
          energyRequired: data.energyRequired,
          dueDate: safeDueDate as any,
          startTime: data.startTime ? data.startTime : null,
          endTime: data.endTime ? data.endTime : null,
          categoryId: data.categoryId ? data.categoryId : null,
          goalId: data.goalId ? data.goalId : null,
          enrollmentId: data.enrollmentId ? data.enrollmentId : null,
        }
      });

      toast.success("Tarea actualizada correctamente");
      closeEditTask();
    } catch (error) {
      console.error("Error al actualizar tarea:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isEditTaskOpen}
      onClose={closeEditTask}
      title="Editar Tarea"
      onSubmit={handleSubmit(handleFormSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isUpdating || isLoadingTask}
            className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {isUpdating ? "Guardando..." : "Guardar Cambios"}
          </Button>
          <Button
            type="button"
            onClick={closeEditTask}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      {isLoadingTask ? (
        <div className="py-12 flex justify-center">
          <CustomSpinner />
        </div>
      ) : (
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          <div className="space-y-1">
            <label
              htmlFor="edit-task-title-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Título de la Tarea *
            </label>
            <input
              id="edit-task-title-input"
              type="text"
              {...register("title", {
                required: "El título es obligatorio",
                minLength: {
                  value: 3,
                  message: "Mínimo 3 caracteres",
                },
              })}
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
              htmlFor="edit-task-category-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              Categoría (Opcional)
            </label>
            <select
              id="edit-task-category-select"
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
              htmlFor="edit-task-enrollment-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              Materia / Universidad (Opcional)
            </label>
            <select
              id="edit-task-enrollment-select"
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
              htmlFor="edit-task-goal-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              Meta Asociada (Opcional)
            </label>
            <select
              id="edit-task-goal-select"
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
                htmlFor="edit-task-priority-select"
                className="text-[10px] font-black uppercase text-black block"
              >
                Prioridad
              </label>
              <select
                id="edit-task-priority-select"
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
                htmlFor="edit-task-energy-select"
                className="text-[10px] font-black uppercase text-black block"
              >
                Energía Requerida
              </label>
              <select
                id="edit-task-energy-select"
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
                htmlFor="edit-task-duedate-input"
                className="text-[10px] font-black uppercase text-black block"
              >
                Fecha Límite
              </label>
              <input
                id="edit-task-duedate-input"
                type="date"
                {...register("dueDate")}
                className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="edit-task-starttime-input"
                className="text-[10px] font-black uppercase text-black block"
              >
                Hora Inicio
              </label>
              <input
                id="edit-task-starttime-input"
                type="time"
                {...register("startTime")}
                className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="edit-task-endtime-input"
                className="text-[10px] font-black uppercase text-black block"
              >
                Hora Fin
              </label>
              <input
                id="edit-task-endtime-input"
                type="time"
                {...register("endTime")}
                className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="edit-task-description-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Descripción / Notas
            </label>
            <textarea
              id="edit-task-description-input"
              rows={2}
              {...register("description")}
              className="w-full border-4 border-black p-2.5 font-bold text-black bg-white outline-none"
            />
          </div>
        </div>
      )}
    </CustomModal>
  );
};
