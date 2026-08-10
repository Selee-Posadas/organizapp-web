import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import type { Habit } from "../domain/entities/habit.entity";
import { Flame, Check, Edit3, Trash2 } from "lucide-react";

interface Props {
  habit: Habit;
  onToggleDate: (id: string, dateStr: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  isToggling?: boolean;
}

export const HabitCard: React.FC<Props> = ({
  habit,
  onToggleDate,
  onEdit,
  onDelete,
  isToggling,
}) => {
  const getCategoryBg = () => {
    switch (habit.category) {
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

  const getLast7Days = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const isoDate = d.toISOString().split("T")[0];
      const dayName = d.toLocaleDateString("es-AR", { weekday: "narrow" }).toUpperCase();
      const dayNum = d.getDate();
      const isToday = i === 0;

      days.push({
        isoDate,
        dayName,
        dayNum,
        isToday,
      });
    }
    return days;
  };

  const daysList = getLast7Days();

  return (
    <Card className="overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white flex flex-col justify-between h-full">
      <CardContent className="p-5 space-y-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1.5 flex-1 pr-2">
            <span
              className={`${getCategoryBg()} border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] inline-block`}
            >
              {habit.categoryLabel}
            </span>
            <h3 className="text-lg font-black uppercase leading-tight text-black line-clamp-1">
              {habit.name}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="flex items-center gap-1 bg-amber-100 border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-500" />
              <span className="font-black text-xs text-black">
                {habit.currentStreak}
              </span>
            </div>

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

        {habit.description && (
          <p className="text-xs font-bold text-gray-500 line-clamp-2">
            {habit.description}
          </p>
        )}

        <div className="pt-3 border-t-2 border-dashed border-black/20 mt-auto">
          <p className="text-[10px] font-black uppercase text-gray-500 mb-2">
            Seguimiento de los últimos 7 días:
          </p>
          <div className="grid grid-cols-7 gap-1.5">
            {daysList.map((day) => {
              const isDone = day.isToday ? habit.isCompletedToday : false;

              return (
                <button
                  key={day.isoDate}
                  type="button"
                  disabled={isToggling}
                  onClick={() => onToggleDate(habit.id, day.isoDate)}
                  className={`flex flex-col items-center justify-center p-1.5 border-2 border-black transition-all cursor-pointer shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 ${
                    isDone
                      ? "bg-[var(--accent-mint)] text-black font-black"
                      : "bg-white hover:bg-gray-100 text-black"
                  } ${day.isToday ? "ring-2 ring-black ring-offset-1" : ""}`}
                >
                  <span className="text-[9px] font-black">{day.dayName}</span>
                  <span className="text-[11px] font-bold">{day.dayNum}</span>
                  <div className="mt-1">
                    {isDone ? (
                      <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                    ) : (
                      <div className="w-3.5 h-3.5 border border-black/30 rounded-full" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};