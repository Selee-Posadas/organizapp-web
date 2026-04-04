
import { useState } from "react";

import { useEnrollments } from "@/university/hooks/useEnrollments";
import { useEvaluations } from "@/university/hooks/useEvaluations";
import { useTodaySchedules } from "@/university/hooks/useSchedules";


import { ScheduleWidget } from "../../components/widgets/ScheduleWidget";
import { GradesWidget } from "../../components/widgets/GradesWidget";
import { TasksWidget } from "../../components/widgets/TasksWidget";
import { MiniCalendar } from "../../components/widgets/MiniCalendar";
import { ImportantWidget } from "../../components/widgets/ImportantWidget";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { UniversityFilterPills } from "@/university/components/UniversityFilterPilss";
import { ProgressWidget } from "@/university/components/widgets/ProgressWidget";

export const HomeUniPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const { data: enrollments = [], isLoading: loadingEnroll } = useEnrollments({ withDetails: true });
  const { data: todayClasses = [], isLoading: loadingSchedules } = useTodaySchedules();
  const { data: evaluations = [], isLoading: loadingEvals } = useEvaluations();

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

 
  const gradesData = filteredEvaluations
    .filter(ev => ev.grade !== null)
    .map(ev => ({ id: ev.id, subject: ev.subjectName || 'Materia', grade: ev.grade!, date: ev.formattedDate }))
    .slice(0, 3);

  const pendingTasks = filteredEvaluations
    .filter(ev => ev.grade === null)
    .map(ev => ({ id: ev.id, title: `${ev.typeLabel}: ${ev.subjectName}`, isCompleted: ev.status === 'COMPLETED', deadline: `${ev.daysUntil} d` }));

  return (
    <div className="p-6 space-y-8 bg-(--color-bg) text-(--color-text) min-h-screen transition-colors duration-300">
      <header className="space-y-6">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Panel Académico</h1>
        <UniversityFilterPills options={filterOptions} selectedId={selectedFilter} onSelect={setSelectedFilter} />
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-4 space-y-6">
          <ScheduleWidget schedules={filteredSchedules} />
          <ImportantWidget title="Recordatorio" content="Revisar entregas pendientes de la semana." />
        </div>

        <div className="xl:col-span-5 space-y-6">
          <MiniCalendar evaluations={filteredEvaluations} />
          <TasksWidget tasks={pendingTasks} /> 
        </div>

        <div className="xl:col-span-3 space-y-6">
          <GradesWidget grades={gradesData} /> 
          <div className="bg-(--accent-quarter) border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
             <ProgressWidget enrollments={filteredEnrollments} />
          </div>
        </div>
      </main>
    </div>
  );
};
