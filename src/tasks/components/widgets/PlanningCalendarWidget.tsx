import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { useTaskFilters } from "@/tasks/hooks/useTaskFilters";

export const PlanningCalendarWidget: React.FC = () => {
  const { data: tasks = [], isLoading } = useTasks();
  const { setSelectedDate, openDateDetail } = useTaskStore();
  const { getTasksByDate } = useTaskFilters();

  const [currentDate, setCurrentDate] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const getDaysInMonth = (year: number, month: number) => {
    const date = new Date(year, month, 1);
    const days: { dayNum: number; dateStr: string }[] = [];
    // Rellenar días vacíos al principio si el mes no empieza en Lunes (opcional, ajustado a Domingo = 0)
    // Para simplificar y mantener el diseño actual, solo iteramos los días del mes.
    while (date.getMonth() === month) {
      const d = date.getDate();
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      days.push({ dayNum: d, dateStr });
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const calendarDays = getDaysInMonth(currentYear, currentMonth);

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const handleDayClick = (dateStr: string) => {
    setSelectedDate(dateStr);
    openDateDetail();
  };

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      {/* HEADER DEL WIDGET */}
      <div className="border-b-4 border-black p-4 bg-[var(--accent-mint)] flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-black" />
          <h2 className="font-black text-sm uppercase text-black">Calendario</h2>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={prevMonth}
            className="p-1 border-2 border-black bg-white hover:bg-gray-50 transition-transform active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 text-black" />
          </button>
          <span className="text-xs font-black uppercase text-black min-w-[100px] text-center">
            {currentDate.toLocaleDateString("es-ES", { month: "short", year: "numeric" })}
          </span>
          <button
            onClick={nextMonth}
            className="p-1 border-2 border-black bg-white hover:bg-gray-50 transition-transform active:scale-95"
          >
            <ChevronRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      {/* CONTENIDO (GRILLA) */}
      <div className="p-4 flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="text-xs font-bold text-center py-4">Cargando...</div>
        ) : (
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {calendarDays.map((item, index) => {
              const isToday = item.dateStr === todayStr;
              const dayTasks = getTasksByDate(tasks, item.dateStr);
              const hasEvents = dayTasks.length > 0;

              return (
                <div
                  key={index}
                  onClick={() => handleDayClick(item.dateStr)}
                  className={`border-2 border-black min-h-[42px] p-1 flex flex-col justify-between transition-all cursor-pointer hover:bg-amber-50 ${
                    isToday
                      ? "bg-[var(--accent-tertiary)] font-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white"
                  }`}
                >
                  <span
                    className={`text-[10px] font-black leading-none ${
                      isToday ? "bg-black text-white px-1 py-0.5 rounded-none w-fit" : "text-black"
                    }`}
                  >
                    {item.dayNum}
                  </span>

                  {/* Indicador de Tareas */}
                  {hasEvents && (
                    <div className="flex gap-0.5 mt-1 flex-wrap">
                      {dayTasks.slice(0, 3).map((t, i) => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full border border-black"
                          style={{ backgroundColor: t.colorTag || "#000" }}
                        />
                      ))}
                      {dayTasks.length > 3 && (
                        <span className="text-[7px] font-bold leading-none text-gray-600">
                          +{dayTasks.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
