import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";
import type {
  Task,
  TaskPriority,
} from "@/tasks/domain/entities/task.entity";

export interface QuickTaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  enrollmentId: string;
  categoryId?: string;
}

export interface QuickTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: QuickTaskFormData) => Promise<void> | void;
  isPending?: boolean;
  taskToEdit?: Task | null;
  defaultCategoryId?: string;
  enrollments?: {
    id: string;
    subjectName?: string | null;
    careerName?: string | null;
  }[];
  // 👇 AGREGAMOS LA PROP DE CATEGORÍAS
  categories?: {
    id: string;
    name: string;
  }[];
}

export const QuickTaskModal: React.FC<QuickTaskModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isPending = false,
  taskToEdit,
  defaultCategoryId,
  enrollments = [],
  categories = [], // 👇 Lo recibimos acá
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuickTaskFormData>({
    defaultValues: {
      title: "",
      description: "",
      priority: "MEDIUM",
      dueDate: new Date().toISOString().split("T")[0],
      enrollmentId: "",
      categoryId: defaultCategoryId || "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (taskToEdit) {
        reset({
          title: taskToEdit.title || "",
          description: taskToEdit.description || "",
          priority: taskToEdit.priority || "MEDIUM",
          dueDate: taskToEdit.dueDate
            ? new Date(taskToEdit.dueDate).toISOString().split("T")[0]
            : "",
          enrollmentId: taskToEdit.enrollmentId || "",
          categoryId: taskToEdit.categoryId || defaultCategoryId || "",
        });
      } else {
        reset({
          title: "",
          description: "",
          priority: "MEDIUM",
          dueDate: new Date().toISOString().split("T")[0],
          enrollmentId: "",
          categoryId: defaultCategoryId || "",
        });
      }
    }
  }, [isOpen, taskToEdit, defaultCategoryId, reset]);

  if (!isOpen) return null;

  const handleFormSubmit = async (data: QuickTaskFormData) => {
    await onSubmit(data);
    reset();
  };

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      title={
        taskToEdit
          ? "Editar Tarea Universitaria"
          : "Nueva Tarea Universitaria"
      }
      onSubmit={handleSubmit(handleFormSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isPending}
            className="flex-1 bg-[var(--accent-mint)] border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {isPending ? "Guardando..." : "Guardar"}
          </Button>
          <Button
            type="button"
            onClick={onClose}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cerrar
          </Button>
        </>
      }
    >
      <div className="space-y-1">
        <label
          htmlFor="quick-task-title-input"
          className="text-[10px] font-black uppercase text-black block"
        >
          1. Título de la Tarea *
        </label>
        <input
          id="quick-task-title-input"
          type="text"
          {...register("title", {
            required: "El título es obligatorio",
            minLength: {
              value: 3,
              message: "Mínimo 3 caracteres",
            },
          })}
          placeholder="Ej: Entregar TP de Matemáticas"
          className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
        />
        {errors.title && (
          <span className="text-[10px] text-red-600 font-bold block">
            {errors.title.message}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label
            htmlFor="quick-task-enrollment-select"
            className="text-[10px] font-black uppercase text-black block"
          >
            2. Materia (Opcional)
          </label>
          <select
            id="quick-task-enrollment-select"
            title="Seleccionar Materia"
            {...register("enrollmentId")}
            className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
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
            htmlFor="quick-task-category-select"
            className="text-[10px] font-black uppercase text-black block"
          >
            3. Categoría (Opcional)
          </label>
          <select
            id="quick-task-category-select"
            title="Seleccionar Categoría"
            {...register("categoryId")}
            className="w-full border-4 border-black p-3 font-bold bg-[var(--accent-secondary)] text-black outline-none"
          >
            <option value="">-- Sin Categoría --</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label
            htmlFor="quick-task-duedate-input"
            className="text-[10px] font-black uppercase text-black block"
          >
            4. Fecha Límite
          </label>
          <input
            id="quick-task-duedate-input"
            type="date"
            {...register("dueDate")}
            className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="quick-task-priority-select"
            className="text-[10px] font-black uppercase text-black block"
          >
            5. Prioridad
          </label>
          <select
            id="quick-task-priority-select"
            title="Seleccionar prioridad"
            {...register("priority")}
            className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
          >
            <option value="MEDIUM">Media</option>
            <option value="HIGH">Alta</option>
            <option value="URGENT">Urgente</option>
            <option value="LOW">Baja</option>
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="quick-task-description-input"
          className="text-[10px] font-black uppercase text-black block"
        >
          6. Descripción / Notas (Opcional)
        </label>
        <input
          id="quick-task-description-input"
          type="text"
          {...register("description")}
          placeholder="Ej: Repasar ejercicios impares"
          className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
        />
      </div>
    </CustomModal>
  );
};

export { QuickTaskModal as TaskModal };