import React from "react";
import type { Task } from "@/tasks/domain/entities/task.entity";
import { Trash2, Edit3 } from "lucide-react";

interface CardTaskWidgetProps {
  task: Task;
  onToggle: (id: string, currentStatus: string) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (id: string) => void;
  onClick?: () => void;
}

export const CardTaskWidget: React.FC<CardTaskWidgetProps> = ({
  task,
  onToggle,
  onEdit,
  onDelete,
  onClick,
}) => {
  const isCompleted = task.status === "COMPLETED" || task.status === "DONE";

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    onToggle(task.id, task.status);
  };

  const handleCardClick = () => {
    if (onEdit) {
      onEdit(task);
    } else {
      onToggle(task.id, task.status);
    }
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(task);
    }
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(task.id);
    }
  };

  const getDeadlineBadge = (dueDate: Date | null) => {
    if (!dueDate) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - now.getTime();
    const daysUntil = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (daysUntil === 0) {
      return (
        <span className="text-[9px] font-black text-amber-950 uppercase bg-amber-200 border border-black px-1.5 py-0.5">
          Hoy
        </span>
      );
    }
    if (daysUntil === 1) {
      return (
        <span className="text-[9px] font-black text-amber-950 uppercase bg-amber-100 border border-black px-1.5 py-0.5">
          Mañana
        </span>
      );
    }
    if (daysUntil < 0) {
      return (
        <span className="text-[9px] font-black text-red-950 uppercase bg-red-200 border border-black px-1.5 py-0.5">
          Vencido ({Math.abs(daysUntil)} d)
        </span>
      );
    }
    return (
      <span className="text-[9px] font-bold text-black uppercase bg-gray-100 border border-black px-1.5 py-0.5">
        Faltan {daysUntil} d
      </span>
    );
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "URGENT":
        return (
          <span className="text-[9px] font-black text-red-950 uppercase bg-red-300 border border-black px-1.5 py-0.5">
            Urgente
          </span>
        );
      case "HIGH":
        return (
          <span className="text-[9px] font-black text-orange-950 uppercase bg-orange-200 border border-black px-1.5 py-0.5">
            Alta
          </span>
        );
      case "MEDIUM":
        return (
          <span className="text-[9px] font-bold text-blue-950 uppercase bg-blue-100 border border-black px-1.5 py-0.5">
            Media
          </span>
        );
      case "LOW":
        return (
          <span className="text-[9px] font-bold text-gray-800 uppercase bg-gray-200 border border-black px-1.5 py-0.5">
            Baja
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between gap-3 p-2.5 border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer group"
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={handleCheckboxChange}
          onClick={(e) => e.stopPropagation()}
          title="Marcar completado"
          className="w-5 h-5 border-2 border-black rounded-none checked:bg-(--accent-mint) appearance-none cursor-pointer flex-shrink-0 relative checked:after:content-['✓'] checked:after:absolute checked:after:inset-0 checked:after:flex checked:after:items-center checked:after:justify-center checked:after:text-black checked:after:font-black checked:after:text-xs"
        />
        <div className="flex flex-col min-w-0">
          <span
            className={`text-xs font-black uppercase truncate ${isCompleted ? "line-through opacity-40" : ""
              }`}
            title={task.title}
          >
            {task.title}
          </span>
          {task.description && (
            <span className="text-[10px] text-gray-600 truncate font-medium">
              {task.description}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {getPriorityBadge(task.priority)}
        {getDeadlineBadge(task.dueDate)}
        {onEdit && (
          <button
            type="button"
            onClick={handleEditClick}
            title="Editar tarea"
            className="p-1 border border-black bg-gray-50 hover:bg-black hover:text-white transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
          >
            <Edit3 className="w-3 h-3" />
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={handleDeleteClick}
            title="Eliminar tarea"
            className="p-1 border border-black bg-red-100 hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 cursor-pointer text-red-700"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};

export { CardTaskWidget as TaskWidgetCard };

