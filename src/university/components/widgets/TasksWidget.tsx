import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useCategories } from "@/categories/hooks/useCategories";
import {
  useTasks,
  useTask,
} from "@/tasks/hooks/useTasks";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import type { Task } from "@/tasks/domain/entities/task.entity";
import { CardTaskWidget } from "./CardTaskWidget";
import { QuickTaskModal } from "./QuickTaskModal";
import type { QuickTaskFormData } from "./QuickTaskModal";
import { Plus } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { toast } from "sonner";

interface Props {
  tasks?: Task[];
  onToggleTask?: (id: string, currentStatus: string) => void;
}

export const TasksWidget: React.FC<Props> = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  // 1. Traemos TODAS las categorías del módulo universitario
  const { data: categories = [], isLoading: loadingCategories } =
    useCategories("UNIVERSITY");
  
  // Guardamos la primera como "default" por si necesitamos asignarla rápido
  const defaultUniversityCategory = categories.length > 0 ? categories[0] : null;

  // 2. Traemos las tareas SIN filtro restrictivo al backend
  const { data: allTasks = [], isLoading: loadingTasks } = useTasks();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  const {
    createTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    isCreating,
    isUpdating,
  } = useTask();

  // 3. 🧠 EL FILTRO INTELIGENTE LOCAL
  const universityTasks = allTasks.filter((t) => {
    // Es tarea universitaria si tiene una materia asignada...
    const hasEnrollment = t.enrollmentId !== null && t.enrollmentId !== undefined;
    // ...O si su categoría es una de las del módulo "UNIVERSITY"
    const isUniversityCategory = categories.some(c => c.id === t.categoryId);
    console.log('isUniversityCategory', isUniversityCategory);
    
    return hasEnrollment || isUniversityCategory;
  });

  const sortedTasks = [...universityTasks].sort((a, b) => {
    const aCompleted = a.status === "COMPLETED" || a.status === "DONE";
    const bCompleted = b.status === "COMPLETED" || b.status === "DONE";
    if (aCompleted !== bCompleted) return aCompleted ? 1 : -1;
    const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
    const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
    return aDate - bDate;
  });

  const handleToggleTask = (id: string, currentStatus: string) => {
    toggleTaskStatus({ id, currentStatus });
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
  };

  const handleCreateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTaskToEdit(null);
  };

  const handleQuickTaskSubmit = async (data: QuickTaskFormData) => {
    try {
      if (taskToEdit) {
        await updateTask({
          id: taskToEdit.id,
          title: data.title,
          description: data.description || undefined,
          priority: data.priority,
          dueDate: data.dueDate ? new Date(data.dueDate): undefined,
          enrollmentId: data.enrollmentId || undefined,
          categoryId: data.categoryId || defaultUniversityCategory?.id || undefined,
        });
        toast.success("Tarea universitaria actualizada");
      } else {
        await createTask({
          title: data.title,
          description: data.description || undefined,
          priority: data.priority,
          energyRequired: "MEDIUM",
          dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
          enrollmentId: data.enrollmentId || undefined,
          categoryId: data.categoryId || defaultUniversityCategory?.id || undefined,
        });
        toast.success("Tarea universitaria creada");
      }
      handleCloseModal();
    } catch (error) {
      console.error("Error al guardar tarea universitaria:", error);
      toast.error("No se pudo guardar la tarea universitaria");
    }
  };

  return (
    <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black flex flex-col h-full">
      <div
        onClick={() => navigate("/university/evaluations")}
        className="p-3 border-b-4 border-black flex justify-between items-center bg-white cursor-pointer hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <h3 className="font-black uppercase text-xs">
            Tareas Universitarias 🚀
          </h3>
          <button
            type="button"
            onClick={handleCreateClick}
            title="Crear Tarea Universitaria"
            className="w-6 h-6 bg-[var(--accent-mint)] border-2 border-black font-black text-xs flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigate("/planning/tasks");
          }}
          className="text-[10px] font-black border-2 border-black px-2 py-0.5 hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          Ver más
        </button>
      </div>

      <div className="p-2 space-y-2 flex-1 overflow-y-auto max-h-[300px]">
        {loadingCategories || loadingTasks ? (
          <div className="py-8 flex justify-center">
            <CustomSpinner />
          </div>
        ) : sortedTasks.length > 0 ? (
          sortedTasks.map((task) => (
            <CardTaskWidget
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
              onEdit={handleEditClick}
              onDelete={handleDeleteTask}
            />
          ))
        ) : (
          <div className="p-8 text-center text-xs font-bold opacity-40 uppercase italic">
            No hay tareas universitarias registradas
          </div>
        )}
      </div>

      <QuickTaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleQuickTaskSubmit}
        isPending={isCreating || isUpdating}
        taskToEdit={taskToEdit}
        defaultCategoryId={defaultUniversityCategory?.id}
        enrollments={enrollments}
        categories={categories} 
      />
    </div>
  );
};

export { TasksWidget as TaskWidget };