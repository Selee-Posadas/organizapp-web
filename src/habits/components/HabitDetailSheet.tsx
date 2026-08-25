import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { Habit } from "../domain/entities/habit.entity";
import { Flame, Calendar, CheckCircle } from "lucide-react";

interface Props {
  habit: Habit | null;
  isOpen: boolean;
  onClose: () => void;
}

export const HabitDetailSheet: React.FC<Props> = ({ habit, isOpen, onClose }) => {
  if (!habit) return null;

  const totalCompleted = habit.completedDates.length;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="bg-[var(--color-bg)] border-l-4 border-black p-6 space-y-6 overflow-y-auto p-0">
        <SheetHeader className="text-left space-y-2 border-b-4 border-black pb-4">
          <span className="bg-amber-200 border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] inline-block w-fit">
            {habit.categoryLabel}
          </span>
          <SheetTitle className="text-2xl font-black uppercase text-black">
            {habit.name}
          </SheetTitle>
          {habit.description && (
            <p className="text-xs font-bold text-gray-600">{habit.description}</p>
          )}
        </SheetHeader>

        {/* METRICAS PRINCIPALES */}
        <div className="grid grid-cols-2 gap-4 m-4">
          <div className="border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-1">
            <div className="flex items-center gap-1.5 text-orange-500">
              <Flame className="w-5 h-5 fill-orange-500" />
              <span className="text-[10px] font-black uppercase text-black">Racha Actual</span>
            </div>
            <p className="text-3xl font-black text-black">{habit.currentStreak} días</p>
          </div>

          <div className="border-4 border-black p-4 bg-[var(--accent-mint)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-1">
            <div className="flex items-center gap-1.5 text-black">
              <CheckCircle className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase text-black">Días Totales</span>
            </div>
            <p className="text-3xl font-black text-black">{totalCompleted}</p>
          </div>
        </div>

        {/* HISTORIAL DE FECHAS COMPLETADAS */}
        <div className="border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 m-4">
          <div className="flex items-center gap-2 border-b-2 border-black pb-2">
            <Calendar className="w-4 h-4 text-black" />
            <h4 className="font-black text-xs uppercase text-black">Historial Registrado</h4>
          </div>

          {habit.completedDates.length === 0 ? (
            <p className="text-xs font-bold text-gray-500 py-2">
              Aún no hay días registrados para este hábito.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pt-1">
              {habit.completedDates
                .slice()
                .reverse()
                .map((dateStr) => {
                  const formattedDate = new Date(`${dateStr}T00:00:00`).toLocaleDateString(
                    "es-AR",
                    { day: "numeric", month: "short", year: "numeric" }
                  );

                  return (
                    <span
                      key={dateStr}
                      className="bg-emerald-100 border-2 border-black text-[10px] font-black px-2.5 py-1 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
                    >
                      ✓ {formattedDate}
                    </span>
                  );
                })}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};