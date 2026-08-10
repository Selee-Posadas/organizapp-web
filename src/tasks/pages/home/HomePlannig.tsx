import React from "react";
import { GoalsWidget } from "@/goals/components/widgets/GoalsWidget";
import { HabitsWidget } from "@/habits/components/widgets/HabitsWidget";
import { DashboardTasksWidget } from "@/tasks/components/widgets/DashboardTasksWidget";

const HomePlanning: React.FC = () => {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">
      <div className="space-y-4  flex-1 flex-col">
        <h1 className="font-black text-4xl uppercase">Planificación</h1>
        <p className="max-w-2xl text-gray-500 text-md font-medium">
          Tu resumen diario. Mirá cómo vienen tus metas, tildá tus hábitos y revisá tus próximas tareas en un solo lugar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
        
        {/* WIDGET METAS */}
        <div className="lg:col-span-1">
          <GoalsWidget />
        </div>

        {/* WIDGET HÁBITOS */}
        <div className="lg:col-span-1">
          <HabitsWidget />
        </div>

        {/* WIDGET TAREAS GLOBALES */}
        <div className="lg:col-span-1">
          <DashboardTasksWidget />
        </div>

      </div>
    </div>
  );
};

export default HomePlanning;