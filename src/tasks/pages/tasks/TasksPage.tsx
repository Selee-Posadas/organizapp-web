import { useState, useMemo } from "react";
import { Search, Plus } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useTasks, useToggleTaskStatus } from "@/tasks/hooks/useTasks";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { Task, type TaskStatus } from "@/tasks/domain/entities/task.entity";
import { TaskCard } from "./components/TaskCard";
import { NewTaskModal } from "./components/NewTaskModal";
import { EditTaskModal } from "./components/EditTaskModal";
import { DeleteTaskModal } from "./components/DeleteTaskModal";
import { CustomFilter } from "@/components/custom/CustomFilter";
import { useCategories } from "@/categories/hooks/useCategories";
import { getCategoryOptions } from "@/categories/infrastructure/helpers/getCategoryOptions.helpers";
import { TaskDetailSheet } from "@/tasks/components/TaskDetailSheet";

export const TasksPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<string>("");

  const { openCreateTask, openEditTask, openDeleteTask } = useTaskStore();
  const toggleStatusMutation = useToggleTaskStatus();

  const { data: tasks = [], isLoading } = useTasks({
    categoryId: categoryFilter || undefined,
    status: statusFilter !== "ALL" ? statusFilter : undefined,
  });

  const { data: categories = [] } = useCategories();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (!searchTerm.trim()) return true;
      const term = searchTerm.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(term);
      const matchDesc = task.description?.toLowerCase().includes(term) ?? false;
      return matchTitle || matchDesc;
    });
  }, [tasks, searchTerm]);

  const handleToggleStatus = (id: string, currentStatus: TaskStatus) => {
    toggleStatusMutation.mutate({ id, currentStatus });
  };

const statusOptions = useMemo(() => {
  const uniqueStatuses = Array.from(new Set(tasks.map((task) => task.status)));

  return [
    { id: "ALL", label: "Todas" },
    ...uniqueStatuses.map((status) => ({
      id: status,
      label: Task.getStatusLabel(status),
    })),
  ];
}, [tasks]);


const categoryOptions = useMemo(() => {
  return getCategoryOptions(categories);
}, [categories]);

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-(--color-bg) text-(--color-text) min-h-screen">
      <CustomHeader
        title="Tareas"
        description="Aquí puedes gestionar y monitorear todas tus tareas"
        colorHeader="accent-primary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={openCreateTask}
        colorButton="accent-mint"
      />

      <CustomFilter
        searchIcon={Search}
        searchPlaceholder="Buscar por titulo o descripcion..."
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}

        pillsLabel="Estado:"
        pillOptions={statusOptions}
        selectedPill={statusFilter}
        onPillSelect={setStatusFilter}

        selectLabel="Categoría:"
        selectOptions={categoryOptions}
        selectedSelectValue={categoryFilter}
        onSelectChange={setCategoryFilter}
      />



      {/* Listado de tareas */}
      {isLoading ? (
        <div className="py-16 flex justify-center">
          <CustomSpinner />
        </div>
      ) : filteredTasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={handleToggleStatus}
              onEdit={(t) => openEditTask(t.id)}
              onDelete={(id) => openDeleteTask(id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-surface border-4 border-black p-12 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-base font-black uppercase text-black/60 italic">
            No se encontraron tareas con los filtros seleccionados
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("ALL");
              setCategoryFilter("");
            }}
            className="mt-4 px-4 py-2 bg-white border-2 border-black font-black uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Limpiar Filtros
          </button>
        </div>
      )}

      {/* Modales Auto-contenidos que consumen useTaskStore */}
      <NewTaskModal />
      <EditTaskModal />
      <DeleteTaskModal />
      <TaskDetailSheet/>
    </div>
  );
};