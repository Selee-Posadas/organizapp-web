import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Target, CheckSquare } from "lucide-react";
import type { Task } from "@/tasks/domain/entities/task.entity";
import type { Goal } from "@/goals/domain/entities/goal.entity";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpenDateDetail?: () => void;
  dateStr: string | null;
  tasks: Task[];
  goals: Goal[];
}

export const CalendarDaySheet: React.FC<Props> = ({
  isOpen,
  onClose,
  onOpenDateDetail,
  dateStr,
  tasks,
  goals,
}) => {
  if (!dateStr) return null;

  const formattedDate = new Date(`${dateStr}T00:00:00`).toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Sheet open={isOpen} onOpenChange={onClose} >
      <SheetContent className="bg-[var(--color-bg)] border-l-4 border-black p-6 space-y-6 overflow-y-auto w-full sm:max-w-md">
        
        {/* HEADER */}
        <SheetHeader className="text-left space-y-2 border-b-4 border-black pb-4">
          <span className="bg-amber-200 border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] inline-block w-fit">
            Resumen Diario
          </span>
          <SheetTitle className="text-xl font-black uppercase text-black capitalize">
            {formattedDate}
          </SheetTitle>
        </SheetHeader>

        {/* SECCIÓN DE METAS DEL DÍA */}
        <div className="border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
          <div className="flex items-center gap-2 border-b-2 border-black pb-2">
            <Target className="w-4 h-4 text-black" />
            <h4 className="font-black text-xs uppercase text-black">
              Metas con Límite ({goals.length})
            </h4>
          </div>

          {goals.length === 0 ? (
            <p className="text-xs font-bold text-gray-500 py-2 italic">
              No hay metas que venzan en este día.
            </p>
          ) : (
            <div className="space-y-2">
              {goals.map((goal) => (
                <div
                  key={goal.id}
                  className="p-3 bg-amber-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] space-y-1"
                >
                  <p className="text-xs font-black uppercase text-black">{goal.title}</p>
                  {goal.description && (
                    <p className="text-[11px] font-bold text-gray-600">{goal.description}</p>
                  )}
                  <span className="inline-block bg-white border border-black text-[9px] font-black uppercase px-1.5 py-0.5">
                    Tipo: {goal.type}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SECCIÓN DE TAREAS DEL DÍA */}
        <div className="border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
          <div className="flex items-center gap-2 border-b-2 border-black pb-2">
            <CheckSquare className="w-4 h-4 text-black" />
            <h4 className="font-black text-xs uppercase text-black">
              Tareas Programadas ({tasks.length})
            </h4>
          </div>

          {tasks.length === 0 ? (
            <p className="text-xs font-bold text-gray-500 py-2 italic">
              No hay tareas para este día.
            </p>
          ) : (
            <div className="space-y-2">
              {tasks.map((task) => {
                const isCompleted = task.status === "COMPLETED";
                return (
                  <div
                    key={task.id}
                    className={`p-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between ${
                      isCompleted ? "bg-emerald-100 opacity-75" : "bg-pink-50"
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0 pr-2">
                      <p className={`text-xs font-black uppercase truncate text-black ${isCompleted ? "line-through text-gray-500" : ""}`}>
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-[10px] font-bold text-gray-600 truncate">{task.description}</p>
                      )}
                    </div>
                    <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 border border-black shrink-0 ${isCompleted ? "bg-emerald-300" : "bg-white"}`}>
                      {task.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </SheetContent>
    </Sheet>
  );
};