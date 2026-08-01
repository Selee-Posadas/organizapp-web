import { useState } from "react";

import { useEnrollments } from "@/university/hooks/useEnrollments";
import { useEvaluations } from "@/university/hooks/useEvaluations";
import { useEvaluation } from "@/university/hooks/useEvaluation";
import { useTodaySchedules } from "@/university/hooks/useSchedules";

import { ScheduleWidget } from "../../components/widgets/ScheduleWidget";
import { GradesWidget } from "../../components/widgets/GradesWidget";
import { TasksWidget } from "../../components/widgets/TasksWidget";
import { MiniCalendar } from "../../components/widgets/MiniCalendar";
import { ImportantWidget } from "../../components/widgets/ImportantWidget";
import { UpcomingDeliveriesWidget } from "../../components/widgets/UpcomingDeliveriesWidget";
import { PomodoroWidget } from "../../components/widgets/PomodoroWidget";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { UniversityFilterPills } from "@/university/components/UniversityFilterPilss";
import { ProgressWidget } from "@/university/components/widgets/ProgressWidget";

export const HomeUniPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const { data: enrollments = [], isLoading: loadingEnroll } = useEnrollments({ withDetails: true });
  const { data: todayClasses = [], isLoading: loadingSchedules } = useTodaySchedules();
  const { data: evaluations = [], isLoading: loadingEvals } = useEvaluations();
  const { saveEvaluation } = useEvaluation();

  if (loadingEnroll || loadingSchedules || loadingEvals) return <CustomSpinner />;

  const careers = Array.from(new Set(enrollments.map(e => e.careerName))).filter(Boolean);
  const filterOptions = [
    { id: "all", label: "Todo", count: enrollments.length },
    ...careers.map(c => ({
      id: c!,
      label: c!,
      count: enrollments.filter(e => e.careerName === c).length
    }))
  ];

  const filteredSchedules = selectedFilter === "all" ? todayClasses : todayClasses.filter(s => s.careerName === selectedFilter);
  const filteredEvaluations = selectedFilter === "all" ? evaluations : evaluations.filter(ev => ev.careerName === selectedFilter);
  const filteredEnrollments = selectedFilter === "all" ? enrollments : enrollments.filter(e => e.careerName === selectedFilter);

  // Widget de Últimas Notas: Solo evaluaciones pasadas (daysUntil <= 0 y dentro de los últimos 30 días)
  const gradesData = filteredEvaluations
    .filter(ev => ev.grade !== null && ev.grade !== undefined && ev.daysUntil <= 0 && ev.daysUntil >= -30)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(ev => ({
      id: ev.id,
      subject: ev.subjectName || 'Materia',
      grade: ev.grade!,
      date: ev.formattedDate
    }))
    .slice(0, 3);

  // Widget de Tareas / Entregas: Pendientes o con vencimiento cercano (entre -3 y 14 días)
  const pendingTasks = filteredEvaluations
    .filter(ev => ev.status === "PENDING" || (ev.daysUntil >= -3 && ev.daysUntil <= 14))
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .map(ev => ({
      id: ev.id,
      title: `${ev.typeLabel}: ${ev.subjectName || 'Materia'}`,
      isCompleted: ev.status === "PASSED",
      daysUntil: ev.daysUntil,
      deadline: ev.daysUntil === 0 ? "Hoy" : ev.daysUntil === 1 ? "Mañana" : ev.daysUntil < 0 ? `Vencido (${Math.abs(ev.daysUntil)} d)` : `${ev.daysUntil} d`,
      status: ev.status
    }))
    .slice(0, 6);

  const handleToggleTask = async (id: string, isCurrentlyCompleted: boolean) => {
    try {
      await saveEvaluation({
        id,
        status: isCurrentlyCompleted ? "PENDING" : "PASSED",
      });
    } catch (error) {
      console.error("Error al actualizar estado de la tarea:", error);
    }
  };

  return (
    <div className="p-6 space-y-8 bg-(--color-bg) text-(--color-text) min-h-screen transition-colors duration-300">
      <header className="space-y-6">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Panel Académico</h1>
        <UniversityFilterPills options={filterOptions} selectedId={selectedFilter} onSelect={setSelectedFilter} />
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-4 flex flex-col gap-8">
          <ScheduleWidget schedules={filteredSchedules} />
          <UpcomingDeliveriesWidget evaluations={filteredEvaluations} />
          <ImportantWidget 
            title="Recordatorio" 
            content="Revisar entregas y notas pendientes de la semana." 
          />
        </div>

        <div className="xl:col-span-5 flex flex-col gap-8">
          <MiniCalendar evaluations={filteredEvaluations} />
          <TasksWidget tasks={pendingTasks} onToggleTask={handleToggleTask} /> 
        </div>

        <div className="xl:col-span-3 flex flex-col gap-8">
          <GradesWidget grades={gradesData} /> 
          <PomodoroWidget />
          <div className="bg-(--accent-quarter) border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
             <ProgressWidget enrollments={filteredEnrollments} />
          </div>
        </div>
      </main>
    </div>
  );
};
