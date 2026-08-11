import React from "react";
import { GoalsWidget } from "@/goals/components/widgets/GoalsWidget";
import { HabitsWidget } from "@/habits/components/widgets/HabitsWidget";
import { DashboardTasksWidget } from "@/tasks/components/widgets/DashboardTasksWidget";
import { CustomHeader } from "@/components/custom/CustomHeader";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useGoals } from "@/goals/hooks/useGoals";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import type { Goal } from "@/goals/domain/entities/goal.entity";
import type { Task } from "@/tasks/domain/entities/task.entity";
import { PlanningCalendarWidget } from "@/tasks/components/widgets/PlanningCalendarWidget";
import { CalendarDaySheet } from "@/tasks/components/CalendarDaySheet";

const HomePlanning: React.FC = () => {
  const { selectedDate, isDateDetailOpen, closeDateDetail, openDateDetail } = useTaskStore();
  const { data: tasks = [] } = useTasks();
  const { data: goals = [] } = useGoals();

  const selectedDayTasks = selectedDate
    ? tasks.filter((t: Task) => t.dueDate && new Date(t.dueDate).toISOString().split("T")[0] === selectedDate)
    : [];

  const selectedDayGoals = selectedDate
    ? goals.filter((g: Goal) => g.targetDate && new Date(g.targetDate).toISOString().split("T")[0] === selectedDate)
    : [];
  
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">

      <CustomHeader
        title="Planificación"
        description={`Tu resumen diario. Mirá cómo vienen tus metas, tildá tus hábitos y revisá tus próximas tareas en un solo lugar.`}
        colorHeader="accent-primary" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">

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

        <div>
          <PlanningCalendarWidget />
        </div>

      </div>

      <CalendarDaySheet
        isOpen={isDateDetailOpen}
        onClose={closeDateDetail}
        dateStr={selectedDate}
        tasks={selectedDayTasks}
        goals={selectedDayGoals}
        openDateDetail={() => openDateDetail()}
      />
    </div>
  );
};

export default HomePlanning;