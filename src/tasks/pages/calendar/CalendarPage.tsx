import React, { useState } from "react";
import { Calendar as CalendarIcon, Plus, Filter } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useTasks } from "@/tasks/hooks/useTasks"; // O tus hooks globales de eventos/tareas
import { useGoals } from "@/goals/hooks/useGoals";

export const CalendarPage: React.FC = () => {
  const { data: tasks = [], isLoading: loadingTasks } = useTasks();
  const { data: goals = [], isLoading: loadingGoals } = useGoals();

  const [currentView, setCurrentView] = useState<"month" | "week">("month");

  const isLoading = loadingTasks || loadingGoals;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">
      <CustomHeader
        title="Calendario General"
        description="Visualizá tus fechas límite, entregas y eventos importantes en una vista temporal unificada."
        colorHeader="accent-primary"
        icon={<CalendarIcon className="w-5 h-5 text-black" />}
        buttonAction={() => console.log("Nuevo evento")}
        colorButton="accent-mint"
        sizeButton={12}
      />

      {/* FILTROS Y VISTAS */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-black" />
          <span className="text-xs font-black uppercase text-black">Filtrar por:</span>
          <select className="border-2 border-black px-2 py-1 text-xs font-bold bg-white outline-none cursor-pointer">
            <option value="all">Todo (Metas y Tareas)</option>
            <option value="goals">Solo Metas</option>
            <option value="tasks">Solo Tareas</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentView("month")}
            className={`px-3 py-1 border-2 border-black text-xs font-black uppercase transition-all cursor-pointer ${
              currentView === "month" ? "bg-[var(--accent-mint)] shadow-none" : "bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
            }`}
          >
            Mes
          </button>
          <button
            onClick={() => setCurrentView("week")}
            className={`px-3 py-1 border-2 border-black text-xs font-black uppercase transition-all cursor-pointer ${
              currentView === "week" ? "bg-[var(--accent-mint)] shadow-none" : "bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
            }`}
          >
            Semana
          </button>
        </div>
      </div>

      {/* CONTENEDOR PRINCIPAL DEL CALENDARIO */}
      {isLoading ? (
        <div className="py-20 flex justify-center">
          <CustomSpinner />
        </div>
      ) : (
        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 min-h-[500px] flex flex-col justify-between">
          
          {/* HEADER DEL CALENDARIO (MES / AÑO) */}
          <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-6">
            <h3 className="text-xl font-black uppercase text-black">
              Agosto 2026
            </h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 border-2 border-black font-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer text-xs">
                Anterior
              </button>
              <button className="px-3 py-1 border-2 border-black font-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer text-xs">
                Hoy
              </button>
              <button className="px-3 py-1 border-2 border-black font-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer text-xs">
                Siguiente
              </button>
            </div>
          </div>

          {/* GRILLA ESTILO CALENDARIO (MVP SIMPLE Y EFICIENTE) */}
          <div className="grid grid-cols-7 gap-2 flex-1">
            {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => (
              <div key={day} className="text-center font-black text-xs uppercase border-b-2 border-black pb-2">
                {day}
              </div>
            ))}

            {/* Simulación de días del mes con eventos inyectados */}
            {Array.from({ length: 35 }).map((_, index) => {
              const dayNum = index - 3; // Simulado para que arranque en el mes
              const isCurrentMonth = dayNum > 0 && dayNum <= 31;
              const hasTask = dayNum === 10 || dayNum === 15; // Ejemplo de fecha con tarea

              return (
                <div
                  key={index}
                  className={`border-2 border-black min-h-[90px] p-1.5 flex flex-col justify-between transition-colors ${
                    isCurrentMonth ? "bg-white" : "bg-gray-100 opacity-40"
                  }`}
                >
                  <span className="text-xs font-black">
                    {isCurrentMonth ? dayNum : ""}
                  </span>

                  {/* EVENTO / TAREA EN EL DÍA */}
                  {isCurrentMonth && hasTask && (
                    <div className="bg-amber-200 border border-black p-1 text-[9px] font-black uppercase truncate shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                      {dayNum === 10 ? "🎯 Entrega Meta" : "📝 Parcial / Tarea"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      )}
    </div>
  );
};