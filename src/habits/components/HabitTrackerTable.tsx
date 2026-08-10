import React from "react";
import type { Habit } from "../domain/entities/habit.entity";
import { Flame, Check, Edit3, Trash2 } from "lucide-react";

interface Props {
  habits: Habit[];
  onToggleDate: (id: string, dateStr: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  isToggling?: boolean;
  onSelectHabit: (habit: Habit) => void;
}

export const HabitTrackerTable: React.FC<Props> = ({
  habits,
  onToggleDate,
  onEdit,
  onDelete,
  isToggling,
  onSelectHabit,
}) => {
  const getCurrentWeekDays = () => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const distanceToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + distanceToMonday);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const isoDate = d.toISOString().split("T")[0];
      const dayName = d
        .toLocaleDateString("es-AR", { weekday: "short" })
        .replace(".", "")
        .toUpperCase();
      const dayNum = d.getDate();
      const isToday = isoDate === today.toISOString().split("T")[0];

      days.push({ isoDate, dayName, dayNum, isToday });
    }
    return days;
  };

  const weekDays = getCurrentWeekDays();

  const getCategoryBg = (category: string) => {
    switch (category) {
      case "HEALTH":
        return "bg-[var(--accent-mint)]";
      case "INTELLECTUAL":
        return "bg-sky-200";
      case "WORK":
        return "bg-amber-200";
      case "PERSONAL":
      default:
        return "bg-purple-200";
    }
  };

  const isHabitCompletedOnDate = (habit: Habit, isoDate: string) => {
    return habit.completedDates.includes(isoDate);
  };

  return (
    <div className="w-full border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          
          <thead>
            <tr className="bg-[var(--accent-primary)] border-b-4 border-black">
              <th className="p-4 font-black uppercase text-xs text-black w-1/3">
                Hábito
              </th>
              {weekDays.map((day) => (
                <th
                  key={day.isoDate}
                  className={`p-2 text-center border-l-3 border-black text-black ${
                    day.isToday ? "bg-amber-300" : ""
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black">{day.dayName}</span>
                    <span className="text-sm font-black leading-none mt-0.5">
                      {day.dayNum}
                    </span>
                    {day.isToday && (
                      <span className="text-[8px] font-black bg-black text-white px-1 py-0.2 uppercase mt-1">
                        Hoy
                      </span>
                    )}
                  </div>
                </th>
              ))}
              <th className="p-4 text-center border-l-3 border-black font-black uppercase text-xs text-black w-32">
                Racha
              </th>
            </tr>
          </thead>

          <tbody className="divide-y-3 divide-black">
            {habits.map((habit) => (
              <tr key={habit.id} className="hover:bg-gray-50/80 transition-colors">
                
                <td className="p-4 align-middle">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`${getCategoryBg(
                          habit.category
                        )} border-2 border-black text-[9px] font-black uppercase px-2 py-0.5 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] inline-block`}
                      >
                        {habit.categoryLabel}
                      </span>
                    </div>
                    <p 
                    onClick={() => onSelectHabit(habit)}
                    className=" cursor-pointer font-black text-base text-black uppercase leading-tight">
                      {habit.name}
                    </p>
                    {habit.description && (
                      <p className="text-xs font-bold text-gray-500 line-clamp-1">
                        {habit.description}
                      </p>
                    )}
                  </div>
                </td>

                {weekDays.map((day) => {
                  const isDone = isHabitCompletedOnDate(habit, day.isoDate);

                  return (
                    <td
                      key={day.isoDate}
                      className={`p-2 align-middle text-center border-l-3 border-black ${
                        day.isToday ? "bg-amber-50/50" : ""
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isToggling}
                        onClick={() => onToggleDate(habit.id, day.isoDate)}
                        className={`w-9 h-9 mx-auto border-3 border-black flex items-center justify-center transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${
                          isDone
                            ? "bg-[var(--accent-mint)] text-black"
                            : "bg-white hover:bg-gray-100"
                        } ${isToggling ? "opacity-50 pointer-events-none" : ""}`}
                        title={`Marcar ${habit.name} para el ${day.dayName} ${day.dayNum}`}
                      >
                        {isDone && (
                          <Check className="w-5 h-5 text-black stroke-[3.5]" />
                        )}
                      </button>
                    </td>
                  );
                })}

                 <td className="p-3 align-middle border-l-3 border-black">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 bg-amber-100 border-2 border-black px-2 py-1 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                      <Flame className="w-4 h-4 text-orange-600 fill-orange-500" />
                      <span className="font-black text-xs text-black">
                        {habit.currentStreak}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(habit)}
                        className="p-1.5 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                        title="Editar hábito"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-black" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(habit.id)}
                        className="p-1.5 bg-red-200 border-2 border-black hover:bg-red-300 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                        title="Eliminar hábito"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-black" />
                      </button>
                    </div>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};