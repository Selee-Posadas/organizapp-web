import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CheckSquare } from "lucide-react";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { useTaskFilters } from "@/tasks/hooks/useTaskFilters";
import { CalendarDaySheet } from "@/tasks/components/CalendarDaySheet";

export const CalendarPage: React.FC = () => {
  const { data: tasks = [], isLoading } = useTasks();
  const { selectedDate, isDateDetailOpen, setSelectedDate, openDateDetail, closeDateDetail } = useTaskStore();
  const { getTasksByDate } = useTaskFilters();

  const [currentDate, setCurrentDate] = useState(() => {
    const d = new Date();
    // Normalizar a día 1 para evitar saltos al cambiar de mes
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const getDaysInMonth = (year: number, month: number) => {
    const date = new Date(year, month, 1);
    const days: { dayNum: number; dateStr: string }[] = [];
    while (date.getMonth() === month) {
      const d = date.getDate();
      const m = month + 1;
      const y = year;
      // Formato YYYY-MM-DD local
      const dateStr = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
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

  // Obtener la fecha de hoy localmente
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const monthName = currentDate.toLocaleDateString("es-ES", { month: "long" });

  const selectedDayTasks = selectedDate ? getTasksByDate(tasks, selectedDate) : [];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 bg-[var(--color-bg)] min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-black drop-shadow-[2px_2px_0_#fff]">
            Calendario
          </h1>
          <p className="text-sm sm:text-base font-bold text-gray-800 mt-2 bg-amber-200 border-2 border-black p-2 inline-block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            Gestiona tus tareas mensuales
          </p>
        </div>
      </div>

      <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        {/* HEADER DEL CALENDARIO */}
        <div className="border-b-4 border-black p-4 bg-[var(--accent-mint)] flex justify-between items-center">
          <button
            onClick={prevMonth}
            className="p-2 border-2 border-black bg-white hover:bg-gray-50 transition-all active:translate-y-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none"
          >
            <ChevronLeft className="w-5 h-5 text-black" />
          </button>
          
          <h2 className="text-xl sm:text-2xl font-black uppercase text-black text-center px-4">
            {monthName} {currentYear}
          </h2>

          <button
            onClick={nextMonth}
            className="p-2 border-2 border-black bg-white hover:bg-gray-50 transition-all active:translate-y-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none"
          >
            <ChevronRight className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* CONTENIDO DEL CALENDARIO */}
        <div className="p-4 sm:p-6">
          {isLoading ? (
            <div className="text-center font-bold p-10">Cargando tareas...</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
              {calendarDays.map((item, index) => {
                const isToday = item.dateStr === todayStr;
                const dayTasks = getTasksByDate(tasks, item.dateStr);

                return (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedDate(item.dateStr);
                      openDateDetail();
                    }}
                    className={`border-2 border-black min-h-[90px] p-2 flex flex-col justify-between transition-colors cursor-pointer ${
                      isToday
                        ? "bg-[var(--accent-tertiary)] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                        : "bg-white hover:bg-gray-50"
                    }`}
                  >
                    <span className={`text-xs font-black ${isToday ? "bg-black text-white px-1.5 py-0.5 w-fit" : "text-black"}`}>
                      {item.dayNum}
                    </span>

                    {/* Indicadores de Tareas */}
                    <div className="mt-2 space-y-1">
                      {dayTasks.slice(0, 2).map((t, i) => (
                        <div key={i} className="flex items-center gap-1 overflow-hidden">
                          <CheckSquare className="w-3 h-3 shrink-0 text-black" />
                          <span className="text-[9px] font-black uppercase truncate text-black">{t.title}</span>
                        </div>
                      ))}
                      {dayTasks.length > 2 && (
                        <p className="text-[10px] font-black text-gray-500 italic">+{dayTasks.length - 2} más</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <CalendarDaySheet
        isOpen={isDateDetailOpen}
        onClose={closeDateDetail}
        dateStr={selectedDate}
        tasks={selectedDayTasks}
      />
    </div>
  );
};
