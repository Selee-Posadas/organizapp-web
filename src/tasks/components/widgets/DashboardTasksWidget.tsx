import React from "react";
import { useNavigate } from "react-router";
import { useTasks } from "@/tasks/hooks/useTasks";
import { CheckSquare, ArrowRight, Plus } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { CardTaskWidget } from "@/university/components/widgets/CardTaskWidget";
import { toggleTaskStatusAction } from "@/tasks/actions/toggle-task-status.action";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { DeleteTaskModal } from "@/tasks/pages/tasks/components/DeleteTaskModal";
import { EditTaskModal } from "@/tasks/pages/tasks/components/EditTaskModal";
import { NewTaskModal } from "@/tasks/pages/tasks/components/NewTaskModal";
import { TaskDetailSheet } from "../TaskDetailSheet";
import type { Task } from "@/tasks/domain/entities/task.entity";
import { useQueryClient } from "@tanstack/react-query";

export const DashboardTasksWidget: React.FC = () => {
  const { data: allTasks = [], isLoading} = useTasks();
  const { openEditTask, openDeleteTask, openTaskDetail, openCreateTask } = useTaskStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const upcomingTasks = allTasks
    .filter((task) => task.status !== "COMPLETED")
    .sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    })
    .slice(0, 7);

  const handleToggleTask = async (taskId: string, currentStatus: string) => {
    await toggleTaskStatusAction(taskId, currentStatus);
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
    queryClient.invalidateQueries({ queryKey: ["goals"] });
  };

  const handleNewTask = () => {
    openCreateTask();
  }

  const handleOpenDetail = (task: Task) => {
    openTaskDetail(task.id);
  }

  const handleDelete = (taskId: string) => {
    openDeleteTask(taskId);
  }

  const handleEdit = (taskId: string) => {
    openEditTask(taskId);
  }

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      <div className="border-b-4 border-black p-4 bg-[var(--accent-primary)] flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-black" />
          <h2 className="font-black uppercase text-md text-black">Próximas Tareas</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button 
            onClick={handleNewTask}
            className="p-1 bg-[var(--accent-mint)] border-2 border-black hover:bg-emerald-300 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Nueva Tarea"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
          </button>
          <button 
          onClick={() => navigate("/planning/tasks")}
          className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
        >
          <ArrowRight className="w-4 h-4 text-black" />
        </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto">
        {isLoading ? (
          <div className="py-8 flex justify-center">
            <CustomSpinner />
          </div>
        ) : upcomingTasks.length > 0 ? (
          upcomingTasks.map((task) => (
            <CardTaskWidget
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
              onEdit={() => handleEdit(task.id)} 
              onDelete={() => handleDelete(task.id)}
              onClick={() => handleOpenDetail(task)}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center opacity-60">
            <CheckSquare className="w-8 h-8 mb-2" />
            <p className="text-xs font-black uppercase">Todo al día</p>
            <p className="text-[10px] font-bold">No hay tareas urgentes pendientes</p>
          </div>
        )}
      </div>
      <DeleteTaskModal/>
      <EditTaskModal/>
      <NewTaskModal/>
      <TaskDetailSheet/>
    </div>
  );
}