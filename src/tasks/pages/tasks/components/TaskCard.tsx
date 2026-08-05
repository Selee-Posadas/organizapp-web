import React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Task, TaskStatus } from "@/tasks/domain/entities/task.entity";
import { Trash2, Edit3, Calendar, Clock, Flag, Zap } from "lucide-react";
import { useTaskStore } from "@/tasks/store/useTaskStore";

interface TaskCardProps {
  task: Task;
  onToggleStatus?: (id: string, currentStatus: TaskStatus) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleStatus,
  onEdit,
  onDelete,
}) => {
  const isCompleted = task.status === "COMPLETED" || task.status === "DONE";
  const openDetailTask = useTaskStore((state) => state.openTaskDetail);

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (onToggleStatus) {
      onToggleStatus(task.id, task.status);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(task);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(task.id);
    }
  };

  const handleCardClick = () => {
    openDetailTask(task.id);
  };

  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case "URGENT":
        return "bg-red-300 text-red-950 border-2 border-black";
      case "HIGH":
        return "bg-orange-200 text-orange-950 border-2 border-black";
      case "MEDIUM":
        return "bg-blue-100 text-blue-950 border-2 border-black";
      case "LOW":
        return "bg-gray-200 text-gray-800 border-2 border-black";
      default:
        return "bg-gray-100 text-black border-2 border-black";
    }
  };

  const getEnergyBadgeClass = (energy: string) => {
    switch (energy) {
      case "HIGH":
        return "bg-purple-200 text-purple-950 border-2 border-black";
      case "MEDIUM":
        return "bg-indigo-100 text-indigo-950 border-2 border-black";
      case "LOW":
        return "bg-emerald-100 text-emerald-950 border-2 border-black";
      default:
        return "bg-gray-100 text-black border-2 border-black";
    }
  };

  const formattedDueDate = (task: Task) => {
    if (!task.dueDate) return null;
    return new Date(task.dueDate).toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    })
  }


  return (
    <Card
      onClick={handleCardClick}
      className={`bg-surface border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer group flex flex-col justify-between h-full overflow-hidden p-0 ${isCompleted ? "opacity-75 bg-gray-50" : ""
        }`}
    >

      <CardHeader className="bg-(--accent-quarter) border-b-3 border-black p-3! space-y-0 shrink-0 w-full">
        <div className="flex items-center justify-between gap-2.5 w-full">

          <div className="shrink-0 flex items-center">
            <input
              type="checkbox"
              checked={isCompleted}
              onChange={handleCheckboxChange}
              onClick={(e) => e.stopPropagation()}
              title="Marcar tarea como completada"
              className="w-5 h-5 border-3 border-black rounded-none bg-white checked:bg-(--accent-mint) appearance-none cursor-pointer relative checked:after:content-['✓'] checked:after:absolute checked:after:inset-0 checked:after:flex checked:after:items-center checked:after:justify-center checked:after:text-black checked:after:font-black checked:after:text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            />
          </div>

          <h3
            className={`text-sm font-black uppercase tracking-tight truncate flex-1 min-w-0 ${isCompleted ? "line-through opacity-60" : "text-black"
              }`}
            title={task.title}
          >
            {task.title}
          </h3>

          <div className="flex items-center gap-1.5 shrink-0">
            {onEdit && (
              <button
                type="button"
                onClick={handleEdit}
                title="Editar tarea"
                className="p-1 border-2 border-black bg-white hover:bg-amber-200 transition-colors shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-black" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={handleDelete}
                title="Eliminar tarea"
                className="p-1 border-2 border-black bg-red-100 hover:bg-red-500 hover:text-white transition-colors shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer text-red-700"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-3.5! flex-1 flex flex-col justify-start">
        {task.description ? (
          <p
            className={`text-xs font-semibold leading-relaxed line-clamp-2 ${isCompleted ? "line-through opacity-50" : "text-gray-700"
              }`}
            title={task.description}
          >
            {task.description}
          </p>
        ) : (
          <p className="text-xs font-bold italic text-gray-400">
            Sin descripción
          </p>
        )}
      </CardContent>

      <CardFooter className="flex flex-wrap items-center gap-1.5 p-3! pt-2! border-t-2 border-black/10 text-xs font-bold shrink-0">
        <span
          className={`px-2 py-0.5 text-[9px] uppercase font-black ${getPriorityBadgeClass(
            task.priority
          )}`}
        >
          <Flag className="w-2.5 h-2.5 inline mr-1 -mt-0.5" />
          {task.getTaskPriority()}
        </span>

        <span
          className={`px-2 py-0.5 text-[9px] uppercase font-black ${getEnergyBadgeClass(
            task.energyRequired
          )}`}
        >
          <Zap className="w-2.5 h-2.5 inline mr-1 -mt-0.5" />
          {task.getTaskEnergyRequired()}
        </span>

        {formattedDueDate && (
          <span className="px-2 py-0.5 text-[9px] uppercase font-bold bg-amber-100 text-amber-950 border-2 border-black flex items-center gap-1">
            <Calendar className="w-2.5 h-2.5" />
            {formattedDueDate(task)}
          </span>
        )}

        {task.startTime && task.endTime && (
          <span className="px-2 py-0.5 text-[9px] uppercase font-bold bg-gray-100 text-gray-900 border-2 border-black flex items-center gap-1">
            <Clock className="w-2.5 h-2.5" />
            {task.getTaskTimeRange()}
          </span>
        )}
      </CardFooter>
    </Card>
  );
};