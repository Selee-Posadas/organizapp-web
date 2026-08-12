import React from "react";
import { Clock, Plus, CheckSquare } from "lucide-react";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { toggleTaskStatusAction } from "@/tasks/actions/toggle-task-status.action";
import type { Task } from "@/tasks/domain/entities/task.entity";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useNavigate } from "react-router";
import { useTaskFilters } from "@/tasks/hooks/useTaskFilters";

export const TodayScheduleWidget: React.FC = () => {
  const { data: allTasks = [], isLoading } = useTasks();
  const { getDailySchedule } = useTaskFilters();
  const { openNewTask, openTaskDetail } = useTaskStore();
  const navigate = useNavigate();

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const { allDayTasks, timedTasks } = getDailySchedule(allTasks, todayStr);
  const totalTasks = allDayTasks.length + timedTasks.length;

  const handleToggle = async (e: React.MouseEvent, task: Task) => {
    e.stopPropagation();
    try {
      const newStatus = task.status === "COMPLETED" ? "PENDING" : "COMPLETED";
      await toggleTaskStatusAction(task.id, newStatus);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      {/* HEADER */}
      <div className="border-b-4 border-black p-4 bg-amber-200 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-black" />
          <h2 className="font-black text-sm uppercase text-black">Agenda de Hoy</h2>
          <span className="text-xs font-black bg-white border-2 border-black px-2 py-0.5">
            {totalTasks}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/tasks/calendar")}
            className="text-[10px] font-black uppercase text-black hover:underline"
          >
            Ver calendario
          </button>
          <button
            onClick={() => openNewTask()}
            className="p-1.5 border-2 border-black bg-[var(--accent-mint)] hover:bg-[var(--accent-primary)] transition-transform hover:scale-105 active:scale-95 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none"
          >
            <Plus className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="p-4 flex-1 overflow-y-auto bg-gray-50/50">
        {isLoading ? (
          <div className="flex justify-center items-center h-32">
            <CustomSpinner />
          </div>
        ) : totalTasks === 0 ? (
          <div className="flex flex-col items-center justify-center h-full min-h-[150px] text-center space-y-3 opacity-70">
            <Clock className="w-8 h-8 text-gray-400" />
            <p className="text-xs font-bold text-gray-500 uppercase">Sin tareas programadas</p>
          </div>
        ) : (
          <div className="space-y-4">
            
            {/* Tareas TODO EL DÍA */}
            {allDayTasks.length > 0 && (
              <div className="space-y-2">
                <span className="inline-block bg-black text-white text-[10px] font-black uppercase px-2 py-0.5 mb-1">
                  Todo el día
                </span>
                <div className="grid gap-2">
                  {allDayTasks.map((task) => {
                    const isDone = task.status === "COMPLETED" || task.status === "DONE";
                    return (
                      <div
                        key={task.id}
                        onClick={() => openTaskDetail(task.id)}
                        className={`border-2 border-black p-2.5 transition-all cursor-pointer hover:translate-x-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none flex items-center justify-between gap-2 ${
                          isDone ? "bg-emerald-100 opacity-70" : "bg-pink-50"
                        }`}
                      >
                        <div className="space-y-0.5 min-w-0">
                          <p className={`text-xs font-black uppercase truncate text-black ${isDone ? "line-through text-gray-500" : ""}`}>
                            {task.title}
                          </p>
                          {task.subjectName && (
                            <span className="text-[9px] font-bold text-gray-600 block truncate">
                              {task.subjectName}
                            </span>
                          )}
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

            {/* TIMELINE DE TAREAS CON HORARIO */}
            {timedTasks.length > 0 && (
              <div className="space-y-2">
                <span className="inline-block bg-black text-white text-[10px] font-black uppercase px-2 py-0.5 mb-2">
                  Horarios
                </span>
                
                <div className="relative border-l-2 border-black ml-4 pl-4 space-y-4 py-2">
                  {timedTasks.map((task) => {
                    const isDone = task.status === "COMPLETED" || task.status === "DONE";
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
                        
                        <div className="flex justify-between items-start gap-2">
                          <div className="space-y-1 min-w-0">
                            <span className="inline-block bg-amber-200 border border-black px-1.5 py-0.5 text-[9px] font-black text-black">
                              {task.getTaskTimeRange()}
                            </span>
                            
                            <p className={`text-xs font-black uppercase truncate text-black ${isDone ? "line-through text-gray-500" : ""}`}>
                              {task.title}
                            </p>
                            
                            {task.subjectName && (
                              <span className="text-[9px] font-bold text-gray-600 block truncate">
                                {task.subjectName}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={(e) => handleToggle(e, task)}
                            className={`p-1 border-2 border-black shrink-0 transition-transform hover:scale-110 mt-1 ${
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

          </div>
        )}
      </div>
    </div>
  );
};
