import React from "react";
import { useHabits } from "@/habits/hooks/useHabits";
import { CheckCircle2, Circle, Flame, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";


export const HabitsWidget: React.FC = () => {
  const { habits, toggleHabit, isToggling, isLoading } = useHabits();
  const navigate = useNavigate();

  const todayIso = new Date().toISOString().split("T")[0];

  const handleToggle = async (id: string) => {
    await toggleHabit({ id, dateStr: todayIso });
  };

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      <div className="border-b-4 border-black p-4 bg-[var(--accent-primary)] flex justify-between items-center">
        <h2 className="font-black uppercase text-md text-black">Hábitos de Hoy</h2>
        <button onClick={() => navigate("/planning/habits")} className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all">
          <ArrowRight className="w-4 h-4 text-black" />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto">
        {isLoading ? (
          <p className="text-xs font-bold text-gray-500 text-center py-4">Cargando...</p>
        ) : habits.length === 0 ? (
          <p className="text-xs font-bold text-gray-500 text-center py-4">No hay hábitos creados.</p>
        ) : (
          habits.map((habit) => {
            const isDoneToday = habit.completedDates.includes(todayIso);

            return (
              <div key={habit.id} className={`flex items-center justify-between p-3 border-3 border-black transition-all ${isDoneToday ? "bg-[var(--accent-mint)]" : "bg-gray-50 hover:bg-gray-100"}`}>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={isToggling}
                    onClick={() => handleToggle(habit.id)}
                    className="shrink-0 cursor-pointer hover:scale-110 transition-transform"
                  >
                    {isDoneToday ? (
                      <CheckCircle2 className="w-5 h-5 text-black stroke-[3]" />
                    ) : (
                      <Circle className="w-5 h-5 text-black" />
                    )}
                  </button>
                  <span className={`font-bold text-sm text-black ${isDoneToday ? "line-through opacity-80" : ""}`}>
                    {habit.name}
                  </span>
                </div>
                
                <div className="flex items-center gap-1 bg-amber-100 border-2 border-black px-1.5 py-0.5 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                  <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-500" />
                  <span className="font-black text-xs text-black">{habit.currentStreak}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};