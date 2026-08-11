import React, { useState } from "react";
import { Calendar as CalendarIcon, ArrowRight, Plus } from "lucide-react";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useGoals } from "@/goals/hooks/useGoals";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useNavigate } from "react-router";
import { CalendarDaySheet } from "../CalendarDaySheet";
import type { Task } from "@/tasks/domain/entities/task.entity";
import type { Goal } from "@/goals/domain/entities/goal.entity";

// 👇 Helper basado en tu MiniCalendar: Extrae DÍA, MES y AÑO exactos
const getParsedDate = (dateVal: any) => {
  if (!dateVal) return null;
  
  // Si viene como string tipo DD/MM/YYYY (Ej: "11/8/2026")
  if (typeof dateVal === "string" && dateVal.includes("/")) {
    const [d, m, y] = dateVal.split("/");
    return { d: parseInt(d), m: parseInt(m) - 1, y: parseInt(y) };
  }
  
  // Si es ISO o Date, usamos la lógica de tu MiniCalendar (UTC)
  const d = new Date(dateVal);
  if (!isNaN(d.getTime())) {
    return { d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear() };
  }
  return null;
};

export const PlanningCalendarWidget: React.FC = () => {
  const { data: tasks = [], isLoading: loadingTasks } = useTasks();
  const { data: goals = [], isLoading: loadingGoals } = useGoals();

  const {
    selectedDate,
    isDateDetailOpen,
    setSelectedDate,
    openDateDetail,
    closeDateDetail,
    openCreateTask
  } = useTaskStore();

  const navigate = useNavigate();
  const [currentDate] = useState(new Date());

  const isLoading = loadingTasks || loadingGoals;

  // LÓGICA CALCADA DE TU MINICALENDAR.TSX
  const now = new Date();
  const isCurrentMonthAndYear = 
    now.getMonth() === currentDate.getMonth() && 
    now.getFullYear() === currentDate.getFullYear();
  
  const realToday = isCurrentMonthAndYear ? now.getDate() : null;
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  const currentMonthName = monthNames[currentMonth];

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  // Grilla perfecta de 42 celdas (6 semanas)
  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const dayNumber = i - startingDay + 1;
    return dayNumber > 0 && dayNumber <= daysInMonth ? dayNumber : null;
  });

  // 👇 Filtrado para el DetailSheet (convierte el string YYYY-MM-DD seleccionado a valores)
  const selectedDayTasks = selectedDate
    ? tasks.filter((t: Task) => {
        const parsed = getParsedDate(t.dueDate || t.formattedDueDate);
        if (!parsed) return false;
        const [y, m, d] = selectedDate.split("-").map(Number);
        return parsed.d === d && parsed.m === m - 1 && parsed.y === y;
      })
    : [];

  const selectedDayGoals = selectedDate
    ? goals.filter((g: Goal) => {
        const parsed = getParsedDate(g.targetDate || g.formattedTargetDate);
        if (!parsed) return false;
        const [y, m, d] = selectedDate.split("-").map(Number);
        return parsed.d === d && parsed.m === m - 1 && parsed.y === y;
      })
    : [];

  const handleDayClick = (dayNumber: number) => {
    // Generamos la fecha seleccionada tipo "YYYY-MM-DD" para el Sheet
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(dayNumber).padStart(2, "0")}`;
    setSelectedDate(dateStr);
    openDateDetail();
  };

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      {/* HEADER */}
      <div className="border-b-4 border-black p-4 bg-[var(--accent-tertiary)] flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-black" />
          <h2 className="font-black uppercase text-lg text-black">
            {currentMonthName} {currentYear}
          </h2>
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
            onClick={() => navigate("/planning/calendar")}
            className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Ver calendario completo"
          >
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      {/* CUERPO DEL CALENDARIO */}
      <div className="p-4 flex-1 flex flex-col justify-between overflow-y-auto">
        {isLoading ? (
          <div className="py-12 flex justify-center">
            <CustomSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-1 flex-1">
            {["L", "M", "M", "J", "V", "S", "D"].map((day, idx) => (
              <div
                key={idx}
                className="text-center font-black text-[10px] uppercase border-b-2 border-black pb-1 text-black"
              >
                {day}
              </div>
            ))}

            {calendarDays.map((dayNum, index) => {
              // Celda vacía (días fuera del mes)
              if (dayNum === null) {
                return (
                  <div
                    key={index}
                    className="border border-gray-200 min-h-[42px] bg-gray-50 opacity-20"
                  />
                );
              }

              const isToday = dayNum === realToday;

              // 👇 Búsqueda blindada por Día, Mes y Año exactos
              const dayTasks = tasks.filter((t: Task) => {
                const parsed = getParsedDate(t.dueDate);
                return parsed?.d === dayNum && parsed?.m === currentMonth && parsed?.y === currentYear;
              });

              const dayGoals = goals.filter((g: Goal) => {
                const parsed = getParsedDate(g.targetDate);
                return parsed?.d === dayNum && parsed?.m === currentMonth && parsed?.y === currentYear;
              });

              const hasEvents = dayTasks.length > 0 || dayGoals.length > 0;

              return (
                <div
                  key={index}
                  onClick={() => handleDayClick(dayNum)}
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
                    {dayNum}
                  </span>

                  {/* MINI INDICADORES DE EVENTOS */}
                  {hasEvents && (
                    <div className="flex gap-0.5 mt-1 flex-wrap">
                      {dayGoals.length > 0 && (
                        <div
                          className="w-2 h-2 bg-amber-400 border border-black"
                          title={`${dayGoals.length} meta(s)`}
                        />
                      )}
                      {dayTasks.length > 0 && (
                        <div
                          className="w-2 h-2 bg-pink-400 border border-black"
                          title={`${dayTasks.length} tarea(s)`}
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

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