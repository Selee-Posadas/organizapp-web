import type { Task } from "@/tasks/domain/entities/task.entity";

/**
 * Helper interno para asegurar que siempre trabajemos con YYYY-MM-DD local
 * ignorando la zona horaria (usando UTC si es objeto Date).
 */
const getParsedDateComponents = (dateVal: Date | string | null) => {
  if (!dateVal) return null;

  if (typeof dateVal === "string") {
    // Si viene como YYYY-MM-DD
    if (dateVal.includes("-")) {
      const parts = dateVal.split("T")[0].split("-");
      if (parts.length === 3) {
        return {
          y: parseInt(parts[0], 10),
          m: parseInt(parts[1], 10),
          d: parseInt(parts[2], 10),
        };
      }
    }
    // Si viene como DD/MM/YYYY
    if (dateVal.includes("/")) {
      const parts = dateVal.split("/");
      if (parts.length === 3) {
        return {
          y: parseInt(parts[2], 10),
          m: parseInt(parts[1], 10),
          d: parseInt(parts[0], 10),
        };
      }
    }
    
    // Fallback si es string pero parseable
    const d = new Date(dateVal);
    if (!isNaN(d.getTime())) {
      return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
    }
    return null;
  }

  // Si es objeto Date
  if (dateVal instanceof Date && !isNaN(dateVal.getTime())) {
    return {
      y: dateVal.getUTCFullYear(),
      m: dateVal.getUTCMonth() + 1, // getUTCMonth es 0-indexado
      d: dateVal.getUTCDate(),
    };
  }

  return null;
};

export const useTaskFilters = () => {
  /**
   * Obtiene las tareas que caen exactamente en un día dado.
   * @param tasks Arreglo de tareas
   * @param dateStr Fecha local en formato "YYYY-MM-DD"
   */
  const getTasksByDate = (tasks: Task[], dateStr: string | null): Task[] => {
    if (!dateStr || !tasks.length) return [];

    const targetParts = dateStr.split("-").map(Number);
    if (targetParts.length !== 3) return [];
    const [targetY, targetM, targetD] = targetParts;

    return tasks.filter((t) => {
      const parsed = getParsedDateComponents(t.dueDate);
      if (!parsed) return false;
      return parsed.y === targetY && parsed.m === targetM && parsed.d === targetD;
    });
  };

  /**
   * Obtiene y ordena las tareas del día en dos grupos:
   * - allDayTasks: Sin hora específica.
   * - timedTasks: Con hora específica, ordenadas cronológicamente.
   */
  const getDailySchedule = (tasks: Task[], dateStr: string | null) => {
    const dayTasks = getTasksByDate(tasks, dateStr);

    const allDayTasks = dayTasks.filter((t) => !t.startTime);
    const timedTasks = dayTasks.filter((t) => !!t.startTime);

    // Ordenar cronológicamente (startTime suele ser "HH:mm")
    timedTasks.sort((a, b) => {
      const timeA = a.startTime || "00:00";
      const timeB = b.startTime || "00:00";
      return timeA.localeCompare(timeB);
    });

    return {
      allDayTasks,
      timedTasks,
    };
  };

  return {
    getTasksByDate,
    getDailySchedule,
  };
};
