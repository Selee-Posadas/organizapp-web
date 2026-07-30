import { 
  GraduationCap, 
  Wallet, 
  Heart, 
  LayoutDashboard, 
  CheckSquare, 
  Settings, 
} from "lucide-react";

export const navigationRoutes = [
  {
    title: "Home",
    icon: LayoutDashboard,
    url: "/", 
  },
  {
    title: "Universitario",
    icon: GraduationCap,
    url: "/university",
    subItems: [
      { title: "Home Académico", url: "/university" },
      { title: "Carreras", url: "/university/careers" },
      { title: "Materias", url: "/university/subjects" },
      { title: "Horarios", url: "/university/schedules" },
      { title: "Material de Estudio", url: "/university/resources" },
      { title: "Fechas Clave", url: "/university/evaluations" },
      { title: "Contactos", url: "/university/contacts" },
    ]
  },
  {
    title: "Finanzas",
    icon: Wallet,
    url: "/finance",
    subItems: [
      { title: "Movimientos", url: "/finance/transactions" }, 
      { title: "Presupuesto", url: "/finance/budget" },
      { title: "Ahorros (Savings)", url: "/finance/savings" },
    ]
  },
  {
    title: "Bienestar",
    icon: Heart,
    url: "/wellness",
    subItems: [
      { title: "Salud (Health)", url: "/wellness/health" }, 
      { title: "Ciclo Menstrual", url: "/wellness/menstrual" },
      { title: "Alimentación (Meal)", url: "/wellness/meals" }, 
      { title: "Lista de Compras", url: "/wellness/shopping-list" },
    ]
  },
  {
    title: "Planificación",
    icon: CheckSquare,
    url: "/planner",
    subItems: [
      { title: "Tareas (To-Do)", url: "/planner/tasks" },
      { title: "Calendario", url: "/planner/calendar" },
      { title: "Metas (Goals)", url: "/planner/goals" },
      { title: "Hábitos", url: "/planner/habits" },
    ]
  },
  {
    title: "Configuración",
    icon: Settings,
    url: "/settings",
    subItems: [
      { title: "Mi Perfil", url: "/settings/profile" },
      { title: "Categorías Globales", url: "/settings/categories" },
      { title: "Preferencias", url: "/settings/app" },
    ]
  },
];