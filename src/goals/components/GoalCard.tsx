import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import type { Goal } from "../domain/entities/goal.entity";
import { Calendar, Edit3, Trash2, CheckCircle2 } from "lucide-react";
import { useGoalStore } from "../store/useGoalStore";

interface Props {
  goal: Goal;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
}

export const GoalCard: React.FC<Props> = ({ goal, onEdit, onDelete }) => {
  const { setSelectedGoalId } = useGoalStore();

  const progress = goal.getGoalProgress();
  const isAchieved = goal.status === "ACHIEVED" || goal.status === "COMPLETED";

  const getTypeBg = () => {
    switch (goal.type) {
      case "WEEKLY": return "bg-pink-200";
      case "MONTHLY": return "bg-sky-200";
      case "ANNUAL": return "bg-amber-200";
      default: return "bg-gray-200";
    }
  };

  return (
    <Card className={`relative overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full ${isAchieved ? 'bg-emerald-50' : 'bg-white'}`}>
      <CardContent className="p-5 flex-1 flex flex-col">
        {/* HEADER DE LA META */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="space-y-1.5 flex-1">
            <span className={`${getTypeBg()} border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] inline-block`}>
              {goal.getGoalType()}
            </span>
            <h3
              onClick={() => setSelectedGoalId(goal.id)}
              className="text-xl font-black uppercase leading-tight text-black line-clamp-2 cursor-pointer hover:underline">
              {goal.title}
            </h3>
          </div>

          <div className="flex gap-1 shrink-0">
            <button
              onClick={() => onEdit(goal)}
              className="p-1.5 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              <Edit3 className="w-4 h-4 text-black" />
            </button>
            <button
              onClick={() => onDelete(goal.id)}
              className="p-1.5 bg-red-200 border-2 border-black hover:bg-red-300 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              <Trash2 className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>

        {/* DESCRIPCIÓN Y FECHA */}
        {goal.description && (
          <p className="text-xs font-bold text-gray-600 mb-4 line-clamp-2">
            {goal.description}
          </p>
        )}

        <div className="flex items-center gap-1.5 text-xs font-black uppercase text-black mb-4">
          <Calendar className="w-4 h-4" />
          <span>Límite: {goal.targetDate ? goal.getGoalTargetDate() : 'Sin fecha'}</span>
        </div>

        {/* BARRA DE PROGRESO NEOBRUTALISTA */}
        <div className="mt-auto space-y-2">
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-black uppercase">Progreso</span>
            <span className="text-sm font-black">{progress}%</span>
          </div>
          <div className="w-full h-4 bg-gray-200 border-2 border-black overflow-hidden relative">
            <div
              className={`h-full border-r-2 border-black transition-all duration-500 ${isAchieved ? 'bg-emerald-400' : 'bg-[var(--accent-mint)]'}`}
              style={{ width: `${progress}%` }}
            />
            {/* Patrón de rayitas para darle textura a la barra (opcional) */}
            <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,#000_5px,#000_10px)]" />
          </div>
        </div>

        {/* ETIQUETA DE COMPLETADO */}
        {isAchieved && (
          <div className="absolute top-4 right-4 rotate-12">
            <span className="bg-emerald-300 border-2 border-black font-black uppercase text-[10px] px-2 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Lograda
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};