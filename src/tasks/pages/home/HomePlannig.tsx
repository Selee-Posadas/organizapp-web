import React from "react";
import { GoalsWidget } from "@/goals/components/widgets/GoalsWidget";
import { HabitsWidget } from "@/habits/components/widgets/HabitsWidget";
import { DashboardTasksWidget } from "@/tasks/components/widgets/DashboardTasksWidget";
import { CustomHeader } from "@/components/custom/CustomHeader";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { PlanningCalendarWidget } from "@/tasks/components/widgets/PlanningCalendarWidget";
import { CalendarDaySheet } from "@/tasks/components/CalendarDaySheet";
import { useTaskFilters } from "@/tasks/hooks/useTaskFilters";

const HomePlanning: React.FC = () => {
  const { selectedDate, isDateDetailOpen, closeDateDetail } = useTaskStore();
  const { data: tasks = [] } = useTasks();
  const { getTasksByDate } = useTaskFilters();

  const selectedDayTasks = selectedDate ? getTasksByDate(tasks, selectedDate) : [];
  
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">

      <CustomHeader
        title="Planificación"
        description={`Tu resumen diario. Mirá cómo vienen tus metas, tildá tus hábitos y revisá tus próximas tareas en un solo lugar.`}
        colorHeader="accent-primary" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 items-start">

        

        {/* WIDGET METAS */}
        <div className="lg:col-span-1">
          <GoalsWidget />
        </div>

        {/* WIDGET CALENDARIO PLANIFICACIÓN */}
        <div>
          <PlanningCalendarWidget />
        </div>

        {/* WIDGET TAREAS GLOBALES */}
        <div className="lg:col-span-1">
          <DashboardTasksWidget />
        </div>

        {/* WIDGET HÁBITOS */}
        <div className="lg:col-span-1">
          <HabitsWidget />
        </div>

        

      </div>

      <CalendarDaySheet
        isOpen={isDateDetailOpen}
        onClose={closeDateDetail}
        dateStr={selectedDate}
        tasks={selectedDayTasks}
      />
    </div>
  );
};

export default HomePlanning;