import { useAuthStore } from "@/auth/store/auth.store";
import { Sparkles, HeartPulse, Wallet, Zap } from "lucide-react";

import { GoalsWidget } from "@/goals/components/widgets/GoalsWidget";
import { HabitsWidget } from "@/habits/components/widgets/HabitsWidget";
import { DashboardTasksWidget } from "@/tasks/components/widgets/DashboardTasksWidget";
import { TodayScheduleWidget } from "@/tasks/components/widgets/TodayScheduleWidget";
import { PlanningCalendarWidget } from "@/tasks/components/widgets/PlanningCalendarWidget";
import { CalendarDaySheet } from "@/tasks/components/CalendarDaySheet";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useTaskFilters } from "@/tasks/hooks/useTaskFilters";
import { useTodaySchedules } from "@/university/hooks/useSchedules";
import { ScheduleWidget } from "@/university/components/widgets/ScheduleWidget";
import { useEvaluations } from "@/university/hooks/useEvaluations";
import { UpcomingDeliveriesWidget } from "@/university/components/widgets/UpcomingDeliveriesWidget";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { WeatherBadge } from "@/components/custom/WeatherBadge";
import { EvaluationDetailSheet } from "@/university/pages/evaluations/components/EvaluationDetailSheet";

export const HomePage = () => {
  const { user } = useAuthStore();
  const { selectedDate, isDateDetailOpen, closeDateDetail } = useTaskStore();
  const { data: tasks = [], isLoading: loadingTasks } = useTasks();
  const { getTasksByDate } = useTaskFilters();
  const { data: evaluations = [], isLoading: loadingEvals } = useEvaluations();
  const { data: todayClasses = [], isLoading: loadingSchedules } = useTodaySchedules();

  const hoyRaw = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" } as const;
  const hoyString = hoyRaw.toLocaleDateString("es-ES", options);
  const hoyCapitalizado = hoyString.charAt(0).toUpperCase() + hoyString.slice(1);

  const selectedDayTasks = selectedDate ? getTasksByDate(tasks, selectedDate) : [];

  if (loadingTasks || loadingSchedules || loadingEvals) return <CustomSpinner />;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] min-h-screen text-[var(--color-text)]">

      {/* SALUDO Y FECHA */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b-4 border-black pb-6">
        <div>
          <h1 className="text-3xl md:text-5xl font-black uppercase text-black drop-shadow-[2px_2px_0_#fff]">
            ¡Hola, {user?.name?.split(' ')[0] || 'User'}!
          </h1>
          <div className="flex items-center gap-3 flex-wrap">
            <p className="text-sm font-bold text-gray-800 mt-2 bg-amber-200 border-2 border-black px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {hoyCapitalizado}
            </p>
            <WeatherBadge />
          </div>
        </div>
        <div className="flex gap-3">
          <div className="bg-pink-300 border-2 border-black p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-black" />
            <span className="text-xs font-black uppercase">Energía Full</span>
          </div>
          <div className="bg-blue-300 border-2 border-black p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-black" />
            <span className="text-xs font-black uppercase">En Racha</span>
          </div>
        </div>
      </div>

      {/* GRILLA GLOBAL DE WIDGETS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-start">

        {/* Tareas de Hoy / Timeline */}
        <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 h-fit">
          <TodayScheduleWidget />
        </div>

        {/* Mini Calendario de Planificación */}
        <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 h-fit">
          <PlanningCalendarWidget />
        </div>

        <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 h-fit">
          <ScheduleWidget schedules={todayClasses} />
        </div>

        <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 h-fit">
          <UpcomingDeliveriesWidget evaluations={evaluations} />
        </div>

        {/* FILA 1: HÁBITOS */}
        <div className="h-fit">
          <HabitsWidget />
        </div>

        {/* FILA 1: TAREAS RAPIDAS */}
        <div className="md:col-span-1 lg:col-span-2 xl:col-span-2 h-fit">
          <DashboardTasksWidget />
        </div>

        {/* FILA 1: METAS */}
        <div className="h-fit">
          <GoalsWidget />
        </div>

        {/* --- PLACEHOLDERS PARA LOS PRÓXIMOS MÓDULOS --- */}

        {/* WIDGET FINANZAS (Próximamente) */}
        <div className="border-4 border-black bg-emerald-100/50 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-fit opacity-80 hover:opacity-100 transition-opacity">
          <div className="border-b-4 border-black p-4 bg-emerald-300 flex justify-between items-center">
            <h2 className="font-black uppercase text-lg text-black flex items-center gap-2">
              <Wallet className="w-5 h-5" /> Finanzas
            </h2>
          </div>
          <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-2 border-2 border-dashed border-emerald-800/30 m-4 bg-white/50">
            <Zap className="w-8 h-8 text-emerald-600 mb-1" />
            <p className="text-xs font-black uppercase text-emerald-800">Módulo en construcción</p>
            <p className="text-[10px] font-bold text-emerald-700">Tu billetera te lo agradecerá pronto.</p>
          </div>
        </div>

        {/* WIDGET SALUD (Próximamente) */}
        <div className="border-4 border-black bg-rose-100/50 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-fit opacity-80 hover:opacity-100 transition-opacity">
          <div className="border-b-4 border-black p-4 bg-rose-300 flex justify-between items-center">
            <h2 className="font-black uppercase text-lg text-black flex items-center gap-2">
              <HeartPulse className="w-5 h-5" /> Salud & Cuerpo
            </h2>
          </div>
          <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-2 border-2 border-dashed border-rose-800/30 m-4 bg-white/50">
            <Zap className="w-8 h-8 text-rose-600 mb-1" />
            <p className="text-xs font-black uppercase text-rose-800">Módulo en construcción</p>
            <p className="text-[10px] font-bold text-rose-700">Seguimiento de comidas, agua y ejercicio.</p>
          </div>
        </div>

      </div>

      {/* DETALLE DEL CALENDARIO */}
      <CalendarDaySheet
        isOpen={isDateDetailOpen}
        onClose={closeDateDetail}
        dateStr={selectedDate}
        tasks={selectedDayTasks}
      />
      <EvaluationDetailSheet />
    </div>
  );
};

export default HomePage;