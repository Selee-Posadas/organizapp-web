import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CheckSquare } from "lucide-react";
import type { Task } from "@/tasks/domain/entities/task.entity";
import { useTaskFilters } from "@/tasks/hooks/useTaskFilters";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  dateStr: string | null;
  tasks: Task[];
}

export const CalendarDaySheet: React.FC<Props> = ({
  isOpen,
  onClose,
  dateStr,
  tasks,
}) => {
  const { getDailySchedule } = useTaskFilters();

  if (!dateStr) return null;

  // Formatear la fecha localmente para el header. Convertimos YYYY-MM-DD a Date local asumiendo medianoche
  const [y, m, d] = dateStr.split("-").map(Number);
  const dateObj = new Date(y, m - 1, d);
  const formattedDate = dateObj.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const { timedTasks, allDayTasks } = getDailySchedule(tasks, dateStr);
  const totalTasks = tasks.length;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="bg-[var(--color-bg)] border-l-4 border-black p-6 space-y-6 overflow-y-auto w-full sm:max-w-md p-0 ">
        
        {/* HEADER */}
        <SheetHeader className="text-left space-y-2 border-b-4 border-black pb-4">
          <span className="bg-amber-200 border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] inline-block w-fit">
            Resumen Diario
          </span>
          <SheetTitle className="text-xl font-black uppercase text-black capitalize">
            {formattedDate}
          </SheetTitle>
        </SheetHeader>

        {/* SECCIÓN DE TAREAS DEL DÍA */}
        <div className="border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4 m-4">
          <div className="flex items-center gap-2 border-b-2 border-black pb-2">
            <CheckSquare className="w-4 h-4 text-black" />
            <h4 className="font-black text-xs uppercase text-black">
              Tareas Programadas ({totalTasks})
            </h4>
          </div>

          {totalTasks === 0 ? (
            <p className="text-xs font-bold text-gray-500 py-2 italic">
              No hay tareas para este día.
            </p>
          ) : (
            <div className="space-y-4">
              
              {/* Tareas de Todo el Día */}
              {allDayTasks.length > 0 && (
                <div className="space-y-2">
                  <h5 className="text-[10px] font-black uppercase text-gray-500 bg-gray-100 p-1 border-l-2 border-black inline-block">Todo el día</h5>
                  {allDayTasks.map((task) => {
                    const isCompleted = task.status === "COMPLETED" || task.status === "DONE";
                    return (
                      <div
                        key={task.id}
                        className={`p-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-1 ${
                          isCompleted ? "bg-emerald-100 opacity-75" : "bg-pink-50"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <p className={`text-xs font-black uppercase text-black ${isCompleted ? "line-through text-gray-500" : ""}`}>
                            {task.title}
                          </p>
                          <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 border border-black shrink-0 ${isCompleted ? "bg-emerald-300" : "bg-white"}`}>
                            {task.getTaskStatus()}
                          </span>
                        </div>
                        {task.description && (
                          <p className="text-[10px] font-bold text-gray-600 line-clamp-2">{task.description}</p>
                        )}
                        {task.subjectName && (
                          <span className="inline-block border border-black bg-white px-1 py-0.5 text-[9px] font-bold w-fit mt-1">
                            {task.subjectName}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tareas con Horario */}
              {timedTasks.length > 0 && (
                <div className="space-y-2">
                  <h5 className="text-[10px] font-black uppercase text-gray-500 bg-gray-100 p-1 border-l-2 border-black inline-block">Con Horario</h5>
                  {timedTasks.map((task) => {
                    const isCompleted = task.status === "COMPLETED" || task.status === "DONE";
                    return (
                      <div
                        key={task.id}
                        className={`p-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-1 ${
                          isCompleted ? "bg-emerald-100 opacity-75" : "bg-white"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <p className={`text-xs font-black uppercase text-black ${isCompleted ? "line-through text-gray-500" : ""}`}>
                            {task.title}
                          </p>
                          <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 border border-black shrink-0 ${isCompleted ? "bg-emerald-300" : "bg-white"}`}>
                            {task.getTaskStatus()}
                          </span>
                        </div>
                        {task.description && (
                          <p className="text-[10px] font-bold text-gray-600 line-clamp-2">{task.description}</p>
                        )}
                        
                        <div className="flex items-center gap-2 mt-2">
                          <span className="inline-block bg-amber-200 border border-black px-1.5 py-0.5 text-[9px] font-black text-black">
                            ⏰ {task.getTaskTimeRange()}
                          </span>
                          {task.colorTag && (
                            <span 
                              className="w-3 h-3 border border-black rounded-full" 
                              style={{ backgroundColor: task.colorTag }} 
                              title="Categoría" 
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}
        </div>

      </SheetContent>
    </Sheet>
  );
};
