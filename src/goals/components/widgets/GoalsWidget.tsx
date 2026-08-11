import React from "react";
import { Target, ArrowRight, Plus } from "lucide-react";
import { useGoals } from "@/goals/hooks/useGoals";
import type { Goal } from "@/goals/domain/entities/goal.entity";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useNavigate } from "react-router";

export const GoalsWidget: React.FC = () => {
  const { data: goals = [], isLoading } = useGoals();
  const navigate = useNavigate();

  // Filtramos metas que no estén completadas al 100%
  const activeGoals = goals.filter((g: Goal) => g.getGoalProgress() < 100);

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      {/* HEADER */}
      <div className="border-b-4 border-black p-4 bg-sky-200 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-black" />
          <h2 className="font-black uppercase text-md text-black">Progreso General</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => navigate("/planning/goals")} // O la acción de crear meta
            className="p-1 bg-[var(--accent-mint)] border-2 border-black hover:bg-emerald-300 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Nueva Meta"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
          </button>
          <button
            onClick={() => navigate("/planning/goals")}
            className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      {/* LISTA DE METAS */}
      <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto max-h-[320px]">
        {isLoading ? (
          <div className="py-8 flex justify-center">
            <CustomSpinner />
          </div>
        ) : activeGoals.length > 0 ? (
          activeGoals.map((goal: Goal) => (
            <div
              key={goal.id}
              className="border-2 border-black p-3 bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] space-y-2"
            >
              <div className="flex justify-between items-center text-xs font-black uppercase text-black">
                <span className="truncate pr-2">{goal.title}</span>
                <span className="bg-amber-200 px-1.5 py-0.5 border border-black text-[10px]">
                  {Math.round(goal.getGoalProgress())}%
                </span>
              </div>

              {/* BARRA DE PROGRESO BRUTALISTA */}
              <div className="w-full bg-gray-100 h-3 border-2 border-black overflow-hidden">
                <div
                  className="bg-[var(--accent-mint)] h-full border-r-2 border-black transition-all duration-300"
                  style={{ width: `${Math.min(goal.getGoalProgress(), 100)}%` }}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center opacity-60">
            <Target className="w-8 h-8 mb-2 text-black" />
            <p className="text-xs font-black uppercase text-black">Sin metas activas</p>
          </div>
        )}
      </div>
    </div>
  );
};