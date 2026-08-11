import React from "react";
import { Clock, Plus, ArrowRight, CheckSquare, Calendar, AlertCircle } from "lucide-react";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { toggleTaskStatusAction } from "@/tasks/actions/toggle-task-status.action";
import { useQueryClient } from "@tanstack/react-query";
import type { Task } from "@/tasks/domain/entities/task.entity";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useNavigate } from "react-router";

// Helper para parsear la fecha (el mismo que venimos usando)
const getParsedDate = (dateVal: any) => {
  if (!dateVal) return null;
  if (typeof dateVal === "string" && dateVal.includes("/")) {
    const [d, m, y] = dateVal.split("/");
    return { d: parseInt(d), m: parseInt(m) - 1, y: parseInt(y) };
  }
  const d = new Date(dateVal);
  if (!isNaN(d.getTime())) {
    return { d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear() };
  }
  return null;
};

export const TodayScheduleWidget: React.FC = () => {
  const { data: allTasks = [], isLoading } = useTasks();
  const { openCreateTask, openTaskDetail } = useTaskStore();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const now = new Date();
  const currentDay = now.getDate();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // 1. Filtrar las tareas que pertenecen al día de hoy
  const todayTasks = allTasks.filter((task: any) => {
    const parsed = getParsedDate(task.dueDate || task.formattedDueDate);
    return parsed?.d === currentDay && parsed?.m === currentMonth && parsed?.y === currentYear;
  });

  // 2. Separar tareas con horario fijo vs. todo el día
  const timedTasks = todayTasks
    .filter((t) => Boolean(t.startTime))
    .sort((a, b) => (a.startTime || "").localeCompare(b.startTime || ""));

  const allDayTasks = todayTasks.filter((t) => !t.startTime);

  // 3. Manejo del Checkbox (Toggle)
  const handleToggle = async (e: React.MouseEvent, task: Task) => {
    e.stopPropagation();
    await toggleTaskStatusAction(task.id, task.status);
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
  };

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      
      {/* HEADER DEL WIDGET */}
      <div className="border-b-4 border-black p-4 bg-amber-200 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-black" />
          <h2 className="font-black uppercase text-md text-black">Mi Cronograma de Hoy</h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => openCreateTask()}
            className="p-1 bg-[var(--accent-mint)] border-2 border-black hover:bg-emerald-300 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Nueva Tarea"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
          </button>
          <button
            onClick={() => navigate("/planning/tasks")}
            className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Ver todas las tareas"
          >
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      {/* CUERPO DEL WIDGET */}
      <div className="p-4 flex-1 flex flex-col gap-4 overflow-y-auto max-h-[360px]">
        {isLoading ? (
          <div className="py-8 flex justify-center">
            <CustomSpinner />
          </div>
        ) : todayTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center opacity-60 space-y-1">
            <Calendar className="w-8 h-8 text-black mb-1" />
            <p className="text-xs font-black uppercase text-black">Sin actividades programadas</p>
            <p className="text-[10px] font-bold text-black">¡Aprovechá tu día libre o cargá algo nuevo!</p>
          </div>
        ) : (
          <>
            {/* SECCIÓN 1: TAREAS CON HORARIO (TIMELINE) */}
            {timedTasks.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                  Bloques Horarios ({timedTasks.length})
                </span>

                <div className="relative border-l-2 border-black ml-3 pl-4 space-y-2">
                  {timedTasks.map((task) => {
                    const isDone = task.status === "COMPLETED";

                    return (
                      <div
                        key={task.id}
                        onClick={() => openTaskDetail(task.id)}
                        className={`relative border-2 border-black p-2.5 transition-all cursor-pointer hover:translate-x-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none ${
                          isDone ? "bg-emerald-100 opacity-70" : "bg-white"
                        }`}
                      >
                        {/* Puntito en la línea de tiempo */}
                        <div className="absolute -left-[23px] top-3.5 w-3 h-3 bg-black border-2 border-white rounded-full" />

                        <div className="flex items-center justify-between gap-2">
                          <div className="space-y-0.5 min-w-0">
                            {/* Insignia de Horario */}
                            <span className="inline-block bg-amber-200 border border-black px-1.5 py-0.2 text-[9px] font-black text-black">
                              ⏰ {task.startTime} {task.endTime ? `- ${task.endTime}` : ""}
                            </span>

                            <p className={`text-xs font-black uppercase truncate text-black ${isDone ? "line-through text-gray-500" : ""}`}>
                              {task.title}
                            </p>
                          </div>

                          <button
                            onClick={(e) => handleToggle(e, task)}
                            className={`p-1 border-2 border-black shrink-0 transition-transform hover:scale-110 ${
                              isDone ? "bg-emerald-400" : "bg-white"
                            }`}
                          >
                            <CheckSquare className={`w-4 h-4 ${isDone ? "text-black" : "text-gray-300"}`} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SECCIÓN 2: TAREAS TODO EL DÍA (SIN HORA ESPECÍFICA) */}
            {allDayTasks.length > 0 && (
              <div className="space-y-2 pt-2 border-t-2 border-black border-dashed">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                  Pendientes de hoy ({allDayTasks.length})
                </span>

                <div className="space-y-2">
                  {allDayTasks.map((task) => {
                    const isDone = task.status === "COMPLETED";

                    return (
                      <div
                        key={task.id}
                        onClick={() => openTaskDetail(task.id)}
                        className={`border-2 border-black p-2.5 transition-all cursor-pointer hover:translate-x-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none flex items-center justify-between gap-2 ${
                          isDone ? "bg-emerald-100 opacity-70" : "bg-pink-50"
                        }`}
                      >
                        <div className="space-y-0.5 min-w-0">
                          <span className="text-[9px] font-black uppercase text-gray-600 block">📌 Todo el día</span>
                          <p className={`text-xs font-black uppercase truncate text-black ${isDone ? "line-through text-gray-500" : ""}`}>
                            {task.title}
                          </p>
                        </div>

                        <button
                          onClick={(e) => handleToggle(e, task)}
                          className={`p-1 border-2 border-black shrink-0 transition-transform hover:scale-110 ${
                            isDone ? "bg-emerald-400" : "bg-white"
                          }`}
                        >
                          <CheckSquare className={`w-4 h-4 ${isDone ? "text-black" : "text-gray-300"}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};