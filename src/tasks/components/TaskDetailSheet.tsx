import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { useTask } from "@/tasks/hooks/useTasks";
import { Calendar, Clock, Flag, Zap, Edit3, Trash2 } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";

const getEnergyBadgeClass = (energy?: string) => {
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

const getPriorityBadgeClass = (priority?: string) => {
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

export const TaskDetailSheet: React.FC = () => {
  const {
    isTaskDetailOpen,
    selectedTaskId,
    closeTaskDetail,
    openEditTask,
    openDeleteTask,
  } = useTaskStore();

  const { task, isLoadingTask } = useTask(selectedTaskId);

  // Guard Clause 1: Si no está abierto o no hay ID, no renderizamos nada
  if (!isTaskDetailOpen || !selectedTaskId) return null;

  return (
    <Sheet
      open={isTaskDetailOpen}
      onOpenChange={(open) => !open && closeTaskDetail()}
    >
      <SheetContent side="right" className="flex flex-col justify-between h-full">
        {/* Si la tarea se está cargando o aún es undefined */}
        {isLoadingTask || !task ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <CustomSpinner />
          </div>
        ) : (
          <>
            <SheetHeader>
              <SheetTitle>{task.title || "Detalle de Tarea"}</SheetTitle>
              <SheetDescription className="flex flex-wrap gap-1.5 pt-2">
                {task.energyRequired && (
                  <span
                    className={`px-2 py-0.5 text-[9px] uppercase font-black ${getEnergyBadgeClass(
                      task.energyRequired
                    )}`}
                  >
                    <Zap className="w-2.5 h-2.5 inline mr-1 -mt-0.5" />
                    {task.getTaskEnergyRequired()}
                  </span>
                )}

                {task.priority && (
                  <span
                    className={`px-2 py-0.5 text-[9px] uppercase font-black ${getPriorityBadgeClass(
                      task.priority
                    )}`}
                  >
                    <Flag className="w-2.5 h-2.5 inline mr-1 -mt-0.5" />
                    {task.getTaskPriority()}
                  </span>
                )}

                {task.dueDate && (
                  <span className="px-2 py-0.5 text-[9px] uppercase font-bold bg-amber-100 text-amber-950 border-2 border-black flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />
                    {new Date(task.dueDate).toLocaleDateString("es-AR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </span>
                )}

                {task.startTime && task.endTime && (
                  <span className="px-2 py-0.5 text-[9px] uppercase font-bold bg-gray-100 text-gray-900 border-2 border-black flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    {task.getTaskTimeRange()}
                  </span>
                )}
              </SheetDescription>
            </SheetHeader>

            {/* Cuerpo con Scroll */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {task.description ? (
                <div className="p-4 border-3 border-black bg-[var(--accent-tertiary)] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-xs font-medium whitespace-pre-wrap">
                  {task.description}
                </div>
              ) : (
                <p className="text-xs italic text-gray-500">
                  Sin descripción adicional.
                </p>
              )}
            </div>

            {/* Botones de acción al pie */}
            <div className="p-4 border-t-4 border-black bg-white flex gap-2">
              <button
                type="button"
                onClick={() => {
                  closeTaskDetail();
                  openEditTask(task.id);
                }}
                className="flex-1 py-2 bg-amber-200 border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Editar
              </button>
              <button
                type="button"
                onClick={() => {
                  closeTaskDetail();
                  openDeleteTask(task.id);
                }}
                className="py-2 px-4 bg-red-200 border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Eliminar
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};