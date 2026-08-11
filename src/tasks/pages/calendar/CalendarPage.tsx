import React, { useState } from "react";
import { Calendar as CalendarIcon, Filter, CheckSquare, Target } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useGoals } from "@/goals/hooks/useGoals";
import type { Task } from "@/tasks/domain/entities/task.entity";
import type { Goal } from "@/goals/domain/entities/goal.entity";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { CalendarDaySheet } from "@/tasks/components/CalendarDaySheet";

export const CalendarPage: React.FC = () => {
  const { data: tasks = [], isLoading: loadingTasks } = useTasks();
  const { data: goals = [], isLoading: loadingGoals } = useGoals();
  
  const { selectedDate, isDateDetailOpen, setSelectedDate, closeDateDetail, openDateDetail } = useTaskStore();

  const [currentView, setCurrentView] = useState<"month" | "week">("month");
  const [filterType, setFilterType] = useState<"all" | "goals" | "tasks">("all");
  const [currentDate, setCurrentDate] = useState(new Date());

  const isLoading = loadingTasks || loadingGoals;

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ];

  const currentMonthName = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  const getDaysInMonth = (year: number, month: number) => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const adjustedFirstDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    const totalDays = new Date(year, month + 1, 0).getDate();

    const daysArray = [];

    for (let i = 0; i < adjustedFirstDay; i++) {
      daysArray.push({ dayNum: null, dateStr: null, isCurrentMonth: false });
    }

    for (let i = 1; i <= totalDays; i++) {
      const formattedMonth = String(month + 1).padStart(2, "0");
      const formattedDay = String(i).padStart(2, "0");
      const dateStr = `${year}-${formattedMonth}-${formattedDay}`;

      daysArray.push({ dayNum: i, dateStr, isCurrentMonth: true });
    }

    return daysArray;
  };

  const calendarDays = getDaysInMonth(currentYear, currentDate.getMonth());

  const selectedDayTasks = selectedDate
    ? tasks.filter((t: Task) => t.dueDate && new Date(t.dueDate).toISOString().split("T")[0] === selectedDate)
    : [];

  const selectedDayGoals = selectedDate
    ? goals.filter((g: Goal) => g.targetDate && new Date(g.targetDate).toISOString().split("T")[0] === selectedDate)
    : [];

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
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as "all" | "goals" | "tasks")}
            className="border-2 border-black px-2 py-1 text-xs font-bold bg-white text-black outline-none cursor-pointer"
          >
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

      {isLoading ? (
        <div className="py-20 flex justify-center">
          <CustomSpinner />
        </div>
      ) : (
        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 min-h-[500px] flex flex-col justify-between">

          <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-6">
            <h3 className="text-xl font-black uppercase text-black">
              {currentMonthName} {currentYear}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={handlePrevMonth}
                className="px-3 py-1 border-2 border-black font-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer text-xs uppercase"
              >
                Anterior
              </button>
              <button
                onClick={handleToday}
                className="px-3 py-1 border-2 border-black font-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer text-xs uppercase"
              >
                Hoy
              </button>
              <button
                onClick={handleNextMonth}
                className="px-3 py-1 border-2 border-black font-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer text-xs uppercase"
              >
                Siguiente
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 flex-1">
            {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => (
              <div key={day} className="text-center font-black text-xs uppercase border-b-2 border-black pb-2 text-black">
                {day}
              </div>
            ))}

            {calendarDays.map((item, index) => {
              if (!item.isCurrentMonth || !item.dateStr) {
                return (
                  <div key={index} className="border-2 border-black min-h-[90px] p-1.5 bg-gray-100 opacity-30" />
                );
              }

              const todayStr = new Date().toISOString().split("T")[0];
              const isToday = item.dateStr === todayStr;

              const dayTasks = (filterType === "all" || filterType === "tasks")
                ? tasks.filter((t: Task) => t.dueDate && new Date(t.dueDate).toISOString().split("T")[0] === item.dateStr)
                : [];

              const dayGoals = (filterType === "all" || filterType === "goals")
                ? goals.filter((g: Goal) => g.targetDate && new Date(g.targetDate).toISOString().split("T")[0] === item.dateStr)
                : [];

              return (
                <div
                  key={index}
                  onClick={() => {setSelectedDate(item.dateStr!); openDateDetail();}}
                  className={`border-2 border-black min-h-[90px] p-1.5 flex flex-col justify-between transition-colors cursor-pointer ${
                    isToday
                      ? "bg-[var(--accent-tertiary)] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white hover:bg-gray-50"
                  }`}
                >
                  <span className={`text-xs font-black ${isToday ? "bg-black text-white px-1.5 py-0.5 w-fit" : "text-black"}`}>
                    {item.dayNum}
                  </span>

                  <div className="space-y-1 overflow-y-auto max-h-20">
                    {dayGoals.map((goal: Goal) => (
                      <div
                        key={goal.id}
                        className="bg-amber-200 border border-black p-1 text-[9px] font-black uppercase truncate shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1"
                        title={`Meta: ${goal.title}`}
                      >
                        <Target className="w-2.5 h-2.5 shrink-0 text-black" />
                        <span className="truncate text-black">{goal.title}</span>
                      </div>
                    ))}
                    {dayTasks.map((task: Task) => (
                      <div
                        key={task.id}
                        className="bg-pink-200 border border-black p-1 text-[9px] font-black uppercase truncate shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1"
                        title={`Tarea: ${task.title}`}
                      >
                        <CheckSquare className="w-2.5 h-2.5 shrink-0 text-black" />
                        <span className="truncate text-black">{task.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      <CalendarDaySheet
        isOpen={isDateDetailOpen}
        onClose={closeDateDetail}
        dateStr={selectedDate}
        tasks={selectedDayTasks}
        goals={selectedDayGoals}
      />
    </div>
  );
};