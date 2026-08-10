import React from "react";
import { useGoalsWidget } from "@/goals/hooks/useGoals";
import { Target, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

export const GoalsWidget: React.FC = () => {
  const { data: dashboard, isLoading } = useGoalsWidget();
  const navigate = useNavigate();

  const progress = dashboard?.averageProgressPercentage || 0;

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      <div className="border-b-4 border-black p-4 bg-sky-200 flex justify-between items-center">
        <h2 className="font-black uppercase text-md text-black">Progreso General</h2>
        <button onClick={() => navigate("/planning/goals")} className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all">
          <ArrowRight className="w-4 h-4 text-black" />
        </button>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-center space-y-6">
        {isLoading ? (
          <p className="text-xs font-bold text-gray-500 text-center">Cargando metas...</p>
        ) : (
          <>
            <div className="text-center space-y-2">
              <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-1">
                {dashboard?.totalActiveGoals || 0} Metas Activas
              </span>
              <div className="flex items-center justify-center gap-2">
                <Target className="w-8 h-8 text-black" />
                <span className="text-5xl font-black text-black">{progress}%</span>
              </div>
            </div>

            <div className="w-full h-8 bg-gray-200 border-4 border-black overflow-hidden relative shadow-[inset_3px_3px_0px_0px_rgba(0,0,0,0.1)]">
              <div
                className="h-full border-r-4 border-black transition-all duration-1000 bg-[var(--accent-mint)]"
                style={{ width: `${progress}%` }}
              >
                {/* Textura rayada para la barra */}
                <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#000_10px,#000_20px)]" />
              </div>
            </div>

            {dashboard?.upcomingGoals && dashboard.upcomingGoals.length > 0 && (
              <div className="space-y-2 pt-4 border-t-4 border-dashed border-black/20">
                <p className="text-[10px] font-black uppercase text-gray-500">Próximo Hito</p>
                <div className="flex items-center justify-between p-2 border-2 border-black bg-amber-50">
                  <span className="text-xs font-bold text-black truncate pr-2">
                    {dashboard.upcomingGoals[0].title}
                  </span>
                  <span className="text-xs font-black text-black shrink-0">
                    {dashboard.upcomingGoals[0].progressPercentage}%
                  </span>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};