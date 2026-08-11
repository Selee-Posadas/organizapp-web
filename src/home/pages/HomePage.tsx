import { useAuthStore } from "@/auth/store/auth.store";
import { Sparkles, HeartPulse, Wallet, Zap } from "lucide-react";

// Importamos los widgets reales que construiste
import { GoalsWidget } from "@/goals/components/widgets/GoalsWidget";
import { HabitsWidget } from "@/habits/components/widgets/HabitsWidget";
import { DashboardTasksWidget } from "@/tasks/components/widgets/DashboardTasksWidget";

// Hooks para que funcione el clic en el calendario desde el Home
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { useTasks } from "@/tasks/hooks/useTasks";
import { useGoals } from "@/goals/hooks/useGoals";
import type { Task } from "@/tasks/domain/entities/task.entity";
import type { Goal } from "@/goals/domain/entities/goal.entity";
import { PlanningCalendarWidget } from "@/tasks/components/widgets/PlanningCalendarWidget";
import { CalendarDaySheet } from "@/tasks/components/CalendarDaySheet";
import { TodaySchedulesWidget } from "@/tasks/components/widgets/TodaySchedulesWidget";
import { TodayScheduleWidget } from "@/tasks/components/widgets/TodayScheduleWidget";

export const HomePage = () => {
  const { user } = useAuthStore();

  // Estado global para el Calendario
  const { selectedDate, isDateDetailOpen, closeDateDetail } = useTaskStore();
  const { data: tasks = [] } = useTasks();
  const { data: goals = [] } = useGoals();

  // Fecha capitalizada para el saludo
  const hoyRaw = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" } as const;
  const hoyString = hoyRaw.toLocaleDateString("es-ES", options);
  const hoyCapitalizado = hoyString.charAt(0).toUpperCase() + hoyString.slice(1);

  // Filtrado para el CalendarDaySheet
  const selectedDayTasks = selectedDate
    ? tasks.filter((t: Task) => t.dueDate && new Date(t.dueDate).toISOString().split("T")[0] === selectedDate)
    : [];

  const selectedDayGoals = selectedDate
    ? goals.filter((g: Goal) => g.targetDate && new Date(g.targetDate).toISOString().split("T")[0] === selectedDate)
    : [];


  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">

      {/* HEADER PRINCIPAL */}
      <header className="p-6 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500 fill-amber-500" />
            <h1 className="text-3xl font-black uppercase tracking-tight text-black">
              ¡Hola, {user?.name || "Sele"}!
            </h1>
          </div>
          <p className="font-bold text-gray-600 text-sm">
            {hoyCapitalizado}
          </p>
        </div>

      </header>

      {/* GRILLA GLOBAL DE WIDGETS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">

        <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 h-full">
          <TodayScheduleWidget />
        </div>


        {/* FILA 1: CALENDARIO (Ocupa 2 columnas en pantallas grandes) */}
        <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 h-full">
          <PlanningCalendarWidget />
        </div>

        {/* FILA 1: Clases de Hoy (Tus nuevos horarios) */}
        <div className="h-full">
          <TodaySchedulesWidget />
        </div>

        {/* FILA 1: HÁBITOS */}
        <div className="h-full">
          <HabitsWidget />
        </div>

        {/* FILA 1: METAS */}
        <div className="h-full">
          <GoalsWidget />
        </div>

        {/* FILA 2: TAREAS GLOBALES */}
        <div className="h-full xl:col-span-2">
          <DashboardTasksWidget />
        </div>

        {/* --- PLACEHOLDERS PARA LOS PRÓXIMOS MÓDULOS --- */}

        {/* WIDGET FINANZAS (Próximamente) */}
        <div className="border-4 border-black bg-emerald-100/50 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full opacity-80 hover:opacity-100 transition-opacity">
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
        <div className="border-4 border-black bg-rose-100/50 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full opacity-80 hover:opacity-100 transition-opacity">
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

      {/* SHEET DETALLE DEL CALENDARIO (Funciona igual que en Planning) */}
      <CalendarDaySheet
        isOpen={isDateDetailOpen}
        onClose={closeDateDetail}
        dateStr={selectedDate}
        tasks={selectedDayTasks}
        goals={selectedDayGoals}
      />
    </div>
  );
};

export default HomePage;